import { useParams } from "react-router-dom";
import { Lock, Loader2 } from "lucide-react";
import { useResetPasswordForm } from "@/hooks/auth/useResetPasswordForm";
import authContent from "@/data/auth-content.json";

// Shadcn UI Components
import { Button } from "@/components/ui/button";
import { PasswordInput } from "@/components/ui/password-input"; // <--- Import this
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";

export const ResetPasswordForm = () => {
  const { token } = useParams();
  const { form, onSubmit, isLoading } = useResetPasswordForm(token);
  const content = authContent.resetPassword;

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        
        {/* NEW PASSWORD */}
        <FormField
          control={form.control}
          name="password"
          render={({ field }) => (
            <FormItem>
              <FormLabel>{content.passwordLabel}</FormLabel>
              <FormControl>
                <div className="relative">
                  <Lock className="absolute left-3 top-3 h-5 w-5 text-muted-foreground z-10" />
                  <PasswordInput 
                    placeholder={content.passwordPlaceholder} 
                    className="pl-10" 
                    {...field} 
                  />
                </div>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* CONFIRM NEW PASSWORD */}
        <FormField
          control={form.control}
          name="confirmPassword"
          render={({ field }) => (
            <FormItem>
              <FormLabel>{content.confirmPasswordLabel || "Confirm Password"}</FormLabel>
              <FormControl>
                <div className="relative">
                  <Lock className="absolute left-3 top-3 h-5 w-5 text-muted-foreground z-10" />
                  <PasswordInput 
                    placeholder={content.confirmPasswordPlaceholder || "Confirm new password"} 
                    className="pl-10" 
                    {...field} 
                  />
                </div>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* SUBMIT BUTTON */}
        <Button 
          type="submit" 
          className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-bold shadow-lg shadow-neon-cyan/20 transition-all hover:shadow-neon-cyan/40 mt-2" 
          disabled={isLoading}
        >
          {isLoading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" /> {authContent.common.loading}
            </>
          ) : (
            content.submitButton
          )}
        </Button>
      </form>
    </Form>
  );
};