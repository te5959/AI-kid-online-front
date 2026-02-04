import { apiClient } from './axios';

export type ChildProfile = {
  id: string;
  nickname: string;
  ageRange: string;
  avatarKey: string;
};

export const createChild = (payload: {
  nickname: string;
  ageRange: string;
  avatarKey: string;
}) => apiClient.post('/children', payload).then((res) => res.data);

export const updateChild = (childId: string, payload: Partial<ChildProfile>) =>
  apiClient.patch(`/children/${childId}`, payload).then((res) => res.data);

export const listChildren = () => apiClient.get('/parents/me/children').then((res) => res.data);

export const getChildDashboard = (childId: string) =>
  apiClient.get(`/children/${childId}/dashboard`).then((res) => res.data);
