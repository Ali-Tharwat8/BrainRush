
import React from 'react';
import { Save, X, AlertCircle, Loader2 } from 'lucide-react';
import { Button } from '../../components/ui/button';
import { useWordForm } from '../../hooks/moderator/useWordForm'; // Import the new hook

const WordForm = ({ isEdit, onCancel, editingWord }) => {
    
    // USE THE NEW HOOK
    const { form, onSubmit, isLoading } = useWordForm({ 
        isEdit, 
        editingWord, 
        onCancel 
    });

    const { 
        register, 
        handleSubmit, 
        formState: { errors } 
    } = form;

    const inputClasses = (hasError) => 
        `w-full bg-black/20 border rounded-lg p-3 text-white focus:border-violet-500 outline-none transition-colors ${hasError ? 'border-red-500' : 'border-white/10'}`;

    return (
        <div className="glass-card p-8 rounded-2xl border border-white/10 bg-white/5 max-w-2xl mx-auto animate-fadeInUp">
            {/* Header ... */}
            
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                {/* Word Input */}
                <div>
                    <label className="block text-sm text-gray-400 mb-2 uppercase font-bold">The Word</label>
                    <input 
                        {...register("word")}
                        className={`${inputClasses(errors.word)} uppercase font-mono tracking-widest text-lg`} 
                        placeholder="SINGLEWORD" 
                        maxLength={20}
                        disabled={isLoading}
                        onInput={(e) => e.target.value = e.target.value.toUpperCase()} 
                    />
                    {errors.word && <p className="text-red-400 text-xs mt-1">{errors.word.message}</p>}
                    <p className="text-gray-600 text-xs mt-1">Letters only. No spaces. Min 3 chars.</p>
                </div>
                
                {/* Actions */}
                <div className="flex gap-4 pt-4 border-t border-white/10 mt-4">
                    <button 
                        type="button" 
                        onClick={onCancel} 
                        className="px-6 py-3 rounded-xl border border-white/10 text-white hover:bg-white/5 transition-colors flex-1" 
                        disabled={isLoading}
                    >
                        Cancel
                    </button>
                    <Button 
                        type="submit" 
                        variant="default" 
                        className="flex-1 gap-2 bg-violet-600 hover:bg-violet-700 text-white" 
                        disabled={isLoading}
                    >
                        {isLoading ? (
                            <><Loader2 className="animate-spin" size={18}/> Processing...</>
                        ) : (
                            <><Save size={18} /> {isEdit ? 'Save Changes' : 'Add to Bank'}</>
                        )}
                    </Button>
                </div>
            </form>
        </div>
    );
};

export default WordForm;