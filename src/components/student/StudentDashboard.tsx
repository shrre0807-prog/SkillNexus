import React from 'react';
import { useApp } from '../../context/AppContext';
import { calculateExplainableMatch } from '../../utils/matchingEngine';
import { TrustScoreBadge } from '../common/TrustScoreBadge';
import {
  Sparkles,
  Award,
  TrendingUp,
  Briefcase,
  Compass,
  FileText,
  Target,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  Clock,
  ChevronRight,
  UserCheck,
  Play
} from 'lucide-react';
import {
  ResponsiveContainer,
  RadialBarChart,
  RadialBar,
  PolarAngleAxis
} from 'recharts';

export const StudentDashboard: React.FC = () => {
  const {
    studentProfile,
    setCurrentView,
    opportunities,
    applications,
    activeTargetRole,
    careerRoadmap
  } = useApp();

  const topOpportunities = opportunities.slice(0, 3);
  const shortlistedApps = applications.filter((a) => a.status === 'shortlisted' || a.status === 'interview');

  // Radial chart data for Career Readiness
  const readinessData = [
    {
      name: 'Readiness',
      value: studentProfile.careerReadiness,
      fill: '#4f46e5'
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Welcome Header */}
      <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <img
            src={studentProfile.avatar}
            alt={studentProfile.name}
            className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl object-cover ring-4 ring-indigo-50 border-2 border-white shadow-md"
          />
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                Welcome back, {studentProfile.name.split(' ')[0]}! 👋
              </h1>
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold border border-emerald-200">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                Verified Student
              </span>
            </div>
            <p className="text-xs text-slate-600 font-medium">
              {studentProfile.degree} in {studentProfile.branch} • {studentProfile.institution}
            </p>
            <div className="flex items-center gap-3 text-xs pt-0.5">
              <span className="text-slate-500">
                Target Role:{' '}
                <strong className="text-indigo-600">{studentProfile.targetRole}</strong>
              </span>
              <span>•</span>
              <span className="text-slate-500">
                Profile Completion: <strong className="text-emerald-600">82%</strong>
              </span>
            </div>
          </div>
        </div>

        {/* Quick Demo Journey Pill */}
        <div className="flex flex-col sm:flex-row items-center gap-2.5 self-start md:self-auto">
          <button
            onClick={() => setCurrentView('assessment')}
            className="w-full sm:w-auto px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-md transition-all flex items-center justify-center gap-1.5"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>AI Skill Assessment</span>
          </button>
          <button
            onClick={() => setCurrentView('portfolio')}
            className="w-full sm:w-auto px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold text-xs transition-colors flex items-center justify-center gap-1.5"
          >
            <UserCheck className="w-3.5 h-3.5 text-slate-600" />
            <span>Digital Portfolio</span>
          </button>
        </div>
      </div>

      {/* Main Grid: Career Readiness + High-Impact Gaps */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Career Readiness Radial Card */}
        <div className="lg:col-span-5 bg-white rounded-3xl border border-slate-200 p-6 shadow-xs flex flex-col justify-between space-y-4">
          <div>
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <Target className="w-5 h-5 text-indigo-600" />
                <span>Career Readiness Index</span>
              </h2>
              <span className="px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-700 text-[10px] font-bold">
                Live AI Vector
              </span>
            </div>
            <p className="text-xs text-slate-500 mt-1">
              Calculated across technical assessments, soft skills, and industry project depth.
            </p>
          </div>

          {/* Radial Visualization */}
          <div className="flex items-center justify-center py-2 relative">
            <div className="w-48 h-48">
              <ResponsiveContainer width="100%" height="100%">
                <RadialBarChart
                  cx="50%"
                  cy="50%"
                  innerRadius="75%"
                  outerRadius="100%"
                  barSize={14}
                  data={readinessData}
                  startAngle={90}
                  endAngle={-270}
                >
                  <PolarAngleAxis
                    type="number"
                    domain={[0, 100]}
                    angleAxisId={0}
                    tick={false}
                  />
                  <RadialBar
                    background={{ fill: '#f1f5f9' }}
                    dataKey="value"
                    cornerRadius={8}
                  />
                </RadialBarChart>
              </ResponsiveContainer>
            </div>
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <span className="text-3xl font-black text-slate-900">
                {studentProfile.careerReadiness}%
              </span>
              <span className="text-[10px] font-bold text-indigo-600 uppercase tracking-wider">
                Industry Ready
              </span>
            </div>
          </div>

          {/* Breakdown Rows */}
          <div className="space-y-2 pt-2 border-t border-slate-100 text-xs">
            <div className="flex items-center justify-between">
              <span className="text-slate-600">Technical Competence</span>
              <span className="font-bold text-slate-900">
                {studentProfile.readinessBreakdown.technicalSkills}%
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-600">Soft Skills & Communication</span>
              <span className="font-bold text-slate-900">
                {studentProfile.readinessBreakdown.softSkills}%
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-600">Industry Curriculum Alignment</span>
              <span className="font-bold text-slate-900">
                {studentProfile.readinessBreakdown.industryAlignment}%
              </span>
            </div>
          </div>

          <button
            onClick={() => setCurrentView('skill-gap')}
            className="w-full py-2.5 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 rounded-xl text-xs font-bold transition-colors flex items-center justify-center gap-1.5"
          >
            <span>View Full Skill Gap Diagnostics</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Right: Quick Action Hub & Roadmaps */}
        <div className="lg:col-span-7 space-y-6">
          {/* Quick Stats Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div
              onClick={() => setCurrentView('applications')}
              className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs cursor-pointer hover:border-indigo-300 transition-all"
            >
              <div className="text-[10px] font-bold text-slate-400 uppercase">Applications</div>
              <div className="text-2xl font-black text-slate-900 mt-1">{applications.length}</div>
              <div className="text-[10px] text-indigo-600 font-semibold mt-0.5">Active Tracker</div>
            </div>

            <div
              onClick={() => setCurrentView('applications')}
              className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs cursor-pointer hover:border-emerald-300 transition-all"
            >
              <div className="text-[10px] font-bold text-slate-400 uppercase">Shortlisted</div>
              <div className="text-2xl font-black text-emerald-600 mt-1">4</div>
              <div className="text-[10px] text-emerald-600 font-semibold mt-0.5">Interviews Ahead</div>
            </div>

            <div
              onClick={() => setCurrentView('roadmap')}
              className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs cursor-pointer hover:border-purple-300 transition-all"
            >
              <div className="text-[10px] font-bold text-slate-400 uppercase">Roadmap</div>
              <div className="text-2xl font-black text-purple-600 mt-1">
                {careerRoadmap.overallProgress}%
              </div>
              <div className="text-[10px] text-purple-600 font-semibold mt-0.5">Data Analyst Track</div>
            </div>

            <div
              onClick={() => setCurrentView('resume-analyzer')}
              className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs cursor-pointer hover:border-blue-300 transition-all"
            >
              <div className="text-[10px] font-bold text-slate-400 uppercase">ATS Score</div>
              <div className="text-2xl font-black text-blue-600 mt-1">82%</div>
              <div className="text-[10px] text-blue-600 font-semibold mt-0.5">Resume AI</div>
            </div>
          </div>

          {/* AI Skill Profile Summary */}
          <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-xs space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <Award className="w-4 h-4 text-indigo-600" />
                <span>Verified Skill Profile</span>
              </h3>
              <button
                onClick={() => setCurrentView('assessment')}
                className="text-xs text-indigo-600 font-semibold hover:underline"
              >
                + Take New Assessment
              </button>
            </div>

            <div className="space-y-2.5">
              {studentProfile.skills.slice(0, 4).map((skill) => (
                <div key={skill.id} className="space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-slate-800 flex items-center gap-1.5">
                      {skill.name}
                      {skill.verified && (
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                      )}
                    </span>
                    <span className="font-bold text-slate-700">{skill.proficiency}%</span>
                  </div>
                  <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
                    <div
                      className="bg-indigo-600 h-2 rounded-full transition-all"
                      style={{ width: `${skill.proficiency}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Recommended Opportunities with 87% Match */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-indigo-600" />
              <span>Recommended Opportunities (AI Match ≥ 80%)</span>
            </h2>
            <p className="text-xs text-slate-500">
              Matched mathematically based on your verified Python, SQL, and Excel scores.
            </p>
          </div>
          <button
            onClick={() => setCurrentView('marketplace')}
            className="text-xs font-bold text-indigo-600 hover:text-indigo-800 flex items-center gap-1"
          >
            <span>View All ({opportunities.length})</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {topOpportunities.map((opp) => {
            const match = calculateExplainableMatch(studentProfile, opp);

            return (
              <div
                key={opp.id}
                className="bg-white rounded-2xl border border-slate-200 hover:border-indigo-300 hover:shadow-md transition-all p-5 flex flex-col justify-between space-y-3 group"
              >
                <div className="space-y-2.5">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <img
                        src={opp.companyLogo}
                        alt={opp.company}
                        className="w-10 h-10 rounded-xl object-cover border border-slate-200 bg-white p-1"
                      />
                      <div>
                        <div className="text-[10px] font-bold text-slate-400 uppercase">
                          {opp.company}
                        </div>
                        <h4 className="font-bold text-slate-900 text-xs leading-snug group-hover:text-indigo-600">
                          {opp.title}
                        </h4>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-xs pt-1">
                    <span className="font-semibold text-slate-900">{opp.stipendOrSalary}</span>
                    <span className="text-slate-500 text-[11px]">{opp.location}</span>
                  </div>

                  {/* Badges */}
                  <div className="flex flex-wrap items-center gap-1.5 pt-1">
                    <TrustScoreBadge trustScore={opp.trustScore} />
                    <span className="px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-700 text-[10px] font-bold border border-indigo-200">
                      {match.overallScore}% Match
                    </span>
                  </div>
                </div>

                <button
                  onClick={() => setCurrentView('marketplace')}
                  className="w-full py-2 bg-slate-900 hover:bg-indigo-600 text-white rounded-xl text-xs font-semibold transition-colors flex items-center justify-center gap-1.5"
                >
                  <span>View Details & Apply</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
