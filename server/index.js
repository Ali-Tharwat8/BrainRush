import express from "express";
import cors from "cors";
import helmet from "helmet";
import cookieParser from "cookie-parser";
import dotenv from "dotenv";
import http from 'http'; 
import { Server } from 'socket.io'; 

// --- 1. SOCKET INITIALIZATION IMPORT ---
import { initializeSocket } from '#src/sockets/server.js';

// --- 2. ROUTE IMPORTS ---
import authRoutes from '#src/routes/auth/authRoutes.js';
import moderatorRoutes from '#src/routes/moderatorRoutes.js';
import moderatorstoreRoutes from '#src/routes/moderatorstoreRoutes.js';
import moderatorRequestsRouter from '#src/routes/moderatorRequestsRouter.js';
import moderatorWordBankRoutes from '#src/routes/moderator/moderatorWordBankRoutes.js';
import moderatorInfoSettingRoutes from '#src/routes/moderatorInfoSettingRoutes.js';
import moderatorQuizRoutes from '#src/routes/moderatorQuizRoutes.js';
import ProfileRoutes from '#src/routes/ProfileRoutes.js';
import notificationRoutes from '#src/routes/notificationRoutes.js';
import shopRoutes from '#src/routes/shopRoutes.js';
import friendsRoutes from '#src/routes/friendsRoutes.js';
import uploadRouter from '#src/routes/uploadRoutes.js';
import chatRoutes from '#src/routes/chat/privateChatRoutes.js';

// 🎮 GAME ROUTE IMPORTS
import partyRoutes from '#src/routes/game/partyRoutes.js';
import quizRouter from '#src/routes/game/quizRoutes.js'; 

// --- 3. MIDDLEWARE IMPORTS ---
import requestLogger from '#src/middleware/requestLogger.js';
import errorHandler from '#src/middleware/errorHandler.js';
import admin from './src/routes/admin.js';
import adminRoutes from './src/routes/adminRoutes.js';
import reportController from './src/routes/reportRoutes.js';

//========================================================================//

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// --- 4. SOCKET SETUP ---
const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: function (origin, callback) {
      const allowedOrigins = [process.env.CLIENT_URL, 'http://localhost:5173'];
      const isVercelPreview = origin && origin.endsWith('.vercel.app');
      
      if (!origin || allowedOrigins.includes(origin) || isVercelPreview) {
        callback(null, true);
      } else {
        callback(new Error('Not allowed by CORS'));
      }
    },
    methods: ["GET", "POST"],
    credentials: true
  }
});

//  Attach IO to App (Critical for Controllers)
app.set('io', io);

//  Initialize Socket Logic (Handlers)
console.log("🔌 Initializing Socket.io Logic...");
initializeSocket(io);

//========================================================================//

// --- CORE MIDDLEWARE ---
const allowedOrigins = [
  process.env.CLIENT_URL,               // Your main Vercel URL
  'http://localhost:5173',               // Local development
];

app.use(cors({
  origin: function (origin, callback) {
    // Allow requests with no origin (like mobile apps or postman)
    if (!origin) return callback(null, true);

    // Check if the origin matches our list OR is any Vercel preview URL
    const isVercelPreview = origin.endsWith('.vercel.app');
    
    if (allowedOrigins.includes(origin) || isVercelPreview) {
      callback(null, true);
    } else {
      callback(new Error('Not allowed by CORS'));
    }
  },
  credentials: true
}));

app.use(helmet());
app.use(cookieParser());
app.use(express.json());
app.use(requestLogger);

//========================================================================//

// --- ROUTES ---
app.get('/', (req, res) => {
    res.send('PERN Auth Server is running...');
});

// Auth & User
app.use('/auth', authRoutes);
app.use('/profile', ProfileRoutes);
app.use('/shop', shopRoutes);
app.use('/friend', friendsRoutes);
app.use('/notification', notificationRoutes);
app.use('/upload', uploadRouter);

///********************************************************** */
app.use('/report', reportController);


// Game Creation & Logic
app.use('/party', partyRoutes);
app.use('/quiz', quizRouter);

// Chat
app.use('/chat', chatRoutes); 

app.use("/admin", adminRoutes);
app.use("/admin", adminRoutes);
app.use("/reports", admin);

// Moderator Areas
app.use('/moderator', moderatorRoutes);
app.use('/moderatorShop', moderatorstoreRoutes);
app.use("/moderatorRequests", moderatorRequestsRouter);
app.use("/moderatorQuiz", moderatorQuizRoutes);
app.use("/moderatorInfo", moderatorInfoSettingRoutes);
app.use("/moderatorWordBank", moderatorWordBankRoutes);


//========================================================================//

// --- GLOBAL ERROR HANDLER ---
app.use(errorHandler);

//========================================================================//

// --- START SERVER ---
server.listen(PORT, () => {
    console.log(`🚀 Server and Socket.io running on port ${PORT}`);
});

export { io };