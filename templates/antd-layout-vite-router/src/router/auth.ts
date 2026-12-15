import type { UserInfo } from "@adminui-dev/antd-layout";
import { createAuthStore } from "@adminui-dev/antd-router";

export interface AppUser extends UserInfo {
  username: string;
  email?:string;  
}

/** This is a mock simulation server */
const MOCK_SERVER_URL = 'http://localhost:3001'

/** One store per browser application/router instance. */
export const authStore = createAuthStore<AppUser>({
  getUser: async () => {
    const token = localStorage.getItem("access_token");
    const response = await fetch(MOCK_SERVER_URL + "/api/auth/me", {     
      headers: token ? { Authorization: `Bearer ${token}` } : undefined,
    });

    if (response.status === 401) return null;
    if (!response.ok) throw new Error(`Failed to load current user: ${response.status}`);
    return (await response.json()) as AppUser;
  },
});

export function getAccessToken(): string | null {
  return localStorage.getItem("access_token");
}

export async function login(username: string, password: string) {
  const response = await fetch(MOCK_SERVER_URL + "/api/auth/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password }),
  });

  if (!response.ok) throw new Error("Login failed");
  const result = (await response.json()) as { accessToken: string };
  localStorage.setItem("access_token", result.accessToken);
  return result.accessToken;
}

export function logout() {
  localStorage.removeItem("access_token");
  authStore.clear();
}
