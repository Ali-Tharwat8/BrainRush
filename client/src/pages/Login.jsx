import { Link } from "react-router-dom";
import { LoginForm } from "@/components/auth/LoginForm";
import authContent from "@/data/auth-content.json";

const Login = () => {
  const content = authContent.login;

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
      <LoginForm />

      {/* FOOTER */}
      <div className="text-center text-sm">
        <span className="text-muted-foreground">{content.noAccount} </span>
        <Link
          to="/register"
          className="text-neon-cyan font-semibold hover:underline hover:text-neon-cyan/80 transition-all"
        >
          {content.signupLink}
        </Link>
      </div>
    </div>
  );
};

export default Login;