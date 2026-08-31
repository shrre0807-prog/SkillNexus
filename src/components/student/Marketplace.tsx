import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Opportunity } from '../../types';
import { calculateExplainableMatch } from '../../utils/matchingEngine';
import { TrustScoreBadge } from '../common/TrustScoreBadge';
import { OpportunityDetailModal } from './OpportunityDetailModal';
import {
  Search,
  Filter,
  Briefcase,
  Building2,
  MapPin,
  Clock,
  DollarSign,
  Sparkles,
  ShieldCheck,
  CheckCircle2,
  Bookmark,
  ArrowRight,
  SlidersHorizontal,
  ChevronDown
} from 'lucide-react';

export const Marketplace: React.FC = () => {
  const {
    opportunities,
    studentProfile,
    savedOpportunityIds,
    toggleSaveOpportunity,
    globalSearchQuery,
    setGlobalSearchQuery
  } = useApp();

  const [activeTab, setActiveTab] = useState<string>('All');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedWorkMode, setSelectedWorkMode] = useState<string>('All');
  const [highTrustOnly, setHighTrustOnly] = useState<boolean>(false);
  const [highMatchOnly, setHighMatchOnly] = useState<boolean>(false);
  const [selectedOpportunity, setSelectedOpportunity] = useState<Opportunity | null>(null);

  const tabs = [
    { id: 'All', label: 'All Opportunities' },
    { id: 'internship', label: 'Internships' },
    { id: 'job', label: 'Full-time Jobs' },
    { id: 'training', label: 'Industrial Training' },
    { id: 'project', label: 'Live Projects' },
    { id: 'mentorship', label: 'Mentorship' }
  ];

  const categories = [
    'All',
    'Data Analytics',
    'Software Engineering',
    'AI & Machine Learning',
    'Cloud & DevOps',
    'Cybersecurity',
    'Product & Design'
  ];

  const workModes = ['All', 'Remote', 'Hybrid', 'Onsite'];

  // Filter opportunities
  const filteredOpportunities = opportunities.filter((opp) => {
    // Tab filter
    if (activeTab !== 'All' && opp.type !== activeTab) {
      return false;
    }

    // Category filter
    if (selectedCategory !== 'All' && opp.category !== selectedCategory) {
      return false;
    }

    // Work mode
    if (selectedWorkMode !== 'All' && opp.workMode !== selectedWorkMode) {
      return false;
    }

    // High trust
    if (highTrustOnly && opp.trustScore.score < 90) {
      return false;
    }

    // High Match
    const match = calculateExplainableMatch(studentProfile, opp);
    if (highMatchOnly && match.overallScore < 80) {
      return false;
    }

    // Search query
    if (globalSearchQuery.trim()) {
      const q = globalSearchQuery.toLowerCase();
      const matchText = (
        opp.title +
        ' ' +
        opp.company +
        ' ' +
        opp.category +
        ' ' +
        opp.location +
        ' ' +
        (Array.isArray(opp.requiredSkills) ? opp.requiredSkills.join(' ') : '')
      ).toLowerCase();
      if (!matchText.includes(q)) return false;
    }

    return true;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-indigo-900 rounded-3xl p-6 sm:p-8 text-white shadow-xl relative overflow-hidden">
        <div className="relative z-10 max-w-3xl space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-500/30 text-indigo-200 text-xs font-semibold border border-indigo-400/30">
            <Sparkles className="w-3.5 h-3.5 text-indigo-300" />
            <span>Step 4: Smart Explainable Matching & Opportunity Trust Engine</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
            Verified Opportunities Marketplace
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            Discover internships, jobs, live capstones, and industrial training calibrated directly to your verified skills with explainable match scores and audited trust ratings.
          </p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-1 overflow-x-auto pb-1 scrollbar-none border-b border-slate-200">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2.5 text-xs font-semibold rounded-t-xl whitespace-nowrap transition-all ${
                isActive
                  ? 'border-b-2 border-indigo-600 text-indigo-600 bg-indigo-50/50 font-bold'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Search & Comprehensive Filters Bar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs space-y-3">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
          {/* Search Box */}
          <div className="md:col-span-4 relative">
            <input
              type="text"
              value={globalSearchQuery}
              onChange={(e) => setGlobalSearchQuery(e.target.value)}
              placeholder="Search by role, company, or skills..."
              className="w-full pl-9 pr-3 py-2 text-xs bg-slate-50 focus:bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
            />
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5 pointer-events-none" />
          </div>

          {/* Domain Filter */}
          <div className="md:col-span-3">
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl outline-none text-slate-700 font-medium cursor-pointer"
            >
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  Domain: {cat}
                </option>
              ))}
            </select>
          </div>

          {/* Work Mode */}
          <div className="md:col-span-2">
            <select
              value={selectedWorkMode}
              onChange={(e) => setSelectedWorkMode(e.target.value)}
              className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl outline-none text-slate-700 font-medium cursor-pointer"
            >
              {workModes.map((mode) => (
                <option key={mode} value={mode}>
                  Mode: {mode}
                </option>
              ))}
            </select>
          </div>

          {/* High Trust Toggle */}
          <div className="md:col-span-3 flex items-center gap-2">
            <button
              onClick={() => setHighTrustOnly(!highTrustOnly)}
              className={`flex-1 py-2 px-2.5 rounded-xl border text-xs font-semibold transition-all flex items-center justify-center gap-1.5 ${
                highTrustOnly
                  ? 'bg-emerald-50 text-emerald-800 border-emerald-300 ring-2 ring-emerald-500/20'
                  : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
              }`}
            >
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
              <span>Trust ≥ 90</span>
            </button>

            <button
              onClick={() => setHighMatchOnly(!highMatchOnly)}
              className={`flex-1 py-2 px-2.5 rounded-xl border text-xs font-semibold transition-all flex items-center justify-center gap-1.5 ${
                highMatchOnly
                  ? 'bg-indigo-50 text-indigo-800 border-indigo-300 ring-2 ring-indigo-500/20'
                  : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
              <span>Match ≥ 80%</span>
            </button>
          </div>
        </div>
      </div>

      {/* Opportunity Grid */}
      <div className="space-y-3">
        <div className="flex items-center justify-between text-xs text-slate-500 font-medium">
          <span>
            Showing <strong>{filteredOpportunities.length}</strong> matching opportunities
          </span>
          <span>Sorted by: AI Compatibility Match Score</span>
        </div>

        {filteredOpportunities.length === 0 ? (
          <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center space-y-3">
            <Briefcase className="w-10 h-10 text-slate-300 mx-auto" />
            <h3 className="text-base font-bold text-slate-800">No opportunities found</h3>
            <p className="text-xs text-slate-500 max-w-sm mx-auto">
              Try adjusting your search keywords, clear category filters, or disable high-match thresholds.
            </p>
            <button
              onClick={() => {
                setActiveTab('All');
                setSelectedCategory('All');
                setSelectedWorkMode('All');
                setHighTrustOnly(false);
                setHighMatchOnly(false);
                setGlobalSearchQuery('');
              }}
              className="px-4 py-2 bg-indigo-50 text-indigo-600 font-semibold text-xs rounded-xl hover:bg-indigo-100"
            >
              Reset All Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredOpportunities.map((opp) => {
              const match = calculateExplainableMatch(studentProfile, opp);
              const isSaved = savedOpportunityIds.includes(opp.id);

              return (
                <div
                  key={opp.id}
                  className="bg-white rounded-2xl border border-slate-200 hover:border-indigo-300 hover:shadow-lg transition-all p-5 sm:p-6 flex flex-col justify-between space-y-4 group"
                >
                  <div className="space-y-3">
                    {/* Top Row: Company Logo + Badges + Save */}
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <img
                          src={opp.companyLogo}
                          alt={opp.company}
                          className="w-12 h-12 rounded-xl object-cover border border-slate-200 bg-white p-1"
                        />
                        <div>
                          <div className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                            {opp.company}
                          </div>
                          <h3 className="text-base font-extrabold text-slate-900 leading-snug group-hover:text-indigo-600 transition-colors">
                            {opp.title}
                          </h3>
                        </div>
                      </div>

                      <button
                        onClick={() => toggleSaveOpportunity(opp.id)}
                        className={`p-2 rounded-xl border transition-colors shrink-0 ${
                          isSaved
                            ? 'bg-amber-50 text-amber-600 border-amber-300'
                            : 'bg-white text-slate-400 hover:text-slate-600 border-slate-200'
                        }`}
                        title="Bookmark"
                      >
                        <Bookmark className="w-4 h-4 fill-current" />
                      </button>
                    </div>

                    {/* Highlights Strip */}
                    <div className="flex flex-wrap items-center gap-y-1 gap-x-3 text-xs text-slate-600">
                      <span className="flex items-center gap-1 font-semibold text-slate-900">
                        <DollarSign className="w-3.5 h-3.5 text-emerald-600" />
                        {opp.stipendOrSalary}
                      </span>
                      <span className="flex items-center gap-1 text-slate-500">
                        <MapPin className="w-3.5 h-3.5 text-slate-400" />
                        {opp.location} ({opp.workMode})
                      </span>
                      <span className="flex items-center gap-1 text-slate-500">
                        <Clock className="w-3.5 h-3.5 text-slate-400" />
                        {opp.duration}
                      </span>
                    </div>

                    {/* Trust Score & Explainable AI Match Badge */}
                    <div className="flex flex-wrap items-center gap-2 pt-1">
                      <TrustScoreBadge trustScore={opp.trustScore} />

                      {/* AI Match Pill */}
                      <span
                        className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold ${
                          match.overallScore >= 80
                            ? 'bg-indigo-50 text-indigo-700 border border-indigo-200'
                            : 'bg-slate-100 text-slate-700'
                        }`}
                      >
                        <Sparkles className="w-3 h-3 text-indigo-600" />
                        <span>{match.overallScore}% AI Match</span>
                      </span>

                      <span className="text-[10px] text-slate-500 hidden sm:inline">
                        • {match.matchedSkills.length}/{opp.requiredSkills.length} skills matched
                      </span>
                    </div>

                    {/* Required Skills Chips */}
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {opp.requiredSkills.map((skill, idx) => {
                        const isMatched = match.matchedSkills.includes(skill);
                        return (
                          <span
                            key={idx}
                            className={`px-2 py-0.5 rounded-md text-[10px] font-semibold border ${
                              isMatched
                                ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                                : 'bg-slate-50 text-slate-600 border-slate-200'
                            }`}
                          >
                            {isMatched ? '✓ ' : ''}{skill}
                          </span>
                        );
                      })}
                    </div>
                  </div>

                  {/* Actions Footer */}
                  <div className="flex items-center justify-between pt-3 border-t border-slate-100 gap-2">
                    <span className="text-[10px] text-slate-400">
                      Apply by: {opp.deadline}
                    </span>

                    <button
                      onClick={() => setSelectedOpportunity(opp)}
                      className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-indigo-600 text-white text-xs font-semibold transition-all flex items-center gap-1.5 shadow-sm"
                    >
                      <span>View AI Compatibility Breakdown</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Detail Modal */}
      {selectedOpportunity && (
        <OpportunityDetailModal
          opportunity={selectedOpportunity}
          onClose={() => setSelectedOpportunity(null)}
        />
      )}
    </div>
  );
};
