import { Mail, Lock, User, Loader2 } from "lucide-react";
import { useSignupForm } from "@/hooks/auth/useSignupForm";
import authContent from "@/data/auth-content.json";

// Shadcn UI Components
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { PasswordInput } from "@/components/ui/password-input"; // <--- Import this
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";

export const SignupForm = () => {
  const { form, onSubmit, isLoading } = useSignupForm();
  const content = authContent.register;

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        
        {/* USERNAME */}
        <FormField
          control={form.control}
          name="username"
          render={({ field }) => (
            <FormItem>
              <FormLabel>{content.usernameLabel}</FormLabel>
              <FormControl>
                <div className="relative">
                  <User className="absolute left-3 top-2.5 h-5 w-5 text-muted-foreground" />
                  <Input 
                    placeholder={content.usernamePlaceholder} 
                    className="pl-10" 
                    {...field} 
                  />
                </div>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* EMAIL */}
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

        {/* PASSWORD */}
        <FormField
          control={form.control}
          name="password"
          render={({ field }) => (
            <FormItem>
              <FormLabel>{content.passwordLabel}</FormLabel>
              <FormControl>
                <div className="relative">
                  {/* Left Icon */}
                  <Lock className="absolute left-3 top-3 h-5 w-5 text-muted-foreground z-10" />
                  
                  {/* Password Input (Eye on Right) */}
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

        {/* CONFIRM PASSWORD */}
        <FormField
          control={form.control}
          name="confirmPassword"
          render={({ field }) => (
            <FormItem>
              <FormLabel>{content.confirmPasswordLabel}</FormLabel>
              <FormControl>
                <div className="relative">
                  {/* Left Icon */}
                  <Lock className="absolute left-3 top-3 h-5 w-5 text-muted-foreground z-10" />
                  
                  {/* Password Input (Eye on Right) */}
                  <PasswordInput 
                    placeholder={content.confirmPasswordPlaceholder} 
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