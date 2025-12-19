import { Mail, Lock, Loader2 } from "lucide-react";
import { Link } from "react-router-dom";
import { useLoginForm } from "@/hooks/auth/useLoginForm";
import authContent from "@/data/auth-content.json";

// Shadcn UI Components
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { PasswordInput } from "@/components/ui/password-input";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";

export const LoginForm = () => {
  const { form, onSubmit, isLoading } = useLoginForm();
  const content = authContent.login;

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        
        {/* IDENTIFIER */}
        <FormField
          control={form.control}
          name="identifier"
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
              <div className="flex items-center justify-between">
                <FormLabel>{content.passwordLabel}</FormLabel>
                <Link 
                  to="/forgot-password" 
                  className="text-sm font-medium text-neon-cyan hover:underline transition-colors"
                >
                  Forgot password?
                </Link>
              </div>
              <FormControl>
                <div className="relative">
                  {/* Lock Icon needs z-10 to stay above the input background */}
                  <Lock className="absolute left-3 top-3 h-5 w-5 text-muted-foreground z-10" />
                  
                  {/* Password Input with built-in Eye Toggle */}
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