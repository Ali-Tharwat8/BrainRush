import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { resetPasswordSchema } from "@/validations/authSchema";
import { useAuthMutations } from "./useAuthMutations";

export const useResetPasswordForm = (token) => {
  const { resetPasswordMutation } = useAuthMutations();

  const form = useForm({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: {
      password: "",
      confirmPassword: "",
    },
  });

  const onSubmit = (data) => {
    // We pass both the token AND the form data to the mutation
    resetPasswordMutation.mutate({ token, data });
  };

  return {
    form,
    onSubmit,
    isLoading: resetPasswordMutation.isPending,
  };
};