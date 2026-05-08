import type {
  Product,
  ProductCategory,
  ProductsResponse,
  User,
  UsersResponse,
} from "./types";

const API_BASE_URL = "https://dummyjson.com";

async function fetchJson<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...init,
    headers: {
      "Content-Type": "application/json",
      ...init?.headers,
    },
  });

  if (!response.ok) {
    const message = await response.text();
    throw new Error(message || `Request failed with ${response.status}`);
  }

  return response.json() as Promise<T>;
}

export async function fetchUsers(params: {
  limit: number;
  skip: number;
  query?: string;
}): Promise<UsersResponse> {
  const search = params.query?.trim();
  const path = search
    ? `/users/search?q=${encodeURIComponent(search)}&limit=${params.limit}&skip=${params.skip}`
    : `/users?limit=${params.limit}&skip=${params.skip}`;

  return fetchJson<UsersResponse>(path);
}

export async function fetchUser(id: string): Promise<User> {
  return fetchJson<User>(`/users/${id}`);
}

export async function fetchProducts(params: {
  limit: number;
  skip: number;
  query?: string;
  category?: string;
}): Promise<ProductsResponse> {
  const query = params.query?.trim();
  const category = params.category?.trim();

  if (category) {
    return fetchJson<ProductsResponse>(
      `/products/category/${encodeURIComponent(category)}?limit=${params.limit}&skip=${params.skip}`,
    );
  }

  const path = query
    ? `/products/search?q=${encodeURIComponent(query)}&limit=${params.limit}&skip=${params.skip}`
    : `/products?limit=${params.limit}&skip=${params.skip}`;

  return fetchJson<ProductsResponse>(path);
}

export async function fetchProduct(id: string): Promise<Product> {
  return fetchJson<Product>(`/products/${id}`);
}

export async function fetchProductCategories(): Promise<ProductCategory[]> {
  const categories = await fetchJson<Array<string | ProductCategory>>("/products/categories");

  return categories.map((category) => {
    if (typeof category === "string") {
      return {
        slug: category,
        name: category
          .split("-")
          .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
          .join(" "),
      };
    }

    return category;
  });
}
