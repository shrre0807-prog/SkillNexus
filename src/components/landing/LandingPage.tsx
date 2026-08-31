import React from 'react';
import { useApp } from '../../context/AppContext';
import {
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Compass,
  CheckCircle2,
  TrendingUp,
  Award,
  Layers,
  GraduationCap,
  Building2,
  BookOpen,
  School,
  Brain,
  Search,
  Briefcase,
  Users,
  Target,
  ChevronRight,
  Zap,
  LogIn,
  UserPlus
} from 'lucide-react';

export const LandingPage: React.FC = () => {
  const { setCurrentView, setUserRole, setIsAuthModalOpen, setAuthModalTab } = useApp();

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 overflow-hidden">
      {/* Hero Section */}
      <section className="relative pt-12 pb-20 lg:pt-20 lg:pb-28 border-b border-slate-200/80 bg-gradient-to-b from-white via-indigo-50/20 to-slate-50">
        {/* Subtle decorative grid background */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#e2e8f015_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f015_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            {/* Left Hero Text */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-50 border border-indigo-200/60 text-indigo-700 text-xs font-semibold shadow-xs">
                <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
                <span>AI-Powered Academia–Industry Collaboration Platform</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 leading-[1.15]">
                Bridge Your Skills to Your{' '}
                <span className="bg-gradient-to-r from-indigo-600 via-blue-600 to-indigo-800 bg-clip-text text-transparent">
                  Career
                </span>
              </h1>

              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl mx-auto lg:mx-0">
                “SkillNexus connects students, academicians, institutions and industries through intelligent skill mapping, personalized career development and trusted opportunities.”
              </p>

              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-2">
                <button
                  onClick={() => {
                    setUserRole('student');
                    setCurrentView('assessment');
                  }}
                  className="px-6 py-3.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-sm shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/40 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center gap-2"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Take Skill Assessment</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  onClick={() => {
                    setUserRole('student');
                    setCurrentView('marketplace');
                  }}
                  className="px-6 py-3.5 rounded-xl bg-white hover:bg-slate-50 text-slate-800 font-semibold text-sm border border-slate-200 shadow-xs hover:border-slate-300 transition-all flex items-center gap-2"
                >
                  <Briefcase className="w-4 h-4 text-indigo-600" />
                  <span>Explore Opportunities</span>
                </button>

                <button
                  onClick={() => {
                    setAuthModalTab('login');
                    setIsAuthModalOpen(true);
                  }}
                  className="px-5 py-3.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-sm border border-slate-200 transition-all flex items-center gap-2"
                  title="Sign In with your User ID and Password"
                >
                  <LogIn className="w-4 h-4 text-indigo-600" />
                  <span>Sign In</span>
                </button>
              </div>

              {/* Verified Trust Badges */}
              <div className="pt-4 flex flex-wrap items-center justify-center lg:justify-start gap-6 text-xs text-slate-500">
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                  <span>Explainable AI Match</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-indigo-500" />
                  <span>🛡️ 94/100 Trust Score Audited</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Award className="w-4 h-4 text-amber-500" />
                  <span>Verified Digital Portfolio</span>
                </div>
              </div>
            </div>

            {/* Right Hero Visual: Interactive AI Dashboard Widget Preview */}
            <div className="lg:col-span-5">
              <div className="relative mx-auto max-w-md lg:max-w-none">
                {/* Glow ring */}
                <div className="absolute -inset-1.5 bg-gradient-to-r from-indigo-500 to-blue-500 rounded-3xl blur-lg opacity-25" />

                <div className="relative bg-white rounded-2xl p-5 sm:p-6 shadow-2xl border border-slate-200/80 space-y-4">
                  {/* Dashboard header */}
                  <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                    <div className="flex items-center gap-2.5">
                      <div className="w-9 h-9 rounded-full bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600 font-bold text-xs">
                        RK
                      </div>
                      <div>
                        <div className="font-bold text-xs text-slate-900">Rahul Kumar</div>
                        <div className="text-[10px] text-slate-500">Target: Data Analyst</div>
                      </div>
                    </div>
                    <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[10px] font-semibold border border-emerald-100 flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                      Live AI Vector
                    </span>
                  </div>

                  {/* 4 Core Hero Metrics */}
                  <div className="grid grid-cols-2 gap-2.5">
                    {/* Career Readiness: 78% */}
                    <div className="p-3 rounded-xl bg-gradient-to-br from-indigo-50/80 to-blue-50/50 border border-indigo-100">
                      <div className="text-[10px] font-semibold text-indigo-800 uppercase tracking-wider">Career Readiness</div>
                      <div className="text-2xl font-black text-indigo-950 mt-0.5">78%</div>
                      <div className="text-[10px] text-indigo-600 flex items-center gap-1 mt-0.5">
                        <TrendingUp className="w-3 h-3" /> +12% from Assessment
                      </div>
                    </div>

                    {/* Skill Match: 87% */}
                    <div className="p-3 rounded-xl bg-gradient-to-br from-emerald-50/80 to-teal-50/50 border border-emerald-100">
                      <div className="text-[10px] font-semibold text-emerald-800 uppercase tracking-wider">Skill Match</div>
                      <div className="text-2xl font-black text-emerald-950 mt-0.5">87%</div>
                      <div className="text-[10px] text-emerald-600 mt-0.5">
                        5 of 6 Skills Matched
                      </div>
                    </div>

                    {/* Skill Gap: 3 Skills */}
                    <div className="p-3 rounded-xl bg-amber-50/60 border border-amber-100">
                      <div className="text-[10px] font-semibold text-amber-800 uppercase tracking-wider">Skill Gap</div>
                      <div className="text-xl font-bold text-amber-950 mt-0.5">3 Skills</div>
                      <div className="text-[10px] text-amber-700 mt-0.5">
                        Power BI, Adv SQL, DAX
                      </div>
                    </div>

                    {/* Recommended Opportunities: 12 */}
                    <div className="p-3 rounded-xl bg-purple-50/60 border border-purple-100">
                      <div className="text-[10px] font-semibold text-purple-800 uppercase tracking-wider">Recommended</div>
                      <div className="text-xl font-bold text-purple-950 mt-0.5">12 Roles</div>
                      <div className="text-[10px] text-purple-700 mt-0.5">
                        Avg. ₹28k/mo Stipend
                      </div>
                    </div>
                  </div>

                  {/* Mini Opportunity Card Preview */}
                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/80 space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-bold text-slate-800">NexaByte Technologies</span>
                      <span className="font-bold text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded text-[10px]">
                        87% Match
                      </span>
                    </div>
                    <div className="text-[11px] text-slate-600 font-medium">Data Analytics & BI Intern • ₹28k/mo</div>
                    <div className="flex items-center justify-between pt-1">
                      <span className="text-[10px] text-emerald-600 font-semibold flex items-center gap-1">
                        <ShieldCheck className="w-3 h-3" /> 🛡️ 94/100 Trust Score
                      </span>
                      <button
                        onClick={() => {
                          setUserRole('student');
                          setCurrentView('marketplace');
                        }}
                        className="text-[10px] text-indigo-600 hover:text-indigo-800 font-semibold underline"
                      >
                        View Why It Matches →
                      </button>
                    </div>
                  </div>

                  {/* Action link */}
                  <button
                    onClick={() => {
                      setUserRole('student');
                      setCurrentView('dashboard');
                    }}
                    className="w-full py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold transition-colors flex items-center justify-center gap-1.5"
                  >
                    <span>Launch Live Interactive Student Dashboard</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WHY SKILLNEXUS - 6 Feature Cards */}
      <section className="py-16 lg:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12 lg:mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 text-xs font-bold uppercase tracking-wider mb-3">
            Core Architecture
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Why SkillNexus?
          </h2>
          <p className="text-slate-600 text-sm sm:text-base mt-3 leading-relaxed">
            Standard job boards post opportunities blindly. SkillNexus calculates mathematical skill compatibility, identifies industry gaps, and provides an end-to-end learning bridge.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Card 1: AI Skill Mapping */}
          <div
            onClick={() => {
              setUserRole('student');
              setCurrentView('assessment');
            }}
            className="p-6 rounded-2xl bg-white border border-slate-200/90 hover:border-indigo-300 hover:shadow-xl transition-all cursor-pointer group flex flex-col justify-between"
          >
            <div>
              <div className="w-12 h-12 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Brain className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-indigo-600 transition-colors">
                AI Skill Mapping
              </h3>
              <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                Understand your current capabilities through multi-category technical, aptitude, and soft skill evaluations calibrated to industry benchmarks.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-slate-100 text-xs font-semibold text-indigo-600 flex items-center gap-1">
              <span>Start Skill Assessment</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </div>
          </div>

          {/* Card 2: Skill Gap Analysis */}
          <div
            onClick={() => {
              setUserRole('student');
              setCurrentView('skill-gap');
            }}
            className="p-6 rounded-2xl bg-white border border-slate-200/90 hover:border-indigo-300 hover:shadow-xl transition-all cursor-pointer group flex flex-col justify-between"
          >
            <div>
              <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Target className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-indigo-600 transition-colors">
                Skill Gap Analysis
              </h3>
              <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                Discover what industries expect for your target role (Data Analyst, Software Engineer, Cloud) and uncover your exact high-priority deficits.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-slate-100 text-xs font-semibold text-indigo-600 flex items-center gap-1">
              <span>View Gap Diagnostics</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </div>
          </div>

          {/* Card 3: Smart Opportunity Matching */}
          <div
            onClick={() => {
              setUserRole('student');
              setCurrentView('marketplace');
            }}
            className="p-6 rounded-2xl bg-white border border-slate-200/90 hover:border-indigo-300 hover:shadow-xl transition-all cursor-pointer group flex flex-col justify-between"
          >
            <div>
              <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Sparkles className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-indigo-600 transition-colors">
                Smart Opportunity Matching
              </h3>
              <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                Find internships and jobs based on your actual verified skills with 100% explainable match breakdowns across 5 key dimensions.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-slate-100 text-xs font-semibold text-indigo-600 flex items-center gap-1">
              <span>Explore Marketplace</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </div>
          </div>

          {/* Card 4: Opportunity Trust Score */}
          <div
            onClick={() => {
              setUserRole('student');
              setCurrentView('marketplace');
            }}
            className="p-6 rounded-2xl bg-white border border-slate-200/90 hover:border-indigo-300 hover:shadow-xl transition-all cursor-pointer group flex flex-col justify-between"
          >
            <div>
              <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-indigo-600 transition-colors">
                Opportunity Trust Score
              </h3>
              <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                Understand the reliability and transparency of opportunities with corporate verification, recruiter vetting, and transparent stipend tracking.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-slate-100 text-xs font-semibold text-indigo-600 flex items-center gap-1">
              <span>Audit Trust Signals</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </div>
          </div>

          {/* Card 5: Career Roadmap */}
          <div
            onClick={() => {
              setUserRole('student');
              setCurrentView('roadmap');
            }}
            className="p-6 rounded-2xl bg-white border border-slate-200/90 hover:border-indigo-300 hover:shadow-xl transition-all cursor-pointer group flex flex-col justify-between"
          >
            <div>
              <div className="w-12 h-12 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Compass className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-indigo-600 transition-colors">
                Career Roadmap
              </h3>
              <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                Get a personalized, step-by-step milestone path from your current baseline to your target career with curated courses and capstones.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-slate-100 text-xs font-semibold text-indigo-600 flex items-center gap-1">
              <span>View Your Roadmap</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </div>
          </div>

          {/* Card 6: Academia–Industry Collaboration */}
          <div
            onClick={() => setCurrentView('collaboration')}
            className="p-6 rounded-2xl bg-white border border-slate-200/90 hover:border-indigo-300 hover:shadow-xl transition-all cursor-pointer group flex flex-col justify-between"
          >
            <div>
              <div className="w-12 h-12 rounded-xl bg-teal-50 text-teal-600 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Users className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-indigo-600 transition-colors">
                Academia–Industry Collaboration
              </h3>
              <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                Connect institutions and industries through live projects, faculty immersion, student mentorship, guest lectures, and innovation hackathons.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-slate-100 text-xs font-semibold text-indigo-600 flex items-center gap-1">
              <span>Explore Collaboration Hub</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS - 5-Step Visual Process */}
      <section className="py-16 lg:py-20 bg-white border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs font-bold text-indigo-600 uppercase tracking-widest bg-indigo-50 px-3 py-1 rounded-full">
              The Journey
            </span>
            <h2 className="text-3xl font-extrabold text-slate-900 mt-2">How It Works</h2>
            <p className="text-slate-600 text-sm mt-2">
              Assess your skills → identify gaps → follow a personalized learning path → discover suitable opportunities → become industry-ready.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-4 relative">
            {[
              {
                step: '01',
                title: 'Assess',
                desc: 'Complete 20-question multi-category AI skill assessment',
                view: 'assessment'
              },
              {
                step: '02',
                title: 'Analyze',
                desc: 'Compare skills against target role benchmarks & find gaps',
                view: 'skill-gap'
              },
              {
                step: '03',
                title: 'Learn',
                desc: 'Follow personalized step-by-step career roadmap',
                view: 'roadmap'
              },
              {
                step: '04',
                title: 'Match',
                desc: 'Discover trusted opportunities with 85%+ AI compatibility',
                view: 'marketplace'
              },
              {
                step: '05',
                title: 'Grow',
                desc: 'Track application intelligence & secure placement offers',
                view: 'applications'
              }
            ].map((item, idx) => (
              <div
                key={item.step}
                onClick={() => {
                  setUserRole('student');
                  setCurrentView(item.view);
                }}
                className="p-5 rounded-2xl bg-slate-50 border border-slate-200 hover:border-indigo-500/50 hover:bg-indigo-50/30 transition-all cursor-pointer group text-center flex flex-col items-center"
              >
                <div className="w-10 h-10 rounded-full bg-indigo-600 text-white font-extrabold text-sm flex items-center justify-center mb-3 shadow-md shadow-indigo-200 group-hover:scale-110 transition-transform">
                  {item.step}
                </div>
                <h3 className="font-bold text-slate-900 text-base mb-1 group-hover:text-indigo-600">
                  {item.title}
                </h3>
                <p className="text-slate-500 text-xs leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PLATFORM USERS - 4 Stakeholder Cards */}
      <section className="py-16 lg:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-bold text-indigo-600 uppercase tracking-widest bg-indigo-50 px-3 py-1 rounded-full">
            Unified Ecosystem
          </span>
          <h2 className="text-3xl font-extrabold text-slate-900 mt-2">
            Engineered For Every Stakeholder
          </h2>
          <p className="text-slate-600 text-sm mt-2">
            SkillNexus delivers tailored portals designed for students, corporate recruiters, faculty, and university leadership.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* 1. Student */}
          <div
            onClick={() => {
              setUserRole('student');
              setCurrentView('dashboard');
            }}
            className="p-6 rounded-2xl bg-white border border-slate-200 hover:border-indigo-400 hover:shadow-xl transition-all cursor-pointer group flex flex-col justify-between"
          >
            <div>
              <div className="w-12 h-12 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <GraduationCap className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-indigo-600">
                Student
              </h3>
              <p className="text-slate-600 text-xs leading-relaxed">
                Assess skills, discover opportunities and build a verified career portfolio that stands out to top hiring managers.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-slate-100 text-xs font-semibold text-indigo-600 flex items-center gap-1">
              <span>Open Student Portal →</span>
            </div>
          </div>

          {/* 2. Industry */}
          <div
            onClick={() => {
              setUserRole('industry');
              setCurrentView('industry-dashboard');
            }}
            className="p-6 rounded-2xl bg-white border border-slate-200 hover:border-indigo-400 hover:shadow-xl transition-all cursor-pointer group flex flex-col justify-between"
          >
            <div>
              <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Building2 className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-indigo-600">
                Industry
              </h3>
              <p className="text-slate-600 text-xs leading-relaxed">
                Find suitable candidates, post high-trust opportunities, and collaborate with institutions for live projects.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-slate-100 text-xs font-semibold text-indigo-600 flex items-center gap-1">
              <span>Open Recruiter Portal →</span>
            </div>
          </div>

          {/* 3. Academician */}
          <div
            onClick={() => {
              setUserRole('academician');
              setCurrentView('academician-dashboard');
            }}
            className="p-6 rounded-2xl bg-white border border-slate-200 hover:border-indigo-400 hover:shadow-xl transition-all cursor-pointer group flex flex-col justify-between"
          >
            <div>
              <div className="w-12 h-12 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <BookOpen className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-indigo-600">
                Academician
              </h3>
              <p className="text-slate-600 text-xs leading-relaxed">
                Discover FDPs, industrial training, research partnerships, guest lecture invites, and consultancy opportunities.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-slate-100 text-xs font-semibold text-indigo-600 flex items-center gap-1">
              <span>Open Faculty Portal →</span>
            </div>
          </div>

          {/* 4. Institution */}
          <div
            onClick={() => {
              setUserRole('institution');
              setCurrentView('institution-dashboard');
            }}
            className="p-6 rounded-2xl bg-white border border-slate-200 hover:border-indigo-400 hover:shadow-xl transition-all cursor-pointer group flex flex-col justify-between"
          >
            <div>
              <div className="w-12 h-12 rounded-xl bg-teal-50 text-teal-600 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <School className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-indigo-600">
                Institution
              </h3>
              <p className="text-slate-600 text-xs leading-relaxed">
                Monitor student skills, internship participation, and placement readiness across departments with deep institutional analytics.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-slate-100 text-xs font-semibold text-indigo-600 flex items-center gap-1">
              <span>Open Institution Intelligence →</span>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-16 bg-gradient-to-r from-slate-900 via-indigo-950 to-indigo-900 text-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 space-y-6">
          <div className="w-12 h-12 rounded-2xl bg-indigo-500/20 border border-indigo-400/30 flex items-center justify-center mx-auto text-indigo-300">
            <Sparkles className="w-6 h-6" />
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Ready to Bridge Your Academic Learning to Industry Careers?
          </h2>
          <p className="text-slate-300 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            Join thousands of students, faculties, colleges, and hiring partners driving measurable career readiness.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              onClick={() => {
                setUserRole('student');
                setCurrentView('assessment');
              }}
              className="px-6 py-3 rounded-xl bg-indigo-500 hover:bg-indigo-400 text-white font-bold text-sm shadow-lg transition-all"
            >
              Take Free Skill Assessment
            </button>
            <button
              onClick={() => {
                setIsAuthModalOpen(true);
                setAuthModalTab('register');
              }}
              className="px-6 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-sm border border-white/20 transition-all"
            >
              Register Organization / Student
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
