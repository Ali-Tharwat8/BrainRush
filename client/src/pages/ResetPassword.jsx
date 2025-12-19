import { ResetPasswordForm } from "@/components/auth/ResetPasswordForm";
import authContent from "@/data/auth-content.json";

const ResetPassword = () => {
  const content = authContent.resetPassword;

  return (
    <div className="space-y-6">
      
      {/* HEADER */}
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold bg-gradient-to-r from-neon-magenta to-neon-purple bg-clip-text text-transparent">
          {content.title}
        </h1>
        <p className="text-muted-foreground">{content.subtitle}</p>
      </div>

      {/* COMPONENT */}
      <ResetPasswordForm />

    </div>
  );
};

export default ResetPassword;