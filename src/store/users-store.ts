"use client";

import { create } from "zustand";

import { fetchUser, fetchUsers } from "@/lib/api";
import type { User, UsersResponse } from "@/lib/types";

type CacheEntry<T> = {
  data: T;
  savedAt: number;
};

type UsersState = {
  users: User[];
  selectedUser: User | null;
  total: number;
  loading: boolean;
  error: string | null;
  cache: Record<string, CacheEntry<UsersResponse>>;
  userCache: Record<string, CacheEntry<User>>;
  loadUsers: (params: { limit: number; skip: number; query?: string }) => Promise<void>;
  loadUser: (id: string) => Promise<void>;
};

const buildListKey = (params: { limit: number; skip: number; query?: string }) =>
  JSON.stringify({
    resource: "users",
    limit: params.limit,
    skip: params.skip,
    query: params.query?.trim() || "",
  });

export const useUsersStore = create<UsersState>((set, get) => ({
  users: [],
  selectedUser: null,
  total: 0,
  loading: false,
  error: null,
  cache: {},
  userCache: {},
  loadUsers: async (params) => {
    const key = buildListKey(params);
    const cached = get().cache[key];

    // Caching avoids repeat API calls when users return to an already loaded page/search.
    // Strategy: cache each API-side paginated result by limit, skip, and search query.
    if (cached) {
      set({
        users: cached.data.users,
        total: cached.data.total,
        loading: false,
        error: null,
      });
      return;
    }

    set({ loading: true, error: null });

    try {
      const data = await fetchUsers(params);
      set((state) => ({
        users: data.users,
        total: data.total,
        loading: false,
        cache: {
          ...state.cache,
          [key]: { data, savedAt: Date.now() },
        },
      }));
    } catch (error) {
      set({
        loading: false,
        error: error instanceof Error ? error.message : "Unable to load users.",
      });
    }
  },
  loadUser: async (id) => {
    const cached = get().userCache[id];

    if (cached) {
      set({ selectedUser: cached.data, loading: false, error: null });
      return;
    }

    set({ loading: true, error: null });

    try {
      const user = await fetchUser(id);
      set((state) => ({
        selectedUser: user,
        loading: false,
        userCache: {
          ...state.userCache,
          [id]: { data: user, savedAt: Date.now() },
        },
      }));
    } catch (error) {
      set({
        loading: false,
        error: error instanceof Error ? error.message : "Unable to load user.",
      });
    }
  },
}));
