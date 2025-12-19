import { Mail, Loader2 } from "lucide-react";
import { useForgotPasswordForm } from "@/hooks/auth/useForgotPasswordForm";
import authContent from "@/data/auth-content.json";

// Shadcn UI Components
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";

export const ForgotPasswordForm = () => {
  const { form, onSubmit, isLoading } = useForgotPasswordForm();
  const content = authContent.forgotPassword;

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        
        {/* EMAIL FIELD */}
        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel>{content.emailLabel}</FormLabel>
              <FormControl>
                <div className="relative">
                  <Mail className="absolute left-3 top-2.5 h-5 w-5 text-muted-foreground" />
                  <Input 
                    placeholder={content.emailPlaceholder} 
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
          className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-bold shadow-lg shadow-neon-cyan/20 transition-all hover:shadow-neon-cyan/40" 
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