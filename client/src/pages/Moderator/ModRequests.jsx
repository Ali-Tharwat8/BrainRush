






// // import React, { useState } from 'react';
// // import { Eye, Loader2 } from 'lucide-react'; // Import Loader
// // import useModRequests from '../../hooks/moderator/useModRequests';
// // import ModReview from '../../components/moderator/ModReview';
// // import { useLocation } from 'react-router-dom';

// // const ModRequests = () => {
// //   const location = useLocation();
  
// //   // 1. Get real data and loading states
// //   const { requests, loading, handleStatusUpdate, isProcessing } = useModRequests();
  
// //   const [selectedRequestId, setSelectedRequestId] = useState(
// //       location.state?.openReview && location.state?.reviewId 
// //       ? location.state.reviewId 
// //       : null
// //   );

// //   // Helper to find selected request
// //   const selectedRequest = requests.find(r => r.id === selectedRequestId);

// //   const handleClosePreview = () => setSelectedRequestId(null);

// //   const handleDecision = (id, status) => {
// //     handleStatusUpdate(id, status);
// //     setSelectedRequestId(null);
// //   };

// //   // 2. Show Loading Spinner
// //   if (loading) {
// //     return (
// //       <div className="min-h-screen bg-[#0E0C15] flex items-center justify-center">
// //         <Loader2 className="w-8 h-8 text-violet-500 animate-spin" />
// //       </div>
// //     );
// //   }

// //   // 3. Show Review Component
// //   if (selectedRequestId && selectedRequest) {
// //     return (
// //       <div className="min-h-screen bg-[#0E0C15] p-6 lg:p-10">
// //          <ModReview 
// //             request={selectedRequest} 
// //             onBack={handleClosePreview}
// //             onDecision={handleDecision}
// //             isProcessing={isProcessing} // Pass processing state to disable buttons
// //          />
// //       </div>
// //     );
// //   }

// //   // 4. Main Table
// //   return (
// //     <div className="min-h-screen bg-[#0E0C15] p-6 lg:p-10">
// //        <div className="max-w-7xl mx-auto">
// //           <h1 className="text-4xl font-display font-bold text-white mb-8">Requests</h1>
          
// //           <div className="glass-card rounded-xl border border-white/10 overflow-hidden bg-[#1a1625]/40">
// //              <table className="w-full text-left text-gray-400">
// //                 <thead className="bg-white/5 text-xs uppercase font-bold text-gray-300">
// //                    <tr>
// //                       <th className="p-4">User</th>
// //                       <th className="p-4">Quiz Pack Title</th>
// //                       <th className="p-4">Date Submitted</th>
// //                       <th className="p-4">Status</th>
// //                       <th className="p-4 text-right">Actions</th>
// //                    </tr>
// //                 </thead>
// //                 <tbody className="divide-y divide-white/5">
// //                    {requests.length === 0 ? (
// //                       <tr>
// //                         <td colSpan="5" className="p-8 text-center text-gray-500">No requests found.</td>
// //                       </tr>
// //                    ) : (
// //                      requests.map(r => (
// //                       <tr key={r.id} className="hover:bg-white/5 transition-colors">
// //                          <td className="p-4 text-white font-medium flex items-center gap-3">
// //                             <img src={r.creatorAvatar || "/default-avatar.png"} className="w-8 h-8 rounded-full" alt="avatar"/>
// //                             {r.user}
// //                          </td>
// //                          <td className="p-4">{r.title}</td>
// //                          <td className="p-4">{r.date}</td>
// //                          <td className="p-4">
// //                             <span className={`px-2 py-1 rounded text-xs border ${
// //                                 r.status === 'Accepted' 
// //                                     ? 'bg-green-500/20 text-green-400 border-green-500/30' 
// //                                     : r.status === 'Rejected' 
// //                                     ? 'bg-red-500/20 text-red-400 border-red-500/30'
// //                                     : 'bg-yellow-500/20 text-yellow-500 border-yellow-500/30'
// //                             }`}>
// //                                 {r.status}
// //                             </span>
// //                          </td>
// //                          <td className="p-4 text-right">
// //                             <button 
// //                                 onClick={() => setSelectedRequestId(r.id)}
// //                                 className="inline-flex items-center gap-2 bg-white/5 hover:bg-white/10 border border-white/10 px-4 py-1.5 rounded-lg text-sm text-white transition-all hover:scale-105"
// //                             >
// //                                <Eye size={14}/> 
// //                                {r.status === 'Pending' ? 'Review' : 'View Details'}
// //                             </button>
// //                          </td>
// //                       </tr>
// //                    )))}
// //                 </tbody>
// //              </table>
// //           </div>
// //        </div>
// //     </div>
// //   );
// // };

// // export default ModRequests;




// import React, { useState } from 'react';
// import { Eye, Loader2 } from 'lucide-react'; 
// import useModRequests from '../../hooks/moderator/useModRequests';
// import ModReview from '../../components/moderator/ModReview';
// import { useLocation } from 'react-router-dom';

// const ModRequests = () => {
//   const location = useLocation();
//   const { requests, loading, handleStatusUpdate, isProcessing } = useModRequests();
  
//   const [selectedRequestId, setSelectedRequestId] = useState(
//       location.state?.openReview && location.state?.reviewId 
//       ? location.state.reviewId 
//       : null
//   );

//   const selectedRequest = requests.find(r => r.id === selectedRequestId);

//   const handleClosePreview = () => setSelectedRequestId(null);

//   const handleDecision = (id, status) => {
//     // status passed here will be 'accepted' or 'rejected'
//     handleStatusUpdate(id, status);
//     setSelectedRequestId(null);
//   };

//   if (loading) {
//     return (
//       <div className="min-h-screen bg-[#0E0C15] flex items-center justify-center">
//         <Loader2 className="w-8 h-8 text-violet-500 animate-spin" />
//       </div>
//     );
//   }

//   // SHOW REVIEW (Passes the data to QuizDetailView inside ModReview)
//   if (selectedRequestId && selectedRequest) {
//     return (
//       <div className="min-h-screen bg-[#0E0C15] p-6 lg:p-10">
//          <ModReview 
//             request={selectedRequest} 
//             onBack={handleClosePreview}
//             onDecision={handleDecision}
//             isProcessing={isProcessing} 
//          />
//       </div>
//     );
//   }

//   // MAIN TABLE
//   return (
//     <div className="min-h-screen bg-[#0E0C15] p-6 lg:p-10">
//        <div className="max-w-7xl mx-auto">
//           <h1 className="text-4xl font-display font-bold text-white mb-8">Requests</h1>
          
//           <div className="glass-card rounded-xl border border-white/10 overflow-hidden bg-[#1a1625]/40">
//              <table className="w-full text-left text-gray-400">
//                 <thead className="bg-white/5 text-xs uppercase font-bold text-gray-300">
//                    <tr>
//                       <th className="p-4">User</th>
//                       <th className="p-4">Quiz Pack Title</th>
//                       <th className="p-4">Date Submitted</th>
//                       <th className="p-4">Status</th>
//                       <th className="p-4 text-right">Actions</th>
//                    </tr>
//                 </thead>
//                 <tbody className="divide-y divide-white/5">
//                    {requests.length === 0 ? (
//                       <tr>
//                         <td colSpan="5" className="p-8 text-center text-gray-500">No requests found.</td>
//                       </tr>
//                    ) : (
//                      requests.map(r => (
//                       <tr key={r.id} className="hover:bg-white/5 transition-colors">
//                          <td className="p-4 text-white font-medium flex items-center gap-3">
//                             <img src={r.creatorAvatar || "/default-avatar.png"} className="w-8 h-8 rounded-full" alt="avatar"/>
//                             {r.user}
//                          </td>
//                          <td className="p-4">{r.title}</td>
//                          <td className="p-4">{r.date}</td>
//                          <td className="p-4">
//                             {/* STATUS BADGE: Checks for lowercase values now */}
//                             <span className={`px-2 py-1 rounded text-xs border capitalize ${
//                                 r.status === 'accepted' 
//                                     ? 'bg-green-500/20 text-green-400 border-green-500/30' 
//                                     : r.status === 'rejected' 
//                                     ? 'bg-red-500/20 text-red-400 border-red-500/30'
//                                     : 'bg-yellow-500/20 text-yellow-500 border-yellow-500/30'
//                             }`}>
//                                 {r.status}
//                             </span>
//                          </td>
//                          <td className="p-4 text-right">
//                             <button 
//                                 onClick={() => setSelectedRequestId(r.id)}
//                                 className="inline-flex items-center gap-2 bg-white/5 hover:bg-white/10 border border-white/10 px-4 py-1.5 rounded-lg text-sm text-white transition-all hover:scale-105"
//                             >
//                                <Eye size={14}/> 
//                                {r.status === 'pending' ? 'Review' : 'View Details'}
//                             </button>
//                          </td>
//                       </tr>
//                    )))}
//                 </tbody>
//              </table>
//           </div>
//        </div>
//     </div>
//   );
// };

// export default ModRequests;




import React, { useState } from 'react';
import { Eye, Loader2 } from 'lucide-react'; 
import useModRequests from '../../hooks/moderator/useModRequests';
import ModReview from '../../components/moderator/ModReview';
import { useLocation } from 'react-router-dom';

const ModRequests = () => {
  const location = useLocation();
  const { requests, loading, handleStatusUpdate, isProcessing } = useModRequests();
  
  const [selectedRequestId, setSelectedRequestId] = useState(
      location.state?.openReview && location.state?.reviewId 
      ? location.state.reviewId 
      : null
  );

  const selectedRequest = requests.find(r => r.id === selectedRequestId);

  const handleClosePreview = () => setSelectedRequestId(null);

  const handleDecision = (id, status) => {
    // status passed here will be 'accepted' or 'rejected'
    handleStatusUpdate(id, status);
    setSelectedRequestId(null);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0E0C15] flex items-center justify-center">
        <Loader2 className="w-8 h-8 text-violet-500 animate-spin" />
      </div>
    );
  }

  // SHOW REVIEW (Passes the data to QuizDetailView inside ModReview)
  if (selectedRequestId && selectedRequest) {
    return (
      <div className="min-h-screen bg-[#0E0C15] p-6 lg:p-10">
         <ModReview 
            request={selectedRequest} 
            onBack={handleClosePreview}
            onDecision={handleDecision}
            isProcessing={isProcessing} 
         />
      </div>
    );
  }

  // MAIN TABLE
  return (
    <div className="min-h-screen bg-[#0E0C15] p-6 lg:p-10">
       <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl font-display font-bold text-white mb-8">Requests</h1>
          
          <div className="glass-card rounded-xl border border-white/10 overflow-hidden bg-[#1a1625]/40">
             <table className="w-full text-left text-gray-400">
                <thead className="bg-white/5 text-xs uppercase font-bold text-gray-300">
                   <tr>
                      <th className="p-4">User</th>
                      <th className="p-4">Quiz Pack Title</th>
                      <th className="p-4">Date Submitted</th>
                      <th className="p-4">Status</th>
                      <th className="p-4 text-right">Actions</th>
                   </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                   {requests.length === 0 ? (
                      <tr>
                        <td colSpan="5" className="p-8 text-center text-gray-500">No requests found.</td>
                      </tr>
                   ) : (
                     requests.map(r => (
                      <tr key={r.id} className="hover:bg-white/5 transition-colors">
                         <td className="p-4 text-white font-medium flex items-center gap-3">
                            <img src={r.creatorAvatar || "/default-avatar.png"} className="w-8 h-8 rounded-full" alt="avatar"/>
                            {r.user}
                         </td>
                         <td className="p-4">{r.title}</td>
                         <td className="p-4">{r.date}</td>
                         <td className="p-4">
                            {/* STATUS BADGE: Checks for lowercase values now */}
                            <span className={`px-2 py-1 rounded text-xs border capitalize ${
                                r.status === 'accepted' 
                                    ? 'bg-green-500/20 text-green-400 border-green-500/30' 
                                    : r.status === 'rejected' 
                                    ? 'bg-red-500/20 text-red-400 border-red-500/30'
                                    : 'bg-yellow-500/20 text-yellow-500 border-yellow-500/30'
                            }`}>
                                {r.status}
                            </span>
                         </td>
                         <td className="p-4 text-right">
                            <button 
                                onClick={() => setSelectedRequestId(r.id)}
                                className="inline-flex items-center gap-2 bg-white/5 hover:bg-white/10 border border-white/10 px-4 py-1.5 rounded-lg text-sm text-white transition-all hover:scale-105"
                            >
                               <Eye size={14}/> 
                               {r.status === 'pending' ? 'Review' : 'View Details'}
                            </button>
                         </td>
                      </tr>
                   )))}
                </tbody>
             </table>
          </div>
       </div>
    </div>
  );
};

export default ModRequests;
