import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { JobApplication } from '../../types';
import {
  FileText,
  Clock,
  CheckCircle2,
  AlertCircle,
  Building2,
  Calendar,
  Sparkles,
  Search,
  ArrowRight,
  ShieldCheck,
  ChevronRight
} from 'lucide-react';

export const ApplicationIntelligence: React.FC = () => {
  const { applications, setCurrentView } = useApp();
  const [filterStatus, setFilterStatus] = useState<string>('All');
  const [selectedApp, setSelectedApp] = useState<JobApplication | null>(
    applications[0] || null
  );

  const statuses = ['All', 'applied', 'viewed', 'shortlisted', 'assessment', 'interview', 'selected'];

  const filteredApps = applications.filter((app) => {
    if (filterStatus === 'All') return true;
    return app.status === filterStatus;
  });

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'selected':
        return {
          bg: 'bg-emerald-100 text-emerald-800 border-emerald-200',
          label: '🎉 Offer Selected'
        };
      case 'interview':
        return {
          bg: 'bg-purple-100 text-purple-800 border-purple-200',
          label: '📅 Interview Scheduled'
        };
      case 'shortlisted':
        return {
          bg: 'bg-indigo-100 text-indigo-800 border-indigo-200',
          label: '⭐ Shortlisted'
        };
      case 'assessment':
        return {
          bg: 'bg-blue-100 text-blue-800 border-blue-200',
          label: '📝 Assessment Stage'
        };
      case 'viewed':
        return {
          bg: 'bg-amber-100 text-amber-800 border-amber-200',
          label: '👁️ Profile Viewed'
        };
      default:
        return {
          bg: 'bg-slate-100 text-slate-700 border-slate-200',
          label: '✓ Submitted'
        };
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200 pb-5">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold border border-emerald-200 flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-emerald-600" />
              Application Intelligence Tracker
            </span>
            <span className="text-xs text-slate-500 font-medium">
              Step 5 of 5 in Hackathon Journey
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
            Application Intelligence & Pipeline
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 mt-1">
            Track real-time candidate screening stages, corporate review status, assessment invites, and interview schedules.
          </p>
        </div>

        {/* Quick Stats Summary */}
        <div className="flex items-center gap-3 bg-white p-3 rounded-2xl border border-slate-200 shadow-xs self-start">
          <div className="text-center px-2">
            <div className="text-lg font-black text-slate-900">{applications.length}</div>
            <div className="text-[10px] text-slate-500 font-semibold">Total Sent</div>
          </div>
          <div className="h-8 w-px bg-slate-200" />
          <div className="text-center px-2">
            <div className="text-lg font-black text-indigo-600">
              {applications.filter((a) => a.status === 'shortlisted').length}
            </div>
            <div className="text-[10px] text-slate-500 font-semibold">Shortlisted</div>
          </div>
          <div className="h-8 w-px bg-slate-200" />
          <div className="text-center px-2">
            <div className="text-lg font-black text-purple-600">
              {applications.filter((a) => a.status === 'interview').length}
            </div>
            <div className="text-[10px] text-slate-500 font-semibold">Interviews</div>
          </div>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-1 overflow-x-auto pb-1 scrollbar-none border-b border-slate-200 text-xs font-semibold">
        {statuses.map((st) => (
          <button
            key={st}
            onClick={() => setFilterStatus(st)}
            className={`px-3 py-2 rounded-t-xl uppercase tracking-wider transition-colors ${
              filterStatus === st
                ? 'border-b-2 border-indigo-600 text-indigo-600 bg-indigo-50/50 font-bold'
                : 'text-slate-500 hover:text-slate-900 hover:bg-slate-50'
            }`}
          >
            {st}
          </button>
        ))}
      </div>

      {/* Main Split View: Applications List & Timeline Detail */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Applications List */}
        <div className="lg:col-span-5 space-y-3">
          {filteredApps.length === 0 ? (
            <div className="bg-white rounded-2xl border border-slate-200 p-8 text-center text-slate-500 text-xs">
              No applications in this category yet. Explore opportunities and apply!
            </div>
          ) : (
            filteredApps.map((app) => {
              const isSelected = selectedApp?.id === app.id;
              const badge = getStatusBadge(app.status);

              return (
                <div
                  key={app.id}
                  onClick={() => setSelectedApp(app)}
                  className={`p-4 rounded-2xl border transition-all cursor-pointer space-y-2 ${
                    isSelected
                      ? 'bg-indigo-50/70 border-indigo-400 ring-2 ring-indigo-500/20 shadow-sm'
                      : 'bg-white border-slate-200 hover:border-slate-300 hover:bg-slate-50/60'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <img
                        src={app.opportunity.companyLogo}
                        alt={app.opportunity.company}
                        className="w-10 h-10 rounded-xl object-cover border border-slate-200 bg-white p-1"
                      />
                      <div>
                        <h4 className="font-bold text-slate-900 text-xs leading-snug">
                          {app.opportunity.title}
                        </h4>
                        <div className="text-[11px] text-slate-500">
                          {app.opportunity.company}
                        </div>
                      </div>
                    </div>

                    <span
                      className={`px-2 py-0.5 rounded-md text-[10px] font-bold border ${badge.bg}`}
                    >
                      {badge.label}
                    </span>
                  </div>

                  <div className="flex items-center justify-between text-[10px] text-slate-500 pt-1 border-t border-slate-100">
                    <span>Applied: {app.appliedDate}</span>
                    <span className="font-semibold text-indigo-600">
                      {app.matchScore}% Match
                    </span>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Selected Application Detailed Timeline */}
        <div className="lg:col-span-7">
          {selectedApp ? (
            <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-6">
              {/* Header */}
              <div className="flex items-start justify-between gap-4 border-b border-slate-100 pb-4">
                <div className="flex items-center gap-3">
                  <img
                    src={selectedApp.opportunity.companyLogo}
                    alt={selectedApp.opportunity.company}
                    className="w-12 h-12 rounded-xl object-cover border border-slate-200 bg-white p-1"
                  />
                  <div>
                    <span className="text-[10px] font-bold text-indigo-600 uppercase tracking-wider">
                      Application ID: #{selectedApp.id}
                    </span>
                    <h3 className="text-lg font-bold text-slate-900">
                      {selectedApp.opportunity.title}
                    </h3>
                    <div className="text-xs text-slate-500 font-medium">
                      {selectedApp.opportunity.company} • {selectedApp.opportunity.location}
                    </div>
                  </div>
                </div>

                <div className="text-right">
                  <span
                    className={`px-2.5 py-1 rounded-lg text-xs font-bold border ${
                      getStatusBadge(selectedApp.status).bg
                    }`}
                  >
                    {getStatusBadge(selectedApp.status).label}
                  </span>
                  <div className="text-[10px] text-slate-400 mt-1">
                    Expected Response: {selectedApp.expectedResponseDays}
                  </div>
                </div>
              </div>

              {/* 7-Step Horizontal / Vertical Interactive Progress Timeline */}
              <div className="space-y-3">
                <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider">
                  Live Stage Timeline
                </h4>

                <div className="relative pl-6 space-y-6 before:absolute before:left-2.5 before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-200">
                  {selectedApp.timeline.map((step, idx) => {
                    return (
                      <div key={idx} className="relative group">
                        {/* Dot indicator */}
                        <div
                          className={`absolute -left-6 top-0.5 w-5 h-5 rounded-full border-2 flex items-center justify-center text-[10px] font-bold transition-all ${
                            step.completed
                              ? 'bg-emerald-500 border-emerald-500 text-white shadow-xs'
                              : step.current
                              ? 'bg-indigo-600 border-indigo-600 text-white animate-pulse shadow-md'
                              : 'bg-white border-slate-300 text-slate-400'
                          }`}
                        >
                          {step.completed ? '✓' : idx + 1}
                        </div>

                        <div>
                          <div className="flex items-center justify-between text-xs">
                            <span
                              className={`font-bold ${
                                step.completed || step.current
                                  ? 'text-slate-900'
                                  : 'text-slate-400'
                              }`}
                            >
                              {step.label}
                            </span>
                            {step.date && (
                              <span className="text-[10px] text-slate-400 font-medium">
                                {step.date}
                              </span>
                            )}
                          </div>
                          {step.note && (
                            <p className="text-[11px] text-slate-600 mt-0.5 leading-relaxed">
                              {step.note}
                            </p>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Cover Pitch & Credentials Submitted */}
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2 text-xs">
                <div className="font-bold text-slate-800 text-[11px] uppercase tracking-wider">
                  Submitted Profile Pitch:
                </div>
                <p className="text-slate-600 italic">
                  "{selectedApp.coverNote || 'Attached verified digital skill portfolio and GitHub projects for automated recruiter evaluation.'}"
                </p>
              </div>

              {/* Action Button */}
              <div className="flex items-center justify-between pt-2 border-t border-slate-100">
                <button
                  onClick={() => setCurrentView('portfolio')}
                  className="text-xs font-semibold text-indigo-600 hover:text-indigo-800 underline"
                >
                  View Submitted Digital Portfolio →
                </button>

                <button
                  onClick={() => setCurrentView('marketplace')}
                  className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold transition-colors"
                >
                  Explore More Roles
                </button>
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center text-slate-400 text-xs">
              Select an application from the list to view live tracking details.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
