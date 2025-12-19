import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { ForgotPasswordForm } from "@/components/auth/ForgotPasswordForm";
import authContent from "@/data/auth-content.json";

const ForgotPassword = () => {
  const content = authContent.forgotPassword;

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
      <ForgotPasswordForm />

      {/* FOOTER: Back to Login */}
      <div className="text-center text-sm">
        <Link
          to="/login"
          className="inline-flex items-center text-neon-cyan font-semibold hover:underline hover:text-neon-cyan/80 transition-all"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          {content.backToLogin}
        </Link>
      </div>
    </div>
  );
};

export default ForgotPassword;