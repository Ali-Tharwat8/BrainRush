import { Router } from "express";
import authRoutes from "./authRoutes.js";
import partyRoutes from "./partyRoutes.js";

const router = Router();

// Mount the children routes
router.use("/auth", authRoutes);
router.use("/party", partyRoutes);

export default router;