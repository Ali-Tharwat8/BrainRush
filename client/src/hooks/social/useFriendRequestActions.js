// import { useState } from "react";
// import { useFriendRequestMutations } from "./useFriendRequestMutations";

// export const useFriendRequestActions = () => {
//   const { respondMutation } = useFriendRequestMutations();
  
//   // We use this state to track WHICH card is currently spinning
//   // (Like 'isUploading' in your profile form, but specific to an ID)
//   const [processingId, setProcessingId] = useState(null);

//   // The main handler function exposed to your UI
//   const handleRespond = (requestId, action) => {
//     if (!requestId) return;

//     // 1. Start loading spinner for this specific ID
//     setProcessingId(requestId);

//     // 2. Call the mutation
//     respondMutation.mutate(
//       { requestId, action }, 
//       {
//         // 3. When finished (success or error), stop the spinner
//         onSettled: () => {
//           setProcessingId(null);
//         }
//       }
//     );
//   };

//   return {
//     handleRespond,
//     processingId, // Pass this to your UI to show a spinner on the correct button
//     isPending: respondMutation.isPending,
//   };
// };