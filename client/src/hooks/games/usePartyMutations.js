/**
 * ============================================================
 * ⚡ PARTY MUTATIONS HOOK (API Layer)
 * ============================================================
 * Purpose: Handles all HTTP interactions with the Party System.
 * Responsibilities:
 * 1. Creating/Joining Lobbies.
 * 2. Leaving Lobbies (Cleanup).
 * 3. Host Actions (Kick/Promote).
 */

import { useMutation } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import api from "@/lib/axios";

export const usePartyMutations = () => {
  const navigate = useNavigate();

  // ============================================================
  // 1. CREATE PARTY (Host Entry)
  // ============================================================
  const createPartyMutation = useMutation({
    mutationFn: async (data) => {
      // Payload: { name, gameType, type, quizPackId }
      const response = await api.post("/party/create", data);
      return response.data;
    },
    onSuccess: (data) => {
      toast.success(`Mission "${data.data.name}" initialized!`);
      // Auto-Redirect to the new Lobby
      navigate(`/lobby/${data.data.roomCode}`);
    },
    onError: (error) => {
      toast.error(error.response?.data?.message || "Failed to create party");
    },
  });

  // ============================================================
  // 2. JOIN PARTY (Guest Entry)
  // ============================================================
  const joinPartyMutation = useMutation({
    mutationFn: async (roomCode) => {
      const response = await api.post("/party/join", { roomCode });
      return response.data;
    },
    onSuccess: (data) => {
      toast.success("Joined party successfully!");
      navigate(`/lobby/${data.data.roomCode}`);
    },
    onError: (error) => {
      toast.error(error.response?.data?.message || "Failed to join party");
    },
  });

  // ============================================================
  // 3. LEAVE PARTY (Exit)
  // ============================================================
  const leavePartyMutation = useMutation({
    mutationFn: async ({ roomCode }) => {
      const response = await api.post("/party/leave", { roomCode });
      return response.data;
    },
    // ⚠️ REMOVED NAVIGATION FROM HERE
    // We let the calling component (LobbyInterface) handle navigation
    // to keep the logic in one place.
    onError: () => {
       // Even if API fails, the user will be redirected by the component
       console.error("Leave API failed, but forcing UI exit.");
    },
  });

  // ============================================================
  // 4. KICK PLAYER (Host Power)
  // ============================================================
  const kickPlayerMutation = useMutation({
    mutationFn: async ({ roomCode, targetUsername }) => {
      const response = await api.post("/party/kick", { roomCode, targetUsername });
      return response.data;
    },
    onError: (error) => {
      toast.error(error.response?.data?.message || "Failed to kick player");
    },
  });

  // ============================================================
  // 5. PROMOTE HOST (Host Power)
  // ============================================================
  const promoteHostMutation = useMutation({
    mutationFn: async ({ roomCode, targetUsername }) => {
      const response = await api.post("/party/promote", { roomCode, targetUsername });
      return response.data;
    },
    onSuccess: (data) => {
       // Optional: toast.success(data.message); 
       // The socket event usually handles the visual feedback
    },
    onError: (error) => {
      toast.error(error.response?.data?.message || "Failed to promote player");
    },
  });

  return { 
    createPartyMutation, 
    joinPartyMutation, 
    leavePartyMutation,
    kickPlayerMutation,
    promoteHostMutation
  };
};  