import React from 'react';
import { useApp } from '../../context/AppContext';
import {
  Compass,
  CheckCircle2,
  Clock,
  ArrowRight,
  Sparkles,
  BookOpen,
  FolderGit2,
  Award,
  ChevronRight,
  PlayCircle,
  TrendingUp,
  Briefcase
} from 'lucide-react';

export const CareerRoadmap: React.FC = () => {
  const { careerRoadmap, toggleRoadmapStep, setCurrentView, activeTargetRole } = useApp();

  const completedCount = careerRoadmap.steps.filter((s) => s.status === 'completed').length;
  const inProgressCount = careerRoadmap.steps.filter((s) => s.status === 'in_progress').length;

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200 pb-5">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full bg-purple-50 text-purple-700 text-xs font-bold border border-purple-200 flex items-center gap-1">
              <Compass className="w-3 h-3 text-purple-600" />
              Personalized Learning Path
            </span>
            <span className="text-xs text-slate-500 font-medium">
              Step 3 of 5 in Hackathon Journey
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
            Career Learning Roadmap: {activeTargetRole.title}
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 mt-1">
            An AI-sequenced milestone roadmap engineered to close your high-priority skill gaps and prepare you for recruiter shortlists.
          </p>
        </div>

        {/* Progress Card */}
        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs flex items-center gap-4 self-start">
          <div className="text-center">
            <div className="text-2xl font-black text-indigo-600">
              {careerRoadmap.overallProgress}%
            </div>
            <div className="text-[10px] font-bold text-slate-400 uppercase">Roadmap Progress</div>
          </div>
          <div className="h-10 w-px bg-slate-200" />
          <div className="text-xs space-y-0.5">
            <div className="font-semibold text-slate-800">
              {completedCount} of {careerRoadmap.steps.length} Milestones
            </div>
            <div className="text-[10px] text-indigo-600 font-medium">
              {inProgressCount} Milestone in active study
            </div>
          </div>
        </div>
      </div>

      {/* Visual Roadmap Progress Bar */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-3">
        <div className="flex items-center justify-between text-xs font-semibold">
          <span className="text-slate-700">Milestone Sequence Overview</span>
          <span className="text-indigo-600">{careerRoadmap.overallProgress}% Complete</span>
        </div>
        <div className="w-full bg-slate-100 rounded-full h-3 overflow-hidden p-0.5">
          <div
            className="bg-gradient-to-r from-indigo-600 via-blue-500 to-emerald-500 h-2 rounded-full transition-all duration-500"
            style={{ width: `${careerRoadmap.overallProgress}%` }}
          />
        </div>
      </div>

      {/* Interactive Milestone Nodes Timeline */}
      <div className="space-y-4">
        {careerRoadmap.steps.map((step, index) => {
          const isCompleted = step.status === 'completed';
          const isInProgress = step.status === 'in_progress';
          const isUpcoming = step.status === 'upcoming';

          return (
            <div
              key={step.id}
              className={`rounded-2xl border transition-all p-5 sm:p-6 ${
                isCompleted
                  ? 'bg-white border-emerald-200/80 shadow-xs'
                  : isInProgress
                  ? 'bg-indigo-50/40 border-indigo-300 shadow-md ring-1 ring-indigo-500/20'
                  : 'bg-slate-50/70 border-slate-200 opacity-90'
              }`}
            >
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                {/* Node Header & Details */}
                <div className="flex items-start gap-4">
                  {/* Status Circle */}
                  <button
                    onClick={() => toggleRoadmapStep(step.id)}
                    className={`w-9 h-9 rounded-xl flex items-center justify-center font-bold text-xs shrink-0 transition-transform hover:scale-110 shadow-xs ${
                      isCompleted
                        ? 'bg-emerald-500 text-white'
                        : isInProgress
                        ? 'bg-indigo-600 text-white animate-pulse'
                        : 'bg-slate-200 text-slate-600'
                    }`}
                    title="Click to toggle status"
                  >
                    {isCompleted ? (
                      <CheckCircle2 className="w-5 h-5" />
                    ) : isInProgress ? (
                      <PlayCircle className="w-5 h-5" />
                    ) : (
                      index + 1
                    )}
                  </button>

                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider ${
                          isCompleted
                            ? 'bg-emerald-100 text-emerald-800'
                            : isInProgress
                            ? 'bg-indigo-100 text-indigo-800'
                            : 'bg-slate-200 text-slate-700'
                        }`}
                      >
                        {isCompleted
                          ? '✓ Completed'
                          : isInProgress
                          ? '→ In Active Progress'
                          : '○ Upcoming'}
                      </span>
                      <span className="text-[10px] font-semibold text-slate-500 flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {step.estimatedWeeks}
                      </span>
                      <span
                        className={`text-[10px] font-bold px-1.5 py-0.2 rounded ${
                          step.priority === 'High'
                            ? 'bg-rose-100 text-rose-700'
                            : 'bg-amber-100 text-amber-700'
                        }`}
                      >
                        {step.priority} Priority
                      </span>
                    </div>

                    <h3 className="text-base sm:text-lg font-bold text-slate-900">
                      {step.title}
                    </h3>

                    {/* Key Tangible Outcomes */}
                    <div className="flex flex-wrap gap-1.5 pt-1.5">
                      {step.keyOutcomes.map((outcome, idx) => (
                        <span
                          key={idx}
                          className="px-2 py-0.5 rounded-md bg-white border border-slate-200 text-[11px] text-slate-700 font-medium"
                        >
                          • {outcome}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Status Toggle Action Button */}
                <button
                  onClick={() => toggleRoadmapStep(step.id)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all shrink-0 self-start ${
                    isCompleted
                      ? 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100 border border-emerald-200'
                      : isInProgress
                      ? 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-sm'
                      : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
                  }`}
                >
                  {isCompleted
                    ? 'Mark In Progress'
                    : isInProgress
                    ? 'Mark Completed ✓'
                    : 'Start Milestone'}
                </button>
              </div>

              {/* Recommended Curated Learning Resources */}
              <div className="mt-4 pt-3.5 border-t border-slate-200/80">
                <div className="text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                  <BookOpen className="w-3.5 h-3.5 text-indigo-600" />
                  <span>Curated Learning Track & Sandbox:</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {step.resources.map((res, idx) => (
                    <div
                      key={idx}
                      className="p-2.5 rounded-xl bg-white border border-slate-200 flex items-center justify-between text-xs hover:border-indigo-300 transition-colors cursor-pointer"
                      onClick={() => setCurrentView('learning')}
                    >
                      <div className="flex items-center gap-2 truncate">
                        {res.type === 'Course' ? (
                          <BookOpen className="w-3.5 h-3.5 text-indigo-500 shrink-0" />
                        ) : res.type === 'Project' ? (
                          <FolderGit2 className="w-3.5 h-3.5 text-blue-500 shrink-0" />
                        ) : (
                          <Award className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                        )}
                        <span className="font-semibold text-slate-800 truncate">{res.name}</span>
                      </div>
                      <span className="text-[10px] text-slate-400 shrink-0 pl-2">
                        {res.duration}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Bottom Milestone CTA */}
      <div className="p-6 rounded-2xl bg-gradient-to-r from-slate-900 to-indigo-950 text-white flex flex-col sm:flex-row items-center justify-between gap-4 shadow-lg">
        <div>
          <div className="font-bold text-base">Ready to test your skills against real opportunities?</div>
          <div className="text-xs text-indigo-200">
            Check live internships and entry jobs with 85%+ AI compatibility.
          </div>
        </div>
        <button
          onClick={() => setCurrentView('marketplace')}
          className="px-6 py-3 rounded-xl bg-indigo-500 hover:bg-indigo-400 text-white font-bold text-xs shadow-md transition-all flex items-center gap-2 shrink-0"
        >
          <Briefcase className="w-4 h-4" />
          <span>Explore Matched Opportunities (Step 4)</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
