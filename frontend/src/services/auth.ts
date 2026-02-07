import api from "./apiClient";
import { useUserStore } from "../store/userStore";
import type { User } from "../store/userStore";

interface AuthResponse {
  token: string;
  user: User;
}

export async function login(identifier: string, password: string) {
  const { data } = await api.post<AuthResponse>("/auth/login", { identifier, password });
  useUserStore.getState().setAuth(data.user, data.token);
  return data.user;
}

export async function register(username: string, email: string, password: string) {
  const { data } = await api.post<AuthResponse>("/auth/register", { username, email, password });
  useUserStore.getState().setAuth(data.user, data.token);
  return data.user;
}

export function logout() {
  useUserStore.getState().logout();
}
