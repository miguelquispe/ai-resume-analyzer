// Barrel exports for easy importing
export * from "./client";
export * from "./types";
export * from "./endpoints/cv";
export * from "./endpoints/documents";

// Default export with all endpoints grouped
import { cvEndpoints } from "./endpoints/cv";
import { documentEndpoints } from "./endpoints/documents";

export const api = {
  cv: cvEndpoints,
  documents: documentEndpoints,
};

export default api;
