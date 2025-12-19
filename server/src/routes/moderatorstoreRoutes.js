import express from 'express';

import { 
  getAllAccessories, 
  createAccessory, 
  updateAccessory, 
  deleteAccessory 
} from "../controllers/adminShpo.js";





import { verifyToken } from '../middleware/verifyToken.js';


const router = express.Router();

// GET /api/moderator/store (Get all items)
router.get('/store', verifyToken, getAllAccessories);

// POST /api/moderator/store (Add new item)
router.post('/store', verifyToken, createAccessory);

// PATCH /api/moderator/store/:id (Edit item)
router.patch('/store/:id', verifyToken, updateAccessory);

// DELETE /api/moderator/store/:id (Remove item)
router.delete('/store/:id', verifyToken, deleteAccessory);

export default router;