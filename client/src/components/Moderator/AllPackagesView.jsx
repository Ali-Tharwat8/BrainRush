import React, { useState } from 'react';
import { Search, Edit2, Trash2 } from 'lucide-react';
import { useShopMutations } from "@/hooks/moderator/useModeratorShopMutations"; // IMPORT MUTATIONS
import DeleteConfirmModal from "./DeleteConfirmModal"; // Import the modal

const AllPackagesView = ({ packages, onEdit, onDelete }) => {
  const [searchQuery, setSearchQuery] = useState('');
  
  // Modal State
  const [deleteId, setDeleteId] = useState(null);
  
  const { deletePackageMutation } = useShopMutations();

  const filteredPackages = packages.filter(pkg =>
    pkg.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // 1. Open Modal
  const handleRequestDelete = (id) => {
    setDeleteId(id);
  };

  // 2. Confirm Delete
  const handleConfirmDelete = () => {
    if (deleteId) {
      deletePackageMutation.mutate(deleteId, {
        onSuccess: () => setDeleteId(null), // Close on success
      });
    }
  };

  return (
    <>
      <div className="space-y-6 animate-fadeInUp">
        <div className="flex gap-4 mb-6">
          <div className="flex-1 relative">
             <Search className="absolute left-4 top-3.5 text-gray-500 w-5 h-5" />
             <input 
               type="text" 
               placeholder="Search packages..." 
               className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-12 pr-4 text-white focus:outline-none focus:border-violet-500 transition-colors"
               value={searchQuery}
               onChange={(e) => setSearchQuery(e.target.value)}
             />
          </div>
        </div>

        <div className="glass-card rounded-xl border border-white/10 overflow-hidden">
          <table className="w-full text-left text-gray-400">
            <thead className="bg-white/5 text-xs uppercase font-bold text-gray-300">
              <tr>
                <th className="p-4">Package Name</th>
                <th className="p-4">Price</th>
                <th className="p-4">Color</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {filteredPackages.map((pkg) => (
                <tr key={pkg.id} className="hover:bg-white/5 transition-colors">
                  <td className="p-4 text-white font-medium">{pkg.name}</td>
                  <td className="p-4 text-yellow-400 font-mono">{pkg.price}</td>
                  <td className="p-4">
                      <div className="flex items-center gap-2">
                          <div className="w-4 h-4 rounded-full border border-white/20" style={{ backgroundColor: pkg.fontColor }}></div>
                          <span className="text-xs font-mono">{pkg.fontColor}</span>
                      </div>
                  </td>
                  <td className="p-4 text-right flex justify-end gap-2">
                     <button onClick={() => onEdit(pkg.id)} className="p-2 hover:bg-violet-500/20 rounded text-violet-400 transition-colors">
                       <Edit2 size={16} />
                     </button>
                     <button onClick={() => handleRequestDelete(pkg.id)} className="p-2 hover:bg-red-500/20 rounded text-red-400 transition-colors">
                       <Trash2 size={16} />
                     </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* 3. The Modal */}
      <DeleteConfirmModal 
        isOpen={!!deleteId}
        onClose={() => setDeleteId(null)}
        onConfirm={handleConfirmDelete}
        isDeleting={deletePackageMutation.isPending}
        title="Delete Package?"
        message="Are you sure you want to remove this package from the shop? This action cannot be undone."
      />
    </>
  );
};

export default AllPackagesView;











