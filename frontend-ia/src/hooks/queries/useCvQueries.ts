import { useMutation, useQueryClient } from "@tanstack/react-query";
import { cvEndpoints } from "../../api/endpoints/cv";

// Query keys for better cache management
export const cvQueryKeys = {
  all: ["cv"] as const,
  technologies: () => [...cvQueryKeys.all, "technologies"] as const,
  personalInfo: () => [...cvQueryKeys.all, "personal-info"] as const,
  analysis: () => [...cvQueryKeys.all, "analysis"] as const,
};

// Extract technologies from CV file
export const useExtractTechnologies = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (file: File) => cvEndpoints.getTechnologies(file),
    onSuccess: () => {
      // Optionally invalidate related queries
      queryClient.invalidateQueries({ queryKey: cvQueryKeys.all });
    },
  });
};

// Extract personal information from CV file
export const useExtractPersonalInfo = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (file: File) => cvEndpoints.getPersonalInfo(file),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: cvQueryKeys.all });
    },
  });
};

// Analyze CV - Extract both personal info and technologies in one call
export const useAnalyzeCv = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (file: File) => cvEndpoints.analyzeCv(file),
    onSuccess: () => {
      // Invalidate and refetch
      queryClient.invalidateQueries({ queryKey: cvQueryKeys.all });
    },
  });
};
