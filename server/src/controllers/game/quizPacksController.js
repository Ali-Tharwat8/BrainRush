import prisma from '../../config/prisma.js';
import { z } from "zod";
import { quizPackSchema } from '../../validators/game/quizSchema.js';

export const getQuizPacks = async (req, res, next) => {
  try {
    const currentUserId = req.user?.id; 

    const packs = await prisma.quizPack.findMany({
      where: {
        OR: [
          { publishStatus: { in: ['public', 'official'] } },
          { adderId: currentUserId } // Include my private drafts
        ]
      },
      select: {
        id: true,
        title: true,
        description: true,
        coverUrl: true,
        category: true,
        creationDate: true,
        playCount: true,
        publishStatus: true,
        adderId: true,
        
        // --- FETCH DISPLAY NAME ---
        adder: {
          select: { 
            id: true,
            username: true, 
            userProfile: { 
                select: { 
                    displayName: true, 
                    avatarUrl: true 
                } 
            } 
          }
        },
        _count: { select: { questions: true } }
      },
      orderBy: { creationDate: 'desc' }
    });

    // Grouping Logic (Same as before)
    const grouped = {
      myDrafts: [],
      official: {}, 
      community: {} 
    };

    packs.forEach(pack => {
      // Inject the display name into a top-level property for easier frontend access if needed
      // pack.authorName = pack.adder?.userProfile?.displayName || pack.adder?.username;

      if (pack.adderId === currentUserId && pack.publishStatus === 'private') {
        grouped.myDrafts.push(pack);
      } else {
        const cat = pack.category || 'General';
        const targetGroup = pack.publishStatus === 'official' ? grouped.official : grouped.community;
        if (!targetGroup[cat]) targetGroup[cat] = [];
        targetGroup[cat].push(pack);
      }
    });

    res.status(200).json({ status: 'success', data: grouped });

  } catch (error) {
    next(error);
  }
};


export const createPlayerPack = async (req, res, next) => {
  try {
    const userId = req.user.id;

    // 1. Validate Input
    // If this fails, it throws an error. If it succeeds, it returns only the fields defined in schema.
    const validatedData = quizPackSchema.parse(req.body);
    
    // Debugging: Check if questionsList exists after validation
    console.log("Validated Data:", validatedData); 

    // 2. Destructure inputs (Using names from the schema)
    const { title, description, category, image, questionsList } = validatedData;

    // 3. Create Pack in Database
    const newPack = await prisma.quizPack.create({
      data: {
        title,
        description: description || null,
        
        // Map 'image' -> 'coverUrl'
        coverUrl: image || "https://upload.wikimedia.org/wikipedia/commons/2/2c/Default_pfp.svg",
        
        category: category || 'General', 
        publishStatus: 'private', 
        adderId: userId,          
        
        // Map 'questionsList' -> 'questions' (Database relation)
        questions: {
          create: (questionsList || []).map((q) => ({
            text: q.text || "Untitled Question",
            answer: q.answer
          }))
        }
      }
    });

    res.status(201).json({
      status: 'success',
      message: 'Draft saved successfully.',
      data: { id: newPack.id }
    });

  } catch (error) {
    // Handle Zod Errors
    if (error instanceof z.ZodError) {
      return res.status(400).json({
          status: 'fail',
          message: 'Validation failed',
          errors: error.errors
      });
    }
    console.error("Create Player Pack Error:", error);
    next(error);
  }
};
