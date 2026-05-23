import api from './api';

export const getRecommendations = async () => {
  const { data } = await api.get('/recommendations');
  return data;
};

export const dismissRecommendation = async (id) => {
  const { data } = await api.post(`/recommendations/${id}/dismiss`);
  return data;
};