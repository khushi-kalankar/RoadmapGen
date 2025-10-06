import { BookOpen, Trash2, Calendar } from "lucide-react";
import RoadmapCard from "./RoadmapCard";
import { useLearningPaths } from "../hooks/useLearningPaths";
import toast, { Toaster } from "react-hot-toast";

export default function CurrentLearning() {
  const { user, learningPaths, removeLearningPath } = useLearningPaths();

  if (!user) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16 text-center">
        <Toaster position="top-right" />
        <div className="inline-flex items-center justify-center w-16 h-16 bg-zinc-800 rounded-full mb-4">
          <BookOpen className="w-8 h-8 text-gray-400" />
        </div>
        <h2 className="text-2xl font-bold text-white mb-2">Not Logged In</h2>
        <p className="text-gray-400 mb-6">Please log in to see your current learning paths.</p>
        <div className="w-20 h-1 bg-orange-500 rounded mx-auto"></div>
      </div>
    );
  }

  if (learningPaths.length === 0) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16">
        <Toaster position="top-right" />
        <div className="text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-zinc-800 rounded-full mb-4">
            <BookOpen className="w-8 h-8 text-gray-400" />
          </div>
          <h2 className="text-2xl font-bold text-white mb-2">No Active Learning Paths</h2>
          <p className="text-gray-400 mb-6">Start learning by generating a roadmap and clicking "Start Learning"</p>
          <div className="w-20 h-1 bg-orange-500 rounded mx-auto"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <Toaster position="top-right" />
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-white mb-2">Current Learning Paths</h2>
        <p className="text-gray-400">Track your progress and continue where you left off</p>
      </div>

      <div className="space-y-6">
        {learningPaths.map((path) => (
          <div key={path.roadmapId} className="relative group">
            {/* Top-right controls */}
            <div className="absolute top-4 right-4 z-10 flex items-center space-x-2">
              <div className="bg-zinc-800 px-3 py-1 rounded-lg text-xs text-gray-400 flex items-center space-x-1">
                <Calendar className="w-3 h-3" />
                <span>Started {new Date(path.startedAt).toLocaleDateString()}</span>
              </div>
              <button
                onClick={async () => {
                  await removeLearningPath(path.id); // remove by Firestore doc id
                  toast.success("✅ Removed from current learnings!");
                }}
                className="bg-red-500/10 hover:bg-red-500/20 text-red-400 p-2 rounded-lg transition-all duration-200 opacity-0 group-hover:opacity-100"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>

            {/* Roadmap Card */}
            <RoadmapCard
              roadmap={path.roadmap}
              showProgress={true}
              learningPath={path}
              showStartButton={false}
              editable={true}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
