import { Trophy, TrendingUp, Clock, Target } from 'lucide-react';
import { useLearningPaths } from '../hooks/useLearningPaths';
import { Toaster } from 'react-hot-toast';

export default function ProgressDashboard() {
  const { learningPaths } = useLearningPaths();

  // Aggregate stats
  const stats = learningPaths.reduce(
    (acc, path) => {
      const allSteps = path.roadmap.milestones
        ? path.roadmap.milestones.flatMap((m: { steps: any; }) => m.steps)
        : path.roadmap.steps;

      acc.totalSteps += allSteps.length;
      acc.completedSteps += allSteps.filter((s: { id: any; }) => path.completedSteps.includes(s.id)).length;
      acc.totalHours += allSteps.reduce((sum: any, s: { estimatedHours: any; }) => sum + (s.estimatedHours || 0), 0);
      acc.completedHours += allSteps
        .filter((s: { id: any; }) => path.completedSteps.includes(s.id))
        .reduce((sum: any, s: { estimatedHours: any; }) => sum + (s.estimatedHours || 0), 0);

      return acc;
    },
    { totalSteps: 0, completedSteps: 0, totalHours: 0, completedHours: 0 }
  );

  const completionRate = stats.totalSteps ? (stats.completedSteps / stats.totalSteps) * 100 : 0;

  const statCards = [
    { title: 'Active Roadmaps', value: learningPaths.length, icon: Target, color: 'text-blue-400' },
    { title: 'Completed Steps', value: `${stats.completedSteps}/${stats.totalSteps}`, icon: Trophy, color: 'text-green-400' },
    { title: 'Learning Hours', value: `${stats.completedHours}/${stats.totalHours}h`, icon: Clock, color: 'text-orange-400' },
    { title: 'Completion Rate', value: `${Math.round(completionRate)}%`, icon: TrendingUp, color: 'text-purple-400' },
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <Toaster position="top-right" />

      {/* Header */}
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-white mb-2">Learning Progress</h2>
        <p className="text-gray-400">Track your learning journey and achievements</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {statCards.map((stat, i) => (
          <div key={i} className="bg-zinc-900 rounded-xl p-6 border border-gray-800 hover:border-gray-700 transition-all duration-300">
            <div className="flex items-center justify-between mb-4">
              <div className={`p-2 rounded-lg bg-zinc-800 ${stat.color}`}>
                <stat.icon className="w-5 h-5" />
              </div>
            </div>
            <h3 className="text-2xl font-bold text-white mb-1">{stat.value}</h3>
            <p className="text-gray-400 text-sm">{stat.title}</p>
          </div>
        ))}
      </div>

      {/* Progress Overview */}
      {learningPaths.length > 0 ? (
        <div className="bg-zinc-900 rounded-2xl p-6 border border-gray-800 space-y-4">
          <h3 className="text-xl font-bold text-white mb-4">Roadmap Progress</h3>

          {learningPaths.map((path) => {
            const allSteps = path.roadmap.milestones
              ? path.roadmap.milestones.flatMap((m: { steps: any; }) => m.steps)
              : path.roadmap.steps;

            const completedCount = allSteps.filter((s: { id: any; }) => path.completedSteps.includes(s.id)).length;

            const deadline = new Date(path.startedAt);
            deadline.setDate(deadline.getDate() + path.roadmap.totalDuration * 7);

            return (
              <div key={path.roadmap.id} className="bg-zinc-800/50 rounded-xl p-4">
                <div className="flex items-center justify-between mb-3">
                  <h4 className="font-medium text-white">{path.roadmap.title}</h4>
                  <span className="text-sm text-orange-400 font-medium">{Math.round(path.progress)}%</span>
                </div>
                <div className="w-full bg-zinc-700 rounded-full h-2 mb-2">
                  <div
                    className="bg-gradient-to-r from-orange-500 to-orange-400 h-2 rounded-full transition-all duration-500"
                    style={{ width: `${path.progress}%` }}
                  />
                </div>
                <div className="flex items-center justify-between text-xs text-gray-400">
                  <span>{completedCount} of {allSteps.length} steps completed</span>
                  <span>Deadline: {deadline.toLocaleDateString()}</span>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="text-center py-16">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-zinc-800 rounded-full mb-4">
            <TrendingUp className="w-8 h-8 text-gray-400" />
          </div>
          <h3 className="text-xl font-bold text-white mb-2">No Progress Yet</h3>
          <p className="text-gray-400">Start learning to see your progress here</p>
        </div>
      )}
    </div>
  );
}
