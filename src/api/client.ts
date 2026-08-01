import axios, { AxiosRequestConfig, InternalAxiosRequestConfig } from 'axios';

const apiClient = axios.create({
  headers: {
    'Content-Type': 'application/json',
  },
});

apiClient.interceptors.request.use((config: InternalAxiosRequestConfig) => {
  const token = localStorage.getItem('token');

  if (token && config.headers) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

export async function apiFetch<T>(url: string, options: AxiosRequestConfig = {}): Promise<T> {
  try {
    const { body, ...rest } = options as AxiosRequestConfig & { body?: unknown };

    const response = await apiClient.request<T>({
      url,
      ...rest,
      data: body ?? rest.data,
    });

    return response.data;
  } catch (error: any) {
    const message = error?.response?.data?.message || error?.response?.data?.error || error?.message || 'Request failed';
    throw new Error(message);
  }
}

export function authHeaders(token?: string): Record<string, string> {
  return token ? { Authorization: `Bearer ${token}` } : {};
}
