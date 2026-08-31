import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Opportunity } from '../../types';
import { calculateExplainableMatch } from '../../utils/matchingEngine';
import { TrustScoreBadge } from '../common/TrustScoreBadge';
import {
  X,
  Building2,
  MapPin,
  Clock,
  DollarSign,
  Calendar,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  ShieldCheck,
  Award,
  Send,
  FileText,
  UserCheck,
  Bookmark,
  Share2
} from 'lucide-react';

interface OpportunityDetailModalProps {
  opportunity: Opportunity;
  onClose: () => void;
}

export const OpportunityDetailModal: React.FC<OpportunityDetailModalProps> = ({
  opportunity,
  onClose
}) => {
  const {
    studentProfile,
    applyToOpportunity,
    applications,
    savedOpportunityIds,
    toggleSaveOpportunity,
    setCurrentView
  } = useApp();

  const [coverNote, setCoverNote] = useState('');
  const [isApplying, setIsApplying] = useState(false);
  const [appliedSuccess, setAppliedSuccess] = useState(false);

  const isAlreadyApplied = applications.some((a) => a.opportunityId === opportunity.id);
  const isSaved = savedOpportunityIds.includes(opportunity.id);

  // Compute explainable match
  const matchResult = calculateExplainableMatch(studentProfile, opportunity);

  const handleApply = (e: React.FormEvent) => {
    e.preventDefault();
    setIsApplying(true);

    setTimeout(() => {
      applyToOpportunity(opportunity.id, coverNote);
      setIsApplying(false);
      setAppliedSuccess(true);
    }, 600);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm animate-in fade-in overflow-y-auto">
      <div className="bg-white w-full max-w-3xl rounded-2xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[90vh] my-auto">
        {/* Header */}
        <div className="p-6 bg-gradient-to-r from-slate-900 via-indigo-950 to-indigo-900 text-white flex items-start justify-between">
          <div className="flex items-start gap-4">
            <img
              src={opportunity.companyLogo}
              alt={opportunity.company}
              className="w-14 h-14 rounded-2xl object-cover border-2 border-white/20 bg-white p-1 shadow-md"
            />
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-2 py-0.5 rounded-full bg-indigo-500/30 text-indigo-200 text-[10px] font-bold uppercase tracking-wider border border-indigo-400/20">
                  {opportunity.type}
                </span>
                <span className="text-xs text-indigo-300 font-semibold">
                  {opportunity.category}
                </span>
              </div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-white leading-tight">
                {opportunity.title}
              </h2>
              <div className="text-sm font-semibold text-indigo-200">
                {opportunity.company}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => toggleSaveOpportunity(opportunity.id)}
              className={`p-2 rounded-xl border transition-colors ${
                isSaved
                  ? 'bg-amber-500 text-white border-amber-400'
                  : 'bg-white/10 text-white hover:bg-white/20 border-white/20'
              }`}
              title="Bookmark Opportunity"
            >
              <Bookmark className="w-4 h-4 fill-current" />
            </button>

            <button
              onClick={onClose}
              className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Scrollable Body */}
        <div className="p-6 overflow-y-auto space-y-6 text-xs text-slate-700">
          {/* Quick Metrics Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-slate-50 p-3.5 rounded-xl border border-slate-200/80">
            <div>
              <div className="text-[10px] font-bold text-slate-400 uppercase flex items-center gap-1">
                <DollarSign className="w-3 h-3 text-emerald-600" />
                Stipend / CTC
              </div>
              <div className="text-sm font-extrabold text-slate-900 mt-0.5">
                {opportunity.stipendOrSalary}
              </div>
            </div>

            <div>
              <div className="text-[10px] font-bold text-slate-400 uppercase flex items-center gap-1">
                <MapPin className="w-3 h-3 text-indigo-600" />
                Location & Mode
              </div>
              <div className="text-sm font-extrabold text-slate-900 mt-0.5">
                {opportunity.location} ({opportunity.workMode})
              </div>
            </div>

            <div>
              <div className="text-[10px] font-bold text-slate-400 uppercase flex items-center gap-1">
                <Clock className="w-3 h-3 text-blue-600" />
                Duration
              </div>
              <div className="text-sm font-extrabold text-slate-900 mt-0.5">
                {opportunity.duration}
              </div>
            </div>

            <div>
              <div className="text-[10px] font-bold text-slate-400 uppercase flex items-center gap-1">
                <Calendar className="w-3 h-3 text-rose-600" />
                Apply By
              </div>
              <div className="text-sm font-extrabold text-slate-900 mt-0.5">
                {opportunity.deadline}
              </div>
            </div>
          </div>

          {/* Badges Strip: Explainable AI Match + Trust Score */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Explainable AI Match Card */}
            <div className="p-4 rounded-2xl bg-indigo-50/80 border border-indigo-200/80 space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5 font-bold text-indigo-950 text-sm">
                  <Sparkles className="w-4 h-4 text-indigo-600" />
                  <span>Explainable AI Match</span>
                </div>
                <span className="text-lg font-black text-indigo-600 bg-white px-2.5 py-0.5 rounded-lg shadow-xs">
                  {matchResult.overallScore}% Match
                </span>
              </div>

              <p className="text-[11px] text-slate-600 leading-relaxed">
                {matchResult.reasoning}
              </p>

              {/* Weight Breakdown */}
              <div className="grid grid-cols-5 gap-1.5 pt-2 text-[10px] text-center border-t border-indigo-100">
                <div className="bg-white p-1.5 rounded-md border border-indigo-100">
                  <div className="font-bold text-slate-900">{matchResult.skillsWeight}/50</div>
                  <div className="text-slate-500 text-[9px]">Skills</div>
                </div>
                <div className="bg-white p-1.5 rounded-md border border-indigo-100">
                  <div className="font-bold text-slate-900">{matchResult.educationWeight}/15</div>
                  <div className="text-slate-500 text-[9px]">Education</div>
                </div>
                <div className="bg-white p-1.5 rounded-md border border-indigo-100">
                  <div className="font-bold text-slate-900">{matchResult.interestWeight}/15</div>
                  <div className="text-slate-500 text-[9px]">Interest</div>
                </div>
                <div className="bg-white p-1.5 rounded-md border border-indigo-100">
                  <div className="font-bold text-slate-900">{matchResult.eligibilityWeight}/10</div>
                  <div className="text-slate-500 text-[9px]">Eligibility</div>
                </div>
                <div className="bg-white p-1.5 rounded-md border border-indigo-100">
                  <div className="font-bold text-slate-900">{matchResult.locationWeight}/10</div>
                  <div className="text-slate-500 text-[9px]">Location</div>
                </div>
              </div>
            </div>

            {/* Opportunity Trust Score Card */}
            <div className="p-4 rounded-2xl bg-emerald-50/80 border border-emerald-200/80 space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5 font-bold text-emerald-950 text-sm">
                  <ShieldCheck className="w-4 h-4 text-emerald-600" />
                  <span>Opportunity Trust Score</span>
                </div>
                <TrustScoreBadge trustScore={opportunity.trustScore} />
              </div>

              <p className="text-[11px] text-slate-600 leading-relaxed">
                {opportunity.trustScore.explanation}
              </p>

              <div className="pt-2 text-[10px] text-emerald-800 bg-white/60 p-2 rounded-lg border border-emerald-100 flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                <span>Verified corporate tax ID & domain matching official registrar.</span>
              </div>
            </div>
          </div>

          {/* About Company & Role */}
          <div className="space-y-2">
            <h3 className="font-bold text-slate-900 text-sm">About the Role</h3>
            <p className="text-slate-600 leading-relaxed">
              {opportunity.aboutRole || opportunity.companyDescription}
            </p>
          </div>

          {/* Responsibilities */}
          {opportunity.responsibilities && opportunity.responsibilities.length > 0 && (
            <div className="space-y-2">
              <h3 className="font-bold text-slate-900 text-sm">Key Responsibilities</h3>
              <ul className="space-y-1.5">
                {opportunity.responsibilities.map((resp, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-slate-600">
                    <span className="text-indigo-600 font-bold">•</span>
                    <span>{resp}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Required Skills vs Candidate Alignment */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-slate-900 text-sm">Skill Compatibility</h3>
              <span className="text-[11px] text-slate-500">
                {matchResult.matchedSkills.length} of {opportunity.requiredSkills.length} verified
              </span>
            </div>

            <div className="flex flex-wrap gap-2">
              {opportunity.requiredSkills.map((skill, idx) => {
                const isMatched = matchResult.matchedSkills.includes(skill);
                return (
                  <div
                    key={idx}
                    className={`px-3 py-1.5 rounded-xl border flex items-center gap-1.5 text-xs font-semibold ${
                      isMatched
                        ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                        : 'bg-amber-50 text-amber-800 border-amber-200'
                    }`}
                  >
                    {isMatched ? (
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                    ) : (
                      <AlertCircle className="w-3.5 h-3.5 text-amber-600" />
                    )}
                    <span>{skill}</span>
                    <span className="text-[10px] opacity-75 font-normal">
                      {isMatched ? '(Verified)' : '(Gap)'}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Eligibility Criteria */}
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2.5">
            <h3 className="font-bold text-slate-900 text-xs uppercase tracking-wider">
              Academic Eligibility & Prerequisites
            </h3>
            <div className="space-y-1.5">
              {Array.isArray(opportunity.eligibility) && opportunity.eligibility.length > 0 ? (
                opportunity.eligibility.map((criterion, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-slate-700 text-xs">
                    <CheckCircle2 className="w-3.5 h-3.5 text-indigo-600 shrink-0" />
                    <span>{criterion}</span>
                  </div>
                ))
              ) : (
                <div className="flex items-center gap-2 text-slate-700 text-xs">
                  <CheckCircle2 className="w-3.5 h-3.5 text-indigo-600 shrink-0" />
                  <span>Open to undergraduate & postgraduate students with relevant skills</span>
                </div>
              )}
            </div>
          </div>

          {/* Application Form & Trigger */}
          {appliedSuccess ? (
            <div className="p-5 rounded-2xl bg-emerald-50 border border-emerald-200 text-center space-y-2">
              <div className="w-10 h-10 rounded-full bg-emerald-600 text-white flex items-center justify-center mx-auto shadow-md">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <h4 className="font-bold text-emerald-950 text-sm">Application Sent! 🎉</h4>
              <p className="text-emerald-800 text-xs">
                Your verified skill profile and digital portfolio have been submitted to {opportunity.company}.
              </p>
              <button
                onClick={() => {
                  onClose();
                  setCurrentView('applications');
                }}
                className="px-4 py-2 rounded-xl bg-emerald-600 text-white font-semibold text-xs shadow-sm hover:bg-emerald-700 transition-colors"
              >
                Track in Application Intelligence →
              </button>
            </div>
          ) : isAlreadyApplied ? (
            <div className="p-4 rounded-xl bg-indigo-50 border border-indigo-200 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-indigo-600" />
                <span className="font-bold text-indigo-950 text-xs">
                  You have already applied for this opportunity.
                </span>
              </div>
              <button
                onClick={() => {
                  onClose();
                  setCurrentView('applications');
                }}
                className="text-xs font-semibold text-indigo-600 hover:text-indigo-800 underline"
              >
                View Status →
              </button>
            </div>
          ) : (
            <form onSubmit={handleApply} className="space-y-4 pt-2 border-t border-slate-100">
              <div>
                <label className="block text-slate-800 font-semibold mb-1">
                  Optional Pitch / Cover Note for {opportunity.company}:
                </label>
                <textarea
                  rows={2}
                  value={coverNote}
                  onChange={(e) => setCoverNote(e.target.value)}
                  placeholder="Highlight specific projects (e.g. Sales Analytics Dashboard) or relevant coursework..."
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none text-xs"
                />
              </div>

              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-1.5 text-[11px] text-slate-500">
                  <UserCheck className="w-4 h-4 text-emerald-600" />
                  <span>Submits Verified Digital Portfolio with Python & SQL credentials.</span>
                </div>

                <button
                  type="submit"
                  disabled={isApplying}
                  className="px-6 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-md transition-all flex items-center gap-1.5 shrink-0"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>{isApplying ? 'Submitting...' : 'Apply with SkillNexus Profile (1-Click)'}</span>
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
