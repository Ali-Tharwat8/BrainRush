import express from "express";
import { 
  getWords, 
  addWord, 
  editWord, 
  deleteWord 
} from "../../controllers/moderatorController.js";
import { verifyToken } from '../../middleware/verifyToken.js';

const router = express.Router();

// --- ROUTES ---

// 1. GET all words (Protected)
// Endpoint: /api/moderator/words
router.get("/", verifyToken, getWords);

// 2. ADD a new word
// Endpoint: /api/moderator/words
router.post("/", verifyToken, addWord);

// 3. EDIT an existing word (Difficulty or spelling)
// Endpoint: /api/moderator/words/:id
router.patch("/:id", verifyToken, editWord);

// 4. DELETE a word
// Endpoint: /api/moderator/words/:id
router.delete("/:id", verifyToken, deleteWord);

export default router;