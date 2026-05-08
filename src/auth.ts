import type { NextAuthOptions } from "next-auth";
import Credentials from "next-auth/providers/credentials";

import { AUTH_SECRET } from "@/lib/auth-secret";
import type { AuthUser } from "@/lib/types";

type DummyAuthResponse = {
  id: number;
  username: string;
  email: string;
  firstName: string;
  lastName: string;
  image?: string;
  accessToken?: string;
  token?: string;
};

export const authOptions: NextAuthOptions = {
  secret: AUTH_SECRET,
  pages: {
    signIn: "/login",
  },
  session: {
    strategy: "jwt",
  },
  providers: [
    Credentials({
      name: "DummyJSON",
      credentials: {
        username: { label: "Username", type: "text" },
        password: { label: "Password", type: "password" },
      },
      authorize: async (credentials) => {
        const username = String(credentials?.username ?? "").trim();
        const password = String(credentials?.password ?? "");

        if (!username || !password) {
          return null;
        }

        const response = await fetch("https://dummyjson.com/auth/login", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            username,
            password,
            expiresInMins: 60,
          }),
        });

        if (!response.ok) {
          if (response.status === 429) {
            throw new Error("DUMMYJSON_RATE_LIMIT");
          }

          throw new Error("DUMMYJSON_AUTH_FAILED");
        }

        const data = (await response.json()) as DummyAuthResponse;
        const accessToken = data.accessToken ?? data.token;

        if (!accessToken) {
          return null;
        }

        return {
          id: String(data.id),
          username: data.username,
          name: `${data.firstName} ${data.lastName}`,
          email: data.email,
          image: data.image,
          firstName: data.firstName,
          lastName: data.lastName,
          accessToken,
        };
      },
    }),
  ],
  callbacks: {
    jwt: ({ token, user }) => {
      if (user) {
        const authUser = user as unknown as AuthUser;
        token.id = authUser.id;
        token.username = authUser.username;
        token.firstName = authUser.firstName;
        token.lastName = authUser.lastName;
        token.picture = authUser.image;
        token.accessToken = authUser.accessToken;
      }

      return token;
    },
    session: ({ session, token }) => {
      session.user = {
        ...session.user,
        id: String(token.id),
        username: String(token.username),
        firstName: String(token.firstName),
        lastName: String(token.lastName),
        image: token.picture,
      };
      session.accessToken = String(token.accessToken);

      return session;
    },
  },
};
