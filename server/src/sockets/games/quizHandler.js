/**
 * ============================================================
 * 🎯 QUIZ GAME HANDLER
 * ============================================================
 * Location: src/sockets/games/quizHandler.js
 */

import prisma from '#src/config/prisma.js';
import { finishGame, cleanupGame } from '#src/utils/game/gameShared.js';
import { QUIZ_CONFIG } from '#src/config/game/quizConfig.js';

// In-Memory Game State Storage
const quizStates = {};
const initializing = {}; 

export const registerQuizHandlers = (io, socket) => {
  const username = socket.user.username;

  // --- A. SUBMIT ANSWER ---
  socket.on("submit_answer", ({ roomCode, answer }) => {
    const state = quizStates[roomCode];
    if (!state || state.currentPhase !== "ANSWERING") return;
    
    if (!state.players[username]) return;
    if (state.players[username].answer) return; // Prevent double submit

    // Store Answer
    state.players[username].answer = answer.trim().toUpperCase();
    
    emitQuizUpdate(io, roomCode);
    checkAllAnswered(io, roomCode);
  });

  // --- B. HOST GRADING ---
  socket.on("submit_grade", ({ roomCode, playerUsername, isCorrect }) => {
    const state = quizStates[roomCode];
    if (!state) return;

    if (!state.partyConfig || state.partyConfig.creatorId !== socket.user.id) return;
    if (state.currentPhase !== "GRADING") return;
    
    const player = state.players[playerUsername];
    if (!player) return;

    // Smart Scoring (Undo/Redo)
    const oldStatus = player.gradingStatus; 
    const newStatus = isCorrect ? "CORRECT" : "WRONG";

    if (oldStatus === newStatus) return; 

    if (oldStatus === "CORRECT") {
        player.score = Math.max(0, player.score - QUIZ_CONFIG.CORRECT_ANSWER_POINTS);
    }
    if (newStatus === "CORRECT") {
        player.score += QUIZ_CONFIG.CORRECT_ANSWER_POINTS;
    }

    player.gradingStatus = newStatus;

    emitQuizUpdate(io, roomCode);
    checkGradingComplete(io, roomCode);
  });

  // --- C. LEAVE GAME ---
  socket.on("leave_game", (roomCode) => {
      cleanupQuiz(io, socket, roomCode);
  });
};

// ============================================================
// 2. SESSION MANAGEMENT (JOIN & INIT)
// ============================================================

export const joinQuizSession = async (io, socket, roomCode) => {
  socket.join(roomCode);
  socket.data.currentRoom = roomCode;
  
  const username = socket.user.username;
  const userId = socket.user.id;

  // --- HOST CHECK ---
  const participant = await prisma.partyParticipant.findUnique({
    where: { userId_partyRoomCode: { userId, partyRoomCode: roomCode } }
  });
  
  const isHost = participant?.isHost || false;

  // --- HOST INITIALIZATION ---
  if (isHost && !quizStates[roomCode] && !initializing[roomCode]) {
    console.log(`⚡ Host ${username} initializing Quiz...`);
    initializing[roomCode] = true;

    try {
      // 🔒 FIX 1: Fetch Participants AND their Profiles
      const partyData = await prisma.party.findUnique({
        where: { roomCode },
        select: { 
          name: true, gameType: true, type: true, creatorId: true, quizPackId: true,
          quizPack: { select: { questions: true } },
          // ✅ INCLUDE PARTICIPANTS FOR LEADERBOARD
          participants: {
              include: {
                  user: {
                    select: {
                      username: true,
                      userProfile: {
                        select:
                        {
                          displayName: true,
                          avatarUrl: true
                        }
                      },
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
          }
        }
      });

      // 🎲 RANDOMIZATION LOGIC START
      let allQuestions = partyData?.quizPack?.questions || [];
      
      if (allQuestions.length > 0) {
          allQuestions = allQuestions.sort(() => 0.5 - Math.random());
          allQuestions = allQuestions.slice(0, QUIZ_CONFIG.MAX_ROUNDS);
      } else {
          console.warn(`⚠️ No questions found for quiz ${roomCode}`);
      }
      // 🎲 RANDOMIZATION LOGIC END

      // 🔒 FIX 2: Pre-populate Players from DB
      const playersObj = {};
      if (partyData && partyData.participants) {
          partyData.participants.forEach(p => {
               const accessory = p.user.equippedAccessory;
               const profile = p.user.userProfile;

               playersObj[p.user.username] = {
                  id: p.userId,
                  score: 0,
                  streak: 0,
                  lastAnswerCorrect: null,
                  hasAnswered: false,
                  
                  displayName: profile?.displayName || p.user.username,
                  avatarUrl: profile?.avatarUrl || "https://upload.wikimedia.org/wikipedia/commons/2/2c/Default_pfp.svg",
                  
                  framePhoto: accessory?.framePhoto || null,
                  fontColor: accessory?.fontColor || "#FFFFFF",
                  fontType: accessory?.fontType || "sans-serif"
               };
          });
      }

      // INITIAL STATE
      quizStates[roomCode] = {
        partyConfig: {
          name: partyData?.name,
          gameType: partyData?.gameType,
          type: partyData?.type,
          creatorId: partyData?.creatorId,  
          quizPackId: partyData?.quizPackId 
        },
        questions: allQuestions,
        questionIndex: 0,
        round: 1,
        maxRounds: allQuestions.length,
        currentPhase: "LOBBY",
        players: playersObj, // ✅ USE PRE-FILLED OBJECT
        timerRef: null,
        phaseEndTime: Date.now() + (QUIZ_CONFIG.COUNTDOWN_TIME_SEC * 1000),
        nextRoomCode: null
      };

      console.log(`✅ Quiz initialized with ${allQuestions.length} random questions`);
      startNextPhase(io, roomCode);

    } catch (error) {
      console.error("Quiz initialization error:", error);
      socket.emit("error", { message: "Failed to initialize quiz" });
    } finally {
      delete initializing[roomCode];
    }
  }

  // --- PLAYER REGISTRATION ---
  let attempts = 0;
  const waitForState = setInterval(() => {
    attempts++;
    if (quizStates[roomCode]) {
      clearInterval(waitForState);
      registerPlayer(io, socket, roomCode);
    } else if (attempts > (QUIZ_CONFIG.INIT_TIMEOUT_MS / 100)) { 
      clearInterval(waitForState);
    }
  }, 100);
};

// ============================================================
// HELPER: REGISTER PLAYER (Now with Visuals)
// ============================================================
function registerPlayer(io, socket, roomCode) {
    const username = socket.user.username;
    const userId = socket.user.id;
    const state = quizStates[roomCode];

    if (!state) return;

    if (!state.players[username]) {
        // New player joining late
        state.players[username] = {
            id: userId,
            score: 0,
            streak: 0,
            lastAnswerCorrect: null,
            hasAnswered: false,
            // ✅ Fix: Add Visuals from Socket User Data
            displayName: socket.user.displayName || username, 
            avatarUrl: socket.user.avatarUrl || "https://upload.wikimedia.org/wikipedia/commons/2/2c/Default_pfp.svg"
        };
    } else {
        // Reconnecting player
        state.players[username].id = userId; 
    }
    emitQuizUpdate(io, roomCode);
}

// ============================================================
// 3. PHASE MANAGEMENT & GAME LOOP
// ============================================================

function startNextPhase(io, roomCode) {
  const state = quizStates[roomCode];
  if (!state) return;

  if (state.timerRef) clearTimeout(state.timerRef);

  switch (state.currentPhase) {
    
    case "LOBBY": 
      state.currentPhase = "COUNTDOWN";
      setPhaseTimer(io, roomCode, QUIZ_CONFIG.COUNTDOWN_TIME_SEC);
      console.log(`🚀 Starting Countdown...`);
      break;

    case "COUNTDOWN":
      state.currentPhase = "ANSWERING";
      resetPlayerAnswers(state);
      setPhaseTimer(io, roomCode, QUIZ_CONFIG.QUESTION_TIME_SEC);
      console.log(`📝 Round ${state.round}: Answering`);
      break;

    case "ANSWERING":
      state.currentPhase = "GRADING";
      setPhaseTimer(io, roomCode, QUIZ_CONFIG.EVALUATE_TIME_SEC);
      console.log(`✍️ Round ${state.round}: Grading`);
      break;

    case "GRADING":
      // 🛑 FIX: ALWAYS go to TRANSITION first!
      // Even if it's the last round, we want to show the correct answer for 3 seconds.
      state.currentPhase = "TRANSITION";
      
      // Manual Timeout for MS duration
      state.phaseEndTime = Date.now() + QUIZ_CONFIG.TRANSITION_MS;
      state.timerRef = setTimeout(() => startNextPhase(io, roomCode), QUIZ_CONFIG.TRANSITION_MS);
      
      console.log(`👀 Round ${state.round}: Transition (Showing Answer)`);
      break;

    case "TRANSITION":
      // 🛑 FIX: Check for Game Over HERE, after the transition finishes.
      if (state.round >= state.maxRounds) {
        state.currentPhase = "FINISHED";
        console.log(`🏁 Quiz Finished!`);
        emitQuizUpdate(io, roomCode);
        
        // Trigger DB Updates
        finishGame(io, roomCode, state);
        return; 
      } 
      
      // If not finished, START NEXT ROUND
      state.round += 1;
      state.questionIndex += 1;
      
      state.currentPhase = "ANSWERING";
      resetPlayerAnswers(state);
      setPhaseTimer(io, roomCode, QUIZ_CONFIG.QUESTION_TIME_SEC);
      console.log(`⏭️ Round ${state.round}: Next Question`);
      break;
  }

  emitQuizUpdate(io, roomCode);
}

function setPhaseTimer(io, roomCode, seconds) {
    const state = quizStates[roomCode];
    if (!state) return;

    const ms = seconds * 1000; // Convert to milliseconds
    state.phaseEndTime = Date.now() + ms;
    state.timerRef = setTimeout(() => startNextPhase(io, roomCode), ms);
}

// ============================================================
// 4. HELPERS
// ============================================================

function checkAllAnswered(io, roomCode) {
  const state = quizStates[roomCode];
  if (!state) return;
  const allAnswered = Object.values(state.players).every(p => p.answer !== null);
  if (allAnswered) startNextPhase(io, roomCode); 
}

function checkGradingComplete(io, roomCode) {
  const state = quizStates[roomCode];
  if (!state) return;
  const allGraded = Object.values(state.players).every(p => p.gradingStatus !== null);
  if (allGraded) startNextPhase(io, roomCode); 
}

function resetPlayerAnswers(state) {
  Object.values(state.players).forEach(p => {
    p.answer = null;
    p.gradingStatus = null;
  });
}

function cleanupQuiz(io, socket, roomCode) {
  cleanupGame(io, socket, roomCode, quizStates, emitQuizUpdate);
}

// ============================================================
// 5. EMIT STATE
// ============================================================

function emitQuizUpdate(io, roomCode) {
  const state = quizStates[roomCode];
  if (!state) return;

  const rawQ = state.questions[state.questionIndex] || {};
  
  // Payload
  const questionPayload = {
      id: rawQ.id,
      text: rawQ.text || rawQ.question, 
      options: rawQ.options || [],
      correctAnswer: rawQ.correctAnswer || rawQ.answer 
  };

  // 🔒 VISUAL LOGIC: Should the frontend show the answer?
  const shouldRevealAnswer = 
      state.currentPhase === "GRADING" || 
      state.currentPhase === "TRANSITION" || 
      state.currentPhase === "FINISHED";

  const playersPublic = {};
  Object.entries(state.players).forEach(([username, p]) => {
    playersPublic[username] = {
      id: p.id,
      // Hide answers during answering phase
      answer: state.currentPhase === "ANSWERING" ? null : p.answer, 
      gradingStatus: p.gradingStatus,
      score: p.score,
      isHost: state.partyConfig?.creatorId === p.id,
      hasSubmitted: typeof p.answer === 'string' && p.answer.trim().length > 0,

      // ─────────────────────────────────────────────────────────────────
      // ✅ CRITICAL FIX: PASS VISUAL DATA TO FRONTEND
      // ─────────────────────────────────────────────────────────────────
      // Without this, the frontend receives undefined for these fields
      displayName: p.displayName || username,
      avatarUrl: p.avatarUrl || "https://upload.wikimedia.org/wikipedia/commons/2/2c/Default_pfp.svg",
      framePhoto: p.framePhoto || null,
      fontColor: p.fontColor || "#FFFFFF",
      fontType: p.fontType || "sans-serif"
    };
  });

  io.to(roomCode).emit("game_state_update", {
    round: state.round,
    maxRounds: state.maxRounds,
    currentPhase: state.currentPhase,
    status: state.currentPhase, 
    question: questionPayload, 
    revealAnswer: shouldRevealAnswer, 
    phaseEndTime: state.phaseEndTime,
    
    players: playersPublic, // Now contains photos/frames!
    
    // Pass leaderboard if finished (ensure visuals are there too if stored separately)
    leaderboard: state.leaderboard, 
    nextRoomCode: state.nextRoomCode
  });
}