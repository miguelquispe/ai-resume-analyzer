export interface Technology {
  // id?: string;
  name: string;
  // category?: string;
  // [key: string]: unknown;
}

export interface Technologies {
  technologies: Technology[];
}

export interface PersonalInfo {
  name: string;
  email: string;
  phone: string;
  profession: string;
  urls: string[];
}

// Combined CV Analysis response
export interface CVAnalysis {
  personal_info: PersonalInfo;
  technologies: Technology[];
}
