import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { TARGET_ROLES } from '../../data/mockData';
import { fetchSkillGapExplanation } from '../../services/geminiService';
import {
  Sparkles,
  Target,
  TrendingUp,
  AlertTriangle,
  CheckCircle2,
  ArrowRight,
  RefreshCw,
  BarChart2,
  Compass,
  Zap,
  Info,
  BookOpen
} from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar
} from 'recharts';

export const SkillGapAnalysis: React.FC = () => {
  const {
    studentProfile,
    activeTargetRole,
    setActiveTargetRoleId,
    setCurrentView,
    updateStudentProfile
  } = useApp();

  const [aiExplanation, setAiExplanation] = useState<string>(
    'You possess a solid foundational core in Python (88%) and standard SQL (90%), but have immediate high-priority industry gaps in Microsoft Power BI (65% vs 70% required) and Advanced Analytics frameworks. Closing these 2 priority gaps will boost your placement match rate to over 90%.'
  );
  const [isGeneratingAi, setIsGeneratingAi] = useState(false);
  const [chartType, setChartType] = useState<'bar' | 'radar'>('bar');

  // Calculate comparison data between student's skills and target role requirements
  const studentSkillMap = new Map<string, number>(
    studentProfile.skills.map((s) => [s.name.toLowerCase().trim(), s.proficiency])
  );

  const comparisonData = (activeTargetRole.requiredSkills || []).map((req) => {
    const studentProficiency: number = studentSkillMap.get(req.name.toLowerCase().trim()) ?? 40;
    const gap = Math.max(0, req.requiredLevel - studentProficiency);
    return {
      skill: req.name,
      'Your Skill': studentProficiency,
      'Industry Benchmark': req.requiredLevel,
      priority: gap >= 25 ? 'High' : gap > 0 ? 'Medium' : 'Low',
      gap
    };
  });

  const highPriorityGaps = comparisonData.filter((d) => d.gap >= 20);
  const mediumPriorityGaps = comparisonData.filter((d) => d.gap > 0 && d.gap < 20);
  const matchedSkills = comparisonData.filter((d) => d.gap === 0);

  const handleRoleChange = (roleId: string) => {
    setActiveTargetRoleId(roleId);
    const selected = TARGET_ROLES.find((r) => r.id === roleId);
    if (selected) {
      updateStudentProfile({ targetRole: selected.title });
    }
  };

  const handleGenerateAiExplanation = async () => {
    setIsGeneratingAi(true);
    try {
      const explanation = await fetchSkillGapExplanation({
        role: activeTargetRole.title,
        currentSkills: studentProfile.skills,
        industryRequirements: activeTargetRole.requiredSkills,
        missingSkills: highPriorityGaps.map((g) => g.skill)
      });
      setAiExplanation(explanation);
    } catch (e) {
      console.error(e);
    } finally {
      setIsGeneratingAi(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200 pb-5">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full bg-indigo-50 text-indigo-700 text-xs font-bold border border-indigo-200 flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-indigo-600" />
              Step 2 of 5: AI Skill Gap Diagnostics
            </span>
            <span className="text-xs text-slate-500 font-medium">
              Calibrated for {activeTargetRole.title}
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
            Skill Gap & Competency Analysis
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 mt-1">
            Real-time mathematical delta between your verified skills and industry hiring benchmarks.
          </p>
        </div>

        {/* Role Selector Dropdown */}
        <div className="flex items-center gap-2 self-start md:self-auto">
          <label className="text-xs font-semibold text-slate-500">
            Target Career Role:
          </label>
          <select
            value={activeTargetRole.id}
            onChange={(e) => handleRoleChange(e.target.value)}
            className="text-xs font-bold text-slate-800 bg-slate-50 hover:bg-slate-100 px-3 py-2 rounded-xl border border-slate-200 outline-none cursor-pointer"
          >
            {TARGET_ROLES.map((role) => (
              <option key={role.id} value={role.id}>
                {role.title}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Target Role Highlights Bar */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs">
          <div className="text-[10px] font-bold text-slate-400 uppercase">Average Industry Package</div>
          <div className="text-xl font-extrabold text-slate-900 mt-0.5">{activeTargetRole.averageSalary}</div>
          <div className="text-[11px] text-emerald-600 font-medium">{activeTargetRole.demandGrowth} Growth</div>
        </div>

        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs">
          <div className="text-[10px] font-bold text-slate-400 uppercase">Current Role Match</div>
          <div className="text-xl font-extrabold text-indigo-600 mt-0.5">78% Match</div>
          <div className="text-[11px] text-slate-500">Based on 6 required competencies</div>
        </div>

        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs">
          <div className="text-[10px] font-bold text-slate-400 uppercase">Gaps to Bridge</div>
          <div className="text-xl font-extrabold text-amber-600 mt-0.5">
            {highPriorityGaps.length + mediumPriorityGaps.length} Skills
          </div>
          <div className="text-[11px] text-amber-600 font-medium">
            {highPriorityGaps.length} High Priority
          </div>
        </div>
      </div>

      {/* AI Explanation Banner */}
      <div className="bg-gradient-to-r from-indigo-900 via-indigo-950 to-slate-900 rounded-2xl p-5 text-white shadow-md space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-indigo-500/30 flex items-center justify-center text-indigo-300">
              <Zap className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-bold text-sm">Gemini AI Career Diagnostics</h3>
              <p className="text-[11px] text-indigo-200">
                Personalized feedback generated for {activeTargetRole.title}
              </p>
            </div>
          </div>

          <button
            onClick={handleGenerateAiExplanation}
            disabled={isGeneratingAi}
            className="px-3.5 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs transition-all flex items-center gap-1.5 shadow-sm disabled:opacity-50"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isGeneratingAi ? 'animate-spin' : ''}`} />
            <span>{isGeneratingAi ? 'Analyzing...' : 'Refresh AI Analysis'}</span>
          </button>
        </div>

        <p className="text-xs text-slate-200 leading-relaxed font-normal bg-white/5 p-3.5 rounded-xl border border-white/10">
          {aiExplanation}
        </p>
      </div>

      {/* Visual Chart Comparison */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <BarChart2 className="w-4 h-4 text-indigo-600" />
              <span>Skill Mastery vs Industry Hiring Requirement</span>
            </h3>
            <p className="text-xs text-slate-500">
              Blue bars represent your verified level; Purple bars indicate the minimum industry hiring bar.
            </p>
          </div>

          <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl self-start">
            <button
              onClick={() => setChartType('bar')}
              className={`px-3 py-1 text-xs font-semibold rounded-lg transition-all ${
                chartType === 'bar' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-500'
              }`}
            >
              Bar Comparison
            </button>
            <button
              onClick={() => setChartType('radar')}
              className={`px-3 py-1 text-xs font-semibold rounded-lg transition-all ${
                chartType === 'radar' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-500'
              }`}
            >
              Radar Vector
            </button>
          </div>
        </div>

        <div className="h-72 w-full pt-2">
          {chartType === 'bar' ? (
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={comparisonData}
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
                <Bar name="Your Verified Level" dataKey="Your Skill" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                <Bar name="Industry Benchmark" dataKey="Industry Benchmark" fill="#4f46e5" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart data={comparisonData}>
                <PolarGrid stroke="#e2e8f0" />
                <PolarAngleAxis dataKey="skill" tick={{ fontSize: 11, fill: '#475569' }} />
                <PolarRadiusAxis domain={[0, 100]} tick={{ fontSize: 9, fill: '#94a3b8' }} />
                <Radar
                  name="Your Verified Level"
                  dataKey="Your Skill"
                  stroke="#3b82f6"
                  fill="#3b82f6"
                  fillOpacity={0.4}
                />
                <Radar
                  name="Industry Benchmark"
                  dataKey="Industry Benchmark"
                  stroke="#4f46e5"
                  fill="#4f46e5"
                  fillOpacity={0.2}
                />
                <Legend wrapperStyle={{ fontSize: '12px' }} />
              </RadarChart>
            </ResponsiveContainer>
          )}
        </div>
      </div>

      {/* Priority Gaps Breakdown */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* High Priority Gaps */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-3">
          <div className="flex items-center justify-between">
            <h4 className="text-xs font-bold text-amber-800 uppercase tracking-wider flex items-center gap-1.5">
              <AlertTriangle className="w-4 h-4 text-amber-600" />
              <span>Targeted Skill Gaps</span>
            </h4>
            <span className="text-[10px] bg-amber-50 text-amber-700 px-2 py-0.5 rounded-full font-bold">
              {highPriorityGaps.length + mediumPriorityGaps.length} Skills
            </span>
          </div>

          <div className="space-y-2">
            {[...highPriorityGaps, ...mediumPriorityGaps].map((item, idx) => (
              <div
                key={idx}
                className="p-3 bg-slate-50 rounded-xl border border-slate-200 space-y-1.5"
              >
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-slate-800">{item.skill}</span>
                  <span className="text-[10px] font-bold text-amber-600 bg-amber-50 px-2 py-0.5 rounded">
                    Gap: {item.gap}%
                  </span>
                </div>
                <div className="flex items-center justify-between text-[11px] text-slate-500">
                  <span>Current: {item['Your Skill']}%</span>
                  <span>Required: {item['Industry Benchmark']}%</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Matched Strong Skills */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-3">
          <div className="flex items-center justify-between">
            <h4 className="text-xs font-bold text-emerald-800 uppercase tracking-wider flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span>Industry-Aligned Strengths</span>
            </h4>
            <span className="text-[10px] bg-emerald-50 text-emerald-700 px-2 py-0.5 rounded-full font-bold">
              {matchedSkills.length} Verified Skills
            </span>
          </div>

          <div className="space-y-2">
            {matchedSkills.map((item, idx) => (
              <div
                key={idx}
                className="p-3 bg-emerald-50/50 rounded-xl border border-emerald-200/60 flex items-center justify-between text-xs"
              >
                <div>
                  <div className="font-bold text-emerald-950">{item.skill}</div>
                  <div className="text-[11px] text-emerald-700">
                    Mastery: {item['Your Skill']}% (Exceeds {item['Industry Benchmark']}%)
                  </div>
                </div>
                <span className="text-emerald-600 font-bold text-sm">✓ Ready</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Proceed to Step 3 Button */}
      <div className="flex items-center justify-between p-5 bg-white rounded-2xl border border-slate-200 shadow-xs">
        <div>
          <h4 className="font-bold text-sm text-slate-900">
            Ready to close these skill gaps?
          </h4>
          <p className="text-xs text-slate-500">
            Follow your personalized 5-step milestone roadmap to achieve 90%+ match.
          </p>
        </div>

        <button
          onClick={() => setCurrentView('roadmap')}
          className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-md transition-all flex items-center gap-2"
        >
          <span>Proceed to Personalized Roadmap (Step 3)</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
