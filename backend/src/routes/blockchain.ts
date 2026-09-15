import { Router } from 'express';
import { authenticate } from '../middleware/auth';
import { getTransactions, getTransactionByHash, getBlockchainStats } from '../controllers/blockchainController';

const router = Router();

router.get('/transactions',         authenticate, getTransactions);
router.get('/transactions/:txHash', authenticate, getTransactionByHash);
router.get('/stats',                authenticate, getBlockchainStats);

export default router;
