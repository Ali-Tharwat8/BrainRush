// src/components/Moderator/ModeratorLayout.jsx
import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, BookOpen, Layers, ShoppingBag, Trophy, ListChecks, User } from 'lucide-react';

const navItems = [
  { path: "/mod/dashboard", name: "Dashboard", icon: LayoutDashboard },
  { path: "/mod/words", name: "Word Bank", icon: BookOpen },
  { path: "/mod/quizzes", name: "Quiz Mgmt", icon: Layers },
  { path: "/mod/shop", name: "Shop Mgmt", icon: ShoppingBag },
  { path: "/mod/achievements", name: "Achievements", icon: Trophy },
  { path: "/mod/requests", name: "Requests", icon: ListChecks },
  { path: "/mod/profile", name: "Profile / Settings", icon: User },
];

const ModeratorLayout = ({ children }) => {
  return (
    <div className="min-h-screen bg-[#0E0C15] text-white flex pt-20"> {/* pt-20 for Header height */}
      
      {/* Sidebar Navigation */}
      <aside className="w-64 bg-[#14121a] border-r border-white/10 p-4 sticky top-20 h-[calc(100vh-80px)] overflow-y-auto flex-shrink-0">
        <nav className="space-y-2">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) => `
                flex items-center gap-3 p-3 rounded-lg font-semibold transition-colors duration-200
                ${isActive 
                  ? 'bg-violet-600 text-white shadow-lg shadow-violet-600/30' 
                  : 'text-gray-400 hover:bg-white/5 hover:text-white'
                }
              `}
            >
              <item.icon className="w-5 h-5 text-violet-400" />
              <span>{item.name}</span>
            </NavLink>
          ))}
        </nav>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 p-8">
        {children}
      </main>
    </div>
  );
};

export default ModeratorLayout;