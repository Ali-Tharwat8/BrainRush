


import React, { useState, useRef, useEffect } from 'react';
import { User, FileText, Mail, Save, X, Edit2, Camera, Loader2, CheckCircle } from 'lucide-react';
import Button from '../Button';

// Hook Import
import { useProfileForm } from '@/hooks/profile/useProfileForm';

const InfoTab = ({ user, onUpdateUser }) => {
  const [isEditing, setIsEditing] = useState(false);
  const fileInputRef = useRef(null);
  
  // Track file for preview & upload
  const [selectedFile, setSelectedFile] = useState(null);
  
  // Initialize preview with current user avatar
  const [previewUrl, setPreviewUrl] = useState(user?.avatarUrl || "");

  // Initialize Hook with User Data
  const { form, handleSaveProfile, isPending } = useProfileForm(user);
  const { register, formState: { errors }, reset } = form;

  // Sync state when the 'user' prop updates (e.g. on initial load or external update)
  useEffect(() => {
    if (user) {
        reset({
            displayName: user.displayName || '',
            bio: user.bio || '',
            avatarUrl: user.avatarUrl || ''
        });
        setPreviewUrl(user.avatarUrl || "");
    }
  }, [user, reset]);

  // --- HANDLERS ---

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setSelectedFile(file);
    // Create a local blob URL for immediate preview
    setPreviewUrl(URL.createObjectURL(file)); 
  };

  const onSubmitClick = () => {
    // We pass the selected file AND a success callback
    handleSaveProfile(selectedFile, (newUserData) => {
        // 1. Immediately update the parent component (ProfilePage)
        if (onUpdateUser) {
            onUpdateUser(newUserData);
        }
        // 2. Exit editing mode
        setIsEditing(false);
        // 3. Clear the selected file from memory
        setSelectedFile(null);
    });
  };
  
  const handleCancel = () => {
    reset(); // Reset form inputs to original values
    setPreviewUrl(user?.avatarUrl || ""); // Reset image to original
    setSelectedFile(null); // Clear pending file
    setIsEditing(false);
  };

  // --- RENDER HELPER ---
  const getImageUrl = (url) => {
    if (!url) return "https://upload.wikimedia.org/wikipedia/commons/2/2c/Default_pfp.svg";
    // Check for local blobs (preview) or absolute URLs (Cloudinary/http)
    if (url.startsWith('blob:') || url.startsWith('http') || url.startsWith('data:')) return url;
    // Fallback for local server images
    return `http://localhost:5000${url.startsWith('/') ? '' : '/'}${url}`;
  };

  return (
    <div className="glass-card p-8 rounded-2xl border border-white/10 bg-white/5 animate-fadeInUp w-full max-w-2xl mx-auto">
      
      {/* Header */}
      <div className="flex justify-between items-start mb-8 border-b border-white/10 pb-4">
        <div>
            <h3 className="text-xl font-display font-bold text-white flex items-center gap-2">
                <User className="w-5 h-5 text-violet-400" /> Account Settings
            </h3>
            <p className="text-gray-400 text-sm mt-1 ml-7">Manage your public profile details</p>
        </div>

        {!isEditing ? (
             <Button onClick={() => setIsEditing(true)} variant="secondary" size="sm" className="gap-2">
                <Edit2 className="w-4 h-4"/> Edit Profile
             </Button>
        ) : (
            <div className="flex gap-2">
                <button 
                    onClick={handleCancel} 
                    className="p-2 rounded-lg text-gray-400 hover:bg-white/10 hover:text-white transition-colors" 
                    disabled={isPending}
                >
                    <X className="w-5 h-5"/>
                </button>
                 <Button onClick={onSubmitClick} variant="violet" size="sm" className="gap-2" disabled={isPending}>
                    {isPending ? <Loader2 className="w-4 h-4 animate-spin"/> : <Save className="w-4 h-4"/>}
                    <span>{isPending ? "Saving..." : "Save"}</span>
                 </Button>
            </div>
        )}
      </div>

      <div className="space-y-6">
        
        {/* Photo Upload Section */}
        <div className="flex items-center gap-6 pb-6 border-b border-white/5">
          <div className="relative group">
            <div className="w-20 h-20 rounded-full overflow-hidden border-2 border-white/10 bg-black/20">
               <img 
                 src={getImageUrl(previewUrl)} 
                 alt="Preview" 
                 className="w-full h-full object-cover"
                 onError={(e) => { e.target.src = "https://upload.wikimedia.org/wikipedia/commons/2/2c/Default_pfp.svg"; }}
               />
            </div>
            
            {isEditing && (
              <button 
                onClick={() => fileInputRef.current?.click()}
                className="absolute inset-0 flex items-center justify-center bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity rounded-full cursor-pointer"
              >
                <Camera className="w-6 h-6 text-white" />
              </button>
            )}
            
            <input 
               type="file" 
               ref={fileInputRef} 
               onChange={handleFileChange} 
               accept="image/*" 
               className="hidden" 
            />
          </div>
          
          <div className="flex-1">
            <h3 className="text-white font-semibold">Profile Photo</h3>
            <p className="text-sm text-gray-500">
              {isEditing ? "Click image to upload." : "Your public avatar."}
            </p>
          </div>
        </div>

        {/* Display Name Input */}
        <div className="space-y-2">
          <label className="text-xs font-bold uppercase tracking-wider text-gray-500 flex items-center gap-2">
              Display Name
          </label>
          <div className="relative">
             <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400"/>
             <input 
                {...register("displayName")} 
                disabled={!isEditing}
                className={`w-full bg-black/20 border rounded-xl pl-12 pr-4 py-3 text-white transition-all outline-none
                    ${isEditing 
                        ? 'border-violet-500/50 focus:border-violet-500 focus:bg-white/5' 
                        : 'border-white/5 text-gray-300 cursor-not-allowed'}
                    ${errors.displayName ? 'border-red-500' : ''}
                `}
            />
          </div>
          {errors.displayName && <p className="text-red-500 text-xs ml-1">{errors.displayName.message}</p>}
        </div>

        {/* Bio Input */}
        <div className="space-y-2">
          <label className="text-xs font-bold uppercase tracking-wider text-gray-500 flex items-center gap-2">
              Bio
          </label>
          <div className="relative">
            <FileText className="absolute left-4 top-4 w-5 h-5 text-gray-400"/>
            <textarea 
                {...register("bio")} 
                disabled={!isEditing}
                rows={3}
                className={`w-full bg-black/20 border rounded-xl pl-12 pr-4 py-3 text-white transition-all outline-none resize-none
                    ${isEditing 
                        ? 'border-violet-500/50 focus:border-violet-500 focus:bg-white/5' 
                        : 'border-white/5 text-gray-300 cursor-not-allowed'}
                    ${errors.bio ? 'border-red-500' : ''}
                `}
            />
          </div>
          {errors.bio && <p className="text-red-500 text-xs ml-1">{errors.bio.message}</p>}
        </div>

        {/* Email (Read Only) */}
        <div className="space-y-2">
          <label className="text-xs font-bold uppercase tracking-wider text-gray-500 flex items-center gap-2">
              Email Address
          </label>
          <div className={`flex items-center justify-between w-full bg-black/20 border border-white/5 rounded-xl px-4 py-3 text-gray-400 opacity-50 cursor-not-allowed`}>
             <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-gray-500" />
                <span>{user?.email}</span>
             </div>
             <div className="flex items-center gap-2 text-green-500 text-xs font-bold bg-green-500/10 px-2 py-1 rounded">
                <CheckCircle className="w-3 h-3" /> Verified
             </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default InfoTab;