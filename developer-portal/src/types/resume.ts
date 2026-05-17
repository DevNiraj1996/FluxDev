export type PersonalInfo = {
  fullName: string;
  contactNumber: string;
  emailAddress: string;
  location: string;
};

export type EducationEntry = {
  degree: string;
  institution: string;
  startDate: string;
  endDate: string;
  gradeOrPercentage: string;
};

export type ExperienceEntry = {
  companyName: string;
  jobTitle: string;
  joiningDate: string;
  endDate: string;
  description: string;
  techStack: string[];
};

export type ResumeTheme = {
  id: string;
  key: string;
  name: string;
  primaryColor: string;
  accentColor: string;
  backgroundColor: string;
  isActive: boolean;
};

export type ResumeRecord = {
  id: string;
  ownerId: string;
  selectedThemeId: string | null;
  personalInfo: PersonalInfo | null;
  educationEntries: EducationEntry[];
  experienceEntries: ExperienceEntry[];
  isPublished: boolean;
  completedStep: number;
  selectedTheme?: ResumeTheme | null;
  owner?: {
    id: string;
    name: string;
    publicSlug: string | null;
  };
};
