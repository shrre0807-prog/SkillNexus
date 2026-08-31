import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { PostOpportunityModal } from './PostOpportunityModal';
import { TrustScoreBadge } from '../common/TrustScoreBadge';
import {
  Building2,
  Users,
  Briefcase,
  Sparkles,
  Plus,
  CheckCircle2,
  Clock,
  ArrowRight,
  ShieldCheck,
  Search,
  ChevronRight,
  UserCheck,
  Calendar,
  Filter,
  Layers
} from 'lucide-react';

export const IndustryDashboard: React.FC = () => {
  const {
    currentUser,
    opportunities,
    studentProfile,
    setCurrentView,
    applications
  } = useApp();

  const [isPostModalOpen, setIsPostModalOpen] = useState(false);
  const [pipelineTab, setPipelineTab] = useState<'candidates' | 'postings' | 'pipeline'>('candidates');

  // Recruiter candidate matches
  const candidateMatches = [
    {
      id: studentProfile.id,
      name: studentProfile.name,
      avatar: studentProfile.avatar,
      degree: 'B.Tech Computer Science',
      institution: 'NIET Bengaluru',
      cgpa: studentProfile.cgpa,
      matchScore: 88,
      verifiedSkills: ['Python (88%)', 'SQL (90%)', 'Power BI (74%)', 'Excel (86%)'],
      status: 'Shortlisted'
    },
    {
      id: 'stud-2',
      name: 'Ananya Sharma',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80',
      degree: 'B.Tech IT',
      institution: 'RV College of Engineering',
      cgpa: 8.9,
      matchScore: 92,
      verifiedSkills: ['Python (94%)', 'SQL (88%)', 'Tableau (85%)', 'Machine Learning (80%)'],
      status: 'Interview'
    },
    {
      id: 'stud-3',
      name: 'Rohan Mehta',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
      degree: 'B.Tech AI & Data Science',
      institution: 'PES University',
      cgpa: 8.2,
      matchScore: 84,
      verifiedSkills: ['SQL (82%)', 'Power BI (88%)', 'Python (78%)'],
      status: 'Applied'
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Header */}
      <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-indigo-50 border-2 border-indigo-100 flex items-center justify-center text-indigo-600 font-bold text-xl shadow-sm">
            <Building2 className="w-8 h-8" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                {currentUser.name}
              </h1>
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-indigo-50 text-indigo-700 text-xs font-bold border border-indigo-200">
                <ShieldCheck className="w-3.5 h-3.5 text-indigo-600" />
                Verified Corporate Recruiter
              </span>
            </div>
            <p className="text-xs text-slate-500 mt-0.5">
              NexaByte Technologies • Enterprise Hiring & University Relations Portal
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 self-start md:self-auto">
          <button
            onClick={() => setIsPostModalOpen(true)}
            className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-md transition-all flex items-center gap-2"
          >
            <Plus className="w-4 h-4" />
            <span>Post New Opportunity</span>
          </button>

          <button
            onClick={() => setCurrentView('collaboration')}
            className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold text-xs transition-colors"
          >
            University Hub
          </button>
        </div>
      </div>

      {/* 4 Core Metrics */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
          <div className="text-[10px] font-bold text-slate-400 uppercase">Active Opportunities</div>
          <div className="text-3xl font-black text-slate-900 mt-1">{opportunities.length}</div>
          <div className="text-[11px] text-emerald-600 font-semibold mt-0.5">100% Trust Audited</div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
          <div className="text-[10px] font-bold text-slate-400 uppercase">Total Applicants</div>
          <div className="text-3xl font-black text-indigo-600 mt-1">142</div>
          <div className="text-[11px] text-indigo-600 font-semibold mt-0.5">+24 This Week</div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
          <div className="text-[10px] font-bold text-slate-400 uppercase">Shortlisted Candidates</div>
          <div className="text-3xl font-black text-emerald-600 mt-1">28</div>
          <div className="text-[11px] text-emerald-600 font-semibold mt-0.5">Verified Portfolios</div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
          <div className="text-[10px] font-bold text-slate-400 uppercase">Interview Pipeline</div>
          <div className="text-3xl font-black text-purple-600 mt-1">9</div>
          <div className="text-[11px] text-purple-600 font-semibold mt-0.5">Final Round Scheduled</div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-200 pb-2 text-xs font-bold">
        <button
          onClick={() => setPipelineTab('candidates')}
          className={`px-4 py-2 rounded-xl transition-all ${
            pipelineTab === 'candidates'
              ? 'bg-indigo-600 text-white shadow-xs'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          AI-Matched Talent Pool (85%+ Match)
        </button>
        <button
          onClick={() => setPipelineTab('postings')}
          className={`px-4 py-2 rounded-xl transition-all ${
            pipelineTab === 'postings'
              ? 'bg-indigo-600 text-white shadow-xs'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          Active Job & Internship Postings ({opportunities.length})
        </button>
        <button
          onClick={() => setPipelineTab('pipeline')}
          className={`px-4 py-2 rounded-xl transition-all ${
            pipelineTab === 'pipeline'
              ? 'bg-indigo-600 text-white shadow-xs'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          Recruitment Pipeline Kanban
        </button>
      </div>

      {/* Tab 1: AI Candidate Matches */}
      {pipelineTab === 'candidates' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between text-xs text-slate-500 font-medium">
            <span>
              Showing verified student profiles matching <strong>Data Analytics & BI Intern</strong> criteria.
            </span>
            <span className="text-indigo-600 font-semibold">
              Pre-vetted with SkillNexus Assessments
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {candidateMatches.map((cand) => (
              <div
                key={cand.id}
                className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs flex flex-col justify-between space-y-4 hover:border-indigo-300 hover:shadow-md transition-all"
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <img
                        src={cand.avatar}
                        alt={cand.name}
                        className="w-12 h-12 rounded-xl object-cover ring-2 ring-indigo-50"
                      />
                      <div>
                        <h4 className="font-bold text-slate-900 text-sm">{cand.name}</h4>
                        <div className="text-[11px] text-slate-500">
                          {cand.degree} • {cand.institution}
                        </div>
                      </div>
                    </div>

                    <span className="px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-700 text-xs font-bold border border-indigo-200 shrink-0">
                      {cand.matchScore}% Match
                    </span>
                  </div>

                  <div className="flex items-center justify-between text-xs text-slate-600 bg-slate-50 p-2.5 rounded-xl">
                    <span>CGPA: <strong>{cand.cgpa}</strong></span>
                    <span className="text-emerald-600 font-semibold">✓ Verified Assessment</span>
                  </div>

                  <div className="space-y-1">
                    <div className="text-[10px] font-bold text-slate-400 uppercase">Verified Skills:</div>
                    <div className="flex flex-wrap gap-1">
                      {cand.verifiedSkills.map((s, idx) => (
                        <span
                          key={idx}
                          className="px-2 py-0.5 rounded bg-slate-100 text-slate-700 text-[10px] font-medium"
                        >
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2 pt-2 border-t border-slate-100">
                  <button
                    onClick={() => setCurrentView('portfolio')}
                    className="flex-1 py-2 rounded-xl bg-indigo-50 hover:bg-indigo-100 text-indigo-700 text-xs font-semibold transition-colors"
                  >
                    View Portfolio
                  </button>
                  <button
                    onClick={() => alert(`Shortlisted ${cand.name}! Interview invite sent.`)}
                    className="flex-1 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold transition-colors"
                  >
                    Shortlist
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 2: Active Postings */}
      {pipelineTab === 'postings' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {opportunities.map((opp) => (
            <div
              key={opp.id}
              className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs flex flex-col justify-between space-y-3"
            >
              <div className="space-y-2">
                <div className="flex items-start justify-between">
                  <div>
                    <span className="text-[10px] font-bold text-indigo-600 uppercase tracking-wider">
                      {opp.opportunityType} • {opp.category}
                    </span>
                    <h3 className="text-base font-bold text-slate-900">{opp.title}</h3>
                    <div className="text-xs text-slate-500">
                      {opp.location} ({opp.workMode}) • {opp.stipendOrSalary}
                    </div>
                  </div>

                  <TrustScoreBadge trustScore={opp.trustScore} />
                </div>

                <div className="flex items-center gap-4 text-xs text-slate-600 pt-2 border-t border-slate-100">
                  <span>Openings: <strong>{opp.openings}</strong></span>
                  <span>Applicants: <strong>{opp.applicantsCount || 18}</strong></span>
                  <span>Deadline: <strong>{opp.deadline}</strong></span>
                </div>
              </div>

              <div className="flex items-center gap-2 pt-2">
                <button
                  onClick={() => setCurrentView('marketplace')}
                  className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded-xl"
                >
                  View Public Listing
                </button>
                <button
                  onClick={() => setPipelineTab('candidates')}
                  className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold rounded-xl"
                >
                  Review 18 Applicants
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Tab 3: Kanban Pipeline */}
      {pipelineTab === 'pipeline' && (
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
          {['Applied (14)', 'Shortlisted (6)', 'Assessment (3)', 'Interview Scheduled (2)'].map((col, idx) => (
            <div key={idx} className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-3">
              <div className="font-bold text-xs text-slate-800 uppercase tracking-wider flex items-center justify-between">
                <span>{col.split(' ')[0]}</span>
                <span className="px-2 py-0.5 bg-white rounded-md text-[10px] text-slate-600 font-mono">
                  {col.match(/\((.*?)\)/)?.[1] || 0}
                </span>
              </div>

              <div className="bg-white p-3 rounded-xl border border-slate-200 shadow-xs space-y-1.5">
                <div className="font-bold text-slate-900 text-xs">{idx === 0 ? 'Rahul Kumar' : idx === 1 ? 'Ananya Sharma' : idx === 2 ? 'Rohan Mehta' : 'Priya Nair'}</div>
                <div className="text-[10px] text-slate-500">Data Analytics Intern • 88% Match</div>
                <div className="text-[10px] text-indigo-600 font-semibold">Python, SQL, Power BI</div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Post Modal */}
      {isPostModalOpen && (
        <PostOpportunityModal onClose={() => setIsPostModalOpen(false)} />
      )}
    </div>
  );
};
