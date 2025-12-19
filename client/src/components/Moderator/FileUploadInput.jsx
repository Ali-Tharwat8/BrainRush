import React from "react";
import { UploadCloud } from "lucide-react";

const FileUploadInput = ({ label, nameFile, url, error, onChange }) => {
  return (
    <div className="flex flex-col items-center gap-2 w-full">
      <label className="text-sm text-gray-400 self-start">{label}</label>
      
      <div className={`relative w-full aspect-square bg-black/20 border-2 border-dashed rounded-xl flex flex-col items-center justify-center overflow-hidden hover:border-violet-500 transition-colors ${error ? 'border-red-500' : 'border-white/10'}`}>
        
        {url ? (
          <img src={url} alt="Preview" className="w-full h-full object-cover" />
        ) : (
          <div className="flex flex-col items-center text-gray-500">
            <UploadCloud size={24} />
            <span className="text-xs mt-1">Upload</span>
          </div>
        )}

        {/* Invisible Input */}
        <input
          type="file"
          name={nameFile}
          accept="image/*"
          onChange={(e) => onChange(e, nameFile)}
          className="absolute inset-0 opacity-0 cursor-pointer"
        />
      </div>
      
      {error && <span className="text-red-400 text-xs">{error}</span>}
    </div>
  );
};

export default FileUploadInput;