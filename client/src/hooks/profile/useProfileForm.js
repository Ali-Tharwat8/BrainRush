

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { profileSchema } from "@/validations/profileSchema";
import { useProfileMutations } from "./useProfileMutations";
import api from "@/lib/axios"; 

export const useProfileForm = (initialData) => {
  const { updateProfileMutation } = useProfileMutations();
  const [isUploading, setIsUploading] = useState(false);

  const form = useForm({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      displayName: initialData?.displayName || "",
      bio: initialData?.bio || "",
      avatarUrl: initialData?.avatarUrl || ""
    }
  });

  // Updated to accept 'onSuccessCallback'
  const onValidSubmit = async (data, selectedFile, onSuccessCallback) => {
    try {
      let finalAvatarUrl = data.avatarUrl;

      // 1. Upload File
      if (selectedFile) {
        setIsUploading(true);
        const uploadData = new FormData();
        uploadData.append("file", selectedFile);

        const uploadRes = await api.post("/upload", uploadData);
        
        // Cloudinary URL**************************************************************************************************************************
        // finalAvatarUrl = uploadRes.data.url || uploadRes.data.secure_url;
        let rawUrl = uploadRes.data.url;
        finalAvatarUrl = rawUrl.replace("/upload/", "/upload/w_400,h_400,c_fill,f_auto,q_auto/");
        setIsUploading(false);
      }

      // 2. Prepare Payload
      const profilePayload = {
        displayName: data.displayName,
        bio: data.bio,
        avatarUrl: finalAvatarUrl
      };

      // 3. Mutate (Save to DB)
      updateProfileMutation.mutate(profilePayload, {
        onSuccess: () => {
           form.setValue("avatarUrl", finalAvatarUrl);
           
           // --- FIX: Trigger the callback to update Parent UI immediately ---
           if (onSuccessCallback) {
              onSuccessCallback(profilePayload);
           }
        }
      });

    } catch (err) {
      console.error("Upload failed", err);
      setIsUploading(false);
    }
  };

  // 4. Update the public handler
  const handleSaveProfile = (selectedFile, onSuccessCallback) => {
    // Pass the extra callback into the submit handler
    form.handleSubmit((validData) => onValidSubmit(validData, selectedFile, onSuccessCallback))();
  };

  return {
    form, 
    handleSaveProfile,
    isPending: updateProfileMutation.isPending || isUploading,
  };
};