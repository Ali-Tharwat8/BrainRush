import express from 'express';
import { verifyToken } from '../middleware/verifyToken.js';
import { restrictTo } from '../middleware/restrictTo.js'; // Assuming you have this
import { 
    getAdminUsers, 
    createAdminUser, 
    deleteAdminUser 
} from '../controllers/admin/userController.js';

const router = express.Router();

// Apply global protection
router.use(verifyToken);
router.use(restrictTo('ADMIN')); // Only Admins can access

router.get('/users', getAdminUsers);
router.post('/users/create', createAdminUser);
router.delete('/users/:id', deleteAdminUser);

export default router;