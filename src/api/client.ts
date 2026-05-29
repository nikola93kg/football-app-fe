import axios from 'axios';

const BASE_URL = import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:8082';

const apiClient = axios.create({
  baseURL: `${BASE_URL}/api/v1`,
  headers: {
    'Content-Type': 'application/json',
  },
});

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    const message: string =
      // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
      (error?.response?.data?.message as string) ||
      error?.message ||
      'An unexpected error occurred';
    return Promise.reject(new Error(message));
  },
);

export default apiClient;
