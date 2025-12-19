import React from "react";
import { useNavigate } from "react-router-dom";
import {
  ListChecks,
  ShoppingBag,
  Trophy,
  BookOpen,
  Plus,
  AlertCircle,
  Clock,
  ArrowRight,
  Users,
  Activity,
  TrendingUp,
  Gem,
  DollarSign,
  PieChart,
  Gamepad2,
} from "lucide-react";
import { useModDashboard } from "../../hooks/moderator/useModDashboard";
import { useAuth } from "@/context/AuthContext";
import { useDashboardStats } from "../../hooks/Admin/useDashboard";

// --- Helper Components ---

const formatNumber = (num) => {
  if (typeof num !== "number") return num || 0;
  return new Intl.NumberFormat("en-US", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 1,
  }).format(num);
};

const CategoryBar = ({ label, count, total, color }) => {
  const percentage = total > 0 ? (count / total) * 100 : 0;
  return (
    <div className="mb-4 last:mb-0 group">
      <div className="flex justify-between text-sm mb-1">
        <span className="text-gray-300 font-medium flex items-center gap-2">
          <span
            className="w-2 h-2 rounded-full"
            style={{ backgroundColor: color }}
          ></span>
          {label}
        </span>
        <span className="text-white font-bold">{count}</span>
      </div>
      <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-1000 ease-out"
          style={{ width: `${percentage}%`, backgroundColor: color }}
        ></div>
      </div>
    </div>
  );
};

const DashboardCard = ({ title, value, subtext, color, icon: Icon }) => (
  <div className="glass-card p-6 rounded-2xl border border-white/10 bg-white/5 hover:bg-white/10 transition-colors group h-full relative overflow-hidden">
    <div
      className="absolute top-0 right-0 p-4 opacity-5 group-hover:scale-150 transition-transform duration-500"
      style={{ color: color }}
    >
      <Icon size={80} />
    </div>
    <div className="flex justify-between items-start mb-4 relative z-10">
      <div
        className="p-3 rounded-xl group-hover:scale-110 transition-transform"
        style={{ backgroundColor: `${color}33`, color: color }}
      >
        <Icon size={24} />
      </div>
      {subtext && (
        <span className="text-xs text-gray-400 bg-black/20 px-2 py-1 rounded border border-white/5">
          {subtext}
        </span>
      )}
    </div>
    <h3 className="text-3xl font-display font-bold text-white mb-1 relative z-10">
      {formatNumber(value)}
    </h3>
    <p className="text-gray-400 text-sm font-medium relative z-10">{title}</p>
  </div>
);

const QuickAction = ({ label, icon: Icon, onClick, color = "#8b5cf6" }) => (
  <button
    className="flex flex-col items-center justify-center p-6 rounded-2xl border border-white/10 bg-white/5 transition-all group w-full hover:scale-105 transform"
    onClick={onClick}
    style={{ borderColor: `${color}33` }}
  >
    <div
      className="p-4 rounded-full mb-3 transition-colors"
      style={{ backgroundColor: "rgba(255,255,255,0.05)", color: color }}
    >
      <Icon size={24} />
    </div>
    <span className="text-sm font-semibold text-gray-300">{label}</span>
  </button>
);



// --- Main Component ---

const ModDashboard = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { stats: modStats, recentRequests, calculateTimeAgo, loading: modLoading } = useModDashboard();
  const { data: moreStats, isLoading: statsLoading, isError: statsError } = useDashboardStats();
  const isAdmin = user?.role?.toUpperCase() === "ADMIN";

  if (modLoading || statsLoading) {
    return (
      <div className="min-h-screen bg-[#0E0C15] flex items-center justify-center text-white">
        Loading Dashboard...
      </div>
    );
  }

  if (statsError) {
    return (
      <div className="min-h-screen bg-[#0E0C15] flex items-center justify-center text-red-400">
        Failed to load dashboard stats
      </div>
    );
  }

  const safeStats = moreStats || {
    totalUsersNum: 0,
    activePartiesNum: 0,
    totalRevenue: 0,
    avgHangmanScore: 0,
    avgQuizScore: 0,
    maxAccessoryPrice: 0,
    categoryStats: {},
  };

  const totalGames =
    (safeStats.categoryStats?.General || 0) +
    (safeStats.categoryStats?.Technology || 0) +
    (safeStats.categoryStats?.Science || 0) +
    (safeStats.categoryStats?.History || 0) +
    (safeStats.categoryStats?.Geography || 0) +
    (safeStats.categoryStats?.Sports || 0) +
    (safeStats.categoryStats?.Movies || 0) +
    (safeStats.categoryStats?.Music || 0) +
    (safeStats.categoryStats?.Gaming || 0);

  const handleReviewClick = (requestId) => {
    navigate(isAdmin ? "/admin/requests" : "/moderator/requests", {
      state: { openReview: true, reviewId: requestId },
    });
  };

  return (
    <div className="min-h-screen bg-[#0E0C15] p-6 lg:p-10 animate-in fade-in duration-500">
      <div className="max-w-7xl mx-auto space-y-8">
        <div>
          <h1 className="text-4xl font-display font-bold text-white mb-2">
            Dashboard
          </h1>
          <p className="text-gray-400">
            Welcome back, Moderator. Here is the platform overview.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            {/* Platform Stats */}
            <div>
              <h2 className="text-xl font-bold text-white mb-5 flex items-center gap-2">
                <Activity style={{ color: "#8b5cf6" }} /> Platform Statistics
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                <DashboardCard title="Total Users" value={safeStats.totalUsersNum} icon={Users} color="#4f46e5" />
                <DashboardCard title="Active Parties" value={safeStats.activePartiesNum} subtext="Live" icon={Activity} color="#22c55e" />
                <DashboardCard title="Total Revenue" value={safeStats.totalRevenue} subtext="Coins" icon={DollarSign} color="#eab308" />
                <DashboardCard title="Avg Hangman Score" value={safeStats.avgHangmanScore} icon={Gamepad2} color="#ec4899" />
                <DashboardCard title="Avg Quiz Score" value={safeStats.avgQuizScore} icon={ListChecks} color="#8b5cf6" />
                <DashboardCard title="Total Words" value={modStats.totalWordsNum || 0} icon={BookOpen} color="#06b6d4" />
              </div>
            </div>

            {/* Quick Actions */}
            <div>
              <h2 className="text-xl font-bold text-white mb-5 flex items-center gap-2">
                <Plus style={{ color: "#8b5cf6" }} /> Quick Actions
              </h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <QuickAction label="Add Word" icon={BookOpen} onClick={() => navigate(isAdmin ? "/admin/words" : "/moderator/words", { state: { openAddForm: true } })} color="#06b6d4" />
                <QuickAction label="Create Quiz" icon={ListChecks} onClick={() => navigate(isAdmin ? "/admin/quizzes" : "/moderator/quizzes", { state: { openAddForm: true } })} color="#8b5cf6" />
                <QuickAction label="New Item" icon={ShoppingBag} onClick={() => navigate(isAdmin ? "/admin/shop" : "/moderator/shop", { state: { openAddForm: true } })} color="#3b82f6" />
                <QuickAction label="Achievement" icon={Trophy} onClick={() => navigate(isAdmin ? "/admin/achievements" : "/moderator/achievements", { state: { openAddForm: true } })} color="#f97316" />
              </div>
            </div>
          </div>
          {/* RIGHT COLUMN */}
          <div className="space-y-8">
            <div className="glass-card p-6 rounded-2xl border border-white/10 bg-white/5 h-fit">
              <h2 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
                <PieChart style={{ color: "#3b82f6" }} size={20} /> Games by Category
              </h2>

              <div className="space-y-5">
                <CategoryBar label="General" count={safeStats.categoryStats?.General || 0} total={totalGames} color="#9ca3af" />
                <CategoryBar label="Technology" count={safeStats.categoryStats?.Technology || 0} total={totalGames} color="#06b6d4" />
                <CategoryBar label="Science" count={safeStats.categoryStats?.Science || 0} total={totalGames} color="#22c55e" />
                <CategoryBar label="History" count={safeStats.categoryStats?.History || 0} total={totalGames} color="#f59e0b" />
                <CategoryBar label="Geography" count={safeStats.categoryStats?.Geography || 0} total={totalGames} color="#f97316" />
                <CategoryBar label="Sports" count={safeStats.categoryStats?.Sports || 0} total={totalGames} color="#ef4444" />
                <CategoryBar label="Movies" count={safeStats.categoryStats?.Movies || 0} total={totalGames} color="#8b5cf6" />
                <CategoryBar label="Music" count={safeStats.categoryStats?.Music || 0} total={totalGames} color="#ec4899" />
                <CategoryBar label="Gaming" count={safeStats.categoryStats?.Gaming || 0} total={totalGames} color="#3b82f6" />
              </div>

              <div className="mt-6 pt-6 border-t border-white/10 flex justify-between items-center">
                <span className="text-gray-400 text-sm">Total Games</span>
                <span className="text-white font-bold">{formatNumber(totalGames)}</span>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4">
              <DashboardCard title="Shop Items" value={modStats.shopPackagesNum || 0} icon={ShoppingBag} color="#3b82f6" />
              <DashboardCard title="Achievements" value={modStats.achievementsNum || 0} icon={Trophy} color="#f97316" />
              <DashboardCard title="Top Item Price" value={safeStats.maxAccessoryPrice} subtext="Coins" icon={Gem} color="#10b981" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ModDashboard;
