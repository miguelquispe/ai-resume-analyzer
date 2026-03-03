// import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
// import { documentEndpoints } from "../../api/endpoints/documents";

// // Example structure for document queries
// // Uncomment and modify as needed

// // Query keys
// // export const documentQueryKeys = {
// //   all: ['documents'] as const,
// //   lists: () => [...documentQueryKeys.all, 'list'] as const,
// //   detail: (id: string) => [...documentQueryKeys.all, 'detail', id] as const,
// // };

// // Fetch all documents
// // export const useDocuments = () => {
// //   return useQuery({
// //     queryKey: documentQueryKeys.lists(),
// //     queryFn: documentEndpoints.getDocuments,
// //   });
// // };

// // Fetch document by ID
// // export const useDocument = (id: string) => {
// //   return useQuery({
// //     queryKey: documentQueryKeys.detail(id),
// //     queryFn: () => documentEndpoints.getDocumentById(id),
// //     enabled: !!id,
// //   });
// // };

// // Create document mutation
// // export const useCreateDocument = () => {
// //   const queryClient = useQueryClient();
// //
// //   return useMutation({
// //     mutationFn: documentEndpoints.createDocument,
// //     onSuccess: () => {
// //       queryClient.invalidateQueries({ queryKey: documentQueryKeys.lists() });
// //     },
// //   });
// // };
