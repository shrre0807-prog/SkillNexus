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
  User,
  Eye,
  EyeOff,
  Key,
  LogIn
} from 'lucide-react';

export const AuthModal: React.FC = () => {
  const {
    isAuthModalOpen,
    setIsAuthModalOpen,
    authModalTab,
    setAuthModalTab,
    setUserRole,
    setCurrentView,
    updateStudentProfile,
    setIsAuthenticated
  } = useApp();

  const [selectedRole, setSelectedRole] = useState<UserRole>('student');
  const [userIdOrEmail, setUserIdOrEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [institution, setInstitution] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [successMsg, setSuccessMsg] = useState('');

  if (!isAuthModalOpen) return null;

  const rolesList: { role: UserRole; title: string; desc: string; icon: React.ReactNode }[] = [
    {
      role: 'student',
      title: 'Student',
      desc: 'Assess skills, discover opportunities & build verified portfolio',
      icon: <GraduationCap className="w-4 h-4" />
    },
    {
      role: 'industry',
      title: 'Industry / Recruiter',
      desc: 'Find suitable candidates & collaborate with institutions',
      icon: <Building2 className="w-4 h-4" />
    },
    {
      role: 'academician',
      title: 'Academician / Faculty',
      desc: 'Discover FDPs, industrial training, research & consultancy',
      icon: <BookOpen className="w-4 h-4" />
    },
    {
      role: 'institution',
      title: 'Educational Institution',
      desc: 'Monitor student skills, internship participation & placement readiness',
      icon: <School className="w-4 h-4" />
    }
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsAuthenticated(true);
    setUserRole(selectedRole);

    if (name || userIdOrEmail) {
      updateStudentProfile({
        name: name || (userIdOrEmail ? userIdOrEmail.split('@')[0] : 'User'),
        email: userIdOrEmail.includes('@') ? userIdOrEmail : `${userIdOrEmail || 'user'}@skillnexus.edu`,
        institution: institution || (selectedRole === 'industry' ? 'Tech Partner Organization' : 'National Institute of Engineering & Technology')
      });
    }

    setSuccessMsg(
      authModalTab === 'register'
        ? 'Account registered successfully! Redirecting...'
        : authModalTab === 'forgot'
        ? 'Password reset link sent to your email address.'
        : 'Sign in successful! Welcome back.'
    );

    setTimeout(() => {
      setSuccessMsg('');
      setIsAuthModalOpen(false);
      if (selectedRole === 'student') setCurrentView('dashboard');
      else if (selectedRole === 'industry') setCurrentView('industry-dashboard');
      else if (selectedRole === 'academician') setCurrentView('academician-dashboard');
      else setCurrentView('institution-dashboard');
    }, 600);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/65 backdrop-blur-sm animate-in fade-in">
      <div className="bg-white w-full max-w-lg rounded-2xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[92vh]">
        {/* Header */}
        <div className="px-6 py-4 bg-gradient-to-r from-slate-900 via-indigo-950 to-indigo-900 text-white flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-indigo-500/30 flex items-center justify-center text-indigo-300 border border-indigo-400/20">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <div className="font-bold text-base">SkillNexus Portal</div>
              <div className="text-xs text-indigo-200">
                {authModalTab === 'login'
                  ? 'Sign in to access your customized dashboard & tools'
                  : authModalTab === 'register'
                  ? 'Create your account to get started'
                  : 'Reset your account password'}
              </div>
            </div>
          </div>
          <button
            onClick={() => setIsAuthModalOpen(false)}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
            title="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Controls */}
        <div className="flex border-b border-slate-200 text-xs font-semibold text-slate-600 bg-slate-50">
          <button
            onClick={() => setAuthModalTab('login')}
            className={`flex-1 py-3 text-center transition-colors flex items-center justify-center gap-1.5 ${
              authModalTab === 'login'
                ? 'border-b-2 border-indigo-600 text-indigo-600 bg-white font-bold'
                : 'hover:text-slate-900'
            }`}
          >
            <LogIn className="w-3.5 h-3.5" />
            <span>Sign In</span>
          </button>
          <button
            onClick={() => setAuthModalTab('register')}
            className={`flex-1 py-3 text-center transition-colors flex items-center justify-center gap-1.5 ${
              authModalTab === 'register'
                ? 'border-b-2 border-indigo-600 text-indigo-600 bg-white font-bold'
                : 'hover:text-slate-900'
            }`}
          >
            <User className="w-3.5 h-3.5" />
            <span>Register New</span>
          </button>
          <button
            onClick={() => setAuthModalTab('forgot')}
            className={`flex-1 py-3 text-center transition-colors flex items-center justify-center gap-1.5 ${
              authModalTab === 'forgot'
                ? 'border-b-2 border-indigo-600 text-indigo-600 bg-white font-bold'
                : 'hover:text-slate-900'
            }`}
          >
            <Key className="w-3.5 h-3.5" />
            <span>Reset Password</span>
          </button>
        </div>

        {/* Form Container */}
        <div className="p-6 overflow-y-auto space-y-4 text-xs">
          {successMsg && (
            <div className="p-3 rounded-xl bg-emerald-50 text-emerald-800 border border-emerald-200 flex items-center gap-2 animate-in fade-in">
              <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
              <span className="font-medium">{successMsg}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Platform Role Selector */}
            <div className="space-y-1.5">
              <label className="font-semibold text-slate-800 flex items-center justify-between">
                <span>Select Account Role:</span>
                <span className="text-[10px] text-indigo-600 font-normal">Role-based access</span>
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {rolesList.map((r) => {
                  const isSelected = selectedRole === r.role;
                  return (
                    <button
                      key={r.role}
                      type="button"
                      onClick={() => setSelectedRole(r.role)}
                      className={`p-2.5 rounded-xl border text-center flex flex-col items-center gap-1 transition-all ${
                        isSelected
                          ? 'border-indigo-600 bg-indigo-50/80 text-indigo-950 ring-2 ring-indigo-500/20 font-bold'
                          : 'border-slate-200 hover:border-slate-300 bg-white text-slate-700'
                      }`}
                    >
                      <div className={`p-1.5 rounded-lg ${isSelected ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-600'}`}>
                        {r.icon}
                      </div>
                      <span className="text-[11px] leading-tight">{r.title}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Registration specific fields */}
            {authModalTab === 'register' && (
              <div className="space-y-3 pt-2 border-t border-slate-100 animate-in fade-in">
                <div>
                  <label className="block text-slate-700 font-semibold mb-1">Full Name</label>
                  <div className="relative">
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Jane Doe"
                      className="w-full pl-9 pr-3 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none text-xs"
                    />
                    <User className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                  </div>
                </div>

                <div>
                  <label className="block text-slate-700 font-semibold mb-1">
                    {selectedRole === 'industry' ? 'Company / Organization' : 'College / University'}
                  </label>
                  <input
                    type="text"
                    required
                    value={institution}
                    onChange={(e) => setInstitution(e.target.value)}
                    placeholder={selectedRole === 'industry' ? 'e.g. Acme Corp' : 'e.g. National Institute of Tech'}
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none text-xs"
                  />
                </div>
              </div>
            )}

            {/* User ID / Email Input */}
            <div>
              <label className="block text-slate-700 font-semibold mb-1">
                {authModalTab === 'register' ? 'Email Address' : 'User ID or Email'}
              </label>
              <div className="relative">
                <input
                  type={authModalTab === 'register' ? 'email' : 'text'}
                  required
                  value={userIdOrEmail}
                  onChange={(e) => setUserIdOrEmail(e.target.value)}
                  placeholder={authModalTab === 'register' ? 'name@example.com' : 'Enter your User ID or email'}
                  className="w-full pl-9 pr-3 py-2.5 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none text-xs bg-white transition-colors"
                />
                <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
              </div>
            </div>

            {/* Password Input */}
            {authModalTab !== 'forgot' && (
              <div>
                <label className="block text-slate-700 font-semibold mb-1 flex items-center justify-between">
                  <span>Password</span>
                  {authModalTab === 'login' && (
                    <button
                      type="button"
                      onClick={() => setAuthModalTab('forgot')}
                      className="text-[10px] text-indigo-600 hover:underline font-normal"
                    >
                      Forgot password?
                    </button>
                  )}
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    className="w-full pl-9 pr-10 py-2.5 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none text-xs bg-white transition-colors"
                  />
                  <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-3 text-slate-400 hover:text-slate-600"
                    title={showPassword ? 'Hide password' : 'Show password'}
                  >
                    {showPassword ? (
                      <EyeOff className="w-4 h-4" />
                    ) : (
                      <Eye className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>
            )}

            {/* Remember Me & Security */}
            {authModalTab === 'login' && (
              <div className="flex items-center justify-between text-[11px] text-slate-600 pt-0.5">
                <label className="flex items-center gap-2 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="rounded border-slate-300 text-indigo-600 focus:ring-indigo-500 w-3.5 h-3.5"
                  />
                  <span>Remember me</span>
                </label>
                <span className="text-slate-400 flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-slate-400" />
                  Secure Sign-In
                </span>
              </div>
            )}

            {/* Action Submit Button */}
            <div className="pt-2">
              <button
                type="submit"
                className="w-full py-2.5 px-4 bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 text-white font-semibold rounded-xl shadow-md transition-all flex items-center justify-center gap-2 text-xs"
              >
                <LogIn className="w-4 h-4" />
                <span>
                  {authModalTab === 'login'
                    ? `Sign In as ${selectedRole.toUpperCase()}`
                    : authModalTab === 'register'
                    ? `Create ${selectedRole.toUpperCase()} Account`
                    : 'Send Password Reset Link'}
                </span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            {/* Toggle switch between login and register */}
            <div className="text-center text-[11px] text-slate-500 pt-2 border-t border-slate-100">
              {authModalTab === 'login' ? (
                <span>
                  Don't have an account?{' '}
                  <button
                    type="button"
                    onClick={() => setAuthModalTab('register')}
                    className="text-indigo-600 hover:underline font-semibold"
                  >
                    Register here
                  </button>
                </span>
              ) : (
                <span>
                  Already have an account?{' '}
                  <button
                    type="button"
                    onClick={() => setAuthModalTab('login')}
                    className="text-indigo-600 hover:underline font-semibold"
                  >
                    Sign In
                  </button>
                </span>
              )}
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};


