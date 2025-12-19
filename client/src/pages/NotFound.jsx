import { useLocation, Link } from "react-router-dom";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import authContent from "@/data/auth-content.json"; 

const NotFound = () => {
  const location = useLocation();
  const content = authContent.notFound; 

  useEffect(() => {
    console.error("404 Error: Non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background text-foreground p-4">
      <div className="text-center space-y-6">
        {/* 404 Code */}
        <h1 className="text-9xl font-extrabold text-muted-foreground/20 select-none">
          {content.code}
        </h1>
        
        {/* Text Content */}
        <div className="space-y-2 animate-fade-in">
          <h2 className="text-3xl font-bold tracking-tight">
            {content.title}
          </h2>
          <p className="text-muted-foreground">
            {content.description}
          </p>
        </div>
        
        {/* Home Button */}
        <Link to="/">
          <Button size="lg" className="mt-4 shadow-lg shadow-primary/20">
            {content.homeButton}
          </Button>
        </Link>
      </div>
    </div>
  );
};

export default NotFound;