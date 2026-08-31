import React from 'react';
import { useApp } from '../../context/AppContext';
import { UserRole } from '../../types';
import { GraduationCap, Building2, BookOpen, School, Sparkles, Play } from 'lucide-react';

export const RoleSwitcherBanner: React.FC = () => {
  const { userRole, setUserRole, setCurrentView, currentView, triggerHackathonDemo } = useApp();

  const roles: { role: UserRole; label: string; icon: React.ReactNode; desc: string; defaultView: string }[] = [
    {
      role: 'student',
      label: 'Student View',
      icon: <GraduationCap className="w-3.5 h-3.5" />,
      desc: 'Assess skills, gap analysis, roadmaps, opportunities',
      defaultView: 'dashboard'
    },
    {
      role: 'industry',
      label: 'Industry / Recruiter',
      icon: <Building2 className="w-3.5 h-3.5" />,
      desc: 'AI candidate matches, post roles, manage pipeline',
      defaultView: 'industry-dashboard'
    },
    {
      role: 'academician',
      label: 'Academician / Faculty',
      icon: <BookOpen className="w-3.5 h-3.5" />,
      desc: 'FDPs, industrial training, research collaboration',
      defaultView: 'academician-dashboard'
    },
    {
      role: 'institution',
      label: 'Institution Intelligence',
      icon: <School className="w-3.5 h-3.5" />,
      desc: 'Student cohort skill analytics, placement readiness',
      defaultView: 'institution-dashboard'
    }
  ];

  return (
    <div className="bg-slate-900 text-white text-xs border-b border-slate-800 sticky top-0 z-40 px-3 py-1.5 backdrop-blur-md">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="flex items-center gap-1.5 px-2 py-0.5 rounded bg-indigo-500/20 text-indigo-300 font-semibold uppercase tracking-wider text-[10px] border border-indigo-500/30">
            <Sparkles className="w-3 h-3 text-indigo-400 animate-pulse" />
            Hackathon Role Switcher
          </span>
          <span className="hidden md:inline text-slate-400 text-[11px]">
            Switch live user persona to explore all 4 stakeholder portals:
          </span>
        </div>

        <div className="flex items-center flex-wrap gap-1.5">
          {roles.map((r) => {
            const isActive = userRole === r.role;
            return (
              <button
                key={r.role}
                onClick={() => {
                  setUserRole(r.role);
                  if (currentView !== 'home') {
                    setCurrentView(r.defaultView);
                  }
                }}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium transition-all ${
                  isActive
                    ? 'bg-indigo-600 text-white shadow-sm font-semibold ring-1 ring-white/20'
                    : 'text-slate-300 hover:text-white hover:bg-slate-800'
                }`}
                title={r.desc}
              >
                {r.icon}
                <span>{r.label}</span>
              </button>
            );
          })}

          <button
            onClick={triggerHackathonDemo}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold shadow-sm transition-all ml-1"
            title="Launch primary hackathon demo flow: Assess → Analyze → Roadmap → Match → Apply"
          >
            <Play className="w-3 h-3 fill-current" />
            <span>Demo Tour</span>
          </button>
        </div>
      </div>
    </div>
  );
};
