
import React, { useRef, useEffect } from "react";
import { Plus, Trash2, X, Save, UploadCloud, Loader2 } from "lucide-react";
import { Button } from "../../components/ui/button";

// Imports
import { useQuizForm } from "../../hooks/moderator/useQuizForm"; 
import { usePlayerQuizForm } from "../../hooks/games/usePlayerQuizForm"; 
import { QuizCategories } from "@/validations/moderatorSchema"; 

const QuizForm = ({ onClose, initialData, isPlayerMode = false }) => {
  
  // 1. LOCK BACKGROUND SCROLL ON MOUNT
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, []); 

  // 2. Select the correct hook based on mode
  const useFormHook = isPlayerMode ? usePlayerQuizForm : useQuizForm;
  
  // 3. Safe Destructuring (Prevents crash if hook returns undefined)
  const hookResult = useFormHook(initialData, onClose) || {};
  const { 
    register, submitForm, errors, isSubmitting, watch, 
    questions = [], 
    appendQuestion, removeQuestion, handleCoverSelect, removeCoverImage
  } = hookResult;

  const coverImage = watch ? watch("image") : "";
  const coverInputRef = useRef(null);

  // Safety check to prevent blank screen crash
  if (!register) return <div className="p-10 text-red-500">Error loading form hooks. Check console.</div>;

  return (
    <div className="glass-card w-full max-w-4xl mx-auto rounded-2xl border border-white/10 bg-[#0E0C15] animate-fadeInUp flex flex-col h-full max-h-[90vh]">
      
      <form onSubmit={submitForm} className="flex flex-col h-full overflow-hidden rounded-2xl">
        
        {/* --- HEADER (Fixed) --- */}
        <div className="flex justify-between items-center p-6 border-b border-white/10 shrink-0 bg-[#0E0C15] z-10">
          <div>
            <h2 className="text-2xl font-bold text-white">
                {initialData ? "Update Pack" : (isPlayerMode ? "Create Community Pack" : "Create Official Pack")}
            </h2>
            <p className="text-gray-400 text-sm">
                {isPlayerMode ? "Share your creativity with other players." : "Design a new challenge for the community."}
            </p>
          </div>
          <button type="button" onClick={onClose} className="p-2 rounded-full hover:bg-white/10 text-gray-400 hover:text-white transition-colors"><X size={24} /></button>
        </div>

        {/* --- SCROLLABLE CONTENT --- */}
        <div className="p-6 md:p-8 space-y-8 overflow-y-auto custom-scrollbar flex-1 overscroll-y-contain">
          
          {/* Section 1: Details */}
          <div className="space-y-6">
            <h3 className="text-lg font-semibold text-white flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-violet-500/20 text-violet-400 flex items-center justify-center text-xs">1</span> Pack Details
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              
              {/* Cover Image */}
              <div className="col-span-1">
                <label className="block text-sm text-gray-400 mb-2">Cover Image <span className="text-red-500">*</span></label>
                <input type="file" accept="image/*" ref={coverInputRef} onChange={handleCoverSelect} className="hidden" />

                <div className={`relative group w-full aspect-square bg-black/20 border-2 border-dashed rounded-xl overflow-hidden flex flex-col items-center justify-center transition-colors ${errors?.image ? "border-red-500/50 bg-red-500/5" : "border-white/10 hover:border-violet-500/50"}`}>
                  {coverImage ? (
                    <>
                      <img src={coverImage} alt="Cover Preview" className="w-full h-full object-cover" />
                      <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                          <button type="button" onClick={removeCoverImage} className="p-2 bg-red-500/20 text-red-500 rounded-full hover:bg-red-500 hover:text-white transition-all"><Trash2 size={24}/></button>
                      </div>
                    </>
                  ) : (
                    <button type="button" onClick={() => coverInputRef.current?.click()} className="flex flex-col items-center text-gray-500 hover:text-violet-400 w-full h-full justify-center">
                      <UploadCloud size={32} className="mb-2"/>
                      <span className="text-xs">Click to Upload</span>
                    </button>
                  )}
                </div>
                {errors?.image && <p className="text-red-500 text-xs mt-1">{errors.image.message}</p>}
              </div>

              {/* Text Fields */}
              <div className="col-span-1 md:col-span-2 space-y-4">
                  <div>
                    <label className="block text-sm text-gray-400 mb-2">Pack Title <span className="text-red-500">*</span></label>
                    <input {...register("title")} className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-white outline-none focus:border-violet-500" placeholder="e.g. 90s Pop Music" />
                    {errors?.title && <p className="text-red-500 text-xs mt-1">{errors.title.message}</p>}
                  </div>

                  {/* Category Logic */}
                  {!isPlayerMode ? (
                      <div>
                          <label className="block text-sm text-gray-400 mb-2">Category</label>
                          <select {...register("category")} className="w-full bg-[#0E0C15] border border-white/10 rounded-lg p-3 text-white outline-none focus:border-violet-500 appearance-none">
                            {(QuizCategories || []).map(cat => <option key={cat} value={cat}>{cat}</option>)}
                          </select>
                      </div>
                  ) : (
                      <input type="hidden" {...register("category")} value="General" />
                  )}

                  <div>
                    <label className="block text-sm text-gray-400 mb-2">Description <span className="text-red-500">*</span></label>
                    <textarea {...register("description")} rows="3" className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-white outline-none focus:border-violet-500" placeholder="What is this pack about?" />
                    {errors?.description && <p className="text-red-500 text-xs mt-1">{errors.description.message}</p>}
                  </div>
              </div>
            </div>
          </div>

          <div className="h-px bg-white/10" />

          {/* Section 2: Questions */}
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-white flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-violet-500/20 text-violet-400 flex items-center justify-center text-xs">2</span> Questions ({questions.length})
              </h3>
              <Button type="button" onClick={() => appendQuestion({ text: "", answer: "" })} variant="outline" className="text-xs h-8"><Plus size={14} className="mr-1" /> Add Question</Button>
            </div>

            <div className="space-y-4">
              {questions.map((q, index) => (
                <div key={q.id} className="bg-white/5 border border-white/10 rounded-xl p-5 hover:border-white/20 transition-colors">
                  <div className="flex justify-between items-start mb-4">
                    <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">Question {index + 1}</span>
                    <button type="button" onClick={() => removeQuestion(index)} disabled={questions.length === 1} className="text-gray-500 hover:text-red-400 disabled:opacity-50"><Trash2 size={16} /></button>
                  </div>

                  <div className="space-y-4">
                      <div>
                          <textarea 
                            
                             {...register(`questionsList.${index}.text`)} 
                             placeholder="Question Text..." 
                             rows="2" 
                             className="w-full bg-black/20 border border-white/10 rounded-lg p-3 text-white text-sm outline-none focus:border-violet-500" 
                          />
                          {errors?.questionsList?.[index]?.text && <p className="text-red-500 text-xs mt-1">{errors.questionsList[index].text.message}</p>}
                      </div>
                      <div>
                          <input 
                             {...register(`questionsList.${index}.answer`)} 
                             placeholder="Expected Answer" 
                             className="w-full bg-black/20 border border-white/10 rounded-lg p-3 text-white text-sm focus:border-violet-500 outline-none" 
                          />
                           {errors?.questionsList?.[index]?.answer && <p className="text-red-500 text-xs mt-1">{errors.questionsList[index].answer.message}</p>}
                      </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* --- FOOTER (Fixed) --- */}
        <div className="p-6 border-t border-white/10 flex justify-end gap-4 bg-[#0E0C15] rounded-b-2xl shrink-0 z-10">
          <button type="button" onClick={onClose} disabled={isSubmitting} className="px-6 py-2.5 rounded-xl border border-white/10 text-gray-300 hover:bg-white/5 hover:text-white transition-colors font-medium">Cancel</button>
          
          <Button 
            type="submit" 
            disabled={isSubmitting} 
            className="px-8 py-2.5 bg-violet-600 hover:bg-violet-700 text-white rounded-xl font-medium shadow-lg"
          >
            {isSubmitting ? (
                <><Loader2 size={18} className="animate-spin mr-2" /> Saving...</>
            ) : (
                <><Save size={18} className="mr-2" /> {isPlayerMode ? "Save Draft" : "Publish"}</>
            )}
          </Button>
        </div>
      </form>
    </div>
  );
};

export default QuizForm;