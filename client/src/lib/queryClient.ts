import { QueryClient } from "@tanstack/react-query";
import axios, { AxiosError } from "axios";

const axiosInstance = axios.create({
  headers: {
    "Content-Type": "application/json",
  },
});

axiosInstance.interceptors.request.use((config) => {
  const token = localStorage.getItem("auth_token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

axiosInstance.interceptors.response.use(
  (response) => response,
  (error: AxiosError) => {
    if (error.response?.status === 401) {
      localStorage.removeItem("auth_token");
      localStorage.removeItem("auth_user");
      window.location.href = "/login";
    }
    return Promise.reject(error);
  }
);

export async function apiRequest<T = any>(
  method: "GET" | "POST" | "PUT" | "DELETE" | "PATCH",
  url: string,
  data?: any
): Promise<T> {
  try {
    const response = await axiosInstance.request<T>({
      method,
      url,
      data,
    });
    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      const message = error.response?.data?.message || error.message || "An error occurred";
      throw new Error(message);
    }
    throw error;
  }
}

async function defaultQueryFn({ queryKey }: { queryKey: readonly unknown[] }): Promise<any> {
  if (queryKey.length === 0 || typeof queryKey[0] !== "string") {
    throw new Error("Query key must start with a string URL");
  }

  // Build URL from path segments (string and non-object elements)
  const pathSegments: string[] = [];
  let params: Record<string, any> | null = null;

  for (const segment of queryKey) {
    if (typeof segment === "string") {
      pathSegments.push(segment);
    } else if (typeof segment === "object" && segment !== null) {
      // Object assumed to be query params
      params = segment;
      break;
    } else if (segment !== undefined && segment !== null) {
      // Numbers, booleans, etc. become part of the path
      pathSegments.push(String(segment));
    }
  }

  let finalUrl = pathSegments.join("/");

  if (params) {
    const searchParams = new URLSearchParams();
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined && value !== null) {
        searchParams.append(key, String(value));
      }
    });
    const queryString = searchParams.toString();
    if (queryString) {
      finalUrl = `${finalUrl}?${queryString}`;
    }
  }

  return apiRequest("GET", finalUrl);
}

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      queryFn: defaultQueryFn,
      refetchOnWindowFocus: false,
      retry: 1,
      staleTime: 5 * 60 * 1000,
    },
  },
});
