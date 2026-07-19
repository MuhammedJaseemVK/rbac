import axios from 'axios';

export const apiClient = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:4000/api/v1',
  withCredentials: true,
  headers: { 'Content-Type': 'application/json' },
});

export const getApiError = (error: unknown): string =>
  axios.isAxiosError(error)
    ? (error.response?.data?.error?.message ?? 'Something went wrong. Please try again.')
    : 'Something went wrong. Please try again.';
