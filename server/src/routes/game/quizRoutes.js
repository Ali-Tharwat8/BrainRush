import express from 'express';
import { getQuizPacks, createPlayerPack } from '#src/controllers/game/quizPacksController.js';
import { verifyToken } from '#src/middleware/verifyToken.js';

const router = express.Router();

// GET /api/quiz/packs
router.get('/packs', verifyToken, getQuizPacks);
router.post('/createQuizPack', verifyToken, createPlayerPack);
 
export default router;