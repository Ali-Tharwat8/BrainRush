// import { useState } from "react";
// import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
// import { toast } from "sonner";
// import api from "@/lib/axios";

// export const useNotificationActions = () => {
//   const queryClient = useQueryClient();
//   const [processingId, setProcessingId] = useState(null);

//   // --- MUTATION: Handle Friend Requests ---
//   const friendRequestMutation = useMutation({
//     mutationFn: async ({ id, action }) => {
//       // FIXED: 
//       // 1. URL is now static (no ${action} in the path)
//       // 2. We send 'action' inside the body object
//       // 3. Assumed route prefix is '/friend' based on context
//       return await api.post(`/friend/friendRequestRespond`, { 
//         requestId: id, // Mapping 'id' from UI to 'requestId' for Backend
//         action: action 
//       });
//     },
//     onSuccess: (data, variables) => {
//       // Customize message based on action
//       const msg = variables.action === 'accept' ? "Friend request accepted!" : "Request declined.";
//       toast.success(msg);
      
//       queryClient.invalidateQueries(["notifications"]); 
//       queryClient.invalidateQueries(["friends"]);
//     },
//     onError: (err) => {
//       toast.error(err.response?.data?.message || "Action failed");
//     }
//   });

//   // --- MUTATION: Handle Party Invites ---
//   const inviteMutation = useMutation({
//     mutationFn: async ({ id, action }) => {
//       // Keeping this consistent with your previous logic
//       return await api.post(`/party/invites/${action}`, { notificationId: id });
//     },
//     onSuccess: (data, variables) => {
//       if (variables.action === 'accept') {
//         toast.success("Joining party...");
//       } else {
//         toast.success("Invite declined");
//       }
//       queryClient.invalidateQueries(["notifications"]);
//     },
//     onError: (err) => {
//       toast.error(err.response?.data?.message || "Action failed");
//     }
//   });

//   // --- PUBLIC HANDLER ---
//   const handleAction = (notification, action) => {
//     if (!notification.id) return;

//     setProcessingId(notification.id); 

//     if (notification.type === 'friend_request') {
//         friendRequestMutation.mutate({ id: notification.id, action }, {
//             onSettled: () => setProcessingId(null)
//         });
//     } 
//     else if (notification.type === 'invite') {
//         inviteMutation.mutate({ id: notification.id, action }, {
//             onSettled: () => setProcessingId(null)
//         });
//     }
//     else {
//         setProcessingId(null);
//     }
//   };

//   return {
//     handleAction,
//     processingId,
//     isGlobalLoading: friendRequestMutation.isPending || inviteMutation.isPending
//   };
// };