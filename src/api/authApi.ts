import { apiFetch, authHeaders } from './client';

export interface LoginPayload {
  email: string;
  password: string;
}

export interface SignupPayload {
  name: string;
  email: string;
  password: string;
  about?: string;
}

export interface AuthUser {
  userId: string;
  id: string;
  name: string;
  email: string;
  about?: string;
  role: string;
}

export interface AuthResponse {
  message: string;
  success: boolean;
  token: string;
  user: AuthUser;
}

const USER_BASE_URL = 'http://localhost:8081/users';

export const authApi = {
  signup: (payload: SignupPayload) =>
    apiFetch<AuthResponse>(`${USER_BASE_URL}/auth/signup`, {
      method: 'POST',
      data: payload,
    }),

  login: (payload: LoginPayload) =>
    apiFetch<AuthResponse>(`${USER_BASE_URL}/auth/login`, {
      method: 'POST',
      data: payload,
    }),

  getUserById: (userId: string, token: string) =>
    apiFetch<AuthUser>(`${USER_BASE_URL}/${userId}`, {
      method: 'GET',
      headers: authHeaders(token),
    }),
};
