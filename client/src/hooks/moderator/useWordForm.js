import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { wordBankSchema } from "@/validations/moderatorSchema"; // Ensure path is correct
import { useWordBankMutations } from "./useWordBankMutations";

export const useWordForm = ({ isEdit, editingWord, onCancel }) => {
  const { addWordMutation, editWordMutation } = useWordBankMutations();

  const form = useForm({
    resolver: zodResolver(wordBankSchema),
    defaultValues: {
      word: "",
    },
  });

  // Populate form if editing
  useEffect(() => {
    if (isEdit && editingWord) {
      form.setValue("word", editingWord.word);
    }
  }, [isEdit, editingWord, form]);

  const onSubmit = (data) => {
    if (isEdit && editingWord) {
      editWordMutation.mutate(
        { id: editingWord.id, data }, 
        { onSuccess: () => onCancel() } // Close form on success
      );
    } else {
      addWordMutation.mutate(
        data, 
        { onSuccess: () => onCancel() } // Close form on success
      );
    }
  };

  return {
    form,
    onSubmit,
    isLoading: addWordMutation.isPending || editWordMutation.isPending,
  };
};