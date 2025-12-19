
import React from 'react';
import { ArrowLeft, Star, Users, Check, X, CheckCircle, Ban, Clock } from "lucide-react";

const ModReview = ({ request, onBack, onDecision }) => {
  if (!request) return null;

  // --- DATA NORMALIZATION ---
  const questions = request.questionsList || request.questions || [];
  const authorName = request.author || request.user || "Unknown";
  const questionCount = questions.length;

  // Normalize Status (Handle "Pending", "rejected", "Accepted", etc.)
  const rawStatus = request.status || 'pending';
  const status = rawStatus.toLowerCase().trim();

  // --- HELPER: FOOTER ACTIONS ---
  const renderFooterActions = () => {
    switch (status) {
      case 'pending':
      case 'pending review':
        return (
          <>
            <button 
                onClick={() => onDecision(request.id, 'Rejected')} 
                className="flex items-center gap-2 px-6 py-3 rounded-xl bg-red-500/10 hover:bg-red-500/20 text-red-500 border border-red-500/20 transition-all font-medium"
            >
                <X size={20} /> Reject
            </button>

            <button 
                onClick={() => onDecision(request.id, 'Accepted')} 
                className="flex items-center gap-2 px-6 py-3 rounded-xl bg-green-500 hover:bg-green-600 text-white shadow-lg shadow-green-500/20 transition-all font-medium"
            >
                <CheckCircle size={20} /> Accept & Publish
            </button>
          </>
        );

      case 'accepted':
      case 'approved':
        return (
          <div className="px-6 py-3 rounded-xl bg-green-500/10 text-green-500 border border-green-500/20 font-medium flex items-center gap-2 cursor-default select-none animate-in fade-in">
            <Check size={20} /> Accepted
          </div>
        );

      case 'rejected':
        return (
          <div className="px-6 py-3 rounded-xl bg-red-500/10 text-red-500 border border-red-500/20 font-medium flex items-center gap-2 cursor-default select-none animate-in fade-in">
            <Ban size={20} /> Rejected
          </div>
        );

      default:
        return <span className="text-gray-500 px-4 py-2 capitalize">Status: {status}</span>;
    }
  };

  return (
    <div className="min-h-screen animate-in fade-in duration-300">
      <div className="max-w-4xl mx-auto">
        
        {/* Navigation */}
        <button 
          onClick={onBack}
          className="mb-6 flex items-center text-gray-400 hover:text-white transition-colors"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Requests
        </button>

        {/* Hero Section */}
        <div className="glass-card rounded-3xl overflow-hidden border border-white/10 mb-8 bg-[#1a1625]">
          <div className="relative h-64 sm:h-80">
            <img
              src={request.image || "https://via.placeholder.com/800x400"}
              alt={request.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#1a1625] via-[#1a1625]/50 to-transparent" />
            
            {/* Creator Badge */}
            <div className="absolute top-4 left-4 flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/60 backdrop-blur-md border border-white/10">
               <img src={request.creatorAvatar || "https://via.placeholder.com/40"} alt={authorName} className="w-6 h-6 rounded-full" />
               <span className="text-sm text-white font-medium">By {authorName}</span>
            </div>

            {/* Stats */}
            <div className="absolute top-4 right-4 flex items-center gap-1 px-3 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/10">
              <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
              <span className="text-sm font-medium text-white">{request.rating || 0}</span>
            </div>
          </div>

          <div className="p-6 sm:p-8 -mt-16 relative">
            <h1 className="text-3xl sm:text-4xl font-display font-bold text-white mb-4">
              {request.title}
            </h1>
            
            <p className="text-gray-400 mb-8 leading-relaxed">
              {request.description || "No description available."}
            </p>

            <div className="flex gap-4 mb-6 text-sm text-gray-500">
                <div className="flex items-center gap-1"><Users size={16}/> {request.plays || 0} Plays</div>
                <div className="flex items-center gap-1"><Check size={16}/> {questionCount} Questions</div>
            </div>
          </div>
        </div>

        {/* Questions List */}
        <h2 className="text-2xl font-bold text-white mb-6">Questions Review</h2>
        <div className="space-y-6 mb-12">
            {questions.map((q, index) => (
                <div key={q.id || index} className="glass-card p-6 rounded-xl border border-white/10 bg-[#1a1625]/50">
                    <div className="flex gap-4">
                        <span className="flex-shrink-0 w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-white font-bold">
                            {index + 1}
                        </span>
                        <div className="flex-grow">
                            <p className="text-lg text-white font-medium mb-4">{q.text}</p>
                            
                            {q.image && (
                                <div className="mb-4 rounded-lg overflow-hidden border border-white/5 max-w-md">
                                    <img src={q.image} alt={`Q ${index + 1}`} className="w-full h-auto" />
                                </div>
                            )}

                            <div className="mt-4 p-4 rounded-lg bg-black/30 border border-white/5">
                                <span className="text-xs uppercase tracking-wider text-gray-500 block mb-1">Expected Answer</span>
                                <p className={q.answer ? "text-green-400" : "text-gray-500 italic"}>
                                    {q.answer || "No specific answer provided"}
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            ))}
        </div>

        {/* --- ACTION BAR (Dynamic) --- */}
        <div className="sticky bottom-6 p-4 rounded-2xl glass-card border border-white/10 bg-[#0E0C15]/90 backdrop-blur-xl flex justify-between items-center shadow-2xl z-50">
            <div className="text-white">
                <p className="text-sm text-gray-400">Current Status</p>
                <div className="font-bold text-white flex items-center gap-2 capitalize">
                    {status === 'accepted' && <span className="text-green-400 flex items-center gap-1">Accepted</span>}
                    {status === 'rejected' && <span className="text-red-400 flex items-center gap-1">Rejected</span>}
                    {(status === 'pending' || status === 'pending review') && <span className="text-yellow-400 flex items-center gap-1">Pending Review</span>}
                </div>
            </div>
            
            <div className="flex gap-4">
                {/* Dynamically Render Footer Buttons */}
                {renderFooterActions()}
            </div>
        </div>
      </div>
    </div>
  );
};

export default ModReview;