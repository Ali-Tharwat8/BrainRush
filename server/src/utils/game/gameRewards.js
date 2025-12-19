/**
 * ============================================================
 * 💰 GAME REWARDS LOGIC
 * ============================================================
 */

// Define Base Pools based on Lobby Size
const getPool = (count) => {
    if (count <= 1) return [10];
    if (count === 2) return [20, 10];
    if (count === 3) return [30, 20, 10];
    if (count === 4) return [40, 30, 20];
    if (count === 5) return [50, 40, 30];
    if (count === 6) return [75, 50, 35];
    if (count === 7) return [100, 75, 50];
    return [150, 120, 80]; // 8+ players
};

/**
 * Calculates rewards handling TIES correctly.
 * @param {Array} sortedPlayers - Array of player objects sorted by score desc
 * @returns {Array} - Array of reward amounts matching the input array order
 */
export const calculateRewards = (sortedPlayers) => {
    const count = sortedPlayers.length;
    const basePool = getPool(count);
    
    // This array will hold the final coin amount for each player index
    const finalRewards = new Array(count).fill(0);

    let currentRank = 0;

    for (let i = 0; i < count; i++) {
        // If it's not the first player, check if score equals previous
        if (i > 0 && sortedPlayers[i].score === sortedPlayers[i - 1].score) {
            // TIE DETECTED: Give same reward as previous player
            finalRewards[i] = finalRewards[i - 1];
        } else {
            // NO TIE: Assign reward based on actual array index
            // If we are at index 2 (3rd person) but index 0 and 1 tied,
            // we effectively skip the 2nd place reward (1224 ranking)
            finalRewards[i] = basePool[i] || 0;
            currentRank = i; 
        }
    }

    return finalRewards;
};