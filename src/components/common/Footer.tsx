import React from 'react';
import { useApp } from '../../context/AppContext';
import { Sparkles, ShieldCheck, Cpu, Award, Globe, Heart } from 'lucide-react';

export const Footer: React.FC = () => {
  const { setCurrentView, setUserRole } = useApp();

  return (
    <footer className="bg-slate-900 text-slate-400 border-t border-slate-800 text-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-12">
          {/* Brand Column */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-indigo-500 to-blue-500 flex items-center justify-center text-white shadow-md">
                <Sparkles className="w-5 h-5" />
              </div>
              <span className="font-bold text-xl text-white tracking-tight">
                SkillNexus
              </span>
            </div>
            <p className="text-slate-400 text-xs leading-relaxed max-w-sm">
              AI-Powered Academia–Industry Collaboration Platform. Bridging the gap between academic learning and real-world industrial demands through intelligent skill mapping, personalized roadmaps, and verified opportunities.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-slate-800 text-slate-300 text-xs border border-slate-700">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                <span>Verified Trust Engine</span>
              </div>
              <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-slate-800 text-slate-300 text-xs border border-slate-700">
                <Cpu className="w-3.5 h-3.5 text-indigo-400" />
                <span>Gemini 3.7 Intelligence</span>
              </div>
            </div>
          </div>

          {/* Student Solutions */}
          <div className="space-y-3">
            <div className="font-semibold text-white text-xs uppercase tracking-wider">
              For Students
            </div>
            <ul className="space-y-2 text-xs">
              <li>
                <button
                  onClick={() => {
                    setUserRole('student');
                    setCurrentView('assessment');
                  }}
                  className="hover:text-white transition-colors"
                >
                  AI Skill Assessment
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    setUserRole('student');
                    setCurrentView('skill-gap');
                  }}
                  className="hover:text-white transition-colors"
                >
                  Skill Gap Analysis
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    setUserRole('student');
                    setCurrentView('roadmap');
                  }}
                  className="hover:text-white transition-colors"
                >
                  Personalized Roadmaps
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    setUserRole('student');
                    setCurrentView('marketplace');
                  }}
                  className="hover:text-white transition-colors"
                >
                  Smart Opportunity Matching
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    setUserRole('student');
                    setCurrentView('resume-analyzer');
                  }}
                  className="hover:text-white transition-colors"
                >
                  Resume AI Analyzer
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    setUserRole('student');
                    setCurrentView('portfolio');
                  }}
                  className="hover:text-white transition-colors"
                >
                  Verified Digital Portfolio
                </button>
              </li>
            </ul>
          </div>

          {/* Industry & Academician */}
          <div className="space-y-3">
            <div className="font-semibold text-white text-xs uppercase tracking-wider">
              Industry & Faculty
            </div>
            <ul className="space-y-2 text-xs">
              <li>
                <button
                  onClick={() => {
                    setUserRole('industry');
                    setCurrentView('industry-dashboard');
                  }}
                  className="hover:text-white transition-colors"
                >
                  Post Opportunity
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    setUserRole('industry');
                    setCurrentView('industry-dashboard');
                  }}
                  className="hover:text-white transition-colors"
                >
                  AI Candidate Recommendations
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    setUserRole('academician');
                    setCurrentView('academician-dashboard');
                  }}
                  className="hover:text-white transition-colors"
                >
                  Faculty Internships & FDPs
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    setUserRole('academician');
                    setCurrentView('academician-dashboard');
                  }}
                  className="hover:text-white transition-colors"
                >
                  Industrial Training & Research
                </button>
              </li>
              <li>
                <button
                  onClick={() => setCurrentView('collaboration')}
                  className="hover:text-white transition-colors"
                >
                  Academia-Industry Collaboration Hub
                </button>
              </li>
            </ul>
          </div>

          {/* Institutional Intelligence */}
          <div className="space-y-3">
            <div className="font-semibold text-white text-xs uppercase tracking-wider">
              Institution Intelligence
            </div>
            <ul className="space-y-2 text-xs">
              <li>
                <button
                  onClick={() => {
                    setUserRole('institution');
                    setCurrentView('institution-dashboard');
                  }}
                  className="hover:text-white transition-colors"
                >
                  Cohort Skill Analytics
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    setUserRole('institution');
                    setCurrentView('institution-dashboard');
                  }}
                  className="hover:text-white transition-colors"
                >
                  Industry Demand Index
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    setUserRole('institution');
                    setCurrentView('institution-dashboard');
                  }}
                  className="hover:text-white transition-colors"
                >
                  Placement Readiness Reports
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    setUserRole('institution');
                    setCurrentView('institution-dashboard');
                  }}
                  className="hover:text-white transition-colors"
                >
                  Department Skill Gap Audits
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Legal & Informational Disclaimer */}
        <div className="mt-12 pt-8 border-t border-slate-800 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div className="leading-relaxed text-center md:text-left">
            <p>© 2026 SkillNexus Technologies Inc. All rights reserved.</p>
            <p className="text-[11px] text-slate-500 mt-1">
              <strong>Disclaimer:</strong> Opportunity Trust Score is an informational verification metric based on platform data signals. Listed company names are illustrative samples for the demonstration platform.
            </p>
          </div>
          <div className="flex items-center gap-4 text-xs text-slate-400">
            <span>Privacy Policy</span>
            <span>•</span>
            <span>Terms of Service</span>
            <span>•</span>
            <span>Trust & Safety</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
