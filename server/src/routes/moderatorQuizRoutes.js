import express from "express";
import { 
 getQuizzes, 
  getQuizById, 
 createQuizPack, 
  updateQuizPack, 
  deleteQuizPack, 
   reviewQuizSubmission
} from "../controllers/moderatorController.js";
import { verifyToken } from '../middleware/verifyToken.js';

const router = express.Router();

// Base Path: /api/moderator/quizzes

router.get("/", verifyToken, getQuizzes);          // Get list (official/public)
router.get("/:id", verifyToken, getQuizById);      // Get details
router.post("/", verifyToken, createQuizPack); // CREATE
router.patch("/:id", verifyToken, updateQuizPack); // UPDATE (Edit)
router.delete("/:id", verifyToken, deleteQuizPack); // Delete
router.patch("/:id/review", verifyToken, reviewQuizSubmission); // Approve/Reject

export default router;