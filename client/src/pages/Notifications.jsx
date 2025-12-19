

import React, { useState, useMemo } from "react";

import {
  Bell,
  UserPlus,
  Gamepad2,
  AlertTriangle,
  Check,
  X,
  ArrowUpDown,
  Filter,
  Loader2
} from "lucide-react";
import { Button } from "../components/ui/button";
import { cn } from "../lib/utils";

// --- CUSTOM HOOKS ---
import { useNotifications } from "../hooks/social/useNotifications";
import { useNotificationActions_response } from "../hooks/social/useNotificationActions_response";

// --- CONSTANTS ---
const filterOptions = [
  { value: "all", label: "All" },
  { value: "friend_request", label: "Friend Requests" },
  { value: "invite", label: "Invites" },
  { value: "system", label: "System" },
];

const sortOptions = [
  { value: "newest", label: "Newest First" },
  { value: "oldest", label: "Oldest First" },
];

// --- HELPER: Fix Image URLs ---
const getImageUrl = (url) => {
  if (!url) return null;
  if (url.startsWith('http') || url.startsWith('data:image')) return url;
  const BASE_URL = "http://localhost:5000"; 
  return `${BASE_URL}${url.startsWith('/') ? '' : '/'}${url}`;
};

const Notifications = () => {
  // 1. Fetch Data
  const { data: notifications = [], isLoading, isError } = useNotifications();

  // 2. Actions Logic (Accept/Reject)
  const { handleAction, processingId } = useNotificationActions_response();

  // 3. Local UI State
  const [filterType, setFilterType] = useState("all");
  const [sortOrder, setSortOrder] = useState("newest");

  // 4. Derived Data (Filter & Sort)
  const filteredAndSortedNotifications = useMemo(() => {
    let result = [...notifications];

    // Filter
    if (filterType !== "all") {
      result = result.filter((n) => n.type === filterType);
    }

    // Sort
    result.sort((a, b) => {
      const dateA = new Date(a.date).getTime();
      const dateB = new Date(b.date).getTime();
      return sortOrder === "newest" ? dateB - dateA : dateA - dateB;
    });

    return result;
  }, [notifications, filterType, sortOrder]);

  const unreadCount = notifications.filter((n) => n.unread).length;

  // --- HANDLERS ---
  


  const handleMarkAllRead = () => {
    console.log("Mark all read clicked");
  };

  const formatDate = (dateString) => {
    if (!dateString) return "";
    const date = new Date(dateString);
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (minutes < 1) return "Just now";
    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    if (days === 1) return "Yesterday";
    return date.toLocaleDateString();
  };

  const getNotificationIcon = (type) => {
    switch (type) {
      case "friend_request":
        return UserPlus;
      case "invite":
        return Gamepad2;
      case "system":
        return AlertTriangle;
      default:
        return Bell;
    }
  };

  const getNotificationColor = (notification) => {
    if (notification.type === "friend_request") {
      if (notification.requestStatus === "accepted") return "bg-green-500/10 text-green-500";
      if (notification.requestStatus === "rejected") return "bg-red-500/10 text-red-500";
      return "bg-violet-500/10 text-violet-500";
    }

    switch (notification.type) {
      case "invite":
        return "bg-blue-500/10 text-blue-500";
      case "system":
        return "bg-yellow-500/10 text-yellow-500";
      default:
        return "bg-gray-500/10 text-gray-400";
    }
  };

  // --- RENDER ---

  if (isLoading) {
    return (
      <div className="min-h-screen pt-20 flex items-center justify-center text-violet-400">
        <Loader2 className="w-8 h-8 animate-spin" />
      </div>
    );
  }

  if (isError) {
    return (
      <div className="min-h-screen pt-20 flex items-center justify-center text-red-400">
        Failed to load notifications.
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-20 pb-8 px-4 bg-[#0E0C15]">
      <div className="container mx-auto max-w-3xl">

        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-3xl sm:text-4xl font-display font-bold text-white mb-2">
              Notifications
            </h1>
            <p className="text-gray-400">
              {unreadCount > 0
                ? `${unreadCount} unread notifications`
                : "All caught up!"}
            </p>
          </div>

          {unreadCount > 0 && (
            <Button
              variant="outline"
              size="sm"
              onClick={handleMarkAllRead}
              className="border-white/10 hover:bg-white/5 text-gray-300"
            >
              <Check className="w-4 h-4 mr-2" />
              Mark all read
            </Button>
          )}
        </div>

        {/* Controls: Filter & Sort */}
        <div className="glass-card rounded-xl p-4 mb-6 flex flex-wrap gap-4 items-center justify-between border border-white/10 bg-white/5">
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-gray-400" />
            <div className="flex gap-2 flex-wrap">
              {filterOptions.map((option) => (
                <button
                  key={option.value}
                  onClick={() => setFilterType(option.value)}
                  className={cn(
                    "px-3 py-1.5 rounded-lg text-sm font-medium transition-all",
                    filterType === option.value
                      ? "bg-violet-600 text-white"
                      : "bg-white/5 text-gray-400 hover:bg-white/10"
                  )}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-2">
            <ArrowUpDown className="w-4 h-4 text-gray-400" />
            <select
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value)}
              className="bg-black/20 text-gray-300 px-3 py-1.5 rounded-lg text-sm border border-white/10 focus:ring-2 focus:ring-violet-500 outline-none cursor-pointer"
            >
              {sortOptions.map((option) => (
                <option key={option.value} value={option.value} className="bg-[#0E0C15]">
                  {option.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Notifications List */}
        <div className="space-y-3">
          {filteredAndSortedNotifications.map((notification) => {
            const Icon = getNotificationIcon(notification.type);
            const isProcessing = processingId === notification.id;
            
            // --- ACCESSORY DATA ---
            const avatarUrl = getImageUrl(notification.senderAvatar);
          
            const fontType = notification.senderFontType || notification.fontType || 'sans-serif';
            const fontColor = notification.senderFontColor || notification.fontColor || '#FFFFFF';

            return (
              <div
                key={notification.id}
                className={cn(
                  "glass-card rounded-xl p-4 border transition-all duration-300 bg-white/5",
                  notification.unread
                    ? "border-violet-500/20 bg-violet-500/5"
                    : "border-white/5"
                )}
              >
                <div className="flex items-start gap-4">

                  {/* --- AVATAR + FRAME LOGIC --- */}
                  <div className="shrink-0 relative w-12 h-12"> 
                   
                    {avatarUrl ? (
                        <img 
                          src={avatarUrl} 
                          alt="Sender" 
                          className="w-full h-full rounded-xl object-cover border border-white/10 relative z-10"
                          // Fallback if image fails to load
                          onError={(e) => {
                              e.target.onerror = null;
                              e.target.style.display = 'none'; 
                              e.target.nextSibling.style.display = 'flex'; 
                          }}
                        />
                    ) : (
                        <div className={cn("w-full h-full rounded-xl flex items-center justify-center relative z-10", getNotificationColor(notification))}>
                           <Icon className="w-6 h-6" />
                        </div>
                    )}
                    
                    {/* Hidden fallback div for broken images */}
                    {avatarUrl && (
                       <div 
                          style={{display: 'none'}} 
                          className={cn("w-full h-full rounded-xl flex items-center justify-center relative z-10", getNotificationColor(notification))}
                       >
                          <Icon className="w-6 h-6" />
                       </div>
                    )}
                  </div>

                  <div className="flex-1 min-w-0">

                    <div className="flex items-center gap-2 mb-1">
                      {/* Name with Custom Font/Color - No Click Event */}
                      <h3 
                        className="font-semibold"
                        style={{ 
                            fontFamily: fontType, 
                            color: fontColor
                        }}
                      >
                          {notification.senderName || "System Notification"}
                      </h3>

                      {notification.unread && (
                        <span className="w-2 h-2 rounded-full bg-violet-500" />
                      )}
                    </div>

                    <p className="text-gray-400 text-sm mb-1">
                      {notification.message}
                    </p>

                    <span className="text-xs text-gray-500">
                      {formatDate(notification.date)}
                    </span>

                    {/* Friend Request Action Buttons */}
                    {notification.type === "friend_request" &&
                      notification.requestStatus === "pending" && (
                        <div className="flex gap-2 mt-3">
                          <Button
                            size="sm"
                            onClick={() => handleAction(notification, 'accept')}
                            disabled={isProcessing}
                            className="bg-green-600 hover:bg-green-500 text-white min-w-[90px]"
                          >
                            {isProcessing ? (
                                <Loader2 className="w-4 h-4 animate-spin" />
                            ) : (
                                <>
                                    <Check className="w-4 h-4 mr-1" /> Accept
                                </>
                            )}
                          </Button>

                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => handleAction(notification, 'reject')}
                            disabled={isProcessing}
                            className="border-red-500/50 text-red-400 hover:bg-red-500/10 min-w-[90px]"
                          >
                             {isProcessing ? (
                                <Loader2 className="w-4 h-4 animate-spin" />
                            ) : (
                                <>
                                    <X className="w-4 h-4 mr-1" /> Decline
                                </>
                            )}
                          </Button>
                        </div>
                      )}

                    {/* Request Status Feedback (Accepted/Rejected) */}
                    {notification.type === "friend_request" &&
                      notification.requestStatus !== "pending" && (
                        <div className="mt-2 text-sm font-medium flex items-center gap-2">
                            {notification.requestStatus === 'accepted' && (
                                <span className="text-green-500 flex items-center gap-1">
                                    <Check className="w-4 h-4" /> Request Accepted
                                </span>
                            )}
                            {notification.requestStatus === 'rejected' && (
                                <span className="text-red-500 flex items-center gap-1">
                                    <X className="w-4 h-4" /> Request Declined
                                </span>
                            )}
                        </div>
                    )}

                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Empty State */}
        {filteredAndSortedNotifications.length === 0 && (
          <div className="glass-card rounded-2xl p-12 text-center border border-white/10 bg-white/5">
            <Bell className="w-16 h-16 mx-auto text-gray-600 mb-4" />
            <h3 className="font-display text-xl font-semibold text-white mb-2">
              No notifications
            </h3>
            <p className="text-gray-400">
              {filterType !== "all"
                ? `No ${filterType.replace("_", " ")} notifications found.`
                : "You're all caught up! Check back later."}
            </p>
          </div>
        )}

      </div>
    </div>
  );
};

export default Notifications;