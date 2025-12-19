import prisma from '../config/prisma.js';
import AppError from "../utils/appError.js"; // Adjust path to your error handler
import { updateAchievementSchema,createAchievementSchema } from "../validators/moderatorSchema.js";
import bcrypt from 'bcrypt';
import { quizPackSchema } from "../validators/game/quizSchema.js";

export const getAllAchievements = async (req, res, next) => {
  try {
    // 1. Role Security Check
    // Assuming 'req.user' is populated by your verifyToken middleware
    const userRole = req.user.role;

    if (userRole !== 'ADMIN' && userRole !== 'MODERATOR') {

      return next(new AppError('Access denied. Moderators only.', 403));
    }

    // 2. Fetch All Achievements
    const achievements = await prisma.achievement.findMany({
      orderBy: {
        name: 'asc' // Sort alphabetically by default
      },
      // Optional: Include the adder info if you want to see who created it
      include: {
        adder: {
          select: { username: true }
        }
      }
    });

    // 3. Send Response
    res.status(200).json({
      status: 'success',
      results: achievements.length,
      data: {
        achievements
      }
    });

  } catch (error) {
    next(error);
  }
};







export const updateAchievement = async (req, res) => {
  const { id } = req.params;

  // --- VALIDATION LAYER 1: Authentication ---
  // Ensure the user is logged in (usually handled by middleware, but added here for safety)
  if (!req.user || !req.user.id) {
    return res.status(401).json({ error: "Unauthorized: You must be logged in." });
  }

  // --- VALIDATION LAYER 2: Authorization ---
  // Ensure the user is an ADMIN or MODERATOR (Players shouldn't edit achievements)
  if (req.user.role !== 'ADMIN' && req.user.role !== 'MODERATOR') {
    return res.status(403).json({ error: "Forbidden: You do not have permission to edit achievements." });
  }

  // --- VALIDATION LAYER 3: Input Data ---
  // Validate req.body against the Zod schema
  const validation = updateAchievementSchema.safeParse(req.body);

  if (!validation.success) {
    // Return specific validation errors to the frontend
    return res.status(400).json({ 
      error: "Validation failed", 
      details: validation.error.format() 
    });
  }

  // Get the clean, validated data
  const { name, description, gameType, score, photoUrl } = validation.data;

  try {
    // Prepare the data object. 
    // Because we used Zod .optional(), undefined fields are naturally excluded.
    // We explicitly check photoUrl to ensure we don't accidentally wipe it if null is sent.
    const updateData = {};
    if (name) updateData.name = name;
    if (description) updateData.description = description;
    if (gameType) updateData.gameType = gameType;
    if (score !== undefined) updateData.score = score;
    if (photoUrl) updateData.photoUrl = photoUrl;

    // Check if there is actually data to update
    if (Object.keys(updateData).length === 0) {
      return res.status(400).json({ message: "No valid data provided for update" });
    }

    // --- DATABASE ACTION ---
    const updatedAchievement = await prisma.achievement.update({
      where: { id: id },
      data: updateData,
    });

    return res.status(200).json({
      message: "Achievement updated successfully",
      data: updatedAchievement
    });

  } catch (error) {
    // 1. Record not found
    if (error.code === 'P2025') {
      return res.status(404).json({ error: "Achievement ID not found" });
    }
    // 2. Name conflict (Unique constraint)
    if (error.code === 'P2002') {
      return res.status(409).json({ error: "An achievement with this name already exists" });
    }
    
    console.error("Update Error:", error);
    return res.status(500).json({ error: "Internal Server Error" });
  }
};








export const createAchievement = async (req, res) => {
  // --- SECURITY: Auth & Role Check ---
  if (!req.user || !req.user.id) {
    return res.status(401).json({ error: "Unauthorized: Please log in." });
  }

  if (req.user.role !== 'ADMIN' && req.user.role !== 'MODERATOR') {
    return res.status(403).json({ error: "Forbidden: Only admins can create achievements." });
  }

  // --- VALIDATION: Zod ---
  const validation = createAchievementSchema.safeParse(req.body);

  if (!validation.success) {
    return res.status(400).json({ 
      error: "Validation Failed", 
      details: validation.error.format() 
    });
  }

  const { name, description, gameType, score, photoUrl } = validation.data;

  try {
    // 1. Create the Achievement
    const newAchievement = await prisma.achievement.create({
      data: {
        name,
        description,
        gameType,
        score,
        photoUrl,
        adderId: req.user.id
      }
    });

    // 2. 🟢 NEW: Backfill/Retroactive Award
    // Give this badge immediately to everyone who ALREADY has the score.
    await prisma.$executeRaw`CALL award_new_achievement_retroactively(${newAchievement.id})`;

    return res.status(201).json({
      message: "Achievement created and awarded to qualified players!",
      data: newAchievement
    });

  } catch (error) {
    // Handle Unique Constraint (Name must be unique)
    if (error.code === 'P2002') {
      return res.status(409).json({ 
        error: "An achievement with this name already exists." 
      });
    }

    console.error("Create Error:", error);
    return res.status(500).json({ error: "Internal Server Error" });
  }
};

export const deleteAchievement = async (req, res) => {
  const { id } = req.params;

  // --- SECURITY: Role Check ---
  // Ensure the user is logged in (req.user check is usually done by protect middleware)
  if (!req.user) {
    return res.status(401).json({ error: "Unauthorized" });
  }

  // Only ADMIN or MODERATOR can delete
  if (req.user.role !== 'ADMIN' && req.user.role !== 'MODERATOR') {
    return res.status(403).json({ error: "Forbidden: You do not have permission to delete achievements." });
  }

  try {
    // --- DATABASE: Delete Record ---
    await prisma.achievement.delete({
      where: { 
        id: id 
      },
    });

    return res.status(200).json({
      message: "Achievement deleted successfully"
    });

  } catch (error) {
    // Handle "Record not found" error from Prisma
    if (error.code === 'P2025') {
      return res.status(404).json({ error: "Achievement not found or already deleted." });
    }

    console.error("Delete Error:", error);
    return res.status(500).json({ error: "Internal Server Error" });
  }
};















// --- MIDDLEWARE HELPER (Optional if not using separate middleware) ---
const checkModPermissions = (user) => {
  if (!user) {
    throw new Error("UNAUTHORIZED: You must be logged in.");
  }
  if (user.role !== "MODERATOR" && user.role !== "ADMIN") {
    throw new Error("FORBIDDEN: Access restricted to Moderators or Admins.");
  }
};






export const getModeratorRequests = async (req, res) => {
  console.log("1. Starting getModeratorRequests..."); // Debug log

  try {
    // 1. QUERY DB
    const requests = await prisma.request.findMany({
      orderBy: { creationDate: 'desc' },
      // Optional: Limit results to prevent crashing if you have thousands of requests
      // take: 50, 
      include: {
        sender: {
          select: {
            // ID is useful for debugging even if not sent to frontend
            id: true, 
            userProfile: { select: { displayName: true, avatarUrl: true } }
          }
        },
        quizPack: {
          include: {
            questions: true 
          }
        }
      }
    });

    console.log(`2. DB Query complete. Found ${requests.length} requests.`); // Debug log

    // 2. FORMATTING (Now with Safe Navigation)
    const formattedRequests = requests.map(req => {
      // safe access helper
      const senderProfile = req.sender?.userProfile;
      const pack = req.quizPack;

      return {
        id: req.id,
        // Use ?. to prevent crash if sender is null
        user: senderProfile?.displayName || "Unknown User", 
        creatorAvatar: senderProfile?.avatarUrl || "",
        
        // Use ?. to prevent crash if quizPack is null (e.g., deleted pack)
        title: pack?.title || "Untitled/Deleted Pack",
        description: pack?.description || "No description",
        image: pack?.coverUrl || "",
        date: req.creationDate ? req.creationDate.toISOString().split('T')[0] : new Date().toISOString().split('T')[0],
        
        status: req.status, 
        
        rating: pack?.rating || 0,
        plays: pack?.plays || 0,

        // Check if pack AND pack.questions exist before mapping
        questionsList: (pack?.questions || []).map(q => ({
          id: q.id,
          text: q.text,
          image: q.questionImageUrl || "",
          answer: q.answer
        }))
      };
    });

    console.log("3. Formatting complete. Sending response."); // Debug log

    res.status(200).json(formattedRequests);

  } catch (error) {
    console.error("CRITICAL ERROR in getModeratorRequests:", error);
    // Ensure we send a response so the client stops loading
    return res.status(500).json({ 
      message: "Internal Server Error", 
      error: error.message 
    });
  }
};

export const updateRequestStatus = async (req, res) => {
  const { id } = req.params;
  const { status } = req.body;

  try {
    // 1. SECURITY: Check Permissions
    try {
        checkModPermissions(req.user);
    } catch (err) {
        const statusCode = err.message.includes("UNAUTHORIZED") ? 401 : 403;
        return res.status(statusCode).json({ message: err.message });
    }

    // 2. INPUT VALIDATION
    if (!id) {
        return res.status(400).json({ message: "Request ID is required." });
    }
    if (!['Accepted', 'Rejected'].includes(status)) {
      return res.status(400).json({ message: "Invalid status. Must be 'Accepted' or 'Rejected'." });
    }

    const prismaStatus = status.toLowerCase(); // 'accepted' or 'rejected'

    // 3. TRANSACTION (Atomic Logic)
    await prisma.$transaction(async (tx) => {
      
      // A. Fetch existing request first
      const request = await tx.request.findUnique({ 
          where: { id },
          include: { quizPack: true } // Include pack to get title for notification
      });

      // B. LOGIC CHECK: Does it exist?
      if (!request) {
          throw new Error("NOT_FOUND");
      }

      // C. LOGIC CHECK: Is it already processed?
      // Prevent moderators from changing a decision made by someone else (or themselves)
      if (request.status !== 'pending') {
          throw new Error("ALREADY_PROCESSED");
      }

      // D. Update Request Status
      await tx.request.update({
        where: { id },
        data: { status: prismaStatus }
      });

      // E. If Accepted, Publish the Pack
      if (prismaStatus === 'accepted') {
        await tx.quizPack.update({
          where: { id: request.quizPackId },
          data: { publishStatus: 'public' }
        });
      }

      // F. Send Notification
      // We check if the sender still exists (optional safety) before sending, 
      // but Prisma usually handles relation checks.
      await tx.notification.create({
        data: {
          type: 'RequestResponse',
          status: 'pending',
          content: `Your request for pack "${request.quizPack.title}" was ${prismaStatus}.`,
          targetId: request.senderId,
          causerId: req.user.id, 
          requestId: request.id
        }
      });
    });

    // 4. SUCCESS RESPONSE
    res.status(200).json({ message: `Request ${status} successfully` });

  } catch (error) {
    console.error("Update Request Error:", error);

    // 5. SPECIFIC ERROR HANDLING
    if (error.message === "NOT_FOUND") {
        return res.status(404).json({ message: "Request not found." });
    }
    if (error.message === "ALREADY_PROCESSED") {
        return res.status(409).json({ message: "This request has already been processed." });
    }

    res.status(500).json({ message: "Failed to update request." });
  }
};

















// word part
import { wordBankSchema } from "../validators/wordBankSchema.js"; 

export const getWords = async (req, res) => {
  try {
    // 1. SECURITY
    try {
        checkModPermissions(req.user);
    } catch (err) {
        return res.status(403).json({ message: "Access Denied" });
    }

    const { search } = req.query;
    const whereClause = {};
    
    // 2. SEARCH FILTER
    if (search && typeof search === 'string') {
      whereClause.text = { contains: search.toUpperCase() };
    }

    // 3. FETCH
    const words = await prisma.word.findMany({
      where: whereClause,
      orderBy: { text: 'asc' },
      include: {
        addedBy: { 
          select: { 
            username: true,
            // --- NEW: Include Profile to get Display Name ---
            userProfile: {
              select: { displayName: true }
            }
          } 
        }
      }
    });

    // 4. FORMATTING
    const formattedWords = words.map(w => ({
      id: w.id,
      word: w.text,
      // --- NEW LOGIC: DisplayName -> Username -> System ---
      addedBy: {
        username: w.addedBy?.username,
        // Send the full object or formatted string. 
        // Best practice is to send the structure so frontend decides:
        displayName: w.addedBy?.userProfile?.displayName || w.addedBy?.username || "System"
      },
      createdAt: w.createdAt
    }));

    res.status(200).json(formattedWords);
  } catch (error) {
    console.error("Get Words Error:", error);
    res.status(500).json({ message: "Failed to fetch words" });
  }
};

export const addWord = async (req, res) => {
  try {
    checkModPermissions(req.user);

    // ZOD VALIDATION (Checks length > 2 and uppercase)
    const validatedData = wordBankSchema.parse(req.body);

    // DUPLICATE CHECK
    const existing = await prisma.word.findUnique({ 
        where: { text: validatedData.word } 
    });
    
    if (existing) {
      return res.status(409).json({ message: `The word "${validatedData.word}" already exists.` });
    }

    // CREATE (Only text and addedById)
    const newWord = await prisma.word.create({
      data: {
        text: validatedData.word,
        addedById: req.user.id
      }
    });

    res.status(201).json(newWord);

  } catch (error) {
    if (error.name === "ZodError") {
        return res.status(400).json({ message: error.errors[0].message });
    }
    if (error.message === "FORBIDDEN") {
        return res.status(403).json({ message: "Access Denied" });
    }
    
    console.error("Add Word Error:", error);
    res.status(500).json({ message: "Failed to add word" });
  }
};

// --- 3. EDIT WORD ---
export const editWord = async (req, res) => {
  try {
    checkModPermissions(req.user);
    const { id } = req.params;

    // VALIDATION
    const validatedData = wordBankSchema.parse(req.body);

    // CHECK DUPLICATE (if changing text)
    const existing = await prisma.word.findUnique({ 
        where: { text: validatedData.word } 
    });

    // If word exists and it's NOT the one we are currently editing
    if (existing && existing.id !== id) {
         return res.status(409).json({ message: `The word "${validatedData.word}" is already in the bank.` });
    }

    const updated = await prisma.word.update({
      where: { id },
      data: {
        text: validatedData.word
      }
    });

    res.status(200).json(updated);

  } catch (error) {
    if (error.name === "ZodError") {
        return res.status(400).json({ message: error.errors[0].message });
    }
    if (error.code === 'P2025') {
        return res.status(404).json({ message: "Word not found" });
    }
    res.status(500).json({ message: "Failed to update word" });
  }
};

// --- 4. DELETE WORD ---
export const deleteWord = async (req, res) => {
  try {
    checkModPermissions(req.user);
    const { id } = req.params;

    await prisma.word.delete({ 
        where: { id } 
    });

    res.status(200).json({ message: "Word deleted successfully" });

  } catch (error) {
    if (error.code === 'P2025') {
        return res.status(404).json({ message: "Word not found (already deleted?)" });
    }
    res.status(500).json({ message: "Failed to delete word" });
  }
};


export const getDashboardStats = async (req, res) => {
  try {
    checkModPermissions(req.user);

    // 1. Run all count queries in parallel for speed
    const [pendingRequestsCount, shopPackagesCount, achievementsCount, totalWordsCount] = await Promise.all([
      prisma.request.count({ where: { status: 'pending' } }),
      prisma.accessory.count(), // or filter by active if you have a status field
      prisma.achievement.count(),
      prisma.Word.count()
    ]);

    // 2. Fetch Recent Pending Requests with User Details
    const recentRequests = await prisma.request.findMany({
      where: { status: 'pending' },
      take: 5, // Limit to 5 for the dashboard widget
      orderBy: { creationDate: 'desc' },
      include: {
        quizPack: {
          select: { title: true }
        },
        sender: {
          select: {
            username: true,
            userProfile: {
              select: { avatarUrl: true }
            },
            // Fetch Equipped Accessory details for the custom frame/font
            equippedAccessory: {
              select: {
                framePhoto: true,
                fontColor: true,
                fontType: true
              }
            }
          }
        }
      }
    });

    // 3. Format the Request Data for Frontend
    const formattedRequests = recentRequests.map(req => ({
      id: req.id,
      gameTitle: req.quizPack.title,
      createdBy: req.sender.username,
      avatar: req.sender.userProfile?.avatarUrl || "https://upload.wikimedia.org/wikipedia/commons/2/2c/Default_pfp.svg",
      createdAt: req.creationDate,
      // Custom Accessory Data
      frameUrl: req.sender.equippedAccessory?.framePhoto || null,
      fontColor: req.sender.equippedAccessory?.fontColor || "#FFFFFF",
      fontType: req.sender.equippedAccessory?.fontType || "sans-serif"
    }));

    res.status(200).json({
      stats: {
        pendingRequestsNum: pendingRequestsCount,
        shopPackagesNum: shopPackagesCount,
        achievementsNum: achievementsCount,
        totalWordsNum: totalWordsCount
      },
      recentRequests: formattedRequests
    });

  } catch (error) {
    console.error("Dashboard Stats Error:", error);
    res.status(500).json({ message: "Failed to load dashboard data" });
  }
};





// 1. GET ALL QUIZZES (Include Category)
export const getQuizzes = async (req, res) => {
  try {
    const { type, search } = req.query; 
    const whereClause = {};

    if (type === 'official') {
        whereClause.request = null; 
    } else if (type === 'public') {
        whereClause.request = { isNot: null };
    }

    if (search) {
      whereClause.OR = [
        { title: { contains: search, mode: 'insensitive' } },
        { adder: { username: { contains: search, mode: 'insensitive' } } }
      ];
    }

    const quizzes = await prisma.quizPack.findMany({
      where: whereClause,
      include: {
        adder: { 
            select: { 
                username: true, 
                userProfile: { select: { avatarUrl: true } } 
            } 
        },
        request: { select: { status: true } },
        _count: { select: { questions: true } } 
      },
      orderBy: { creationDate: 'desc' }
    });

    const formattedQuizzes = quizzes.map(q => {
        let displayStatus = "Active";
        if (q.request) {
            displayStatus = q.request.status.charAt(0).toUpperCase() + q.request.status.slice(1);
            if (displayStatus === 'Pending') displayStatus = 'Pending Review';
        }

        return {
            id: q.id,
            title: q.title,
            category: q.category, // ADDED THIS
            description: q.description,
            image: q.coverUrl, 
            status: displayStatus,
            author: q.adder?.username || "Unknown",
            questions: q._count.questions,
            createdAt: q.creationDate
        };
    });

    res.status(200).json(formattedQuizzes);
  } catch (error) {
    console.error("Get Quizzes Error:", error);
    res.status(500).json({ message: "Failed to fetch quizzes" });
  }
};

// 2. GET SINGLE QUIZ (Include Category)
export const getQuizById = async (req, res) => {
  try {
    const { id } = req.params;
    const quiz = await prisma.quizPack.findUnique({
      where: { id },
      include: {
        questions: true, 
        adder: { select: { username: true } },
        request: { select: { status: true } }
      }
    });

    if (!quiz) return res.status(404).json({ message: "Quiz pack not found" });

    

    const formattedQuiz = {
      id: quiz.id,
      title: quiz.title,
      category: quiz.category, // ADDED THIS
      description: quiz.description,
      image: quiz.coverUrl,
      status: "Active", // Simplified for brevity
      author: quiz.adder?.username || "Unknown",
      questionsList: quiz.questions.map(q => ({
        id: q.id,
        text: q.text,
        answer: q.answer,
        image: q.questionImageUrl 
      }))
    };

    res.status(200).json(formattedQuiz);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch details" });
  }
};

// 3. CREATE OFFICIAL PACK (Handle Category)
export const createQuizPack = async (req, res) => {
  try {
    const validCreate = quizPackSchema.parse(req.body);

    const newPack = await prisma.quizPack.create({
      data: {
        title: validCreate.title,
        description: validCreate.description,
        coverUrl: validCreate.image, // Pack Cover (Still exists)
        category: validCreate.category,
        adderId: req.user.id,
        publishStatus: "official",
        questions: {
          create: validCreate.questionsList.map((q) => ({
            text: q.text,
            answer: q.answer || "."
            // REMOVED: questionImageUrl
          })),
        },
      },
    });

    res.status(201).json(newPack);
  } catch (error) {
    if (error.name === "ZodError") return res.status(400).json({ message: error.errors[0].message });
    console.log(error);
    res.status(500).json({ message: "Failed to create quiz pack" });
  }
};

// UPDATE PACK
export const updateQuizPack = async (req, res) => {
  try {
    const { id } = req.params;
    const validUpdate = quizPackSchema.partial().parse(req.body);

    const updateData = {};
    if (validUpdate.title) updateData.title = validUpdate.title;
    if (validUpdate.description) updateData.description = validUpdate.description;
    if (validUpdate.category) updateData.category = validUpdate.category;
    if (validUpdate.image) updateData.coverUrl = validUpdate.image;

    await prisma.quizPack.update({
      where: { id },
      data: updateData,
    });

    // Update Questions
    if (validUpdate.questionsList && validUpdate.questionsList.length > 0) {
      await prisma.quizQuestion.deleteMany({ where: { packId: id } });
      
      await prisma.quizQuestion.createMany({
        data: validUpdate.questionsList.map((q) => ({
          packId: id,
          text: q.text,
          answer: q.answer || "."
          // REMOVED: questionImageUrl
        })),
      });
    }

    res.status(200).json({ message: "Updated successfully" });
  } catch (error) {
    res.status(500).json({ message: "Failed to update pack" });
  }
};



// 5. DELETE PACK (Remains same)
export const deleteQuizPack = async (req, res) => {
    try {
      const { id } = req.params;

      // 1. Manually delete relations first to avoid Foreign Key errors
      // (In case your Schema is missing onDelete: Cascade)
      await prisma.request.deleteMany({ where: { quizPackId: id } });
      await prisma.party.deleteMany({ where: { quizPackId: id } });
      await prisma.quizQuestion.deleteMany({ where: { packId: id } });

      // 2. Now delete the pack
      await prisma.quizPack.delete({ where: { id } });
      
      res.status(200).json({ message: "Pack deleted successfully" });
    } catch (error) {
      console.error("Delete Error:", error);
      res.status(500).json({ message: "Failed to delete pack. It might be in use." });
    }
};

// 6. REVIEW REQUEST (Remains same)
export const reviewQuizSubmission = async (req, res) => {
    try {
        const { id } = req.params;
        const { decision } = req.body; 

        const statusMap = { 'Accepted': 'accepted', 'Rejected': 'rejected' };
        if (!statusMap[decision]) return res.status(400).json({ message: "Invalid decision" });

        await prisma.request.update({
            where: { quizPackId: id },
            data: { status: statusMap[decision] }
        });

        if (decision === 'Accepted') {
            await prisma.quizPack.update({
                where: { id },
                data: { publishStatus: 'public' }
            });
        }
        res.status(200).json({ message: `Pack ${decision}` });
    } catch (error) {
        res.status(500).json({ message: "Failed to review submission" });
    }
}
























import { updateProfileSchema, changePasswordSchema } from "../validators/modSettingsSchema.js";

// 1. GET SETTINGS (Fetch Mod Profile)
export const getModProfile = async (req, res, next) => {
  try {
    // 1. Role Security Check
    const permissionError = checkModPermissions(req.user, next);
    if (permissionError) return permissionError;

    // 2. Fetch User
    const user = await prisma.user.findUnique({
      where: { id: req.user.id },
      include: { userProfile: true }
    });

    if (!user) {
      return next(new AppError('User not found', 404));
    }

    // 3. Send Response
    res.status(200).json({
      status: 'success',
      data: {
        username: user.username,
        email: user.email,
        role: user.role,
        displayName: user.userProfile?.displayName || user.username
      }
    });

  } catch (error) {
    next(error);
  }
};

// 2. UPDATE DISPLAY NAME
export const updateModDisplayName = async (req, res, next) => {
  try {
    // 1. Role Security Check
    const permissionError = checkModPermissions(req.user, next);
    if (permissionError) return permissionError;

    // 2. Validate Input
    const parseResult = updateProfileSchema.safeParse(req.body);
    if (!parseResult.success) {
        return next(new AppError(parseResult.error.errors[0].message, 400));
    }
    const { displayName } = parseResult.data;

    // 3. Update Database
    await prisma.userProfile.upsert({
      where: { userId: req.user.id },
      update: { displayName },
      create: { 
        userId: req.user.id,
        displayName 
      }
    });

    // 4. Send Response
    res.status(200).json({
      status: 'success',
      message: "Display name updated successfully"
    });

  } catch (error) {
    next(error);
  }
};




// 3. CHANGE PASSWORD
export const changePassword = async (req, res, next) => {
  try {
    // 1. Validate Input
    const parseResult = changePasswordSchema.safeParse(req.body);
   if (!parseResult.success) {
        // We access .issues because sometimes .errors is not available directly
        // dependent on the Zod version or environment
        const errorMessage = parseResult.error.issues[0].message; 
        return next(new AppError(errorMessage, 400));
    }
    const { currentPassword, newPassword } = parseResult.data;

    // 2. Fetch User
    // FIX: Explicitly select the password, because standard queries often hide it
    const user = await prisma.user.findUnique({ 
        where: { id: req.user.id },
        select: {
    id: true,
    password: true, // <--- We strictly need this
    // email: true, // add other fields if you need them later
  }
        
    });

    if (!user) {
        return next(new AppError('User not found', 404));
    }

    // 3. Verify Old Password (CORRECT WAY)
    // - Input: Plain text (e.g., "123456")
    // - DB: Hashed text (e.g., "$2b$10$eIMi...")
    // bcrypt.compare handles the hashing logic for you.
    const isMatch = await bcrypt.compare(currentPassword, user.password);
    
    if (!isMatch) {
        return next(new AppError('Incorrect current password', 400));
    }

    // 4. Hash New Password
    // Now we hash the NEW password to save it
    const hashedPassword = await bcrypt.hash(newPassword, 10);

    // 5. Update Database
    await prisma.user.update({
      where: { id: req.user.id },
      data: { password: hashedPassword }
    });

    // 6. Send Response
    res.status(200).json({
      status: 'success',
      message: "Password changed successfully"
    });

  } catch (error) {
    next(error);
  }
};