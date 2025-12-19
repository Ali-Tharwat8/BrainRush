import express from 'express';
import { verifyToken } from '../middleware/verifyToken.js';
import { getAllAchievements ,updateAchievement,createAchievement,deleteAchievement,getDashboardStats} from '../controllers/moderatorController.js';

const router = express.Router();

// Protect all routes below this line


// GET /api/moderator/achievements
router.get('/achievements',verifyToken, getAllAchievements);

// edit
router.patch('/achievements/:id', verifyToken,updateAchievement);
//add
router.post('/achievements', verifyToken, createAchievement);

//delete
router.delete('/achievements/:id', verifyToken, deleteAchievement);

router.get("/dashboard", verifyToken, getDashboardStats);

export default router;