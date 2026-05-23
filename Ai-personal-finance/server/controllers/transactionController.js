import Transaction from '../models/Transaction.js';
import mongoose from 'mongoose';

export const getTransactions = async (req, res, next) => {
  try {
    const { startDate, endDate, category } = req.query;
    let filter = { userId: req.user._id };
    if (startDate || endDate) {
      filter.date = {};
      if (startDate) filter.date.$gte = new Date(startDate);
      if (endDate) filter.date.$lte = new Date(endDate);
    }
    if (category) filter.category = category;
    const transactions = await Transaction.find(filter).sort({ date: -1 });
    res.json(transactions);
  } catch (error) {
    next(error);
  }
};

export const addTransaction = async (req, res, next) => {
  try {
    const { amount, category, description, date, isRecurring, recurringId } = req.body;
    const transaction = await Transaction.create({
      userId: req.user._id,
      amount,
      category,
      description,
      date,
      isRecurring,
      recurringId,
    });
    res.status(201).json(transaction);
  } catch (error) {
    next(error);
  }
};

export const updateTransaction = async (req, res, next) => {
  try {
    const transaction = await Transaction.findOneAndUpdate(
      { _id: req.params.id, userId: req.user._id },
      req.body,
      { new: true, runValidators: true }
    );
    if (!transaction) return res.status(404).json({ message: 'Transaction not found' });
    res.json(transaction);
  } catch (error) {
    next(error);
  }
};

export const deleteTransaction = async (req, res, next) => {
  try {
    const transaction = await Transaction.findOneAndDelete({ _id: req.params.id, userId: req.user._id });
    if (!transaction) return res.status(404).json({ message: 'Transaction not found' });
    res.json({ message: 'Transaction deleted' });
  } catch (error) {
    next(error);
  }
};

export const getSpendingSummary = async (req, res, next) => {
  try {
    const { months = 6 } = req.query;
    const startDate = new Date();
    startDate.setMonth(startDate.getMonth() - months);
    const transactions = await Transaction.find({
      userId: req.user._id,
      date: { $gte: startDate },
    });
    
    // Group by month and category
    const monthlyTotals = {};
    const categoryTotals = {};
    transactions.forEach(t => {
      const monthYear = t.date.toISOString().slice(0,7); // YYYY-MM
      monthlyTotals[monthYear] = (monthlyTotals[monthYear] || 0) + t.amount;
      categoryTotals[t.category] = (categoryTotals[t.category] || 0) + t.amount;
    });
    
    res.json({
      monthlyTotals: Object.entries(monthlyTotals).map(([month, total]) => ({ month, total })),
      categoryBreakdown: categoryTotals,
    });
  } catch (error) {
    next(error);
  }
};