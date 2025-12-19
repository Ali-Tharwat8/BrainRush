import { Toaster } from "@/components/ui/sonner";
import { Loader2 } from "lucide-react";
import {
  BrowserRouter,
  Routes,
  Route,
  Outlet,
  Navigate,
  useLocation,
} from "react-router-dom";
import { AuthProvider, useAuth } from "@/context/AuthContext";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { SocketProvider } from "@/context/SocketContext";

// --- LAYOUTS ---
import AuthLayout from "@/layouts/AuthLayout";

// --- PUBLIC pages ---
import Index from "@/pages/Index";
import NotFound from "@/pages/NotFound";

// --- AUTHENTICATION ---
import Login from "@/pages/Login";
import Register from "@/pages/Register";
import ForgotPassword from "@/pages/ForgotPassword";
import ResetPassword from "@/pages/ResetPassword";

// --- APP UI IMPORTS ---
import Header from "./components/Header.jsx";
import ButtonGradient from "./assets/svg/ButtonGradient.jsx";

// --- PLAYER pages (General) ---
import Home from "./pages/dashboard/Home.jsx";
import Profile from "./pages/Profile.jsx";
import PublicProfilePage from "./pages/PublicProfilePage.jsx";
import Shop from "./pages/Shop.jsx";
import Friends from "./pages/Friends.jsx";
import Notifications from "./pages/Notifications.jsx";
import CreateGame from "./pages/CreateGame.jsx";
import AddFriend from "./pages/addFriend.jsx";
import Party from "./pages/Party.jsx";

// --- NEW ACTIVE GAME ORCHESTRATOR ---
import GameRoom from "@/pages/games/Game.jsx";
import Lobby from "@/pages/games/Lobby.jsx";
import QuizLibrary from "@/pages/games/QuizLibrary.jsx";
import Chat from "@/pages/chat/chat.jsx";
import InviteListener from "@/components/game/InviteListener"; // FROM CODE 1

// --- MODERATOR pages ---
import ModDashboard from "./pages/Moderator/ModDashboard.jsx";
import ModWordBank from "./pages/Moderator/ModWordBank.jsx";
import ModQuizzes from "./pages/Moderator/ModQuizzes.jsx";
import ModShop from "./pages/Moderator/ModShop.jsx";
import ModAchievements from "./pages/Moderator/ModAchievements.jsx";
import ModRequests from "./pages/Moderator/ModRequests.jsx";
import ModSettings from "./pages/Moderator/ModSettings.jsx";

// --- ADMIN pages (FROM CODE 2) ---
import ViewReports from "./pages/Admin/ViewReports.jsx";
import AdUsers from "./pages/Admin/AdUsers.jsx";

const queryClient = new QueryClient();

// 1. LAYOUT COMPONENT
const MainAppLayout = () => {
  return (
    <>
      <ButtonGradient />
      <div className="pt-[4.75rem] lg:pt-[5.25rem] overflow-hidden min-h-screen bg-[#0E0C15]">
        <InviteListener />
        <Header />
        <Outlet />
      </div>
    </>
  );
};

// 2. ROLE GUARD
const RoleGuard = ({ allowedRoles, children }) => {
  const { user, isLoading } = useAuth();
  const location = useLocation();

  if (isLoading) {
    return (
      <div className="h-screen flex items-center justify-center text-white bg-[#0E0C15]">
        <Loader2 className="w-10 h-10 animate-spin text-neon-cyan" />
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  const userRole = user.role?.toUpperCase() || "PLAYER";

  if (!allowedRoles.includes(userRole)) {
    if (userRole === "PLAYER") return <Navigate to="/dashboard" replace />;
    if (userRole === "MODERATOR")
      return <Navigate to="/moderator/dashboard" replace />;
    if (userRole === "ADMIN") return <Navigate to="/admin/dashboard" replace />;
    return <Navigate to="/" replace />;
  }

  return children;
};

// 3. ROOT REDIRECTOR
const RootRedirect = () => {
  const { user, isLoading } = useAuth();
  if (isLoading) return <div className="h-screen bg-[#0E0C15]" />;

  if (user) {
    const role = user.role?.toUpperCase();
    if (role === "MODERATOR")
      return <Navigate to="/moderator/dashboard" replace />;
    if (role === "ADMIN") return <Navigate to="/admin/dashboard" replace />;
    return <Navigate to="/dashboard" replace />;
  }

  return <Index />;
};

// 4. MAIN APP COMPONENT
const App = () => (
  <QueryClientProvider client={queryClient}>
    <Toaster />
    <BrowserRouter>
      <AuthProvider>
        <SocketProvider>
          <Routes>
            {/* --- ROOT PATH --- */}
            <Route path="/" element={<RootRedirect />} />

            {/* --- PUBLIC AUTH ROUTES --- */}
            <Route element={<AuthLayout />}>
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/forgot-password" element={<ForgotPassword />} />
              <Route
                path="/reset-password/:token"
                element={<ResetPassword />}
              />
            </Route>

            {/* --- PROTECTED ROUTES --- */}
            <Route element={<MainAppLayout />}>
              {/* === PLAYER DASHBOARD & TOOLS === */}
              <Route
                path="/dashboard"
                element={
                  <RoleGuard allowedRoles={["PLAYER"]}>
                    <Home />
                  </RoleGuard>
                }
              />
              <Route
                path="/profile"
                element={
                  <RoleGuard allowedRoles={["PLAYER"]}>
                    <Profile />
                  </RoleGuard>
                }
              />
              <Route
                path="/player/:userId"
                element={
                  <RoleGuard allowedRoles={["PLAYER"]}>
                    <PublicProfilePage />
                  </RoleGuard>
                }
              />
              <Route
                path="/shop"
                element={
                  <RoleGuard allowedRoles={["PLAYER"]}>
                    <Shop />
                  </RoleGuard>
                }
              />
              <Route
                path="/friends"
                element={
                  <RoleGuard allowedRoles={["PLAYER"]}>
                    <Friends />
                  </RoleGuard>
                }
              />
              <Route
                path="/add-friend"
                element={
                  <RoleGuard allowedRoles={["PLAYER"]}>
                    <AddFriend />
                  </RoleGuard>
                }
              />
              <Route
                path="/notifications"
                element={
                  <RoleGuard allowedRoles={["PLAYER"]}>
                    <Notifications />
                  </RoleGuard>
                }
              />
              <Route
                path="/chat/:username"
                element={
                  <RoleGuard allowedRoles={["PLAYER"]}>
                    <Chat />
                  </RoleGuard>
                }
              />
              <Route
                path="/party/:id"
                element={
                  <RoleGuard allowedRoles={["PLAYER"]}>
                    <Party />
                  </RoleGuard>
                }
              />

              {/* === GAME LIBRARY === */}
              <Route
                path="/quiz-library"
                element={
                  <RoleGuard allowedRoles={["PLAYER"]}>
                    <QuizLibrary />
                  </RoleGuard>
                }
              />

              {/* === MODERATOR DASHBOARD === */}
              <Route
                path="/moderator/dashboard"
                element={
                  <RoleGuard allowedRoles={["MODERATOR"]}>
                    <ModDashboard />
                  </RoleGuard>
                }
              />
              <Route
                path="/moderator/words"
                element={
                  <RoleGuard allowedRoles={["MODERATOR"]}>
                    <ModWordBank />
                  </RoleGuard>
                }
              />
              <Route
                path="/moderator/quizzes"
                element={
                  <RoleGuard allowedRoles={["MODERATOR"]}>
                    <ModQuizzes />
                  </RoleGuard>
                }
              />
              <Route
                path="/moderator/shop"
                element={
                  <RoleGuard allowedRoles={["MODERATOR"]}>
                    <ModShop />
                  </RoleGuard>
                }
              />
              <Route
                path="/moderator/achievements"
                element={
                  <RoleGuard allowedRoles={["MODERATOR"]}>
                    <ModAchievements />
                  </RoleGuard>
                }
              />
              <Route
                path="/moderator/requests"
                element={
                  <RoleGuard allowedRoles={["MODERATOR"]}>
                    <ModRequests />
                  </RoleGuard>
                }
              />
              <Route
                path="/moderator/settings"
                element={
                  <RoleGuard allowedRoles={["MODERATOR"]}>
                    <ModSettings />
                  </RoleGuard>
                }
              />

              {/* === ADMIN DASHBOARD === */}
              <Route
                path="/admin/dashboard"
                element={
                  <RoleGuard allowedRoles={["ADMIN"]}>
                    <ModDashboard />
                  </RoleGuard>
                }
              />
              <Route
                path="/admin/words"
                element={
                  <RoleGuard allowedRoles={["ADMIN"]}>
                    <ModWordBank />
                  </RoleGuard>
                }
              />
              <Route
                path="/admin/quizzes"
                element={
                  <RoleGuard allowedRoles={["ADMIN"]}>
                    <ModQuizzes />
                  </RoleGuard>
                }
              />
              <Route
                path="/admin/shop"
                element={
                  <RoleGuard allowedRoles={["ADMIN"]}>
                    <ModShop />
                  </RoleGuard>
                }
              />
              <Route
                path="/admin/achievements"
                element={
                  <RoleGuard allowedRoles={["ADMIN"]}>
                    <ModAchievements />
                  </RoleGuard>
                }
              />
              <Route
                path="/admin/requests"
                element={
                  <RoleGuard allowedRoles={["ADMIN"]}>
                    <ModRequests />
                  </RoleGuard>
                }
              />
              <Route
                path="/admin/reports"
                element={
                  <RoleGuard allowedRoles={["ADMIN"]}>
                    <ViewReports />
                  </RoleGuard>
                }
              />
              <Route
                path="/admin/manageUsers"
                element={
                  <RoleGuard allowedRoles={["ADMIN"]}>
                    <AdUsers />
                  </RoleGuard>
                }
              />
              <Route
                path="/admin/settings"
                element={
                  <RoleGuard allowedRoles={["ADMIN"]}>
                    <ModSettings />
                  </RoleGuard>
                }
              />
            </Route>

            {/* === GAME ROOMS === */}
            <Route
              path="/lobby/:roomCode"
              element={
                <RoleGuard allowedRoles={["PLAYER"]}>
                  <Lobby />
                </RoleGuard>
              }
            />
            <Route
              path="/game/:gameType/:roomCode"
              element={
                <RoleGuard allowedRoles={["PLAYER"]}>
                  <GameRoom />
                </RoleGuard>
              }
            />

            {/* --- 404 --- */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </SocketProvider>
      </AuthProvider>
    </BrowserRouter>
  </QueryClientProvider>
);

export default App;
