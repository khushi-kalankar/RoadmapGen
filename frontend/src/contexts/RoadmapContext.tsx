import { createContext, useContext, ReactNode } from "react";
import { LearningPath, Roadmap } from "../types";
import { useLocalStorage } from "../hooks/useLocalStorage";

interface RoadmapContextProps {
  learningPaths: LearningPath[];
  startLearning: (roadmap: Roadmap) => void;
  toggleStepCompletion: (roadmapId: string, stepId: string) => void;
}

const RoadmapContext = createContext<RoadmapContextProps | undefined>(undefined);

export const RoadmapProvider = ({ children }: { children: ReactNode }) => {
  const [learningPaths, setLearningPaths] = useLocalStorage<LearningPath[]>(
    "learningPaths",
    []
  );

  // Start a new learning path
  const startLearning = (roadmap: Roadmap) => {
    // Avoid duplicates
    const exists = learningPaths.some((p) => p.roadmap.id === roadmap.id);
    if (exists) return;

    const path: LearningPath = {
      roadmap,
      startedAt: new Date(),
      completedSteps: [],
      progress: 0,
    };

    setLearningPaths([...learningPaths, path]);
  };

  // Toggle step completion (works for milestones or flat steps)
  const toggleStepCompletion = (roadmapId: string, stepId: string) => {
  setLearningPaths((prev) =>
    prev.map((path) => {
      if (path.roadmap.id !== roadmapId) return path;

      const allStepIds = path.roadmap.milestones
        ? path.roadmap.milestones.flatMap((m) => m.steps.map((s) => s.id))
        : path.roadmap.steps.map((s) => s.id);

      const isCompleted = path.completedSteps.includes(stepId);
      const newCompletedSteps = isCompleted
        ? path.completedSteps.filter((id) => id !== stepId)
        : [...path.completedSteps, stepId];

      return {
        ...path,
        completedSteps: newCompletedSteps,
        progress: allStepIds.length ? (newCompletedSteps.length / allStepIds.length) * 100 : 0,
      };
    })
  );
};

  return (
    <RoadmapContext.Provider
      value={{
        learningPaths,
        startLearning,
        toggleStepCompletion,
      }}
    >
      {children}
    </RoadmapContext.Provider>
  );
};

// Custom hook for consuming context
export const useRoadmap = () => {
  const context = useContext(RoadmapContext);
  if (!context) throw new Error("useRoadmap must be used within RoadmapProvider");
  return context;
};
