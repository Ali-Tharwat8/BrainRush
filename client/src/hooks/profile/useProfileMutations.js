// import { useMutation, useQueryClient } from "@tanstack/react-query";
// import { toast } from "sonner";
// import api from "@/lib/axios";

// export const useProfileMutations = () => {
//   const queryClient = useQueryClient();

//   const updateProfileMutation = useMutation({
//     mutationFn: async (validData) => {
//       // Calls your backend 'updateProfile' controller
//       const response = await api.patch("/profile", validData);
//       return response.data;
//     },
//     onSuccess: (data) => {
//       toast.success("Profile updated successfully!");
      
//       // 1. Refetch the profile to get fresh data
//       queryClient.invalidateQueries(["profile"]);
      
//       // 2. OPTIONAL: Manually update cache immediately for speed (Optimistic)
//       queryClient.setQueryData(["profile"], (oldData) => {
//          if(!oldData) return oldData;
//          return {
//             ...oldData,
//             profile: {
//                 ...oldData.profile,
//                 ...data.data.profile // Merge new data from backend response
//             }
//          }
//       });
//     },
//     onError: (error) => {
//       console.error("Update Error:", error);
//       toast.error(error.response?.data?.message || "Failed to update profile");
//     },
//   });

//   return { updateProfileMutation };
// };



import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import api from "@/lib/axios";

export const useFriendRequestMutations = () => {
  const queryClient = useQueryClient();

  const respondMutation = useMutation({
    mutationFn: async ({ requestId, action }) => {
      // Calls your new backend controller
      // Payload matches what we built: { requestId, action }
      const response = await api.post("/friend/friendRequestRespond", { 
        requestId, 
        action 
      });
      return response.data;
    },
    onSuccess: (data, variables) => {
      // 1. Show dynamic Toast based on action
      const msg = variables.action === 'accept' 
        ? "Friend request accepted!" 
        : "Friend request declined.";
      
      toast.success(msg);
      
      // 2. Refresh the Notification list to remove the pending item
      queryClient.invalidateQueries(["notifications"]);
      
      // 3. Refresh Friend list so the new friend appears immediately
      queryClient.invalidateQueries(["friends"]);
    },
    onError: (error) => {
      console.error("Friend Action Error:", error);
      toast.error(error.response?.data?.message || "Failed to respond");
    },
  });

  return { respondMutation };
};



export const useProfileMutations = () => {
  const queryClient = useQueryClient();

  const updateProfileMutation = useMutation({
    mutationFn: async (profileData) => {
      // Adjust the endpoint to match your backend route
      const response = await api.patch("profile", profileData); 
      return response.data;
    },
    onSuccess: () => {
      toast.success("Profile updated successfully!");
      // Invalidate the query to fetch the fresh profile data
      queryClient.invalidateQueries(["userProfile"]);
    },
    onError: (error) => {
      console.error("Profile Update Error:", error);
      toast.error(error.response?.data?.message || "Failed to update profile");
    },
  });




  const equipAccessoryMutation = useMutation({
    mutationFn: async (accessoryId) => {
      // Calls the new backend route
      const response = await api.post("/profile/equip", { accessoryId });
      return response.data;
    },
    onSuccess: () => {
      toast.success("Style equipped successfully!");
      // Refresh the "me" profile so the UI updates immediately
      queryClient.invalidateQueries(["profile", "me"]);
    },
    onError: (error) => {
      toast.error(error.response?.data?.message || "Failed to equip item.");
    }
  });

  return { updateProfileMutation,equipAccessoryMutation };
};


