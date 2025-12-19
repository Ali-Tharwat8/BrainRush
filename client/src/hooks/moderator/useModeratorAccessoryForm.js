


import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { createAccessorySchema } from "@/validations/moderatorSchema"; // Ensure this path is correct
import { useShopMutations } from "./useModeratorShopMutations";
import api from "@/lib/axios";
import { toast } from "sonner";

export const useShopForm = ({ isEdit, initialData, onCancel }) => {
  const { createPackageMutation, updatePackageMutation } = useShopMutations();
  const [isUploading, setIsUploading] = useState(false);

  // 1. Setup Form with Zod
  const form = useForm({
    resolver: zodResolver(createAccessorySchema),
    defaultValues: {
      name: "",
      price: 0,
      framePhoto: "",
      backgroundPhoto: "",
      fontType: "",
      fontColor: "",
    },
  });

  // 2. Populate form if editing
  useEffect(() => {
    if (isEdit && initialData) {
      form.reset({
        name: initialData.name || "",
        price: initialData.price || 0,
        framePhoto: initialData.framePhoto || "",
        backgroundPhoto: initialData.backgroundPhoto || "",
        fontType: initialData.fontType || "",
        fontColor: initialData.fontColor || "",
      });
    }
  }, [isEdit, initialData, form]);

  // 3. Helper to Upload Files
  const uploadFile = async (file) => {
    if (!file) return null;
    const formData = new FormData();
    formData.append("file", file);
    const res = await api.post("/upload", formData);
    return res.data.url || res.data.secure_url;
  };

  // 4. The Submit Handler (Orchestrator)
  const onSubmit = async (data, filesObj) => {
    try {
      setIsUploading(true);

      // A. Upload Files if they exist (otherwise keep existing URLs)
      let finalFrameUrl = data.framePhoto;
      let finalBgUrl = data.backgroundPhoto;

      if (filesObj?.frameFile) {
        finalFrameUrl = await uploadFile(filesObj.frameFile);
      }
      if (filesObj?.bgFile) {
        finalBgUrl = await uploadFile(filesObj.bgFile);
      }

      // B. Prepare Payload
      const payload = {
        name: data.name,
        price: Number(data.price),
        framePhoto: finalFrameUrl,
        backgroundPhoto: finalBgUrl,
        fontType: data.fontType,
        fontColor: data.fontColor,
      };

      // C. Call Mutation
      if (isEdit && initialData?.id) {
        await updatePackageMutation.mutateAsync({ id: initialData.id, data: payload });
      } else {
        await createPackageMutation.mutateAsync(payload);
      }

      // D. Cleanup
      setIsUploading(false);
      onCancel(); // Close form
    } catch (error) {
      console.error("Form Submit Error:", error);
      toast.error("Process failed during upload or save.");
      setIsUploading(false);
    }
  };

  return {
    form,
    onSubmit, // This now expects (data, filesObj)
    isLoading: createPackageMutation.isPending || updatePackageMutation.isPending || isUploading,
  };
};