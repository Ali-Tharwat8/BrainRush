



import { useEffect } from "react";
import { useForm, useFieldArray } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { quizPackSchema } from "@/validations/moderatorSchema"; 
import { useQuizMutations } from "./useModeratorQuizMutation"; 

export const useQuizForm = (initialData, onClose) => {
  const { createMutation, updateMutation, uploadMutation } = useQuizMutations();

  const { 
    register, 
    control, 
    handleSubmit, 
    setValue, 
    watch, 
    formState: { errors, isSubmitting } 
  } = useForm({
    resolver: zodResolver(quizPackSchema),
    defaultValues: {
      title: "",
      description: "",
      category: "Technology",
      image: "",
      // UPDATED: Default question has no image field
      questionsList: [{ text: "", answer: "" }]
    }
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: "questionsList"
  });

  useEffect(() => {
    if (initialData) {
      setValue("title", initialData.title);
      setValue("description", initialData.description);
      setValue("image", initialData.image);
      setValue("category", initialData.category || "General");
      
      const formattedQuestions = initialData.questionsList?.map(q => ({
         text: q.text,
         answer: q.answer
         // No image mapping needed
      })) || [{ text: "", answer: "" }];
      
      setValue("questionsList", formattedQuestions);
    }
  }, [initialData, setValue]);

  // --- HANDLERS ---

  // 1. Pack Cover Image (Still Needed)
  const handleCoverSelect = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
       const url = await uploadMutation.mutateAsync(file);
       setValue("image", url, { shouldValidate: true });
    } catch (err) {}
  };

  const removeCoverImage = () => setValue("image", "");

  // 2. Submit
  const onSubmit = (data) => {
    if (initialData) {
      updateMutation.mutate(
        { id: initialData.id, data },
        { onSuccess: onClose }
      );
    } else {
      createMutation.mutate(data, { onSuccess: onClose });
    }
  };

  return {
    register,
    submitForm: handleSubmit(onSubmit),
    errors,
    isSubmitting: isSubmitting || uploadMutation.isPending || createMutation.isPending || updateMutation.isPending,
    watch,
    questions: fields,
    // UPDATED: Append only text/answer
    appendQuestion: () => append({ text: "", answer: "" }),
    removeQuestion: remove,
    handleCoverSelect,
    removeCoverImage
  };
};