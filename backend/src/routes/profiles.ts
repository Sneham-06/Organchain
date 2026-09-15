import { Router } from 'express';
import { authenticate } from '../middleware/auth';
import { getMyProfile, updateMyProfile, getRegisteredHospitals } from '../controllers/profileController';

const router = Router();

router.get  ('/hospitals', getRegisteredHospitals);
router.get  ('/me', authenticate, getMyProfile);
router.patch('/me', authenticate, updateMyProfile);

export default router;
