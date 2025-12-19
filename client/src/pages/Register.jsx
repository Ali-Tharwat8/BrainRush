import { Link } from "react-router-dom";
import { SignupForm } from "@/components/auth/SignupForm";
import authContent from "@/data/auth-content.json"; 

const Register = () => {
  // Shortcut to the specific section we need
  const content = authContent.register; 

  return (
    <div className="space-y-6">
      
      {/* HEADER (From JSON) */}
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold bg-gradient-to-r from-neon-magenta to-neon-purple bg-clip-text text-transparent">
          {content.title}
        </h1>
        <p className="text-muted-foreground">{content.subtitle}</p>
      </div>

      {/* THE FORM COMPONENT */}
      <SignupForm />

      {/* FOOTER (From JSON) */}
      <div className="text-center text-sm">
        <span className="text-muted-foreground">{content.haveAccount} </span>
        <Link
          to="/login"
          className="text-neon-cyan font-semibold hover:underline hover:text-neon-cyan/80 transition-all"
        >
          {content.loginLink}
        </Link>
      </div>
    </div>
  );
};

export default Register;