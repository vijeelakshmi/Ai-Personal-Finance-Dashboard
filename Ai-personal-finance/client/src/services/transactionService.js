import api from './api';

export const getTransactions = async (filters = {}) => {
  const { data } = await api.get('/transactions', { params: filters });
  return data;
};

export const addTransaction = async (transaction) => {
  const { data } = await api.post('/transactions', transaction);
  return data;
};

export const updateTransaction = async (id, updates) => {
  const { data } = await api.put(`/transactions/${id}`, updates);
  return data;
};

export const deleteTransaction = async (id) => {
  await api.delete(`/transactions/${id}`);
};

export const getSpendingSummary = async (months = 6) => {
  const { data } = await api.get('/transactions/summary', { params: { months } });
  return data;
};