import { apiClient } from './axios';

export type Lesson = {
  id: string;
  title: string;
  summary: string;
  contentJson: { sections: { heading: string; body: string }[] };
};

export type Quiz = {
  questions: {
    prompt: string;
    options: string[];
    correctIndex: number;
  }[];
};

export const getLearningPaths = (childId: string) =>
  apiClient.get('/learning-paths', { params: { childId } }).then((res) => res.data);

export const getLessons = (childId: string) =>
  apiClient.get('/lessons', { params: { childId } }).then((res) => res.data);

export const getLesson = (lessonId: string) =>
  apiClient.get(`/lessons/${lessonId}`).then((res) => res.data);

export const getQuiz = (lessonId: string) =>
  apiClient.get(`/lessons/${lessonId}/quiz`).then((res) => res.data);
