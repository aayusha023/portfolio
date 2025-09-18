
export interface Project {
  title: string;
  description: string;
  tags: string[];
  imageUrl: string;
  liveUrl?: string;
  sourceUrl?: string;
}

export interface Skill {
  name: string;
  icon: JSX.Element;
}

export interface SkillCategory {
  title: string;
  skills: Skill[];
}
