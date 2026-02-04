import { apiClient } from './axios';

export const updateLessonProgress = (lessonId: string, payload: {
  childId: string;
  status: 'started' | 'completed';
  score?: number;
  timeSpentSeconds: number;
}) => apiClient.post(`/lessons/${lessonId}/progress`, payload).then((res) => res.data);

export const submitQuiz = (lessonId: string, payload: {
  childId: string;
  answers: number[];
}) => apiClient.post(`/lessons/${lessonId}/quiz`, payload).then((res) => res.data);
