import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { MOCK_COLLABORATION_OPPORTUNITIES } from '../../data/mockData';
import { CollaborationOpportunity } from '../../types';
import {
  BookOpen,
  GraduationCap,
  Briefcase,
  Building2,
  Calendar,
  Clock,
  Sparkles,
  Award,
  CheckCircle2,
  ExternalLink,
  Plus,
  Send
} from 'lucide-react';

export const AcademicianDashboard: React.FC = () => {
  const { currentUser, setCurrentView } = useApp();
  const [selectedType, setSelectedType] = useState<string>('All');
  const [programs, setPrograms] = useState<CollaborationOpportunity[]>(MOCK_COLLABORATION_OPPORTUNITIES);
  const [appliedIds, setAppliedIds] = useState<string[]>(['collab-2']);

  const types = [
    'All',
    'Workshop',
    'Live Project',
    'Guest Lecture',
    'Hackathon / Innovation',
    'Research',
    'Mentorship'
  ];

  const filteredPrograms = programs.filter((p) => {
    if (selectedType === 'All') return true;
    return p.type === selectedType;
  });

  const handleApply = (programId: string) => {
    if (!appliedIds.includes(programId)) {
      setAppliedIds((prev) => [...prev, programId]);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Header Banner */}
      <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-purple-50 border-2 border-purple-100 flex items-center justify-center text-purple-600 font-bold text-xl shadow-sm">
            <BookOpen className="w-8 h-8" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                {currentUser.name}
              </h1>
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-purple-50 text-purple-700 text-xs font-bold border border-purple-200">
                <GraduationCap className="w-3.5 h-3.5 text-purple-600" />
                Verified Academician & HOD
              </span>
            </div>
            <p className="text-xs text-slate-500 mt-0.5">
              National Institute of Engineering & Technology, Bengaluru • Dept of Computer Science & Engineering
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 self-start md:self-auto">
          <button
            onClick={() => setCurrentView('collaboration')}
            className="px-5 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-bold text-xs shadow-md transition-all flex items-center gap-2"
          >
            <Sparkles className="w-4 h-4" />
            <span>Collaboration Hub</span>
          </button>
        </div>
      </div>

      {/* Metrics Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
          <div className="text-[10px] font-bold text-slate-400 uppercase">Faculty FDPs & Workshops</div>
          <div className="text-3xl font-black text-slate-900 mt-1">{programs.length}</div>
          <div className="text-[11px] text-purple-600 font-semibold mt-0.5">Active Programs</div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
          <div className="text-[10px] font-bold text-slate-400 uppercase">Industry MoUs Signed</div>
          <div className="text-3xl font-black text-indigo-600 mt-1">12</div>
          <div className="text-[11px] text-indigo-600 font-semibold mt-0.5">Corporate Partners</div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
          <div className="text-[10px] font-bold text-slate-400 uppercase">Research Grants</div>
          <div className="text-3xl font-black text-emerald-600 mt-1">₹45 Lakh</div>
          <div className="text-[11px] text-emerald-600 font-semibold mt-0.5">Sponsored Consultancy</div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
          <div className="text-[10px] font-bold text-slate-400 uppercase">My Engagements</div>
          <div className="text-3xl font-black text-blue-600 mt-1">{appliedIds.length}</div>
          <div className="text-[11px] text-blue-600 font-semibold mt-0.5">1 Enrolled</div>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-1 overflow-x-auto pb-2 scrollbar-none border-b border-slate-200">
        {types.map((type) => (
          <button
            key={type}
            onClick={() => setSelectedType(type)}
            className={`px-3.5 py-2 text-xs font-semibold rounded-xl whitespace-nowrap transition-all ${
              selectedType === type
                ? 'bg-purple-600 text-white shadow-xs'
                : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
            }`}
          >
            {type}
          </button>
        ))}
      </div>

      {/* Program Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {filteredPrograms.map((prog) => {
          const isApplied = appliedIds.includes(prog.id);

          return (
            <div
              key={prog.id}
              className="bg-white rounded-2xl border border-slate-200 hover:border-purple-300 hover:shadow-md transition-all p-6 flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span className="px-2.5 py-0.5 rounded-full bg-purple-50 text-purple-700 text-[10px] font-bold uppercase tracking-wider border border-purple-200">
                      {prog.type}
                    </span>
                    <h3 className="text-base font-bold text-slate-900 mt-1 leading-snug">
                      {prog.title}
                    </h3>
                    <div className="text-xs text-slate-500 font-medium mt-0.5">
                      {prog.hostedBy} • {prog.location}
                    </div>
                  </div>

                  {prog.compensation && (
                    <span className="text-xs font-extrabold text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-lg border border-emerald-100 shrink-0">
                      {prog.compensation}
                    </span>
                  )}
                </div>

                <p className="text-xs text-slate-600 leading-relaxed">{prog.description}</p>

                <div className="flex flex-wrap gap-1.5 pt-1">
                  {prog.skillsInvolved.map((d, idx) => (
                    <span
                      key={idx}
                      className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 text-[10px] font-medium"
                    >
                      {d}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-slate-100 text-xs">
                <span className="text-slate-400 text-[11px]">
                  Duration: {prog.duration} • Deadline: {prog.deadline}
                </span>

                {isApplied ? (
                  <span className="text-emerald-600 font-bold text-xs flex items-center gap-1">
                    <CheckCircle2 className="w-4 h-4" />
                    Enrolled / Applied
                  </span>
                ) : (
                  <button
                    onClick={() => handleApply(prog.id)}
                    className="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white font-semibold text-xs rounded-xl shadow-xs transition-colors"
                  >
                    Apply for Program
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
