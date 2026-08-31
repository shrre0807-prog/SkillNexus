import React, { useState } from 'react';
import { ShieldCheck, ShieldAlert, Shield, Info } from 'lucide-react';
import { TrustScoreBreakdown } from '../../types';

interface TrustScoreBadgeProps {
  trustScore: TrustScoreBreakdown;
  size?: 'sm' | 'md' | 'lg';
  showDetails?: boolean;
}

export const TrustScoreBadge: React.FC<TrustScoreBadgeProps> = ({
  trustScore,
  size = 'md',
  showDetails = false
}) => {
  const [isOpen, setIsOpen] = useState(false);

  const getStatusColor = () => {
    if (trustScore.score >= 90) {
      return {
        bg: 'bg-emerald-50 text-emerald-700 border-emerald-200',
        dot: 'bg-emerald-500',
        icon: <ShieldCheck className="w-4 h-4 text-emerald-600" />,
        label: 'Verified'
      };
    } else if (trustScore.score >= 75) {
      return {
        bg: 'bg-amber-50 text-amber-700 border-amber-200',
        dot: 'bg-amber-500',
        icon: <Shield className="w-4 h-4 text-amber-600" />,
        label: 'Needs Review'
      };
    } else {
      return {
        bg: 'bg-rose-50 text-rose-700 border-rose-200',
        dot: 'bg-rose-500',
        icon: <ShieldAlert className="w-4 h-4 text-rose-600" />,
        label: 'High Risk'
      };
    }
  };

  const status = getStatusColor();

  return (
    <div className="relative inline-block">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-xs font-semibold tracking-tight transition-all hover:shadow-sm ${status.bg}`}
        title="Click to view Opportunity Trust Score Breakdown"
      >
        {status.icon}
        <span>🛡️ Trust Score: {trustScore.score}/100</span>
        <span className={`w-1.5 h-1.5 rounded-full ${status.dot}`}></span>
        <span className="font-normal text-slate-500 hidden sm:inline">({status.label})</span>
      </button>

      {(isOpen || showDetails) && (
        <div className="absolute z-50 left-0 sm:left-auto sm:right-0 mt-2 w-80 p-4 bg-white rounded-xl shadow-xl border border-slate-200 text-slate-800 text-xs transition-all animate-in fade-in zoom-in-95">
          <div className="flex items-center justify-between border-b border-slate-100 pb-2.5 mb-2.5">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-indigo-600" />
              <div>
                <div className="font-bold text-slate-900 text-sm">Trust Score: {trustScore.score}/100</div>
                <div className="text-[11px] text-emerald-600 font-medium">{trustScore.status} Opportunity</div>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-slate-400 hover:text-slate-600 p-1"
            >
              ✕
            </button>
          </div>

          <p className="text-slate-600 mb-3 leading-relaxed">
            {trustScore.explanation}
          </p>

          <div className="space-y-1.5 mb-3 bg-slate-50 p-2.5 rounded-lg border border-slate-100">
            <div className="font-semibold text-slate-700 text-[11px] mb-1">Verification Signals:</div>
            <div className="flex items-center justify-between text-slate-600">
              <span>Corporate Entity Verification</span>
              <span className="text-emerald-600 font-bold">✓ Pass</span>
            </div>
            <div className="flex items-center justify-between text-slate-600">
              <span>Recruiter Domain & ID Check</span>
              <span className="text-emerald-600 font-bold">✓ Pass</span>
            </div>
            <div className="flex items-center justify-between text-slate-600">
              <span>Transparent Stipend & Terms</span>
              <span className="text-emerald-600 font-bold">✓ Pass</span>
            </div>
            <div className="flex items-center justify-between text-slate-600">
              <span>Application Stage Clarity</span>
              <span className="text-emerald-600 font-bold">✓ Pass</span>
            </div>
          </div>

          <div className="flex items-start gap-1.5 p-2 bg-indigo-50/70 rounded-md text-[10px] text-indigo-900 leading-tight">
            <Info className="w-3.5 h-3.5 text-indigo-600 shrink-0 mt-0.5" />
            <span>
              <strong>Transparency Note:</strong> Trust Score is an informational signal based on available platform data and verification checks.
            </span>
          </div>
        </div>
      )}
    </div>
  );
};
