
import React from "react";
import { Search, Edit2, Trash2 } from "lucide-react";

const AllWordsView = ({
  words,
  isLoading,
  searchQuery,
  setSearchQuery,
  onEdit,
  onDelete,
}) => {
  return (
    <div className="space-y-6 animate-fadeInUp">
      {/* --- Search Bar --- */}
      <div className="flex gap-4 mb-6">
        <div className="flex-1 relative">
          <Search className="absolute left-4 top-3.5 text-gray-500 w-5 h-5" />
          <input
            type="text"
            placeholder="Search words..."
            className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-12 pr-4 text-white focus:outline-none focus:border-violet-500 transition-colors"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      {/* --- Table --- */}
      <div className="glass-card rounded-xl border border-white/10 overflow-hidden">
        <table className="w-full text-left text-gray-400">
          
          {/* Table Header */}
          <thead className="bg-white/5 text-xs uppercase font-bold text-gray-300">
            <tr>
              <th className="p-4">Word</th>
              <th className="p-4">Added By</th>
              <th className="p-4 text-right">Actions</th>
            </tr>
          </thead>

          {/* Table Body */}
          <tbody className="divide-y divide-white/5">
            {isLoading ? (
              <tr>
                <td colSpan="3" className="p-8 text-center text-violet-400 animate-pulse">
                  Loading dictionary...
                </td>
              </tr>
            ) : words.length === 0 ? (
              <tr>
                <td colSpan="3" className="p-8 text-center text-gray-500">
                  No words found matching "{searchQuery}"
                </td>
              </tr>
            ) : (
              words.map((item) => (
                <tr key={item.id} className="hover:bg-white/5 transition-colors group">
                  
                  {/* Word Column */}
                  <td className="p-4 text-white font-bold font-mono text-lg tracking-wider">
                    {item.text || item.word}
                  </td>

                  {/* Added By Column (Updated Logic) */}
                  <td className="p-4 text-gray-400">
                    <span className="text-xs px-2 py-1 rounded bg-white/5 border border-white/10 text-violet-300">
                        {/* Check Display Name -> Then Username -> Then System */}
                        {item.addedBy?.userProfile?.displayName || item.addedBy?.username || "System"}
                    </span>
                  </td>

                  {/* Actions Column */}
                  <td className="p-4 text-right flex justify-end gap-2 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity">
                    <button
                      onClick={() => onEdit(item)}
                      className="p-2 hover:bg-violet-500/20 rounded text-violet-400 transition-colors"
                      title="Edit Word"
                    >
                      <Edit2 size={18} />
                    </button>
                    <button
                      onClick={() => onDelete(item)}
                      className="p-2 hover:bg-red-500/20 rounded text-red-400 transition-colors"
                      title="Delete Word"
                    >
                      <Trash2 size={18} />
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AllWordsView;