import { useState, useEffect, useCallback } from 'react';
import { getTransactions, getSpendingSummary } from '../services/transactionService';

export const useTransactions = (filters) => {
  const [transactions, setTransactions] = useState([]);
  const [summary, setSummary] = useState({ monthlyTotals: [], categoryBreakdown: {} });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchData = useCallback(async () => {
    try {
      setLoading(true);
      const [transactionsRes, summaryRes] = await Promise.all([
        getTransactions(filters),
        getSpendingSummary(),
      ]);
      setTransactions(transactionsRes);
      setSummary(summaryRes);
    } catch (err) {
      setError(err.response?.data?.message || err.message);
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return { transactions, summary, loading, error, refetch: fetchData };
};