import prisma from "../config/prisma.js";
import AppError from "../utils/appError.js";

export const getAdminDashboardStats = async (req, res, next) => {
  try {
    const userRole = req.user.role;

    // Allow Moderator and Admin
    if (userRole !== "ADMIN" && userRole !== "MODERATOR") {
      return next(new AppError("Access denied.", 403));
    }

    // 1. Total Users
    const [users] =
      await prisma.$queryRaw`CALL total_registered_players_proc(NULL)`;
    const [games] =
      await prisma.$queryRaw`CALL games_played_per_category_proc(NULL)`;
    const [avgHung] =
      await prisma.$queryRaw`CALL average_player_score_hungScore_proc(NULL)`;
    const [avgQuestion] =
      await prisma.$queryRaw`CALL average_player_score_questionScore_proc(NULL)`;
    const [activeParties] =
      await prisma.$queryRaw`CALL active_parties_count_proc(NULL)`;
    const [mostExpensive] =
      await prisma.$queryRaw`CALL most_expensive_accessory_price_proc(NULL)`;
    const [revenue] = await prisma.$queryRaw`CALL total_revenue_proc(NULL)`;

    // Helper to prevent BigInt serialization errors
    const parseVal = (val) => (val ? Number(val) : 0);

    res.status(200).json({
      status: "success",
      data: {
        totalUsersNum: users?.total || 0,
        categoryStats: games?.result || {}, // Ensure this is an object, not undefined
        avgHangmanScore: parseVal(avgHung?.avg_hung),
        avgQuizScore: parseVal(avgQuestion?.avg_question),
        activePartiesNum: activeParties?.total || 0,
       
        maxAccessoryPrice: mostExpensive?.max_price || 0,
        totalRevenue: parseVal(revenue?.revenue),
      },
    });
  } catch (error) {
    console.error("🔥 Dashboard Stats Error:", error); // Log internal errors
    next(error);
  }
};
