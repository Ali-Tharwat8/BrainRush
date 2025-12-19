export const partyStates = {};

export const getPartyState = (roomCode) => {
  return partyStates[roomCode] || {};
};

export const setPlayerReady = (roomCode, userId, isReady) => {
  if (!partyStates[roomCode]) partyStates[roomCode] = {};
  partyStates[roomCode][userId] = isReady;
};

export const removeUserFromPartyState = (roomCode, userId) => {
  if (partyStates[roomCode]) {
    delete partyStates[roomCode][userId];
    // Clean up empty rooms to prevent memory leaks
    if (Object.keys(partyStates[roomCode]).length === 0) {
      delete partyStates[roomCode];
    }
  }
};

export const clearPartyState = (roomCode) => {
  if (partyStates[roomCode]) delete partyStates[roomCode];
};