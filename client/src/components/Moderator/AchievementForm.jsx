
import React, { useEffect, useState } from 'react';
import { Save, UploadCloud, Loader2 } from 'lucide-react';
import { Button } from '../../components/ui/button';
import { useAchievementForm } from '../../hooks/moderator/createAchivmentsFprm'; 

const AchievementForm = ({ onCancel, isEdit = false, initialData }) => {
    
    const { form, handleSaveAchievement, isProcessing } = useAchievementForm(initialData, isEdit);
    // Destructure setValue and trigger to update the hidden field manually
    const { register, formState: { errors }, setValue, trigger } = form;

    const [preview, setPreview] = useState(initialData?.photoUrl || "");
    const [selectedFile, setSelectedFile] = useState(null);

    // 1. Sync initial data with the hidden validation field
    useEffect(() => {
        if (initialData?.photoUrl) {
            setValue("photoValidator", "has-image"); 
        }
    }, [initialData, setValue]);

    // 2. Handle Image Selection
    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setPreview(URL.createObjectURL(file));
            setSelectedFile(file);
            setValue("photoValidator", "has-image");
            trigger("photoValidator");
        }
    };

    // 3. Simplified Submit Handler

    const onSubmit = (e) => {
        e.preventDefault();
        form.handleSubmit(() => {
            handleSaveAchievement(selectedFile, onCancel);
        })();
    };

    return (
        <div className="glass-card p-8 rounded-2xl border border-white/10 bg-white/5 max-w-2xl mx-auto animate-fadeInUp">
            <h2 className="text-2xl font-bold text-white mb-6">
                {isEdit ? 'Edit Achievement' : 'Add New Achievement'}
            </h2>
            
            <form onSubmit={onSubmit} className="space-y-5">
                
                {/* --- HIDDEN INPUT FOR VALIDATION --- */}
                {/* This input is invisible but holds the "required" rule for the image */}
                <input 
                    type="hidden" 
                    {...register("photoValidator", { required: "You must upload an achievement icon." })} 
                />

                {/* Image UI */}
                <div className="flex flex-col items-center">
                    <label className={`w-32 h-32 rounded-xl border-2 border-dashed transition-all duration-200 flex items-center justify-center cursor-pointer overflow-hidden relative
                        ${errors.photoValidator 
                            ? 'border-red-500 bg-red-500/10' // Red if error
                            : 'border-white/20 hover:border-violet-500' // Normal state
                        }
                    `}>
                        {preview ? (
                            <img src={preview} alt="Icon" className="w-full h-full object-cover" />
                        ) : (
                            <div className={`flex flex-col items-center ${errors.photoValidator ? 'text-red-400' : 'text-gray-400'}`}>
                                <UploadCloud size={30} className="mb-1" />
                                <span className="text-xs">Upload Icon</span>
                            </div>
                        )}
                        <input type="file" accept="image/*" onChange={handleImageChange} className="hidden" />
                    </label>
                    
                    {/* Error Message */}
                    {errors.photoValidator && (
                        <p className="text-red-400 text-xs mt-2 font-medium animate-pulse">
                            {errors.photoValidator.message}
                        </p>
                    )}
                </div>

                {/* Title */}
                <div>
                    <label className="block text-sm text-gray-400 mb-2">Title</label>
                    <input 
                        {...register("name")}
                        className={`w-full bg-black/20 border rounded-lg p-3 text-white outline-none focus:border-violet-500 transition-colors ${errors.name ? 'border-red-500' : 'border-white/10'}`} 
                        placeholder="e.g., First Blood"
                    />
                    {errors.name && <p className="text-red-400 text-xs mt-1">{errors.name.message}</p>}
                </div>

                {/* Category & Score */}
                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm text-gray-400 mb-2">Category</label>
                        <select 
                            {...register("gameType")}
                            className="w-full bg-black/20 border border-white/10 rounded-lg p-3 text-white outline-none focus:border-violet-500"
                        >
                            <option value="HungMan">HungMan</option>
                            <option value="Quiz">Quiz</option>
                        </select>
                    </div>
                    <div>
                        <label className="block text-sm text-gray-400 mb-2">Score</label>
                        <input 
                            type="number" 
                            {...register("score")}
                            className={`w-full bg-black/20 border rounded-lg p-3 text-white outline-none focus:border-violet-500 transition-colors ${errors.score ? 'border-red-500' : 'border-white/10'}`} 
                        />
                        {errors.score && <p className="text-red-400 text-xs mt-1">{errors.score.message}</p>}
                    </div>
                </div>

                {/* Description */}
                <div>
                    <label className="block text-sm text-gray-400 mb-2">Description</label>
                    <textarea 
                        rows="3" 
                        {...register("description")}
                        className={`w-full bg-black/20 border rounded-lg p-3 text-white outline-none focus:border-violet-500 transition-colors ${errors.description ? 'border-red-500' : 'border-white/10'}`}
                    ></textarea>
                    {errors.description && <p className="text-red-400 text-xs mt-1">{errors.description.message}</p>}
                </div>

                {/* Actions */}
                <div className="flex gap-4 pt-4">
                    <Button 
                        type="submit" 
                        variant="outline" 
                        className="flex-1"
                        disabled={isProcessing}
                    >
                        {isProcessing ? (
                            <><Loader2 className="animate-spin w-4 h-4 mr-2" /> Saving...</>
                        ) : (
                            <><Save size={18} className="mr-2" /> {isEdit ? 'Update' : 'Create'}</>
                        )}
                    </Button>
                    <button 
                        type="button" 
                        onClick={onCancel} 
                        className="px-6 py-3 rounded-xl border border-white/10 text-white hover:bg-white/5 transition-colors"
                        disabled={isProcessing}
                    >
                        Cancel
                    </button>
                </div>
            </form>
        </div>
    );
};

export default AchievementForm;