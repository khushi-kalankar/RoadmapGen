import { Clock, BookOpen, Play, CalendarDays } from 'lucide-react';
import { LearningPath, Roadmap } from '../types';
import RoadmapMilestoneView from './RoadmapMilestoneView';
import { useLearningPaths } from '../hooks/useLearningPaths';
import { Toaster } from 'react-hot-toast';

interface RoadmapCardProps {
  roadmap: Roadmap;
  learningPath?: LearningPath;
  showStartButton?: boolean;
  showProgress?: boolean;
  editable?: boolean; // new prop to enable ticks
}

export default function RoadmapCard({
  roadmap,
  learningPath,
  showStartButton = false,
  showProgress = false,
  editable = false,
}: RoadmapCardProps) {
  const { addLearningPath } = useLearningPaths();

  const progress = learningPath?.progress ?? 0;
  const completedSteps = learningPath?.completedSteps ?? [];

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'beginner':
        return 'text-green-400 bg-green-400/10';
      case 'intermediate':
        return 'text-yellow-400 bg-yellow-400/10';
      case 'advanced':
        return 'text-red-400 bg-red-400/10';
      default:
        return 'text-gray-400 bg-zinc-400/10';
    }
  };

  const calculateDeadline = () => {
    const start = learningPath
      ? new Date(learningPath.startedAt)
      : new Date(roadmap.createdAt);
    const end = new Date(start);
    end.setDate(start.getDate() + roadmap.totalDuration * 7);
    return end.toLocaleDateString();
  };

  const totalSteps =
    roadmap.milestones?.reduce((sum, m) => sum + m.steps.length, 0) ??
    roadmap.steps.length;

  return (
    <div className="bg-zinc-900 rounded-2xl border border-gray-800 overflow-hidden hover:border-gray-700 transition-all duration-300 shadow-lg relative">
      <Toaster position="top-right" />
      <div className="p-6">
        {/* Header */}
        <div className="flex items-start justify-between mb-6">
          <div>
            <h3 className="text-xl font-bold text-white mb-2">{roadmap.title}</h3>
            <p className="text-gray-400 text-sm">{roadmap.description}</p>
          </div>

          {showStartButton && !learningPath && (
            <button
              onClick={() => addLearningPath(roadmap)}
              className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-lg font-medium transition-all duration-200 flex items-center space-x-2 shrink-0"
            >
              <Play className="w-4 h-4" />
              <span>Start Learning</span>
            </button>
          )}
        </div>

        {/* Info Row */}
        <div className="flex items-center space-x-4 mb-6 text-gray-400">
          <div className="flex items-center space-x-1">
            <Clock className="w-4 h-4 text-orange-400" />
            <span className="text-sm">{roadmap.totalDuration} weeks</span>
          </div>
          <div className="flex items-center space-x-1">
            <BookOpen className="w-4 h-4 text-orange-400" />
            <span className="text-sm">{totalSteps} steps</span>
          </div>
          <div className="flex items-center space-x-1">
            <CalendarDays className="w-4 h-4 text-orange-400" />
            <span className="text-sm">Deadline: {calculateDeadline()}</span>
          </div>
          <span
            className={`px-2 py-1 rounded-lg text-xs font-medium ${getDifficultyColor(
              roadmap.difficulty
            )}`}
          >
            {roadmap.difficulty}
          </span>
        </div>

        {/* Progress */}
        {showProgress && (
          <div className="mb-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-300">Progress</span>
              <span className="text-sm text-orange-500">{Math.round(progress)}%</span>
            </div>
            <div className="w-full bg-zinc-800 rounded-full h-2">
              <div
                className="bg-orange-500 h-2 rounded-full transition-all duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>
            <div className="flex justify-between text-xs text-gray-400 mt-1">
              <span>
                {completedSteps.length} of {totalSteps} steps completed
              </span>
            </div>
          </div>
        )}

        {/* Milestones */}
        {roadmap.milestones && roadmap.milestones.length > 0 ? (
          <RoadmapMilestoneView
            milestones={roadmap.milestones}
            roadmapId={roadmap.id}
            showProgress={showProgress}
            completedSteps={completedSteps}
            editable={editable} // ticks enabled only if editable is true
          />
        ) : (
          <p className="text-gray-500 text-sm">No milestones found.</p>
        )}
      </div>
    </div>
  );
}
