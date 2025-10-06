export interface Resource {
  id: string;
  title: string;
  type: 'article' | 'video' | 'course' | 'book' | 'practice';
  url: string;
  free: boolean;
}

export interface RoadmapStep {
  id: string;
  title: string;
  description: string;
  estimatedHours: number;
  resources: Resource[];
  completed: boolean;
}

export interface Milestone {
  id: string;
  title: string;
  description?: string;
  durationWeeks?: number;
  steps: RoadmapStep[];
}

export interface Roadmap {
  id: string;
  title: string;
  description: string;
  totalDuration: number;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  steps: RoadmapStep[]; // ✅ keep this for backward compatibility
  milestones?: Milestone[]; // ✅ optional for new roadmap structure
  tags: string[];
  createdAt: Date;
  isBookmarked: boolean;
  progress: number;
}

export interface LearningPath {
  roadmap: Roadmap;
  startedAt: Date;
  completedSteps: string[];
  progress: number;
}
