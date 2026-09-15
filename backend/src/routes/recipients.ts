import { Router } from 'express';
import { authenticate, optionalAuthenticate, adminOnly } from '../middleware/auth';
import { getRecipients, getRecipientById, createRecipient, approveRecipient, rejectRecipient } from '../controllers/recipientController';

const router = Router();

router.get  ('/',            authenticate, getRecipients);
router.get  ('/:id',         authenticate, getRecipientById);
router.post ('/',            optionalAuthenticate, createRecipient);
router.patch('/:id/approve', authenticate, adminOnly, approveRecipient);
router.patch('/:id/reject',  authenticate, adminOnly, rejectRecipient);

export default router;
