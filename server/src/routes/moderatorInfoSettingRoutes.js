import express from 'express';
import { verifyToken } from '../middleware/verifyToken.js';
import { getModProfile, updateModDisplayName, changePassword } from '../controllers/moderatorController.js';

const router = express.Router();

router.get('/',verifyToken, getModProfile);
router.patch('/name', verifyToken, updateModDisplayName);
router.patch('/password',verifyToken, changePassword);

export default router;