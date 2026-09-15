import { Router } from 'express';
import { authenticate } from '../middleware/auth';
import { runMatch, getMatchResults } from '../controllers/matchingController';

const router = Router();

router.get('/run',     authenticate, runMatch);
router.get('/results', authenticate, getMatchResults);

export default router;
