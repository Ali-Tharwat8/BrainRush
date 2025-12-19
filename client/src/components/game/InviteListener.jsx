/**
 * ═══════════════════════════════════════════════════════════════════════════
 * INVITE NOTIFICATION LISTENER
 * ═══════════════════════════════════════════════════════════════════════════
 *
 * PURPOSE:
 * Listens for incoming game invitations via WebSocket and displays them as
 * interactive toast notifications. Allows users to instantly join parties.
 *
 * IMPORTANCE:
 * - REAL-TIME INVITES: Receives party invitations without page refresh
 * - USER EXPERIENCE: Shows rich notification with sender info and join button
 * - NAVIGATION: Enables one-click join directly from notification
 *
 * CRITICAL NOTE:
 * Backend sends 'sender' field which should contain the inviter's displayName
 * (not username). If showing username instead, backend needs adjustment.
 * ═══════════════════════════════════════════════════════════════════════════
 */

import { useEffect } from "react";
import { useSocket } from "@/context/SocketContext";
import { useAuth } from "@/context/AuthContext";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { Gamepad2, X } from "lucide-react";
import { Button } from "@/components/ui/button";

const InviteListener = () => {
  const { socket } = useSocket();
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!socket || !user) return;

    const handleInvite = (data) => {
      // Play notification sound (fails silently if file missing)
      const audio = new Audio("/sounds/notification.mp3");
      audio.play().catch(() => {});

      // Create interactive toast notification
      const toastId = toast.custom(
        (t) => (
          <div className="w-full max-w-md bg-[#13111C] border border-violet-500/30 rounded-xl shadow-[0_0_30px_rgba(124,58,237,0.2)] p-4 flex items-start gap-4 animate-in slide-in-from-top-5 pointer-events-auto relative overflow-hidden">
            <div className="p-3 bg-violet-600/20 rounded-lg text-violet-400">
              <Gamepad2 className="w-6 h-6" />
            </div>

            <div className="flex-1 z-10">
              <h4 className="text-white font-bold text-sm">
                {/* Backend should send displayName in 'sender' field */}
                <span className="text-violet-400">{data.sender}</span> wants to
                play!
              </h4>
              <p className="text-gray-400 text-xs mt-1">
                {data.gameType} • {data.partyName}
              </p>

              <div className="flex gap-2 mt-3">
                {/* Join button - navigates to lobby */}
                <Button
                  size="sm"
                  className="bg-violet-600 hover:bg-violet-500 text-white h-8 text-xs font-bold w-full"
                  onClick={() => {
                    toast.dismiss(t);
                    navigate(`/lobby/${data.roomCode}`);
                  }}
                >
                  Join Now
                </Button>

                {/* Dismiss button */}
                <Button
                  size="sm"
                  variant="ghost"
                  className="h-8 w-8 p-0 text-gray-500 hover:text-white hover:bg-white/10"
                  onClick={() => toast.dismiss(t)}
                >
                  <X className="w-4 h-4" />
                </Button>
              </div>
            </div>

            {/* Progress bar that shrinks over 10 seconds */}
            <div className="absolute bottom-0 left-0 h-1 bg-violet-600 animate-[shrink_10s_linear_forwards] w-full" />
          </div>
        ),
        {
          duration: 10000,
          position: "bottom-left",
          id: "game-invite", // Prevents duplicate notifications
        }
      );
    };

    // Listen for invite events from WebSocket
    socket.on("receive_game_invite", handleInvite);

    // Cleanup listener on unmount
    return () => socket.off("receive_game_invite", handleInvite);
  }, [socket, user, navigate]);

  return null; // This component only handles side effects
};

export default InviteListener;
