/**
 * ============================================================
 * 🕵️ HANGMAN GAME HANDLER (FINAL STATE MACHINE)
 * ============================================================
 * Location: src/sockets/games/hangmanHandler.js
 */

import prisma from '#src/config/prisma.js'; 
import { finishGame, cleanupGame } from '#src/utils/game/gameShared.js'; 
import { HANGMAN_CONFIG } from '#src/config/game/hungmanConfig.js';

// RAM Storage
const gameStates = {};
const initializing = {}; 

// ============================================================
// 1. SOCKET EVENT REGISTRATION
// ============================================================

export const registerHangmanHandlers = (io, socket) => {
  const username = socket.user.username;

  // --- EVENT: Guess Letter ---
  socket.on("guess_letter", (data) => {
    const { roomCode, letter } = data;
    const state = gameStates[roomCode];
    
    // 🔒 VALIDATION
    if (!state || state.currentPhase !== "PLAYING") return;
    
    const player = state.players[username];
    if (!player || player.status !== "playing") return;
    if (player.guessed.includes(letter)) return; // No duplicates

    // --- GAMEPLAY LOGIC ---
    player.guessed.push(letter);
    
    // Check Correctness
    if (!state.currentWord.includes(letter)) {
      player.lives -= 1; 
    }

    // Update Status (Won/Lost)
    checkPlayerStatus(player, state.currentWord); 
    
    // Check if Round is Over (Everyone finished)
    checkRoundEnd(io, roomCode); 

    emitGameUpdate(io, roomCode);
  });

  // --- EVENT: Leave ---
  socket.on("leave_game", (roomCode) => {
      cleanupHangman(io, socket, roomCode);
  });
};

// ============================================================
// 2. SESSION MANAGEMENT (JOIN & INIT)
// ============================================================

export const joinHangmanSession = async (io, socket, roomCode) => {
  socket.join(roomCode);
  socket.data.currentRoom = roomCode;
  
  const username = socket.user.username;
  const userId = socket.user.id;

  // --- HOST INITIALIZATION ---
  if (!gameStates[roomCode] && !initializing[roomCode]) {
    const participant = await prisma.partyParticipant.findUnique({
        where: { userId_partyRoomCode: { userId, partyRoomCode: roomCode } }
    });

    if (participant && participant.isHost) {
        console.log(`⚡ Host ${username} initializing Hangman...`);
        initializing[roomCode] = true; 
        
        try {
            await initializeGame(io, roomCode);
        } catch (e) {
            console.error("CRITICAL: Game Init Failed", e);
            socket.emit("error", { message: "Failed to start game" });
        } finally {
            delete initializing[roomCode]; 
        }
    }
  }

  // --- PLAYER REGISTRATION ---
  let attempts = 0;
  const checkState = setInterval(() => {
      attempts++;
      if (gameStates[roomCode]) {
          clearInterval(checkState);
          registerPlayer(io, socket, roomCode);
      } 
      else if (attempts > (HANGMAN_CONFIG.INIT_TIMEOUT_MS / 100)) {
          clearInterval(checkState);
      }
  }, 100);
};

async function initializeGame(io, roomCode) {
    // 🔒 FIX 1: Fetch Participants AND their Profiles
    const partyData = await prisma.party.findUnique({
        where: { roomCode },
        include: { 
            participants: {
                include: {
                    user: {
                        select: {
                            username: true,
                            userProfile: {
                                select: {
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

    // 🎲 RANDOMIZED WORD SELECTION
    const count = await prisma.word.count();
    let words = [];

    if (count > 0) {
        const allWords = await prisma.word.findMany();
        words = allWords
            .sort(() => 0.5 - Math.random())
            .slice(0, HANGMAN_CONFIG.MAX_ROUNDS);
    } else {
        words = [{ text: "DEFAULT" }, { text: "FALLBACK" }, { text: "CODING" }];
    }
    
    // 🔒 FIX 2: Pre-populate Players from DB
    const playersObj = {};
    if (partyData && partyData.participants) {
        partyData.participants.forEach(p => {
             // 🔴 FIX: DEFINE THE ACCESSORY VARIABLE HERE
             const accessory = p.user.equippedAccessory;

             playersObj[p.user.username] = {
                id: p.userId, 
                guessed: [],
                lives: 6,
                status: "playing",
                score: 0,
                // ✅ STORE VISUALS
                displayName: p.user.userProfile?.displayName || p.user.username,
                avatarUrl: p.user.userProfile?.avatarUrl || "https://upload.wikimedia.org/wikipedia/commons/2/2c/Default_pfp.svg",
                // Accessory Info (Now 'accessory' is defined!)
                framePhoto: accessory?.framePhoto || null,
                fontColor: accessory?.fontColor || "#FFFFFF",
                fontType: accessory?.fontType || "sans-serif"
             };
        });
    }

    // INIT STATE
    gameStates[roomCode] = {
      partyConfig: partyData,
      wordsQueue: words,
      currentWord: words[0].text.trim().toUpperCase(),
      round: 1,
      maxRounds: words.length,
      currentPhase: "LOBBY",
      players: playersObj,
      timerRef: null,
      phaseEndTime: Date.now() + (HANGMAN_CONFIG.COUNTDOWN_TIME_SEC * 1000),
      nextRoomCode: null
    };

    console.log(`✅ Hangman initialized with ${words.length} words`);
    startNextPhase(io, roomCode);
}

function registerPlayer(io, socket, roomCode) {
    const username = socket.user.username;
    const userId = socket.user.id;
    const state = gameStates[roomCode];

    if (!state) return;

    // Handle Late Joiners or Reconnects
    if (!state.players[username]) {
        state.players[username] = {
            id: userId,
            guessed: [],
            lives: 6,
            status: "playing",
            score: 0,
            displayName: socket.user.displayName || username, // 👈 Fix
            avatarUrl: socket.user.avatarUrl || "https://upload.wikimedia.org/wikipedia/commons/2/2c/Default_pfp.svg" // 👈 Fix
        };
    } else {
        // Just update the User ID (in case they reconnected with new socket)
        state.players[username].id = userId; 
    }
    emitGameUpdate(io, roomCode);
}

// ============================================================
// 3. PHASE MANAGEMENT & GAME LOOP (The Engine)
// ============================================================

function startNextPhase(io, roomCode) {
  const state = gameStates[roomCode];
  if (!state) return;

  // 1. CLEAR OLD TIMER
  if (state.timerRef) clearTimeout(state.timerRef);

  // 2. STATE MACHINE
  switch (state.currentPhase) {
    
    case "LOBBY": 
      state.currentPhase = "COUNTDOWN";
      setPhaseTimer(io, roomCode, HANGMAN_CONFIG.COUNTDOWN_TIME_SEC);
      console.log(`🚀 Starting Countdown...`);
      break;

    case "COUNTDOWN":
      state.currentPhase = "PLAYING";
      resetPlayersForRound(state);
      setPhaseTimer(io, roomCode, HANGMAN_CONFIG.ROUND_TIME_SEC);
      console.log(`📝 Round ${state.round}: Playing (${state.currentWord})`);
      break;

    case "PLAYING":
      // Time is up OR everyone finished -> Move to Transition
      state.currentPhase = "TRANSITION";
      
      // Manual Timeout for MS duration
      state.phaseEndTime = Date.now() + HANGMAN_CONFIG.TRANSITION_MS;
      state.timerRef = setTimeout(() => startNextPhase(io, roomCode), HANGMAN_CONFIG.TRANSITION_MS);
      
      console.log(`👀 Round ${state.round}: Transition (Showing Word: ${state.currentWord})`);
      break;

    case "TRANSITION":
      // Check for Game Over
      if (state.round >= state.maxRounds) {
        state.currentPhase = "FINISHED";
        console.log(`🏁 Hangman Finished!`);
        emitGameUpdate(io, roomCode);
        
        finishGame(io, roomCode, state);
        return; 
      } 
      
      // NEXT ROUND
      state.round += 1;
      state.currentWord = state.wordsQueue[state.round - 1].text.trim().toUpperCase();
      
      state.currentPhase = "PLAYING";
      resetPlayersForRound(state);
      setPhaseTimer(io, roomCode, HANGMAN_CONFIG.ROUND_TIME_SEC);
      console.log(`⏭️ Round ${state.round}: Next Word`);
      break;
  }

  emitGameUpdate(io, roomCode);
}

function setPhaseTimer(io, roomCode, seconds) {
    const state = gameStates[roomCode];
    if (!state) return;

    const ms = seconds * 1000; 
    state.phaseEndTime = Date.now() + ms;
    // Auto-advance when time runs out
    state.timerRef = setTimeout(() => startNextPhase(io, roomCode), ms);
}

// ============================================================
// 4. HELPERS
// ============================================================

function checkPlayerStatus(player, word) {
  const isWon = word.split("").every(char => player.guessed.includes(char));
  const isLost = player.lives <= 0;

  if (isWon) {
    player.status = "won";
    player.score += HANGMAN_CONFIG.CORRECT_ANSWER_POINTS; 
  } else if (isLost) {
    player.status = "lost";
  }
}

function checkRoundEnd(io, roomCode) {
  const state = gameStates[roomCode];
  if (!state) return;

  // Filter actual active players (ignore people who left)
  const players = Object.values(state.players);
  if (players.length === 0) return;

  const allFinished = players.every(
    p => p.status === "won" || p.status === "lost"
  );

  if (allFinished) {
    console.log("⚡ All players finished - moving to transition early");
    startNextPhase(io, roomCode); 
  }
}

function resetPlayersForRound(state) {
  Object.values(state.players).forEach(p => {
    p.guessed = [];
    p.lives = 6;
    p.status = "playing";
  });
}

function cleanupHangman(io, socket, roomCode) {
    // Shared cleanup + Callback to check if round should end early
    cleanupGame(io, socket, roomCode, gameStates, (io, code) => {
        checkRoundEnd(io, code);
        emitGameUpdate(io, code);
    });
}

// ============================================================
// 5. BROADCAST
// ============================================================

function emitGameUpdate(io, roomCode) {
  const state = gameStates[roomCode];
  if (!state) return;

  // VISUAL LOGIC: Reveal word if not playing
  const shouldReveal = ["TRANSITION", "FINISHED", "LOBBY", "COUNTDOWN"].includes(state.currentPhase);

  const playersPublic = {};
  
  Object.keys(state.players).forEach(username => {
    const p = state.players[username];
    // Mask the word if playing, otherwise show it
    const playerMask = shouldReveal 
        ? state.currentWord.split("") 
        : state.currentWord.split("").map(char => (p.guessed.includes(char) ? char : null));

    playersPublic[username] = {
      id: p.id,
      lives: p.lives,
      score: p.score,
      status: p.status,
      guessed: p.guessed,
      maskedWord: playerMask,
      
      displayName: p.displayName || username,
      avatarUrl: p.avatarUrl || "https://upload.wikimedia.org/wikipedia/commons/2/2c/Default_pfp.svg"
    };
  });

  io.to(roomCode).emit("game_state_update", {
    round: state.round,
    maxRounds: state.maxRounds,
    currentPhase: state.currentPhase, 
    status: state.currentPhase,       
    
    wordLength: state.currentWord.length,
    revealWord: shouldReveal ? state.currentWord : null,
    phaseEndTime: state.phaseEndTime,
    
    players: playersPublic,
    leaderboard: state.leaderboard || null, 
    nextRoomCode: state.nextRoomCode || null
  });
}