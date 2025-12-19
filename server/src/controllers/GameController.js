import bcrypt from 'bcrypt';
import crypto from 'crypto';
import jwt from 'jsonwebtoken';

import prisma from '../config/prisma.js';
import { generateAccessAndRefreshTokens } from '../utils/auth/generateToken.js';
import AppError from '../utils/appError.js';

const cookieOptions = {
  httpOnly: true, // Prevents JS on client from reading the cookie (Security against XSS)
  secure: process.env.NODE_ENV === 'production', // Only send over HTTPS in production
  sameSite: 'strict', // Protects against CSRF
  maxAge: 15 * 60 * 1000 // 15 minutes (Matches Access Token expiry)
};

import { respondToPackRequestSchema,requestSchema } from '../validators/quiz_pack_request.js';
import {quizPackSchema  } from '../validators/game/quizSchema.js';








export const respondToPackRequest = async (req, res, next) => {
  try {
    // 1. Role Check (Security Guard)
    // Since 'verifyToken' already attached the user to req.user, we just check the role.
    const currentUserRole = req.user.role; // "ADMIN", "MODERATOR", or "PLAYER"

    if (currentUserRole !== 'ADMIN' && currentUserRole !== 'MODERATOR') {
      return next(new AppError('Access denied. Admins or Moderators only.', 403));
    }

    // 2. Validate Inputs
    const { requestId, action } = respondToPackRequestSchema.parse(req.body);

    // 3. Fetch the Request (and the Pack details)
    // We need the pack title for the notification message
    const request = await prisma.request.findUnique({
      where: { id: requestId },
      include: {
        quizPack: true 
      }
    });

    if (!request) {
      return next(new AppError('Request not found.', 404));
    }

    if (request.status !== 'pending') {
      return next(new AppError(`This request has already been ${request.status}.`, 400));
    }

    const packTitle = request.quizPack.title;
    const targetUserId = request.senderId;

    // 4. Prepare Logic based on Action
    const operations = [];
    let notificationMessage = "";

    if (action === 'accept') {
      // === ACCEPT LOGIC ===
      notificationMessage = `Congratulations! Your quiz pack "${packTitle}" has been approved and is now public.`;

      // Op 1: Update Request Status
      operations.push(
        prisma.request.update({
          where: { id: requestId },
          data: { status: 'accepted' }
        })
      );

      // Op 2: Make Pack Public
      operations.push(
        prisma.quizPack.update({
          where: { id: request.quizPackId },
          data: { publishStatus: 'public' }
        })
      );

    } else {
      // === REJECT LOGIC ===
      notificationMessage = `Unfortunately, your quiz pack "${packTitle}" was rejected by the moderators.`;

      // Op 1: Update Request Status (Pack stays private)
      operations.push(
        prisma.request.update({
          where: { id: requestId },
          data: { status: 'rejected' }
        })
      );
    }

    // === COMMON LOGIC (Notification) ===
    // Op 3: Create Notification for the Player
    // Note: We use 'causerId' as the Admin's ID, so the player knows who approved/rejected it (optional)
    operations.push(
      prisma.notification.create({
        data: {
          type: 'RequestResponse', // Enum from your schema
          status: 'pending',       // Default notification status (unread)
          content: notificationMessage,
          targetId: targetUserId,  // The Player who receives the message
          causerId: req.user.id,   // The Admin who made the decision
          requestId: requestId     // Link it to the request
        }
      })
    );

    // 5. Execute Transaction
    await prisma.$transaction(operations);

    // 6. Send Response
    res.status(200).json({
      status: 'success',
      message: `Request ${action}ed successfully. Notification sent to user.`
    });

  } catch (error) {
    next(error);
  }
};


export const createPackRequest = async (req, res, next) => {
  try {
    const userId = req.user.id;

    // 1. Validate Input
    const { quizPackId } = requestSchema.parse(req.body);

    // 2. Check if Pack exists and belongs to the user
    const pack = await prisma.quizPack.findUnique({
      where: { id: quizPackId },
      include: { request: true } // Check if a request already exists
    });

    if (!pack) {
      return next(new AppError("Quiz Pack not found.", 404));
    }

    // 3. Ownership Check (Only the creator can request publication)
    if (pack.adderId !== userId) {
      return next(new AppError("You can only submit requests for your own packs.", 403));
    }

    // 4. Status Check
    if (pack.publishStatus === 'public') {
      return next(new AppError("This pack is already public.", 400));
    }

    if (pack.request && pack.request.status === 'pending') {
      return next(new AppError("A request is already pending for this pack.", 400));
    }

    // 5. Create or Update the Request
    // We use 'upsert' to handle cases where a request might have been rejected previously.
    // If it exists (e.g. was Rejected), we update it to Pending again.
    // If it doesn't exist, we create a new one.
    const newRequest = await prisma.request.upsert({
      where: {
        quizPackId: quizPackId, // Unique Key
      },
      update: {
        status: 'pending',
        creationDate: new Date() // Refresh the date
      },
      create: {
        senderId: userId,
        quizPackId: quizPackId,
        status: 'pending'
      }
    });

    // 6. Send Response
    res.status(200).json({
      status: 'success',
      message: 'Request sent to admin for approval.',
      data: {
        requestId: newRequest.id,
        packId: quizPackId,
        status: newRequest.status
      }
    });

  } catch (error) {
    next(error);
  }
};







export const usePlayerQuizForm = (initialData, onClose) => {
  const { createMutation } = usePlayerQuizMutations(onClose);
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [coverFile, setCoverFile] = useState(null);

  const { register, control, handleSubmit, formState: { errors }, watch, setValue } = useForm({
    resolver: zodResolver(quizPackSchema),
    defaultValues: initialData || {
      title: "",
      description: "",
      category: "General", 
      image: "", 
      questionsList: [{ text: "", answer: "" }],
    },
  });

  const { fields: questions, append: appendQuestion, remove: removeQuestion } = useFieldArray({
    control,
    name: "questionsList",
  });

  // --- Handlers ---
  const handleCoverSelect = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      setCoverFile(file);
      const previewUrl = URL.createObjectURL(file);
      setValue("image", previewUrl, { shouldValidate: true });
    }
  };

  const removeCoverImage = () => {
    setCoverFile(null);
    setValue("image", "", { shouldValidate: true });
  };

  // --- SUBMIT HANDLER ---
  const submitForm = handleSubmit(async (data) => {
    setIsSubmitting(true);
    
    try {
      // 1. Process Image
      let finalImageUrl = data.image;

      if (coverFile) {
        const formData = new FormData();
        formData.append("file", coverFile);
        
        const uploadRes = await api.post("/upload", formData); 
        let uploadedUrl = uploadRes.data.url || uploadRes.data.secure_url;
        
        if (uploadedUrl && uploadedUrl.includes("/upload/")) {
             uploadedUrl = uploadedUrl.replace("/upload/", "/upload/w_800,c_limit,f_auto,q_auto/");
        }
        finalImageUrl = uploadedUrl;
      }

      // 2. Prepare Payload (Matches Backend Schema)
      const payload = {
        title: data.title,
        description: data.description,
        category: data.category || "General",
        
        // Key is 'image'
        image: finalImageUrl, 
        
        // Key is 'questionsList'
        questionsList: data.questionsList.map(q => ({
            text: q.text,
            answer: q.answer
        }))
      };

      console.log("🚀 Sending Payload:", payload); 

      // 3. Send
      await createMutation.mutateAsync(payload);
      
    } catch (error) {
      console.error("Save Draft Failed:", error);
    } finally {
      setIsSubmitting(false);
    }
  });

  return {
    register,
    submitForm, 
    errors,
    isSubmitting,
    watch,
    questions,
    appendQuestion,
    removeQuestion,
    handleCoverSelect,
    removeCoverImage
  };
};