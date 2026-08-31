import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { fetchResumeAnalysis, ResumeAnalysisResponse } from '../../services/geminiService';
import {
  FileText,
  Sparkles,
  UploadCloud,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  TrendingUp,
  BarChart2,
  RefreshCw,
  Award,
  Zap
} from 'lucide-react';
import {
  ResponsiveContainer,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar
} from 'recharts';

export const ResumeAnalyzer: React.FC = () => {
  const { studentProfile, activeTargetRole, setCurrentView } = useApp();

  const [resumeText, setResumeText] = useState(
    `Rahul Kumar\nB.Tech Computer Science (CGPA: 8.4)\nNational Institute of Engineering & Technology, Bengaluru\n\nSkills: Python, SQL, Excel, Git, Data Analytics, Pandas, NumPy\n\nProjects:\n1. Retail Customer Churn Prediction - Built classification model in Python achieving 86% accuracy using scikit-learn.\n2. SQL Database Pipeline - Designed PostgreSQL relational schema for hospital records.\n\nCertifications: Google Data Analytics Certificate.`
  );
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<ResumeAnalysisResponse | null>({
    score: 82,
    categoryScores: {
      skills: 85,
      projects: 80,
      keywords: 78,
      structure: 88,
      industryRelevance: 80
    },
    strengths: [
      'Clear educational trajectory and high academic standing (8.4 CGPA)',
      'Demonstrates practical project implementations with quantitative metrics',
      'Verified technical proficiencies in Python, SQL, and Pandas'
    ],
    suggestions: [
      `Add industry-standard business intelligence tools like Microsoft Power BI and DAX for ${activeTargetRole.title}`,
      'Include end-to-end data pipeline ETL descriptions to show data engineering capabilities',
      'Attach your SkillNexus verified assessment score badge (88% Verified)',
      'Highlight collaborative teamwork, Git version control, and CI/CD exposure'
    ]
  });

  const handleAnalyze = async () => {
    setIsAnalyzing(true);
    try {
      const res = await fetchResumeAnalysis(resumeText, activeTargetRole.title);
      setAnalysisResult(res);
    } catch (e) {
      console.error(e);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const radarData = analysisResult
    ? [
        { subject: 'Skills Alignment', score: analysisResult.categoryScores.skills },
        { subject: 'Projects Impact', score: analysisResult.categoryScores.projects },
        { subject: 'Keywords Density', score: analysisResult.categoryScores.keywords },
        { subject: 'Formatting', score: analysisResult.categoryScores.structure },
        { subject: 'Role Relevance', score: analysisResult.categoryScores.industryRelevance }
      ]
    : [];

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200 pb-5">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full bg-indigo-50 text-indigo-700 text-xs font-bold border border-indigo-200 flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-indigo-600" />
              AI Resume Intelligence
            </span>
            <span className="text-xs text-slate-500 font-medium">
              Calibrated for {activeTargetRole.title}
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
            Resume Match & ATS Optimizer
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 mt-1">
            Audit your resume against real recruiter applicant tracking systems (ATS) and industry keyword density for your target role.
          </p>
        </div>

        <button
          onClick={handleAnalyze}
          disabled={isAnalyzing}
          className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-40 text-white font-bold text-xs shadow-md transition-all flex items-center gap-2 self-start"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${isAnalyzing ? 'animate-spin' : ''}`} />
          <span>{isAnalyzing ? 'Analyzing with Gemini...' : 'Run ATS Audit'}</span>
        </button>
      </div>

      {/* Input / Upload Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-6 space-y-4">
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-3">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold text-slate-800 uppercase tracking-wider flex items-center gap-1.5">
                <FileText className="w-4 h-4 text-indigo-600" />
                <span>Resume Content / Raw Text</span>
              </label>
              <span className="text-[10px] text-slate-400">PDF Text Parser Ready</span>
            </div>

            <textarea
              rows={12}
              value={resumeText}
              onChange={(e) => setResumeText(e.target.value)}
              placeholder="Paste your resume text here..."
              className="w-full p-3.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none text-xs font-mono text-slate-800 leading-relaxed"
            />

            <div className="flex items-center justify-between text-[11px] text-slate-500 pt-1">
              <span>Target Role: <strong>{activeTargetRole.title}</strong></span>
              <button
                onClick={() => setCurrentView('skill-gap')}
                className="text-indigo-600 font-semibold hover:underline"
              >
                Change Target Role →
              </button>
            </div>
          </div>
        </div>

        {/* Analysis Results Display */}
        <div className="lg:col-span-6 space-y-4">
          {analysisResult && (
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-6 animate-in fade-in">
              {/* Overall Score */}
              <div className="flex items-center justify-between bg-gradient-to-r from-indigo-50 to-blue-50 p-4 rounded-xl border border-indigo-100">
                <div className="space-y-0.5">
                  <div className="text-[11px] font-bold text-indigo-800 uppercase tracking-wider">
                    ATS Compatibility Score
                  </div>
                  <div className="text-xs text-slate-600">
                    Strong competitive profile for campus drives
                  </div>
                </div>
                <div className="text-3xl font-black text-indigo-950">
                  {analysisResult.score}/100
                </div>
              </div>

              {/* Radar Chart for 5 Categories */}
              <div className="h-56 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart data={radarData}>
                    <PolarGrid stroke="#e2e8f0" />
                    <PolarAngleAxis dataKey="subject" tick={{ fontSize: 10, fill: '#475569' }} />
                    <PolarRadiusAxis domain={[0, 100]} tick={{ fontSize: 9, fill: '#94a3b8' }} />
                    <Radar
                      name="Score"
                      dataKey="score"
                      stroke="#4f46e5"
                      fill="#4f46e5"
                      fillOpacity={0.3}
                    />
                  </RadarChart>
                </ResponsiveContainer>
              </div>

              {/* Key Strengths */}
              <div className="space-y-2">
                <h4 className="text-xs font-bold text-emerald-800 uppercase tracking-wider flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  Key Strengths
                </h4>
                <ul className="space-y-1 text-xs text-slate-700">
                  {analysisResult.strengths.map((str, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-emerald-500 font-bold">✓</span>
                      <span>{str}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* AI Suggestions for Improvement */}
              <div className="space-y-2 pt-2 border-t border-slate-100">
                <h4 className="text-xs font-bold text-amber-800 uppercase tracking-wider flex items-center gap-1.5">
                  <AlertTriangle className="w-4 h-4 text-amber-600" />
                  Actionable AI Suggestions
                </h4>
                <ul className="space-y-1.5 text-xs text-slate-700">
                  {analysisResult.suggestions.map((sug, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-amber-500 font-bold">→</span>
                      <span>{sug}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
