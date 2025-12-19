
import React, { useState, useEffect } from "react";
import { Button } from "../../components/ui/button";
import { Loader2, UploadCloud, X } from "lucide-react";
import { useShopForm } from "@/hooks/moderator/useModeratorAccessoryForm"; 

const FONT_OPTIONS = [
  "Arial", "Verdana", "Helvetica", "Tahoma", "Trebuchet MS",
  "Times New Roman", "Georgia", "Courier New", "Brush Script MT",
  "Comic Sans MS", "Impact"
];

const PackageForm = ({ isEdit, initialData, onCancel }) => {
  const { form, onSubmit, isLoading } = useShopForm({ isEdit, initialData, onCancel });
  
  // Destructure setValue and trigger for manual updates
  const { register, handleSubmit, formState: { errors }, watch, setValue, trigger } = form;

  const [frameFile, setFrameFile] = useState(null);
  const [bgFile, setBgFile] = useState(null);

  // 1. SYNC INITIAL DATA (If Editing, the images are already valid)
  useEffect(() => {
    if (isEdit && initialData) {
        if (initialData.framePhoto) setValue("frameValidator", "valid");
        if (initialData.backgroundPhoto) setValue("bgValidator", "valid");
    }
  }, [isEdit, initialData, setValue]);

  // 2. Handle File Changes & Validate
  const handleFileChange = (e, setFile, validatorName) => {
    if (e.target.files && e.target.files[0]) {
        const file = e.target.files[0];
        setFile(file);
        
        // Mark as valid and trigger re-check to remove red error
        setValue(validatorName, "valid"); 
        trigger(validatorName);
    }
  };

  const onFormSubmit = (data) => {
    onSubmit(data, { frameFile, bgFile });
  };

  const currentColor = watch("fontColor") || "#000000";

  return (
    <div className="bg-[#15131D] p-8 rounded-xl border border-white/10 animate-fadeInUp max-w-2xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-white">
          {isEdit ? "Edit Package" : "Create New Package"}
        </h2>
        <button onClick={onCancel} className="text-gray-400 hover:text-white">
          <X size={24} />
        </button>
      </div>

      <form onSubmit={handleSubmit(onFormSubmit)} className="space-y-6">
        
        {/* --- HIDDEN VALIDATORS --- */}
        <input type="hidden" {...register("frameValidator", { required: "Frame Image is required" })} />
        <input type="hidden" {...register("bgValidator", { required: "Background Image is required" })} />

        {/* Name */}
        <div>
          <label className="block text-sm font-medium text-gray-400 mb-2">Package Name</label>
          <input
            {...register("name")}
            className={`w-full bg-white/5 border rounded-lg p-3 text-white focus:border-violet-500 outline-none ${errors.name ? 'border-red-500' : 'border-white/10'}`}
            placeholder="e.g. Neon Starter Pack"
          />
          {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>}
        </div>

        {/* Price */}
        <div>
          <label className="block text-sm font-medium text-gray-400 mb-2">Price (Coins)</label>
          <input
            type="number"
            {...register("price", { valueAsNumber: true })}
            className={`w-full bg-white/5 border rounded-lg p-3 text-white focus:border-violet-500 outline-none ${errors.price ? 'border-red-500' : 'border-white/10'}`}
          />
          {errors.price && <p className="text-red-500 text-sm mt-1">{errors.price.message}</p>}
        </div>

        {/* Colors & Fonts Row */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-400 mb-2">Font Type</label>
            <select
              {...register("fontType")}
              className={`w-full bg-white/5 border rounded-lg p-3 text-white focus:border-violet-500 outline-none appearance-none cursor-pointer ${errors.fontType ? 'border-red-500' : 'border-white/10'}`}
            >
              <option value="" disabled>Select Font</option>
              {FONT_OPTIONS.map((font) => (
                <option key={font} value={font} className="bg-[#15131D] text-white" style={{ fontFamily: font}}>
                  {font}
                </option>
              ))}
            </select>
            {/* Added explicit error message for Font Type */}
            {errors.fontType && <p className="text-red-500 text-sm mt-1">{errors.fontType.message}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-400 mb-2">Font Color</label>
            <div className="flex gap-2">
                <input
                  {...register("fontColor")}
                  className={`flex-1 bg-white/5 border rounded-lg p-3 text-white focus:border-violet-500 outline-none font-mono uppercase ${errors.fontColor ? 'border-red-500' : 'border-white/10'}`}
                  placeholder="#FFFFFF"
                  maxLength={7}
                />
                <div className="relative w-12 h-12 rounded-lg border border-white/20 overflow-hidden cursor-pointer shadow-sm hover:border-violet-500 transition-colors">
                  <input 
                    type="color" 
                    value={currentColor}
                    onChange={(e) => setValue("fontColor", e.target.value, { shouldValidate: true })}
                    className="absolute inset-0 w-[150%] h-[150%] -top-1/4 -left-1/4 p-0 m-0 opacity-0 cursor-pointer"
                  />
                  <div className="w-full h-full" style={{ backgroundColor: currentColor }} />
                </div>
            </div>
            {errors.fontColor && <p className="text-red-500 text-sm mt-1">{errors.fontColor.message}</p>}
          </div>
        </div>

        {/* File Uploads */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
          
          {/* FRAME IMAGE UPLOAD */}
          <div>
              <div className={`border-2 border-dashed rounded-xl p-6 text-center transition-colors 
                  ${errors.frameValidator ? 'border-red-500 bg-red-500/5' : 'border-white/10 hover:border-violet-500/50'}`}>
                <label className="cursor-pointer block">
                  <span className={`block text-sm font-bold mb-2 ${errors.frameValidator ? 'text-red-400' : 'text-gray-300'}`}>Frame Image</span>
                  <UploadCloud className={`w-8 h-8 mx-auto mb-2 ${errors.frameValidator ? 'text-red-400' : 'text-gray-500'}`} />
                  <input type="file" accept="image/*" className="hidden" onChange={(e) => handleFileChange(e, setFrameFile, "frameValidator")} />
                </label>
                {(frameFile || initialData?.framePhoto) && (
                  <p className="text-xs text-green-400 mt-2 truncate">{frameFile ? frameFile.name : "Current image set"}</p>
                )}
              </div>
              {errors.frameValidator && <p className="text-red-500 text-xs mt-2 text-center">{errors.frameValidator.message}</p>}
          </div>

          {/* BACKGROUND IMAGE UPLOAD */}
          <div>
              <div className={`border-2 border-dashed rounded-xl p-6 text-center transition-colors 
                  ${errors.bgValidator ? 'border-red-500 bg-red-500/5' : 'border-white/10 hover:border-violet-500/50'}`}>
                <label className="cursor-pointer block">
                  <span className={`block text-sm font-bold mb-2 ${errors.bgValidator ? 'text-red-400' : 'text-gray-300'}`}>Background Image</span>
                  <UploadCloud className={`w-8 h-8 mx-auto mb-2 ${errors.bgValidator ? 'text-red-400' : 'text-gray-500'}`} />
                  <input type="file" accept="image/*" className="hidden" onChange={(e) => handleFileChange(e, setBgFile, "bgValidator")} />
                </label>
                 {(bgFile || initialData?.backgroundPhoto) && (
                  <p className="text-xs text-green-400 mt-2 truncate">{bgFile ? bgFile.name : "Current image set"}</p>
                )}
              </div>
              {errors.bgValidator && <p className="text-red-500 text-xs mt-2 text-center">{errors.bgValidator.message}</p>}
          </div>

        </div>

        {/* Buttons */}
        <div className="flex justify-end gap-3 pt-6 border-t border-white/10">
          <Button type="button" variant="ghost" onClick={onCancel} disabled={isLoading}>
            Cancel
          </Button>
          <Button type="submit" variant="violet" disabled={isLoading}>
            {isLoading ? <Loader2 className="animate-spin" /> : (isEdit ? "Update Package" : "Create Package")}
          </Button>
        </div>
      </form>
    </div>
  );
};

export default PackageForm;