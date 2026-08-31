import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { MOCK_INSTITUTIONAL_ANALYTICS } from '../../data/mockData';
import {
  School,
  TrendingUp,
  Users,
  Award,
  AlertTriangle,
  Download,
  BarChart2,
  FileSpreadsheet,
  CheckCircle2,
  Building2,
  ArrowUpRight,
  Filter,
  Sparkles,
  ShieldCheck,
  ChevronRight,
  Printer
} from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  PieChart,
  Pie,
  Cell,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar
} from 'recharts';

export const InstitutionDashboard: React.FC = () => {
  const { currentUser, setCurrentView } = useApp();
  const [selectedDept, setSelectedDept] = useState<string>('All');
  const [isExporting, setIsExporting] = useState(false);
  const [exportSuccess, setExportSuccess] = useState(false);

  const analytics = MOCK_INSTITUTIONAL_ANALYTICS;

  const handleExportReport = () => {
    setIsExporting(true);
    setTimeout(() => {
      setIsExporting(false);
      setExportSuccess(true);
      setTimeout(() => setExportSuccess(false), 3000);
    }, 800);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Header Banner */}
      <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-teal-50 border-2 border-teal-100 flex items-center justify-center text-teal-600 font-bold text-xl shadow-sm">
            <School className="w-8 h-8" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                National Institute of Engineering & Technology
              </h1>
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-teal-50 text-teal-700 text-xs font-bold border border-teal-200">
                <ShieldCheck className="w-3.5 h-3.5 text-teal-600" />
                NAAC A++ Accredited
              </span>
            </div>
            <p className="text-xs text-slate-500 mt-0.5">
              Dean Academics & Career Center • Cohort Intelligence & Curriculum Alignment
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 self-start md:self-auto">
          <button
            onClick={handleExportReport}
            disabled={isExporting}
            className="px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 disabled:opacity-40 text-white font-bold text-xs shadow-md transition-all flex items-center gap-2"
          >
            <Download className="w-4 h-4" />
            <span>
              {isExporting
                ? 'Generating Audit...'
                : exportSuccess
                ? 'Report Downloaded! ✓'
                : 'Export Readiness Report'}
            </span>
          </button>
        </div>
      </div>

      {/* 4 Core High-Level Metric Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {/* Total Students */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
          <div className="text-[10px] font-bold text-slate-400 uppercase">Total Students Tracked</div>
          <div className="text-3xl font-black text-slate-900 mt-1">
            {analytics.totalStudents.toLocaleString()}
          </div>
          <div className="text-[11px] text-slate-500 mt-0.5">Active Academic Cohort</div>
        </div>

        {/* Internship Participation */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
          <div className="text-[10px] font-bold text-slate-400 uppercase">Internship Participation</div>
          <div className="text-3xl font-black text-indigo-600 mt-1">
            {analytics.internshipParticipationRate}%
          </div>
          <div className="text-[11px] text-indigo-600 font-semibold mt-0.5">+14% vs Previous Year</div>
        </div>

        {/* Placement Readiness */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
          <div className="text-[10px] font-bold text-slate-400 uppercase">Placement Readiness</div>
          <div className="text-3xl font-black text-emerald-600 mt-1">
            {analytics.placementReadyRate}%
          </div>
          <div className="text-[11px] text-emerald-600 font-semibold mt-0.5">Meets Tier-1 Benchmark</div>
        </div>

        {/* Needing Upskilling */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
          <div className="text-[10px] font-bold text-slate-400 uppercase">Upskilling Priority</div>
          <div className="text-3xl font-black text-rose-600 mt-1">
            {analytics.studentsNeedingUpskillingRate}%
          </div>
          <div className="text-[11px] text-rose-600 font-semibold mt-0.5">468 Students in Action</div>
        </div>
      </div>

      {/* Cohort Skill Analytics Chart: Student Average vs Industry Benchmark */}
      <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <BarChart2 className="w-5 h-5 text-indigo-600" />
              <span>Student Cohort Skill Mastery vs Industry Hiring Benchmark</span>
            </h3>
            <p className="text-xs text-slate-500">
              Aggregated across 1,200 verified assessments comparing student averages against current hiring demand.
            </p>
          </div>

          <div className="text-xs font-semibold px-3 py-1 rounded-xl bg-slate-100 text-slate-700">
            Cohort Year: 2026 Graduating Batch
          </div>
        </div>

        <div className="h-80 w-full pt-2">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={analytics.skillProficiencyCohort}
              margin={{ top: 10, right: 10, left: -10, bottom: 20 }}
            >
              <XAxis dataKey="skill" tick={{ fontSize: 11, fill: '#475569' }} />
              <YAxis domain={[0, 100]} tick={{ fontSize: 11, fill: '#475569' }} />
              <Tooltip
                formatter={(val: any) => [`${val}%`]}
                contentStyle={{
                  backgroundColor: '#0f172a',
                  borderRadius: '8px',
                  color: '#fff',
                  fontSize: '12px'
                }}
              />
              <Legend verticalAlign="top" height={36} wrapperStyle={{ fontSize: '12px' }} />
              <Bar
                name="Student Cohort Average"
                dataKey="studentAverage"
                fill="#3b82f6"
                radius={[4, 4, 0, 0]}
              />
              <Bar
                name="Industry Hiring Benchmark"
                dataKey="industryBenchmark"
                fill="#4f46e5"
                radius={[4, 4, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* 2-Column Grid: Industry Trends & Department Readiness */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Industry Demand Trends */}
        <div className="lg:col-span-6 bg-white rounded-3xl border border-slate-200 p-6 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-emerald-600" />
              <span>Real-Time Industry Skill Demand Trends</span>
            </h3>
            <span className="text-[10px] text-emerald-600 font-bold bg-emerald-50 px-2 py-0.5 rounded-full">
              Q3 2026 Index
            </span>
          </div>

          <div className="space-y-2.5">
            {analytics.industryDemandTrends.map((item, idx) => (
              <div
                key={idx}
                className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80 flex items-center justify-between text-xs"
              >
                <div>
                  <div className="font-bold text-slate-900">{item.skill}</div>
                  <div className="text-[10px] text-slate-500">Demand Index: {item.demandIndex}/100</div>
                </div>

                <div className="flex items-center gap-1.5 text-emerald-600 font-bold text-xs bg-white px-2.5 py-1 rounded-lg border border-emerald-100">
                  <ArrowUpRight className="w-3.5 h-3.5" />
                  <span>{item.growthRate} Growth</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Departmental Readiness Breakdown */}
        <div className="lg:col-span-6 bg-white rounded-3xl border border-slate-200 p-6 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <Building2 className="w-4 h-4 text-indigo-600" />
              <span>Departmental Placement Readiness</span>
            </h3>
            <span className="text-[10px] text-slate-400">4 Core Branches</span>
          </div>

          <div className="space-y-3">
            {analytics.departmentReadiness.map((dept, idx) => (
              <div key={idx} className="space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-slate-800">
                    {dept.department} ({dept.totalStudents} Students)
                  </span>
                  <span className="font-bold text-slate-900">
                    {dept.readyRate}% Ready • Avg {dept.avgScore}%
                  </span>
                </div>
                <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
                  <div
                    className="bg-gradient-to-r from-indigo-500 to-teal-500 h-2 rounded-full"
                    style={{ width: `${dept.readyRate}%` }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="p-3.5 bg-indigo-50/70 rounded-xl border border-indigo-100 flex items-center justify-between text-xs mt-2">
            <div>
              <div className="font-bold text-indigo-950">Average Campus Package: ₹{analytics.averagePackageLPA} LPA</div>
              <div className="text-[10px] text-indigo-700">Highest Package: ₹{analytics.highestPackageLPA} LPA (NexaByte / CloudScale)</div>
            </div>
            <button
              onClick={() => setCurrentView('collaboration')}
              className="text-xs font-bold text-indigo-600 hover:underline"
            >
              Host Drive →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
