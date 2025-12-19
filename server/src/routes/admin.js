import express from "express";
import { getAdminDashboardStats } from "../controllers/adminStats.js";
import { getBoards } from "../controllers/adminReports.js";
import {verifyToken} from "../middleware/verifyToken.js";

const router = express.Router();

// GET /api/admin/dashboard-stats
router.get("/dashboard-stats", verifyToken, getAdminDashboardStats);

router.get("/reports/boards", verifyToken, getBoards);

export default router;
