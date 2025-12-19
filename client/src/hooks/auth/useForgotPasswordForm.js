import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { forgotPasswordSchema } from "@/validations/authSchema";
import { useAuthMutations } from "./useAuthMutations";

export const useForgotPasswordForm = () => {
  const { forgotPasswordMutation } = useAuthMutations();

  const form = useForm({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: {
      email: "",
    },
  });

  const onSubmit = (data) => {
    forgotPasswordMutation.mutate(data);
  };

  return {
    form,
    onSubmit,
    isLoading: forgotPasswordMutation.isPending,
  };
};