
import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner"; 
import api from "@/lib/axios";
import { createGameSchema } from "@/validations/gameSchema";
import { ZodError } from "zod"; 

export const useCreateGame = () => {
  const queryClient = useQueryClient();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState({});

  // 1. API Mutation
  const createMutation = useMutation({
    mutationFn: async (payload) => {
    
      const response = await api.post("/createGame/createQuizPack", payload);
      return response.data;
    },
    onSuccess: () => {
      toast.success("Game created successfully!");
      // Refresh the list of games so the new one shows up immediately
      queryClient.invalidateQueries(["games"]);
    },
    onError: (error) => {
      console.error("Mutation Error:", error);
      const serverMessage = error.response?.data?.message || "Failed to create game";
      toast.error(serverMessage);
    }
  });

  // 2. Main Handler Function
  const handleCreateGame = async (formData, isPublicRequest = false) => {
    setIsSubmitting(true);
    setErrors({}); 

    try {
      // A. Run Zod Validation (Frontend Rules)
    
      const validForm = createGameSchema.parse({
        title: formData.gameName,
        description: formData.gameDescription,
        questions: formData.questions
      });

      // B. Transform Data for Backend
  
      const backendPayload = {
        title: validForm.title,
        description: validForm.description || "", 
        
      
        coverUrl: formData.coverUrl || null, 
        
        questions: validForm.questions.map(q => ({
          text: q.question, 
          answer: q.correctAnswer,
          questionImageUrl: q.image || null
       
        }))
      };

      // C. Send to API
      await createMutation.mutateAsync(backendPayload);
      
      return true; 

    } catch (err) {
      // --- Error Handling ---
      
      // Case 1: Frontend Validation Failed (Zod)
      if (err instanceof ZodError) {
        const fieldErrors = {};
        err.errors?.forEach(e => {
          const path = e.path.join('.'); 
          fieldErrors[path] = e.message;
        });
        setErrors(fieldErrors);
        toast.error("Please fix the form errors");
        console.log("Validation Errors:", fieldErrors);
      } 
      // Case 2: Backend Rejected Request (Axios/Server Error)
      else {
        console.error("Backend Error:", err);
        const backendMsg = err.response?.data?.message || "Server rejected the request";
        toast.error(backendMsg); 
      }
      return false;
    } finally {
      setIsSubmitting(false);
    }
  };

  return {
    handleCreateGame,
    isSubmitting,
    errors
  };
};