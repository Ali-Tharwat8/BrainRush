import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { requestSchema } from "@/validations/requestSchema";
import { useRequestMutations } from "./useRequestMutations"; 

export const useRequestForm = () => {
  const { requestMutation } = useRequestMutations();
  const [processingId, setProcessingId] = useState(null);

  // 1. Initialize Form with Zod Resolver
  const form = useForm({
    resolver: zodResolver(requestSchema),
    defaultValues: {
      quizPackId: "" 
    }
  });

  // 2. Define what happens when Validation Passes
  const onValidSubmit = (data) => {
   
    setProcessingId(data.quizPackId); // Start loading spinner for this ID

    requestMutation.mutate(data, {
      onSettled: () => {
        setProcessingId(null); // Stop spinner
        form.reset(); // Clear form state
      }
    });
  };

  // 3. The Public Handler called by Button
  const handleRequest = (gameId) => {
    // A. Manually set the value in the form
    form.setValue("quizPackId", gameId);

   
    form.handleSubmit(onValidSubmit)();
  };

  return {
    handleRequest,
    processingId, 
    errors: form.formState.errors, 
    isLoading: requestMutation.isPending
  };
};