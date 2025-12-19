

import { useState } from "react";
import { useForm, useFieldArray } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { quizPackSchema } from "@/validations/quizSchema"; 
import { usePlayerQuizMutations } from "./usePlayerQuizMutations"; 
import api from "@/lib/axios"; 

export const usePlayerQuizForm = (initialData, onClose) => {
  const { createMutation } = usePlayerQuizMutations(onClose);
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [coverFile, setCoverFile] = useState(null);

  const { register, control, handleSubmit, formState: { errors }, watch, setValue } = useForm({
    resolver: zodResolver(quizPackSchema),
    defaultValues: initialData || {
      title: "",
      description: "",
      category: "General", 
      image: "", 
      questionsList: [{ text: "", answer: "" }],
    },
  });

  const { fields: questions, append: appendQuestion, remove: removeQuestion } = useFieldArray({
    control,
    name: "questionsList",
  });

  // --- Handlers ---
  const handleCoverSelect = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      setCoverFile(file);
      const previewUrl = URL.createObjectURL(file);
      setValue("image", previewUrl, { shouldValidate: true });
    }
  };

  const removeCoverImage = () => {
    setCoverFile(null);
    setValue("image", "", { shouldValidate: true });
  };

  // --- SUBMIT HANDLER ---
  const submitForm = handleSubmit(async (data) => {
    setIsSubmitting(true);
    
    try {
      // 1. Start with the existing image string (if any)
      let finalImageUrl = data.image;

      // 2. Upload Image (if new file selected)
      if (coverFile) {
        const formData = new FormData();
        formData.append("file", coverFile);
        
        // Upload to backend
        const uploadRes = await api.post("/upload", formData); 
        
        // Get the URL
        let uploadedUrl = uploadRes.data.url || uploadRes.data.secure_url;
        
        // Apply Cloudinary transformation if needed
        if (uploadedUrl && uploadedUrl.includes("/upload/")) {
             uploadedUrl = uploadedUrl.replace("/upload/", "/upload/w_800,c_limit,f_auto,q_auto/");
        }
        
        finalImageUrl = uploadedUrl;
      }

      // 3. Prepare Payload EXACTLY as requested
      const payload = {
        title: data.title,
        description: data.description,
        category: data.category || "General",
        
        // Matches your request: key is 'image', not 'coverUrl'
        image: finalImageUrl, 
        
        // Matches your request: key is 'questionsList'
        questionsList: data.questionsList.map(q => ({
            text: q.text,
            answer: q.answer
        }))
      };

      console.log("🚀 Sending Payload:", payload); // Verify in console

      // 4. Send to Backend
      await createMutation.mutateAsync(payload);
      
    } catch (error) {
      console.error("Save Draft Failed:", error);
    } finally {
      setIsSubmitting(false);
    }
  });

  return {
    register,
    submitForm, 
    errors,
    isSubmitting,
    watch,
    questions,
    appendQuestion,
    removeQuestion,
    handleCoverSelect,
    removeCoverImage
  };
};