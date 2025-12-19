

import { useParams } from "react-router-dom";
import { LobbyInterface } from "@/components/game/LobbyInterface";

const Lobby = () => {
  // Capture the room code from the URL (e.g. /lobby/A7X9P2)
  const { roomCode } = useParams();

  return (
    <div className="min-h-screen bg-background text-foreground relative overflow-hidden flex flex-col items-center justify-center p-4">
      {/* ============================================================
          BACKGROUND EFFECTS
         ============================================================ */}

      {/* Top Left: Purple Ambiance */}
      <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-neon-purple/10 blur-[120px] rounded-full pointer-events-none" />

      {/* Bottom Right: Cyan Ambiance */}
      <div className="absolute bottom-0 right-1/4 w-[600px] h-[600px] bg-neon-cyan/10 blur-[120px] rounded-full pointer-events-none" />

      {/* ============================================================
          INTERFACE CONTAINER
         ============================================================ */}
      <LobbyInterface roomCode={roomCode} />
    </div>
  );
};

export default Lobby;
