import prisma from '../config/prisma.js';
import AppError from "../utils/appError.js";

// Helper to handle BigInt serialization for JSON
const safeJson = (data) => JSON.parse(JSON.stringify(data, (key, value) =>
  typeof value === 'bigint' ? value.toString() : value
));

export const getBoards = async (req, res, next) => {
  try {
    console.log("USER ROLE:", req.user.role);
    const userRole = req.user.role;

    
    const allowedRoles = ["ADMIN", "MODERATOR", "PLAYER"];
    
    if (!allowedRoles.includes(userRole)) {
      return next(new AppError("Access denied.", 403));
    }

    // We use a transaction so the cursor remains open between the CALL and the FETCH
    const results = await prisma.$transaction(async (tx) => {
      
      // 1. Leaderboard
      await tx.$executeRaw`CALL champions_leaderboard_proc('cursor_leaderboard')`;
      const leaderboard = await tx.$queryRaw`FETCH ALL FROM "cursor_leaderboard"`;

      // 2. Accessory Popularity
      await tx.$executeRaw`CALL accessory_popularity_proc('cursor_accessory')`;
      const accessoryPopularity = await tx.$queryRaw`FETCH ALL FROM "cursor_accessory"`;

      // 3. Quiz Pack Popularity
      await tx.$executeRaw`CALL quiz_pack_popularity_proc('cursor_quizpack')`;
      const quizPackPopularity = await tx.$queryRaw`FETCH ALL FROM "cursor_quizpack"`;

      return { leaderboard, accessoryPopularity, quizPackPopularity };
    });

    res.status(200).json({
      status: "success",
      results: results.leaderboard.length,
      data: safeJson(results)
    });

  } catch (error) {
    next(error);
  }
};