import { useState } from 'react';
import { Search, Clock, Loader2, Sparkles } from 'lucide-react';
import { generateRoadmap } from '../utils/api';
import { useRoadmap } from '../contexts/RoadmapContext';
import RoadmapCard from './RoadmapCard';

export default function RoadmapGenerator() {
  const [topic, setTopic] = useState('');
  const [duration, setDuration] = useState(8);
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedRoadmap, setGeneratedRoadmap] = useState(null);
  const { addRoadmap } = useRoadmap();

  const handleGenerate = async () => {
    if (!topic.trim()) return;
    
    setIsGenerating(true);
    try {
      const roadmap = await generateRoadmap(topic, duration);
      setGeneratedRoadmap(roadmap);
      addRoadmap(roadmap);
    } catch (error) {
      console.error('Failed to generate roadmap:', error);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-16 space-y-8">
      {/* Generator Form */}
      <div className="relative 
    rounded-3xl 
    p-8 
    border 
    border-orange-900 
    bg-gradient-to-br from-zinc-900/90 to-zinc-950/90 
    backdrop-blur-sm 
    shadow-[0_0_55px_rgba(243,140,0,0.3)] 
    hover:shadow-[0_0_105px_rgba(243,140,0,0.5)] 
    transition-all duration-700 ease-out 
    focus-within:shadow-[0_0_60px_rgba(255,140,0,0.3)] 
    focus-within:border-orange-500/40">
        {/* Subtle gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-orange-500/5 to-transparent rounded-3xl opacity-0 hover:opacity-100 transition-opacity duration-700"></div>
        
        <div className="relative z-10">
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-orange-500/20 to-orange-600/10 rounded-full mb-6 ring-4 ring-orange-500/10 transition-all duration-500 hover:scale-110 hover:ring-orange-500/20">
              <Sparkles className="w-10 h-10 text-orange-500 transition-transform duration-500 hover:rotate-12" />
            </div>
            <h2 className="text-4xl font-bold bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent mb-3">
              Generate Your Learning Roadmap
            </h2>
            <p className="text-gray-400 text-lg">Enter any topic and get a personalized step-by-step learning path</p>
          </div>

          <div className="space-y-8">
            <div className="group">
              <label className="block text-sm font-semibold text-gray-300 mb-3 transition-colors duration-200 group-hover:text-orange-400">
                What do you want to learn?
              </label>
              <div className="relative">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 transition-all duration-200 text-orange-400 group-hover:scale-110" />
                <input
                  type="text"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  placeholder="e.g., React.js, Machine Learning, Python..."
                  className="w-full pl-12 pr-4 py-4 bg-zinc-800/80 border border-gray-700/50 rounded-2xl text-white placeholder-gray-400 focus:ring-2 focus:ring-orange-500 focus:border-orange-500/50 focus:bg-zinc-800 transition-all duration-300 hover:border-gray-600/70 hover:bg-zinc-800/90 text-lg"
                  onKeyPress={(e) => e.key === 'Enter' && handleGenerate()}
                />
                {/* Input focus glow effect */}
                <div className="absolute inset-0 rounded-2xl pointer-events-none transition-opacity duration-300 focus-within:opacity-100 bg-gradient-to-r from-orange-500/10 to-transparent"></div>
              </div>
            </div>

            <div className="group">
              <label className="block text-sm font-semibold text-gray-300 mb-3 transition-colors duration-200 group-hover:text-orange-400">
                Learning Duration
              </label>
              <div className="relative">
                <Clock className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 transition-all duration-200 text-orange-400 group-hover:scale-110" />
                <select
                  value={duration}
                  onChange={(e) => setDuration(Number(e.target.value))}
                  className="w-full pl-12 pr-4 py-4 bg-zinc-800/80 border border-gray-700/50 rounded-2xl text-white focus:ring-2 focus:ring-orange-500 focus:border-orange-500/50 focus:bg-zinc-800 transition-all duration-300 hover:border-gray-600/70 hover:bg-zinc-800/90 appearance-none cursor-pointer text-lg"
                >
                  <option value={2}>2 weeks (Quick Start)</option>
                  <option value={4}>1 month (Beginner)</option>
                  <option value={8}>2 months (Intermediate)</option>
                  <option value={12}>3 months (Comprehensive)</option>
                  <option value={24}>6 months (Expert)</option>
                </select>
                {/* Custom dropdown arrow */}
                <div className="absolute right-4 top-1/2 transform -translate-y-1/2 pointer-events-none">
                  <svg className="w-5 h-5 text-gray-400 transition-colors duration-200 group-hover:text-orange-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
                  </svg>
                </div>
              </div>
            </div>

            <button
              onClick={handleGenerate}
              disabled={!topic.trim() || isGenerating}
              className="relative w-full bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 disabled:from-zinc-700 disabled:to-zinc-700 disabled:text-gray-400 text-white font-semibold py-4 px-6 rounded-2xl transition-all duration-300 flex items-center justify-center space-x-3 group overflow-hidden shadow-lg hover:shadow-orange-500/25 transform hover:scale-[1.02] active:scale-[0.98]"
            >
              {/* Button glow effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-orange-400 to-orange-600 opacity-0 group-hover:opacity-20 transition-opacity duration-300 rounded-2xl"></div>
              
              {/* Animated background pulse */}
              <div className="absolute inset-0 bg-gradient-to-r from-orange-500/30 to-orange-600/30 rounded-2xl opacity-0 group-hover:opacity-100 animate-pulse"></div>
              
              <div className="relative z-10 flex items-center space-x-3">
                {isGenerating ? (
                  <>
                    <Loader2 className="w-6 h-6 animate-spin" />
                    <span className="text-lg">Generating your roadmap...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-6 h-6 group-hover:rotate-12 transition-transform duration-300" />
                    <span className="text-lg">Generate Roadmap</span>
                  </>
                )}
              </div>
              
              {/* Ripple effect on click */}
              <div className="absolute inset-0 rounded-2xl opacity-0 group-active:opacity-30 bg-white transition-opacity duration-150"></div>
            </button>
          </div>
        </div>
      </div>

      {/* Generated Roadmap */}
      {generatedRoadmap && (
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
          <RoadmapCard roadmap={generatedRoadmap} showStartButton={true} />
        </div>
      )}
    </div>
  );
}