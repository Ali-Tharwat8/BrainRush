import express from 'express';
import { signup, login, logout, getMe, refreshToken, forgotPassword, resetPassword } from '../controllers/authController.js';
import { getProfile,updateProfile,} from '../controllers/playerController.js';
import { getOwnedItems,buyItem} from '../controllers/shopConteoller.js';
import { respondToPackRequest,createPackRequest} from '../controllers/GameController.js';

import { verifyToken } from '../middleware/verifyToken.js';

const router = express.Router();

router.post('/signup', signup);
router.post('/login', login);
router.post('/logout', logout);

router.get('/me', verifyToken, getMe);
router.post('/refresh-token', refreshToken);
router.post('/forgot-password', forgotPassword);

router.patch('/reset-password/:token', resetPassword);




 

 // get owned accessories
 router.get('/ownedAccessory', verifyToken, getOwnedItems);

 



// admin response to request
 router.post('/respond-request', verifyToken, respondToPackRequest);



export default router;