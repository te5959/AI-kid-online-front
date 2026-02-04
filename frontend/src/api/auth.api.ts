import { apiClient } from './axios';

export type RegisterPayload = {
  email: string;
  password: string;
  fullName: string;
  country: string;
  consentVersion: string;
};

export type LoginPayload = {
  email: string;
  password: string;
};

export const registerParent = (payload: RegisterPayload) =>
  apiClient.post('/auth/register', payload).then((res) => res.data);

export const loginParent = (payload: LoginPayload) =>
  apiClient.post('/auth/login', payload).then((res) => res.data);

export const logout = () => apiClient.post('/auth/logout');

export const requestChildToken = (childId: string) =>
  apiClient.post('/auth/child-token', { childId }).then((res) => res.data);
