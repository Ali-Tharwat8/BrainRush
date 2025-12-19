import express from 'express';
import { getProfile,updateProfile,equipAccessory} from '../controllers/playerController.js';

import { verifyToken } from '../middleware/verifyToken.js';
import { createPackRequest} from '../controllers/GameController.js';

const router = express.Router();

// this is valid to all profile he don't have to be your friend to see profile
//  router.get('/', verifyToken, getProfile);        // Matches /api/profile
router.get('/:userId', verifyToken, getProfile);

// 2. My Profile (No ID)
router.get('/', verifyToken, getProfile);
// router.get('/:userId', verifyToken, getProfile); // Matches /api/profile/123

// edit profile
 router.patch('/', verifyToken, updateProfile);

router.post('/requests', verifyToken, createPackRequest);

// --- SHOP / ACCESSORY ROUTES ---
router.post('/equip', verifyToken, equipAccessory); // New Route

 export default router;