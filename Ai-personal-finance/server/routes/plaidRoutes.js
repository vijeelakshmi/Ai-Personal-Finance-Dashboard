import express from 'express';
import { createLinkToken, exchangePublicToken, syncTransactions } from '../controllers/plaidController.js';
import authMiddleware from '../middleware/authMiddleware.js';

const router = express.Router();

router.use(authMiddleware);
router.post('/create_link_token', createLinkToken);
router.post('/exchange_token', exchangePublicToken);
router.get('/sync_transactions', syncTransactions);

export default router;