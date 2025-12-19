import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { achievementFormSchema } from "@/validations/moderatorSchema"; // Ensure you have this schema
import { useAchievementMutations } from "./useAchievementMutations"; 
import { toast } from "sonner";
import api from "@/lib/axios"; 

export const useAchievementForm = (initialData, isEdit = false) => {
  // 1. Get Mutations
  const { createAchievementMutation, updateAchievementMutation } = useAchievementMutations();
  
  // 2. Local State for Uploading
  const [isUploading, setIsUploading] = useState(false);

  // 3. Setup Form
  const form = useForm({
    resolver: zodResolver(achievementFormSchema),
    defaultValues: {
      name: initialData?.name || '',
      description: initialData?.description || '',
      gameType: initialData?.gameType || 'Quiz',
      score: initialData?.score || '',
      photoUrl: initialData?.photoUrl || '' // Store URL in form if needed
    }
  });

  // --- THE LOGIC HANDLER (Matches your 'onValidSubmit') ---
  const handleSaveAchievement = async (selectedFile, onSuccessCallback) => {
    // Get current data from form (validates types via Zod implicitly or we can force validation)
    const data = form.getValues(); 
    
    // Optional: Check validation manually if needed before uploading
    // const isValid = await form.trigger(); if (!isValid) return;

    try {
      setIsUploading(true);
      let finalPhotoUrl = initialData?.photoUrl || "";

      // 1. Upload File (If exists)
      if (selectedFile) {
        const uploadData = new FormData();
        uploadData.append("file", selectedFile);

        const uploadRes = await api.post("/upload", uploadData);
        
        // --- Cloudinary Optimization Logic (Same as Profile) ---
        let rawUrl = uploadRes.data.url || uploadRes.data.secure_url;
        finalPhotoUrl = rawUrl.replace("/upload/", "/upload/w_400,h_400,c_fill,f_auto,q_auto/");
      }

      // 2. Prepare Payload
      const payload = {
        name: data.name,
        description: data.description,
        gameType: data.gameType,
        score: Number(data.score),
        photoUrl: finalPhotoUrl,
      };

      // 3. Mutate (Save to DB)
      if (isEdit) {
        if (!initialData?.id) throw new Error("Missing ID for edit");
        
        updateAchievementMutation.mutate(
          { id: initialData.id, data: payload },
          {
            onSuccess: () => {
               form.setValue("photoUrl", finalPhotoUrl); // Sync form
               setIsUploading(false);
               // Trigger Parent UI Callback
               if (onSuccessCallback) onSuccessCallback(payload);
            },
            onError: () => setIsUploading(false)
          }
        );
      } else {
         // Create New
         createAchievementMutation.mutate(payload, {
            onSuccess: () => {
               setIsUploading(false);
               if (onSuccessCallback) onSuccessCallback(payload);
            },
            onError: () => setIsUploading(false)
         });
      }

    } catch (err) {
      console.error("Process Failed:", err);
      toast.error("Failed to save data (Upload or Database Error)");
      setIsUploading(false);
    }
  };

  return {
    form,
    handleSaveAchievement,
    isProcessing: createAchievementMutation.isPending || updateAchievementMutation.isPending || isUploading,
  };
};