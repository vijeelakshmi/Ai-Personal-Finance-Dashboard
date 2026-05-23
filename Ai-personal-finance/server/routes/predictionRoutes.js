import express from 'express';
import { getExpensePredictions } from '../controllers/predictionController.js';
import authMiddleware from '../middleware/authMiddleware.js';

const router = express.Router();

router.use(authMiddleware);
router.get('/expenses', getExpensePredictions);

export default router;