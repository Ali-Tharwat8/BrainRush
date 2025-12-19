


import express from 'express';
import { verifyToken } from '../middleware/verifyToken.js';
import { restrictTo } from '../middleware/restrictTo.js'; 
import { 
    reportPlayer, 
    getAllReports, 
    resolveReport 
} from '../controllers/reportController.js';

const router = express.Router();

// 1. All routes require you to be logged in
router.use(verifyToken);

// --- PUBLIC ROUTE (Any logged in user can report) ---
router.post('/create', reportPlayer);


// --- ADMIN ROUTES (Only Admins/Moderators can view & resolve) ---
// Note: restrictTo('ADMIN', 'MODERATOR') ensures normal players can't access these

router.get('/', restrictTo('ADMIN'), getAllReports);

router.post('/:reportId/resolve', restrictTo('ADMIN'), resolveReport);

export default router;