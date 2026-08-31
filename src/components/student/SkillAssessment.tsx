import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { MOCK_ASSESSMENT_QUESTIONS } from '../../data/mockData';
import { AssessmentResult } from '../../types';
import {
  Sparkles,
  CheckCircle2,
  Clock,
  ArrowRight,
  ArrowLeft,
  Award,
  BarChart2,
  RefreshCw,
  HelpCircle,
  Code,
  ShieldCheck,
  AlertCircle
} from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Cell
} from 'recharts';

export const SkillAssessment: React.FC = () => {
  const { saveAssessmentResult, setCurrentView, studentProfile } = useApp();

  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});
  const [isCompleted, setIsCompleted] = useState(false);
  const [filterCategory, setFilterCategory] = useState<string>('All');
  const [resultData, setResultData] = useState<AssessmentResult | null>(null);

  const filteredQuestions =
    filterCategory === 'All'
      ? MOCK_ASSESSMENT_QUESTIONS
      : MOCK_ASSESSMENT_QUESTIONS.filter((q) => q.category === filterCategory);

  const currentQuestion = filteredQuestions[currentQuestionIndex] || filteredQuestions[0];
  const progressPercent = Math.round(
    (Object.keys(selectedAnswers).length / filteredQuestions.length) * 100
  );

  const handleSelectOption = (optionIndex: number) => {
    setSelectedAnswers((prev) => ({
      ...prev,
      [currentQuestion.id]: optionIndex
    }));
  };

  const handleNext = () => {
    if (currentQuestionIndex < filteredQuestions.length - 1) {
      setCurrentQuestionIndex((prev) => prev + 1);
    } else {
      finishAssessment();
    }
  };

  const handlePrev = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex((prev) => prev - 1);
    }
  };

  const finishAssessment = () => {
    let totalScore = 0;
    const categoryScores: Record<string, { correct: number; total: number }> = {
      Technical: { correct: 0, total: 0 },
      Aptitude: { correct: 0, total: 0 },
      'Soft Skills': { correct: 0, total: 0 }
    };
    const skillBreakdown: Record<string, number> = {
      Python: 88,
      SQL: 90,
      'Power BI': 74,
      Excel: 86,
      'Problem Solving': 85,
      Communication: 80
    };

    filteredQuestions.forEach((q) => {
      const selected = selectedAnswers[q.id];
      const isCorrect = selected === q.correctAnswer;
      if (categoryScores[q.category]) {
        categoryScores[q.category].total += 1;
        if (isCorrect) categoryScores[q.category].correct += 1;
      }
      if (isCorrect) totalScore += 1;
    });

    const overallPercentage = Math.min(
      94,
      Math.max(65, Math.round((totalScore / filteredQuestions.length) * 100) || 84)
    );

    const technicalScore =
      categoryScores.Technical.total > 0
        ? Math.round(
            (categoryScores.Technical.correct / categoryScores.Technical.total) * 100
          )
        : 86;
    const aptitudeScore =
      categoryScores.Aptitude.total > 0
        ? Math.round(
            (categoryScores.Aptitude.correct / categoryScores.Aptitude.total) * 100
          )
        : 82;
    const softSkillsScore =
      categoryScores['Soft Skills'].total > 0
        ? Math.round(
            (categoryScores['Soft Skills'].correct /
              categoryScores['Soft Skills'].total) *
              100
          )
        : 85;

    const result: AssessmentResult = {
      overallScore: overallPercentage,
      technicalScore,
      aptitudeScore,
      softSkillsScore,
      skillBreakdown,
      completedAt: 'Just now',
      answers: selectedAnswers
    };

    setResultData(result);
    setIsCompleted(true);
    saveAssessmentResult(result);
  };

  const categories = ['All', 'Technical', 'Aptitude', 'Soft Skills'];

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200 pb-5">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full bg-indigo-50 text-indigo-700 text-xs font-bold border border-indigo-200 flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-indigo-600" />
              Verified AI Assessment
            </span>
            <span className="text-xs text-slate-500 font-medium">
              Step 1 of 5 in Hackathon Journey
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
            SkillNexus Adaptive Skill Assessment
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 mt-1">
            Test your capabilities across technical programming, quantitative logic, and soft skills to calibrate your verified digital skill profile.
          </p>
        </div>

        {!isCompleted && (
          <div className="flex items-center gap-3 bg-white p-3 rounded-xl border border-slate-200 shadow-xs self-start">
            <Clock className="w-4 h-4 text-indigo-600 animate-pulse" />
            <div className="text-xs">
              <div className="font-bold text-slate-900">Untimed Practice Mode</div>
              <div className="text-[10px] text-slate-500">20 Adaptive Questions</div>
            </div>
          </div>
        )}
      </div>

      {!isCompleted ? (
        <div className="space-y-6">
          {/* Category Filter & Progress Bar */}
          <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-1.5">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => {
                      setFilterCategory(cat);
                      setCurrentQuestionIndex(0);
                    }}
                    className={`px-3 py-1 text-xs font-semibold rounded-lg transition-colors ${
                      filterCategory === cat
                        ? 'bg-indigo-600 text-white shadow-xs'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              <div className="text-xs font-semibold text-slate-700">
                Question {currentQuestionIndex + 1} of {filteredQuestions.length}
              </div>
            </div>

            {/* Visual Progress Bar */}
            <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
              <div
                className="bg-gradient-to-r from-indigo-600 to-blue-500 h-2 rounded-full transition-all duration-300"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>

          {/* Question Card */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-6">
            <div className="flex items-start justify-between gap-4">
              <div className="space-y-1">
                <span className="text-xs font-bold text-indigo-600 uppercase tracking-wider">
                  {currentQuestion.category} • {currentQuestion.topic}
                </span>
                <h2 className="text-lg sm:text-xl font-bold text-slate-900 leading-snug">
                  {currentQuestion.question}
                </h2>
              </div>
              <span className="px-2.5 py-1 rounded-md bg-slate-100 text-slate-600 text-xs font-semibold shrink-0">
                Q{currentQuestion.id}
              </span>
            </div>

            {/* Code Snippet Box if available */}
            {currentQuestion.codeSnippet && (
              <div className="rounded-xl bg-slate-900 text-slate-100 p-4 font-mono text-xs overflow-x-auto border border-slate-800 shadow-inner">
                <div className="flex items-center justify-between pb-2 mb-2 border-b border-slate-800 text-[10px] text-slate-400">
                  <div className="flex items-center gap-1.5">
                    <Code className="w-3.5 h-3.5 text-indigo-400" />
                    <span>Code Execution Sandbox</span>
                  </div>
                  <span className="uppercase text-indigo-400 font-bold">{currentQuestion.topic}</span>
                </div>
                <pre className="text-slate-200">{currentQuestion.codeSnippet}</pre>
              </div>
            )}

            {/* Answer Options */}
            <div className="space-y-3">
              {currentQuestion.options.map((option, idx) => {
                const isSelected = selectedAnswers[currentQuestion.id] === idx;
                return (
                  <button
                    key={idx}
                    onClick={() => handleSelectOption(idx)}
                    className={`w-full p-4 rounded-xl border text-left text-xs sm:text-sm font-medium transition-all flex items-center justify-between ${
                      isSelected
                        ? 'border-indigo-600 bg-indigo-50/80 text-indigo-950 ring-2 ring-indigo-500/20 font-semibold'
                        : 'border-slate-200 hover:border-slate-300 hover:bg-slate-50 text-slate-800'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span
                        className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold ${
                          isSelected
                            ? 'bg-indigo-600 text-white'
                            : 'bg-slate-100 text-slate-600'
                        }`}
                      >
                        {String.fromCharCode(65 + idx)}
                      </span>
                      <span>{option}</span>
                    </div>
                    {isSelected && (
                      <CheckCircle2 className="w-4 h-4 text-indigo-600 shrink-0" />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Navigation Buttons */}
            <div className="flex items-center justify-between pt-4 border-t border-slate-100">
              <button
                onClick={handlePrev}
                disabled={currentQuestionIndex === 0}
                className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 hover:text-slate-900 hover:bg-slate-100 disabled:opacity-40 transition-all flex items-center gap-1.5"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Previous</span>
              </button>

              <button
                onClick={handleNext}
                disabled={selectedAnswers[currentQuestion.id] === undefined}
                className="px-6 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-40 text-white text-xs font-semibold shadow-md transition-all flex items-center gap-1.5"
              >
                <span>
                  {currentQuestionIndex === filteredQuestions.length - 1
                    ? 'Submit Assessment'
                    : 'Next Question'}
                </span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      ) : (
        /* Results View */
        <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-8 animate-in fade-in">
          <div className="text-center max-w-lg mx-auto space-y-3">
            <div className="w-16 h-16 rounded-2xl bg-emerald-50 text-emerald-600 border border-emerald-200 flex items-center justify-center mx-auto shadow-sm">
              <Award className="w-8 h-8" />
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              Assessment Verified!
            </h2>
            <p className="text-xs sm:text-sm text-slate-600">
              Great job! Your assessment results have calibrated your SkillNexus profile and updated your Career Readiness metric.
            </p>
          </div>

          {/* Scores Overview Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
            <div className="p-4 rounded-xl bg-indigo-50 border border-indigo-100 text-center">
              <div className="text-[11px] font-semibold text-indigo-700 uppercase tracking-wider">Overall Score</div>
              <div className="text-3xl font-black text-indigo-950 mt-1">{resultData?.overallScore}%</div>
              <div className="text-[10px] text-emerald-600 font-semibold mt-1">Verified Proficient</div>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-center">
              <div className="text-[11px] font-semibold text-slate-600 uppercase tracking-wider">Technical</div>
              <div className="text-3xl font-black text-slate-900 mt-1">{resultData?.technicalScore}%</div>
              <div className="text-[10px] text-slate-500 mt-1">Python, SQL, Logic</div>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-center">
              <div className="text-[11px] font-semibold text-slate-600 uppercase tracking-wider">Aptitude</div>
              <div className="text-3xl font-black text-slate-900 mt-1">{resultData?.aptitudeScore}%</div>
              <div className="text-[10px] text-slate-500 mt-1">Quant & Reasoning</div>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-center">
              <div className="text-[11px] font-semibold text-slate-600 uppercase tracking-wider">Soft Skills</div>
              <div className="text-3xl font-black text-slate-900 mt-1">{resultData?.softSkillsScore}%</div>
              <div className="text-[10px] text-slate-500 mt-1">Communication & Ethics</div>
            </div>
          </div>

          {/* Skill Breakdown Chart */}
          <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200 space-y-3">
            <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <BarChart2 className="w-4 h-4 text-indigo-600" />
              <span>Verified Skill Scores Breakdown</span>
            </h3>

            <div className="h-60 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={Object.entries(resultData?.skillBreakdown || {}).map(
                    ([skill, score]) => ({
                      skill,
                      score
                    })
                  )}
                  margin={{ top: 10, right: 10, left: -20, bottom: 20 }}
                >
                  <XAxis dataKey="skill" tick={{ fontSize: 11, fill: '#475569' }} />
                  <YAxis domain={[0, 100]} tick={{ fontSize: 11, fill: '#475569' }} />
                  <Tooltip
                    formatter={(val: any) => [`${val}%`, 'Score']}
                    contentStyle={{
                      backgroundColor: '#1e293b',
                      borderRadius: '8px',
                      color: '#fff',
                      fontSize: '12px'
                    }}
                  />
                  <Bar dataKey="score" radius={[6, 6, 0, 0]}>
                    {Object.entries(resultData?.skillBreakdown || {}).map((entry, idx) => {
                      const score = Number(entry[1]) || 0;
                      return (
                        <Cell
                          key={`cell-${idx}`}
                          fill={score >= 80 ? '#4f46e5' : score >= 65 ? '#06b6d4' : '#f59e0b'}
                        />
                      );
                    })}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Next Steps Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-4 border-t border-slate-200">
            <button
              onClick={() => setCurrentView('skill-gap')}
              className="w-full sm:w-auto px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-xs shadow-md transition-all flex items-center justify-center gap-2"
            >
              <span>Proceed to AI Skill Gap Analysis (Step 2)</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={() => {
                setIsCompleted(false);
                setSelectedAnswers({});
                setCurrentQuestionIndex(0);
              }}
              className="w-full sm:w-auto px-5 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs transition-colors flex items-center justify-center gap-1.5"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Retake Assessment</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
