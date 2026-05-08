"use client";

import { create } from "zustand";

import { fetchProduct, fetchProductCategories, fetchProducts } from "@/lib/api";
import type { Product, ProductCategory, ProductsResponse } from "@/lib/types";

type CacheEntry<T> = {
  data: T;
  savedAt: number;
};

type ProductsState = {
  products: Product[];
  selectedProduct: Product | null;
  categories: ProductCategory[];
  total: number;
  loading: boolean;
  error: string | null;
  cache: Record<string, CacheEntry<ProductsResponse>>;
  productCache: Record<string, CacheEntry<Product>>;
  loadProducts: (params: {
    limit: number;
    skip: number;
    query?: string;
    category?: string;
  }) => Promise<void>;
  loadProduct: (id: string) => Promise<void>;
  loadCategories: () => Promise<void>;
};

const buildListKey = (params: {
  limit: number;
  skip: number;
  query?: string;
  category?: string;
}) =>
  JSON.stringify({
    resource: "products",
    limit: params.limit,
    skip: params.skip,
    query: params.query?.trim() || "",
    category: params.category?.trim() || "",
  });

export const useProductsStore = create<ProductsState>((set, get) => ({
  products: [],
  selectedProduct: null,
  categories: [],
  total: 0,
  loading: false,
  error: null,
  cache: {},
  productCache: {},
  loadProducts: async (params) => {
    const key = buildListKey(params);
    const cached = get().cache[key];

    // Caching is useful here because paginated product searches are often revisited.
    // Strategy: memoize each server-paginated response by page, search, and category.
    if (cached) {
      set({
        products: cached.data.products,
        total: cached.data.total,
        loading: false,
        error: null,
      });
      return;
    }

    set({ loading: true, error: null });

    try {
      const data = await fetchProducts(params);
      set((state) => ({
        products: data.products,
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
        error: error instanceof Error ? error.message : "Unable to load products.",
      });
    }
  },
  loadProduct: async (id) => {
    const cached = get().productCache[id];

    if (cached) {
      set({ selectedProduct: cached.data, loading: false, error: null });
      return;
    }

    set({ loading: true, error: null });

    try {
      const product = await fetchProduct(id);
      set((state) => ({
        selectedProduct: product,
        loading: false,
        productCache: {
          ...state.productCache,
          [id]: { data: product, savedAt: Date.now() },
        },
      }));
    } catch (error) {
      set({
        loading: false,
        error: error instanceof Error ? error.message : "Unable to load product.",
      });
    }
  },
  loadCategories: async () => {
    if (get().categories.length > 0) {
      return;
    }

    try {
      const categories = await fetchProductCategories();
      set({ categories });
    } catch {
      set({ categories: [] });
    }
  },
}));
