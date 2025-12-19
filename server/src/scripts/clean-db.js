import prisma from '../config/prisma.js';
import dotenv from 'dotenv';

// Load environment variables
dotenv.config();

const cleanDb = async () => {
  console.log("⚠️  Starting Database Cleanup...");

  try {
    // ============================================================
    // PART 1: NOTIFICATIONS & LOGS
    // (Safe to delete first, depends on almost everything)
    // ============================================================
    const deletedNotifications = await prisma.notification.deleteMany();
    console.log(`🗑️  Deleted ${deletedNotifications.count} Notifications.`);


    // ============================================================
    // PART 2: SOCIAL INTERACTIONS
    // (Messages, Reports, Friend Requests)
    // ============================================================
    const deletedMessages = await prisma.privateMessage.deleteMany();
    console.log(`🗑️  Deleted ${deletedMessages.count} Private Messages.`);

    const deletedReports = await prisma.report.deleteMany();
    console.log(`🗑️  Deleted ${deletedReports.count} Reports.`);

    // Requests often link to QuizPacks, so delete them before Packs
    const deletedRequests = await prisma.request.deleteMany();
    console.log(`🗑️  Deleted ${deletedRequests.count} Requests.`);


    // ============================================================
    // PART 3: LIVE GAMEPLAY (Parties)
    // ============================================================
    // Must delete Participants before the Party itself
    const deletedParticipants = await prisma.partyParticipant.deleteMany();
    console.log(`🗑️  Deleted ${deletedParticipants.count} Party Participants.`);

    const deletedParties = await prisma.party.deleteMany();
    console.log(`🗑️  Deleted ${deletedParties.count} Parties.`);


    // ============================================================
    // PART 4: GAME CONTENT (Quizzes & Words)
    // ============================================================
    // Must delete Questions before the Pack
    const deletedQuestions = await prisma.quizQuestion.deleteMany();
    console.log(`🗑️  Deleted ${deletedQuestions.count} Quiz Questions.`);

    const deletedPacks = await prisma.quizPack.deleteMany();
    console.log(`🗑️  Deleted ${deletedPacks.count} Quiz Packs.`);

    // 👇 ADDED THIS: Clean the Hangman Word Bank
    const deletedWords = await prisma.word.deleteMany();
    console.log(`🗑️  Deleted ${deletedWords.count} Words from Bank.`);


    // ============================================================
    // PART 5: ASSETS & ECONOMY
    // (Accessories, Achievements)
    // ============================================================
    const deletedAccessories = await prisma.accessory.deleteMany();
    console.log(`🗑️  Deleted ${deletedAccessories.count} Accessories.`);

    const deletedAchievements = await prisma.achievement.deleteMany();
    console.log(`🗑️  Deleted ${deletedAchievements.count} Achievements.`);


    // ============================================================
    // PART 6: USER SESSION DATA
    // ============================================================
    const deletedRefreshTokens = await prisma.refreshToken.deleteMany();
    console.log(`🗑️  Deleted ${deletedRefreshTokens.count} Refresh Tokens.`);

    const deletedProfiles = await prisma.userProfile.deleteMany();
    console.log(`🗑️  Deleted ${deletedProfiles.count} User Profiles.`);


    // ============================================================
    // PART 7: THE ROOT (Users)
    // (Delete this last because everything else depends on it)
    // ============================================================
    const deletedUsers = await prisma.user.deleteMany();
    console.log(`🗑️  Deleted ${deletedUsers.count} Users.`);


    console.log("\n✅ Database is now 100% clean and empty.");
    
  } catch (error) {
    console.error("❌ Error cleaning database:", error);
  } finally {
    await prisma.$disconnect();
  }
};

cleanDb();