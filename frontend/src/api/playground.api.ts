import { apiClient } from './axios';

export const getPlaygrounds = (childId: string) =>
  apiClient.get('/ai-playgrounds', { params: { childId } }).then((res) => res.data);

export const runPlayground = (playgroundId: string, payload: {
  childId: string;
  datasetKey: string;
  selectedInputs: string[];
  parameters: { trainingSize: number };
}) => apiClient.post(`/ai-playgrounds/${playgroundId}/run`, payload).then((res) => res.data);
