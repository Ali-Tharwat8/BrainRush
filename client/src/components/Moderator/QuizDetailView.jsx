



import React from 'react';
import { ArrowLeft, Star, Users, Check, X, CheckCircle } from "lucide-react";

const QuizDetailView = ({ quiz, type, onBack, onDecision }) => {
  if (!quiz) return null;

  // Check if it is public
  const isPublicType = type === 'public';
  // Check if it is pending review
  const isPending = quiz.status === 'Pending Review';
  // Check if it is already approved (so we can revoke it)
  const isApproved = quiz.status === 'Approved';

  return (
    <div className="min-h-screen animate-in fade-in duration-300">
      <div className="max-w-4xl mx-auto">
        <button onClick={onBack} className="mb-6 flex items-center text-gray-400 hover:text-white transition-colors"><ArrowLeft className="w-4 h-4 mr-2" /> Back to List</button>

      
        <div className="glass-card rounded-3xl overflow-hidden border border-white/10 mb-8 bg-[#1a1625]">

             <div className="relative h-64 sm:h-80">
                <img src={quiz.image || "https://via.placeholder.com/800x400"} alt="cover" className="w-full h-full object-cover"/>
                 <div className="absolute inset-0 bg-gradient-to-t from-[#1a1625] via-[#1a1625]/50 to-transparent" />
                 <div className="absolute bottom-6 left-6 right-6">
                    <h1 className="text-3xl font-bold text-white">{quiz.title}</h1>
                    <span className="text-violet-400 text-sm font-bold">{quiz.status}</span>
                 </div>
             </div>
             <div className="p-6 text-gray-300">
                 {quiz.description}
             </div>
        </div>

        {/* Questions List */}
        <h2 className="text-2xl font-bold text-white mb-6">Questions Preview</h2>
        <div className="space-y-4 mb-12">
            {quiz.questionsList?.map((q, idx) => (
                <div key={idx} className="glass-card p-4 rounded-xl border border-white/10 bg-[#1a1625]/50 flex gap-4">
                    <span className="font-bold text-white/50">{idx+1}</span>
                    <div>
                        <p className="text-white font-medium">{q.text}</p>
                        <p className="text-green-400 text-sm mt-1">Answer: {q.answer}</p>
                    </div>
                </div>
            ))}
        </div>

        {/* ACTION BAR */}
        <div className="sticky bottom-6 p-4 rounded-2xl glass-card border border-white/10 bg-[#0E0C15]/90 backdrop-blur-xl flex justify-between items-center shadow-2xl">
             <div className="text-white">
                <p className="text-sm text-gray-400">Moderation Actions</p>
                <span className="font-bold text-white">{quiz.status}</span>
            </div>

            <div className="flex gap-4">
                <button onClick={onBack} className="px-6 py-3 rounded-xl border border-white/10 text-white hover:bg-white/5 transition-colors">Close</button>
                
                {/* Logic for Public Quizzes */}
                {isPublicType && (
                    <>
                        {/* If Pending OR Approved, allow Rejecting (Making Private) */}
                        {(isPending || isApproved) && (
                           <button 
                             onClick={() => onDecision(quiz.id, 'Rejected')} 
                             className="flex items-center gap-2 px-6 py-3 rounded-xl bg-red-500/10 hover:bg-red-500/20 text-red-500 border border-red-500/20 transition-all font-medium"
                           >
                             <X size={20} /> {isApproved ? "Revoke (Make Private)" : "Reject"}
                           </button>
                        )}

                        {/* If Pending, allow Approving */}
                        {(isPending) && (
                            <button 
                              onClick={() => onDecision(quiz.id, 'Accepted')} 
                              className="flex items-center gap-2 px-6 py-3 rounded-xl bg-green-500 hover:bg-green-600 text-white shadow-lg shadow-green-500/20 transition-all font-medium"
                            >
                              <CheckCircle size={20} /> Approve & Publish
                            </button>
                        )}
                    </>
                )}
            </div>
        </div>
      </div>
    </div>
  );
};

export default QuizDetailView;