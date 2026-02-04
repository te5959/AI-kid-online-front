import axios from 'axios';

export const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:4000/api/v1',
  withCredentials: true
});

let accessToken: string | null = null;

export const setAccessToken = (token: string | null) => {
  accessToken = token;
};

apiClient.interceptors.request.use((config) => {
  if (accessToken) {
    config.headers.Authorization = `Bearer ${accessToken}`;
  }
  return config;
});

apiClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    const original = error.config;
    if (error.response?.status === 401 && !original._retry) {
      original._retry = true;
      try {
        const refreshResponse = await apiClient.post('/auth/refresh');
        setAccessToken(refreshResponse.data.accessToken);
        original.headers.Authorization = `Bearer ${refreshResponse.data.accessToken}`;
        return apiClient(original);
      } catch (refreshError) {
        setAccessToken(null);
      }
    }
    return Promise.reject(error);
  }
);
