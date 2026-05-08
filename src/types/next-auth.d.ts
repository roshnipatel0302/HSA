import "next-auth";
import "next-auth/jwt";

declare module "next-auth" {
  interface Session {
    accessToken?: string;
    user: {
      id: string;
      username: string;
      firstName: string;
      lastName: string;
      name?: string | null;
      email?: string | null;
      image?: string | null;
    };
  }

  interface User {
    username: string;
    firstName: string;
    lastName: string;
    accessToken: string;
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    id?: string;
    username?: string;
    firstName?: string;
    lastName?: string;
    accessToken?: string;
  }
}
