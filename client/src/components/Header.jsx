

import { Link, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  ShoppingBag,
  Trophy,
  BookOpen,
  Layers,
  ListChecks,
  Users,
  User,
  Gamepad2,
  Bell,
  ShoppingCart,
  Home,
  FileText,
  LogOut,
} from "lucide-react";
import { FiUsers } from "react-icons/fi";
import { cn } from "@/lib/utils";
import { brainwaveSymbol } from "../assets";
import MenuSvg from "../assets/svg/MenuSvg";
import SVGButton from "./SVGButton";
import { HamburgerMenu } from "./design/Header";
import { useState } from "react";
import { useAuthMutations } from "@/hooks/auth/useAuthMutations";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/context/AuthContext";

const Header = () => {
  const location = useLocation();
  const currPath = location.pathname;
  const [openNavigation, setOpenNavigation] = useState(false);

  
  const { user } = useAuth();
  const isModerator = user?.role?.toUpperCase() === "MODERATOR";
  const isAdmin = user?.role?.toUpperCase() === "ADMIN";

  const { logoutMutation } = useAuthMutations();

  const handleLogout = () => {
    logoutMutation.mutate();
  };

  const toggleNavigation = () => setOpenNavigation(!openNavigation);
  const handleClick = () => setOpenNavigation(false);

  const playerLinks = [
    { path: "/dashboard", label: "Home", icon: Home },
    { path: "/friends", label: "Friends", icon: Users },
    { path: "/profile", label: "Profile", icon: User },
    { path: "/quiz-library", label: "Quiz Library", icon: Gamepad2 },
    { path: "/notifications", label: "Notifications", icon: Bell },
    { path: "/shop", label: "Shop", icon: ShoppingCart },
  ];

  const moderatorLinks = [
    { path: "/moderator/dashboard", label: "Dashboard", icon: LayoutDashboard },
    { path: "/moderator/words", label: "Words", icon: BookOpen },
    { path: "/moderator/quizzes", label: "Quizzes", icon: Layers },
    { path: "/moderator/shop", label: "Shop", icon: ShoppingBag },
    { path: "/moderator/achievements", label: "Achievements", icon: Trophy },
    { path: "/moderator/requests", label: "Requests", icon: ListChecks },
    { path: "/moderator/settings", label: "Settings", icon: User },
  ];

  const adminLinks = [
    { path: "/admin/dashboard", label: "Dashboard", icon: LayoutDashboard },
    { path: "/admin/words", label: "Words", icon: BookOpen },
    { path: "/admin/quizzes", label: "Quizzes", icon: Layers },
    { path: "/admin/shop", label: "Shop", icon: ShoppingBag },
    { path: "/admin/achievements", label: "Achievements", icon: Trophy },
    { path: "/admin/requests", label: "Requests", icon: ListChecks },

    { path: "/admin/reports", label: "Reports", icon: FileText },
    { path: "/admin/manageUsers", label: "Users", icon: FiUsers },
    { path: "/admin/settings", label: "Settings", icon: User },
  ];

  const links = isModerator
    ? moderatorLinks
    : isAdmin
    ? adminLinks
    : playerLinks;

  // Header logo redirects based on role
  const homeLink = isModerator
    ? "/moderator/dashboard"
    : isAdmin
    ? "/admin/dashboard"
    : "/dashboard";

  return (
    <div
      className={`fixed top-0 left-0 w-full z-50 bg-black border-b border-n-6 lg:bg-n-8/90 lg:backdrop-blur-sm ${
        openNavigation ? "bg-n-8" : ""
      }`}
    >
      <div className="flex items-center px-5 lg:px-7.5 xl:px-10 max-lg:py-4">
        <Link
          className="flex items-center space-x-1 w-[12rem] xl:mr-8"
          to={homeLink}
        >
          <img
            className="block lg:w-[3rem] w-[2.5rem]"
            src={brainwaveSymbol}
            alt="BrainWave"
          />
          <span className="text-n-1 font-semibold text-2xl lg:text-3xl">
            BrainRush
          </span>
        </Link>

        <nav
          className={`${
            openNavigation ? "flex" : "hidden"
          } fixed top-[4.75rem] backdrop-blur-md left-0 right-0 bottom-0 bg-n-8 lg:static lg:flex lg:mx-auto lg:bg-transparent`}
        >
          <div className="relative z-2 flex max-lg:gap-3 flex-col items-center space-x-2 justify-center m-auto lg:flex-row">
            {links.map((item) => {
              const Icon = item.icon;
              const isActive = currPath === item.path;
           
              const label = item.label || item.name;

              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={cn(
                    "flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all duration-300",
                    isActive
                      ? "bg-primary/20 text-primary border border-primary/30 shadow-[0_0_15px_hsl(var(--primary)/0.3)]"
                      : "text-muted-foreground hover:text-foreground hover:bg-muted"
                  )}
                  onClick={handleClick}
                >
                  <Icon className="w-4 h-4" />
                  <span className="text-sm max-lg:text-2xl">{label}</span>
                </Link>
              );
            })}

            <Button
              variant="ghost"
              size="icon"
              onClick={handleLogout}
              className="text-muted-foreground hover:text-destructive hover:bg-destructive/10 rounded-full lg:ml-4"
              title="Logout"
            >
              <LogOut className="w-5 h-5" />
            </Button>
          </div>
          <HamburgerMenu />
        </nav>

        <SVGButton
          className="ml-auto lg:hidden"
          variant="SVG"
          px="px-3"
          onClick={toggleNavigation}
        >
          <MenuSvg openNavigation={openNavigation} />
        </SVGButton>
      </div>
    </div>
  );
};

export default Header;
