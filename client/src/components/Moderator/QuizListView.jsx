
import React from 'react';
import { Search, Eye, Edit, Trash } from 'lucide-react';

const QuizListView = ({ type, data, onSearch, searchValue, onView, onEdit, onDelete }) => {
  const formatDate = (dateString) => {
    if (!dateString) return "N/A";
    return new Date(dateString).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
  };

  return (
    <div className="space-y-6 animate-fadeInUp">
       {/* Search Bar */}
       <div className="flex gap-4">
           <div className="flex-1 relative">
               <Search className="absolute left-4 top-3.5 text-gray-500 w-5 h-5" />
               <input 
                 type="text" 
                 value={searchValue}
                 onChange={(e) => onSearch(e.target.value)}
                 placeholder={`Search by title or author...`} 
                 className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-12 pr-4 text-white focus:outline-none focus:border-violet-500 transition-colors" 
               />
           </div>
       </div>

       {/* Table */}
       <div className="glass-card rounded-xl border border-white/10 overflow-hidden">
           <table className="w-full text-left text-gray-400">
               <thead className="bg-white/5 text-xs uppercase font-bold text-gray-300">
                   <tr>
                       <th className="p-4">Title</th>
                       {type === 'public' && <th className="p-4">Author</th>}
                       <th className="p-4">Created At</th>
                       <th className="p-4">Questions</th>
                       <th className="p-4">Status</th>
                       <th className="p-4 text-right">Actions</th>
                   </tr>
               </thead>
               <tbody className="divide-y divide-white/5">
                   {data.length === 0 ? (
                      <tr><td colSpan="6" className="p-8 text-center text-gray-500">No quizzes found.</td></tr>
                   ) : (
                     data.map((quiz) => (
                       <tr key={quiz.id} className="hover:bg-white/5 transition-colors">
                           <td className="p-4 text-white font-medium">{quiz.title}</td>
                           {type === 'public' && <td className="p-4 text-violet-400">{quiz.author}</td>}
                           <td className="p-4 text-sm">{formatDate(quiz.createdAt)}</td>
                           <td className="p-4">{quiz.questions}</td>
                           <td className="p-4">
                               <span className={`px-2 py-1 rounded text-xs font-bold ${
                                   quiz.status === 'Active' || quiz.status === 'Approved' ? 'bg-green-500/20 text-green-400' : 
                                   quiz.status === 'Pending Review' ? 'bg-yellow-500/20 text-yellow-400' :
                                   'bg-gray-500/20 text-gray-400'
                               }`}>
                                   {quiz.status}
                               </span>
                           </td>
                           <td className="p-4 text-right flex justify-end gap-2">
                               {/* VIEW BUTTON - Always Visible */}
                               <button 
                                 onClick={(e) => { e.stopPropagation(); onView(quiz); }} 
                                 className="p-2 hover:bg-white/10 rounded text-gray-300 transition-colors" 
                                 title="View Details"
                               >
                                 <Eye size={16}/>
                               </button>
                               
                               {/* EDIT BUTTON - Only for Official */}
                               {type === 'official' && (
                                   <button 
                                     onClick={(e) => { e.stopPropagation(); onEdit(quiz); }} 
                                     className="p-2 hover:bg-violet-500/20 rounded text-violet-400 transition-colors" 
                                     title="Edit"
                                   >
                                     <Edit size={16}/>
                                   </button>
                               )}

                               {/* DELETE BUTTON - Always Visible */}
                               <button 
                                 onClick={(e) => { e.stopPropagation(); onDelete(quiz); }} 
                                 className="p-2 hover:bg-red-500/20 rounded text-red-400 transition-colors" 
                                 title="Delete"
                               >
                                 <Trash size={16}/>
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

export default QuizListView;