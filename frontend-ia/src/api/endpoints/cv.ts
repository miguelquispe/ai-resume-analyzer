import { apiClient } from "../client";
import type { CVAnalysis, PersonalInfo, Technologies } from "../types";

export const cvEndpoints = {
  getTechnologies: async (file: File): Promise<Technologies> => {
    const formData = new FormData();
    formData.append("file", file);

    const response = await apiClient.post<Technologies>(
      "/cv/technologies",
      formData,
      {
        headers: {
          "Content-Type": "multipart/form-data",
        },
        timeout: 60000, // 60 seconds for LLM processing
      },
    );
    return response.data;
  },

  getPersonalInfo: async (file: File): Promise<PersonalInfo> => {
    const formData = new FormData();
    formData.append("file", file);

    const response = await apiClient.post<PersonalInfo>(
      "/cv/personal-info",
      formData,
      {
        headers: {
          "Content-Type": "multipart/form-data",
        },
        timeout: 60000, // 60 seconds for LLM processing
      },
    );
    return response.data;
  },

  analyzeCv: async (file: File): Promise<CVAnalysis> => {
    const formData = new FormData();
    formData.append("file", file);

    const response = await apiClient.post<CVAnalysis>("/cv/analyze", formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
      timeout: 90000, // 90 seconds for combined LLM processing
    });
    return response.data;
  },
};
