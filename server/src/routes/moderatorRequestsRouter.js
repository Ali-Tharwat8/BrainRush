import express from "express";
import { 
  getModeratorRequests, 
  updateRequestStatus 
} from "../controllers/moderatorController.js"; 
import { verifyToken } from '../middleware/verifyToken.js';

const router = express.Router();

// --- ROUTES ---

// 1. GET all requests (Protected)

router.get("/", verifyToken, getModeratorRequests);

// 2. UPDATE request status (Accept/Reject)

router.patch("/:id", verifyToken, updateRequestStatus);

export default router;