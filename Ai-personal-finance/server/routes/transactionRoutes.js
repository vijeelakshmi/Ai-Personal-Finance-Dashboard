import express from 'express';
import {
  getTransactions,
  addTransaction,
  updateTransaction,
  deleteTransaction,
  getSpendingSummary,
} from '../controllers/transactionController.js';
import authMiddleware from '../middleware/authMiddleware.js';

const router = express.Router();

router.use(authMiddleware); // protect all routes below

router.route('/').get(getTransactions).post(addTransaction);
router.route('/summary').get(getSpendingSummary);
router.route('/:id').put(updateTransaction).delete(deleteTransaction);

export default router;