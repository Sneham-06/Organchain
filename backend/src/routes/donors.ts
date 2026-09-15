import { Router } from 'express';
import { authenticate, optionalAuthenticate, adminOnly } from '../middleware/auth';
import { getDonors, getDonorById, createDonor, approveDonor, rejectDonor } from '../controllers/donorController';

const router = Router();

router.get  ('/',            authenticate, getDonors);
router.get  ('/:id',         authenticate, getDonorById);
router.post ('/',            optionalAuthenticate, createDonor);
router.patch('/:id/approve', authenticate, adminOnly, approveDonor);
router.patch('/:id/reject',  authenticate, adminOnly, rejectDonor);

export default router;
