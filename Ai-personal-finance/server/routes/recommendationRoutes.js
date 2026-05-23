import express from 'express';
import { getRecommendations, dismissRecommendation } from '../controllers/recommendationController.js';
import authMiddleware from '../middleware/authMiddleware.js';

const router = express.Router();

router.use(authMiddleware);
router.get('/', getRecommendations);
router.post('/:id/dismiss', dismissRecommendation);

export default router;