import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { UserRole } from '../../types';
import {
  X,
  Sparkles,
  GraduationCap,
  Building2,
  BookOpen,
  School,
  CheckCircle,
  ArrowRight,
  ShieldCheck,
  Lock,
  Mail,
  User
} from 'lucide-react';

export const AuthModal: React.FC = () => {
  const {
    isAuthModalOpen,
    setIsAuthModalOpen,
    authModalTab,
    setAuthModalTab,
    setUserRole,
    setCurrentView,
    studentProfile,
    updateStudentProfile
  } = useApp();

  const [selectedRole, setSelectedRole] = useState<UserRole>('student');
  const [email, setEmail] = useState('rahul.kumar@smit.edu.in');
  const [password, setPassword] = useState('••••••••••••');
  const [name, setName] = useState('Rahul Kumar');
  const [institution, setInstitution] = useState('National Institute of Engineering & Technology, Bengaluru');
  const [successMsg, setSuccessMsg] = useState('');

  if (!isAuthModalOpen) return null;

  const rolesList: { role: UserRole; title: string; desc: string; icon: React.ReactNode }[] = [
    {
      role: 'student',
      title: 'Student',
      desc: 'Assess skills, discover opportunities & build verified portfolio',
      icon: <GraduationCap className="w-5 h-5" />
    },
    {
      role: 'industry',
      title: 'Industry / Recruiter',
      desc: 'Find suitable candidates & collaborate with institutions',
      icon: <Building2 className="w-5 h-5" />
    },
    {
      role: 'academician',
      title: 'Academician / Faculty',
      desc: 'Discover FDPs, industrial training, research & consultancy',
      icon: <BookOpen className="w-5 h-5" />
    },
    {
      role: 'institution',
      title: 'Educational Institution',
      desc: 'Monitor student skills, internship participation & placement readiness',
      icon: <School className="w-5 h-5" />
    }
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setUserRole(selectedRole);

    if (authModalTab === 'register' && name) {
      updateStudentProfile({ name, email, institution });
    }

    setSuccessMsg('Authentication successful! Redirecting to dashboard...');
    setTimeout(() => {
      setSuccessMsg('');
      setIsAuthModalOpen(false);
      if (selectedRole === 'student') setCurrentView('dashboard');
      else if (selectedRole === 'industry') setCurrentView('industry-dashboard');
      else if (selectedRole === 'academician') setCurrentView('academician-dashboard');
      else setCurrentView('institution-dashboard');
    }, 800);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm animate-in fade-in">
      <div className="bg-white w-full max-w-lg rounded-2xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="px-6 py-5 bg-gradient-to-r from-slate-900 via-indigo-950 to-indigo-900 text-white flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-indigo-500/30 flex items-center justify-center text-indigo-300">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <div className="font-bold text-base">SkillNexus Portal</div>
              <div className="text-xs text-indigo-200">Bridge Your Skills to Your Career</div>
            </div>
          </div>
          <button
            onClick={() => setIsAuthModalOpen(false)}
            className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-white/10"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Controls */}
        <div className="flex border-b border-slate-200 text-xs font-semibold text-slate-600 bg-slate-50">
          <button
            onClick={() => setAuthModalTab('login')}
            className={`flex-1 py-3 text-center transition-colors ${
              authModalTab === 'login'
                ? 'border-b-2 border-indigo-600 text-indigo-600 bg-white'
                : 'hover:text-slate-900'
            }`}
          >
            Sign In
          </button>
          <button
            onClick={() => setAuthModalTab('register')}
            className={`flex-1 py-3 text-center transition-colors ${
              authModalTab === 'register'
                ? 'border-b-2 border-indigo-600 text-indigo-600 bg-white'
                : 'hover:text-slate-900'
            }`}
          >
            Register Account
          </button>
          <button
            onClick={() => setAuthModalTab('forgot')}
            className={`flex-1 py-3 text-center transition-colors ${
              authModalTab === 'forgot'
                ? 'border-b-2 border-indigo-600 text-indigo-600 bg-white'
                : 'hover:text-slate-900'
            }`}
          >
            Reset Password
          </button>
        </div>

        {/* Form Content */}
        <form onSubmit={handleSubmit} className="p-6 overflow-y-auto space-y-4 text-xs">
          {successMsg && (
            <div className="p-3 rounded-xl bg-emerald-50 text-emerald-800 border border-emerald-200 flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>{successMsg}</span>
            </div>
          )}

          {/* Role Selection */}
          <div className="space-y-2">
            <label className="font-semibold text-slate-800 flex items-center justify-between">
              <span>Select Your Platform Role:</span>
              <span className="text-[10px] text-indigo-600 font-normal">Role-based Access</span>
            </label>
            <div className="grid grid-cols-2 gap-2">
              {rolesList.map((r) => {
                const isSelected = selectedRole === r.role;
                return (
                  <button
                    key={r.role}
                    type="button"
                    onClick={() => setSelectedRole(r.role)}
                    className={`p-3 rounded-xl border text-left flex flex-col gap-1 transition-all ${
                      isSelected
                        ? 'border-indigo-600 bg-indigo-50/70 text-indigo-950 ring-2 ring-indigo-500/20'
                        : 'border-slate-200 hover:border-slate-300 bg-white text-slate-700'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <div className={`p-1.5 rounded-lg ${isSelected ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-600'}`}>
                        {r.icon}
                      </div>
                      <span className="font-bold text-xs">{r.title}</span>
                    </div>
                    <span className="text-[10px] text-slate-500 line-clamp-2 leading-tight">
                      {r.desc}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {authModalTab === 'register' && (
            <div className="space-y-3 pt-2 border-t border-slate-100">
              <div>
                <label className="block text-slate-700 font-semibold mb-1">Full Name</label>
                <div className="relative">
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your name"
                    className="w-full pl-9 pr-3 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none text-xs"
                  />
                  <User className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                </div>
              </div>

              <div>
                <label className="block text-slate-700 font-semibold mb-1">
                  {selectedRole === 'industry' ? 'Company Name' : 'College / University'}
                </label>
                <input
                  type="text"
                  required
                  value={institution}
                  onChange={(e) => setInstitution(e.target.value)}
                  placeholder="Institution or Organization"
                  className="w-full px-3 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none text-xs"
                />
              </div>
            </div>
          )}

          <div>
            <label className="block text-slate-700 font-semibold mb-1">Email Address</label>
            <div className="relative">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@organization.edu.in"
                className="w-full pl-9 pr-3 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none text-xs"
              />
              <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            </div>
          </div>

          {authModalTab !== 'forgot' && (
            <div>
              <label className="block text-slate-700 font-semibold mb-1">Password</label>
              <div className="relative">
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter secure password"
                  className="w-full pl-9 pr-3 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none text-xs"
                />
                <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
              </div>
            </div>
          )}

          <div className="pt-2">
            <button
              type="submit"
              className="w-full py-2.5 px-4 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-xl shadow-md transition-all flex items-center justify-center gap-2"
            >
              <span>
                {authModalTab === 'login'
                  ? `Sign In as ${selectedRole.toUpperCase()}`
                  : authModalTab === 'register'
                  ? `Create ${selectedRole.toUpperCase()} Account`
                  : 'Send Reset Instructions'}
              </span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="text-center text-[11px] text-slate-500 pt-2">
            <span className="inline-flex items-center gap-1 text-slate-400">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
              Firebase Authentication & Firestore State Ready
            </span>
          </div>
        </form>
      </div>
    </div>
  );
};
