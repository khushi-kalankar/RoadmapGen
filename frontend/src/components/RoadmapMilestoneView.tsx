import { Circle, CheckCircle2 } from 'lucide-react';
import { Milestone, RoadmapStep } from '../types';
import { useLearningPaths } from "../hooks/useLearningPaths";

interface RoadmapMilestoneViewProps {
  milestones: Milestone[];
  roadmapId: string;
  showProgress?: boolean;
  completedSteps?: string[];
  editable?: boolean; // new prop
}

export default function RoadmapMilestoneView({
  milestones,
  roadmapId,
  showProgress = true,
  completedSteps = [],
  editable = false,
}: RoadmapMilestoneViewProps) {
  const { toggleStepCompletion } = useLearningPaths();

  return (
    <div className="relative">
      {/* vertical connecting line */}
      <div className="absolute left-4 top-0 w-0.5 h-full bg-gray-700/50"></div>

      <div className="space-y-8">
        {milestones.map((m, mi) => (
          <div key={m.id} className="relative pl-10">
            {/* milestone node */}
            <div className="absolute left-0 top-2 flex items-center justify-center w-8 h-8 rounded-full bg-orange-500 text-white">
              {mi + 1}
            </div>

            <h3 className="text-lg font-semibold text-white mb-2">{m.title}</h3>
            <p className="text-gray-400 text-sm mb-4">
              Duration: {m.durationWeeks} weeks
            </p>

            {/* steps */}
            <div className="space-y-3">
              {m.steps.map((s: RoadmapStep) => {
                const isCompleted = completedSteps.includes(s.id);

                return (
                  <div
                    key={s.id}
                    className={`border rounded-xl p-4 flex justify-between items-start transition-all duration-200 ${
                      isCompleted
                        ? 'border-green-500/30 bg-green-500/5'
                        : 'border-gray-700 bg-zinc-800/50 hover:border-orange-400/50'
                    }`}
                  >
                    <div>
                      <h4
                        className={`font-medium ${
                          isCompleted ? 'text-green-400' : 'text-white'
                        }`}
                      >
                        {s.title}
                      </h4>
                      <p className="text-gray-400 text-sm mt-1">{s.description}</p>

                      {s.resources?.length > 0 && (
                        <ul className="mt-2 space-y-1">
                          {s.resources.map((r) => (
                            <li key={r.id}>
                              <a
                                href={r.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-orange-400 hover:text-orange-300 text-xs flex items-center space-x-2"
                              >
                                <Circle className="w-2 h-2" />
                                <span>{r.title}</span>
                                {r.free && <span className="text-green-400">(Free)</span>}
                              </a>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>

                    {/* Tick mark only if editable */}
                    {editable && (
                      <button
                        onClick={() => toggleStepCompletion(roadmapId, s.id)}
                        className={`ml-4 mt-1 p-1 rounded-full transition-all duration-200 flex items-center justify-center ${
                          isCompleted
                            ? 'text-green-400 hover:bg-green-400/10'
                            : 'text-gray-400 hover:text-orange-400 hover:bg-orange-400/10'
                        }`}
                      >
                        <CheckCircle2 className="w-5 h-5" />
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
