import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { signupSchema } from "@/validations/authSchema";
import { useAuthMutations } from "./useAuthMutations";

export const useSignupForm = () => {
  const { signupMutation } = useAuthMutations();

  const form = useForm({
    resolver: zodResolver(signupSchema),
    defaultValues: {
      username: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
  });

  const onSubmit = (data) => {
    signupMutation.mutate(data);
  };

  return {
    form,
    onSubmit,
    isLoading: signupMutation.isPending,
  };
};