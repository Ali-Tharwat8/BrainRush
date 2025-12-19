// import { useMutation, useQueryClient } from '@tanstack/react-query';
// import { toast } from 'sonner';
// import api from '@/lib/axios';

// export const usePlayerQuizMutations = (onSuccessCallback) => {
//   const queryClient = useQueryClient();

//   // 1. UPLOAD
//   const uploadMutation = useMutation({
//     mutationFn: async (file) => {
//       const formData = new FormData();
//       formData.append("file", file);
//       const response = await api.post("/upload", formData);
//       // Handle Cloudinary/Multer response structure
//       return response.data.url || response.data.secure_url;
//     },
//     onError: () => toast.error("Failed to upload image")
//   });

//   // 2. CREATE (Hits Player Endpoint)
//   const createMutation = useMutation({
//     mutationFn: async (data) => {
//       // Transform form data to backend expected format
//       const payload = {
//         title: data.title,
//         description: data.description,
//         coverUrl: data.image,
//         category: data.category,
//         questions: data.questionsList.map(q => ({
//             text: q.text,
//             answer: q.answer
//         }))
//       };
      
//       const response = await api.post('/game/quiz/createQuizPack', payload);
//       return response.data;
//     },
//     onSuccess: () => {
//       toast.success("Pack created successfully! Saved to Drafts.");
//       queryClient.invalidateQueries(['quiz-library']);
//       if (onSuccessCallback) onSuccessCallback();
//     },
//     onError: (err) => toast.error(err.response?.data?.message || "Failed to create pack")
//   });

//   return { uploadMutation, createMutation };
// };












import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import api from '@/lib/axios';

export const usePlayerQuizMutations = (onSuccessCallback) => {
  const queryClient = useQueryClient();

  // --- CREATE MUTATION (Database Only) ---
  const createMutation = useMutation({
    mutationFn: async (payload) => {
      // payload is the final JSON object with the image URL already processed
      const response = await api.post('/quiz/createQuizPack', payload);
      return response.data;
    },
    onSuccess: () => {
      toast.success("Pack created successfully! Check 'My Drafts'.");
      queryClient.invalidateQueries(['quiz-library']);
      if (onSuccessCallback) onSuccessCallback();
    },
    onError: (err) => {
      console.error("Create Pack Error:", err);
      toast.error(err.response?.data?.message || "Failed to create pack");
    }
  });

  return { createMutation };
};


