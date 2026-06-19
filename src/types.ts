export interface ThemeColors {
  name: string;
  background: string;
  surface: string;
  surfaceContainer: string;
  primary: string;
  secondary: string;
  tertiary: string;
  outline: string;
}

export interface Project {
  id: string;
  title: string;
  category: "web" | "ui" | "backend" | "all";
  description: string;
  image: string;
  tags: string[];
  features: string[];
  lighthouseScore: number;
}

export interface SkillDetail {
  name: string;
  iconName: string;
  description: string;
  level: number;
  projectsCount: number;
  experienceYears: number;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  timestamp: string;
}
