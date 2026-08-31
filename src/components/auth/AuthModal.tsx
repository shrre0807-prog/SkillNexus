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
  Copy,
  Check,
  Zap,
  LogIn
} from 'lucide-react';

interface DemoAccount {
  id: string;
  role: UserRole;
  roleTitle: string;
  name: string;
  userId: string;
  email: string;
  password: string;
  institutionOrCompany: string;
  badge: string;
  badgeColor: string;
  description: string;
  icon: React.ReactNode;
}

export const AuthModal: React.FC = () => {
  const {
    isAuthModalOpen,
    setIsAuthModalOpen,
    authModalTab,
    setAuthModalTab,
    setUserRole,
    setCurrentView,
    updateStudentProfile
  } = useApp();

  const [selectedRole, setSelectedRole] = useState<UserRole>('student');
  const [userIdOrEmail, setUserIdOrEmail] = useState('student.rahul@skillnexus.edu');
  const [password, setPassword] = useState('demo@student123');
  const [name, setName] = useState('Rahul Kumar');
  const [institution, setInstitution] = useState('National Institute of Engineering & Technology, Bengaluru');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [successMsg, setSuccessMsg] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Pre-configured Demo Accounts for testing and grading
  const demoAccounts: DemoAccount[] = [
    {
      id: 'demo-student',
      role: 'student',
      roleTitle: 'Student (Engineering)',
      name: 'Rahul Kumar',
      userId: 'student.rahul@skillnexus.edu',
      email: 'student.rahul@skillnexus.edu',
      password: 'demo@student123',
      institutionOrCompany: 'National Institute of Engineering & Technology, Bengaluru',
      badge: '7th Sem B.Tech CSE (CGPA 8.4)',
      badgeColor: 'bg-indigo-50 text-indigo-700 border-indigo-200',
      description: 'Explore diagnostic tests, AI skill gaps, career roadmaps & internships.',
      icon: <GraduationCap className="w-4 h-4 text-indigo-600" />
    },
    {
      id: 'demo-industry',
      role: 'industry',
      roleTitle: 'Industry / Recruiter',
      name: 'Priya Sharma',
      userId: 'recruiter.priya@techcorp.in',
      email: 'recruiter.priya@techcorp.in',
      password: 'demo@industry123',
      institutionOrCompany: 'NexusAI Labs & CloudTech Solutions',
      badge: 'Senior Talent Partner',
      badgeColor: 'bg-emerald-50 text-emerald-700 border-emerald-200',
      description: 'Post AI-verified internships, evaluate matches & manage candidate pipeline.',
      icon: <Building2 className="w-4 h-4 text-emerald-600" />
    },
    {
      id: 'demo-faculty',
      role: 'academician',
      roleTitle: 'Academician / Faculty',
      name: 'Dr. Sunita Deshmukh',
      userId: 'faculty.sunita@niet.edu.in',
      email: 'faculty.sunita@niet.edu.in',
      password: 'demo@faculty123',
      institutionOrCompany: 'NIET Bengaluru - Dept of CSE',
      badge: 'Professor & HOD',
      badgeColor: 'bg-amber-50 text-amber-700 border-amber-200',
      description: 'Discover FDPs, joint research grants, consultancy & syllabus alignment.',
      icon: <BookOpen className="w-4 h-4 text-amber-600" />
    },
    {
      id: 'demo-admin',
      role: 'institution',
      roleTitle: 'Institutional Admin',
      name: 'Dr. R. K. Verma',
      userId: 'admin.verma@niet.edu.in',
      email: 'admin.verma@niet.edu.in',
      password: 'demo@admin123',
      institutionOrCompany: 'NIET Bengaluru',
      badge: 'Dean of Placements & NAAC Coordinator',
      badgeColor: 'bg-purple-50 text-purple-700 border-purple-200',
      description: 'Track student readiness, institutional metrics & NAAC accreditation data.',
      icon: <School className="w-4 h-4 text-purple-600" />
    },
    {
      id: 'demo-user',
      role: 'student',
      roleTitle: 'Normal / General User',
      name: 'Alex Morgan',
      userId: 'user@skillnexus.com',
      email: 'user@skillnexus.com',
      password: 'demo@user123',
      institutionOrCompany: 'Open Learning Candidate',
      badge: 'General Candidate',
      badgeColor: 'bg-sky-50 text-sky-700 border-sky-200',
      description: 'Standard single-user access with full career pathway features.',
      icon: <User className="w-4 h-4 text-sky-600" />
    }
  ];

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

  // 1-Click Fill Demo Credentials
  const handleQuickFillDemo = (demo: DemoAccount) => {
    setSelectedRole(demo.role);
    setUserIdOrEmail(demo.userId);
    setPassword(demo.password);
    setName(demo.name);
    setInstitution(demo.institutionOrCompany);
  };

  // 1-Click Instant Login as Demo Account
  const handleInstantDemoLogin = (demo: DemoAccount) => {
    handleQuickFillDemo(demo);
    setUserRole(demo.role);
    updateStudentProfile({
      name: demo.name,
      email: demo.email,
      institution: demo.institutionOrCompany
    });

    setSuccessMsg(`Welcome back, ${demo.name}! Authenticated as ${demo.roleTitle}.`);
    setTimeout(() => {
      setSuccessMsg('');
      setIsAuthModalOpen(false);
      if (demo.role === 'student') setCurrentView('dashboard');
      else if (demo.role === 'industry') setCurrentView('industry-dashboard');
      else if (demo.role === 'academician') setCurrentView('academician-dashboard');
      else setCurrentView('institution-dashboard');
    }, 700);
  };

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setUserRole(selectedRole);

    if (name) {
      updateStudentProfile({
        name,
        email: userIdOrEmail.includes('@') ? userIdOrEmail : `${userIdOrEmail}@skillnexus.edu`,
        institution
      });
    }

    setSuccessMsg(`Authentication successful! Welcome to SkillNexus.`);
    setTimeout(() => {
      setSuccessMsg('');
      setIsAuthModalOpen(false);
      if (selectedRole === 'student') setCurrentView('dashboard');
      else if (selectedRole === 'industry') setCurrentView('industry-dashboard');
      else if (selectedRole === 'academician') setCurrentView('academician-dashboard');
      else setCurrentView('institution-dashboard');
    }, 700);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/65 backdrop-blur-sm animate-in fade-in">
      <div className="bg-white w-full max-w-xl rounded-2xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[92vh]">
        {/* Header */}
        <div className="px-6 py-4 bg-gradient-to-r from-slate-900 via-indigo-950 to-indigo-900 text-white flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-indigo-500/30 flex items-center justify-center text-indigo-300 border border-indigo-400/20">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <div className="font-bold text-base flex items-center gap-2">
                <span>SkillNexus Access Portal</span>
                <span className="text-[10px] uppercase font-semibold px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                  Demo Ready
                </span>
              </div>
              <div className="text-xs text-indigo-200">
                Log in with your credentials or explore using pre-built demo accounts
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

        {/* Form & Demo Container */}
        <div className="p-6 overflow-y-auto space-y-4 text-xs">
          {successMsg && (
            <div className="p-3 rounded-xl bg-emerald-50 text-emerald-800 border border-emerald-200 flex items-center gap-2 animate-in fade-in">
              <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
              <span className="font-medium">{successMsg}</span>
            </div>
          )}

          {/* 1-Click Demo Accounts Quick Selector */}
          <div className="p-3.5 rounded-xl bg-gradient-to-br from-indigo-50/80 via-slate-50 to-purple-50/50 border border-indigo-100 space-y-2.5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5 font-bold text-slate-800 text-xs">
                <Zap className="w-3.5 h-3.5 text-amber-500 fill-amber-400" />
                <span>1-Click Demo Logins & Test Credentials</span>
              </div>
              <span className="text-[10px] text-slate-500">Instant login or fill</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {demoAccounts.map((demo) => {
                const isSelected = userIdOrEmail === demo.userId;
                return (
                  <div
                    key={demo.id}
                    className={`p-2.5 rounded-xl border transition-all text-left flex flex-col justify-between gap-1.5 bg-white ${
                      isSelected
                        ? 'border-indigo-500 ring-2 ring-indigo-500/20 shadow-sm'
                        : 'border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-1">
                      <div className="flex items-center gap-1.5">
                        <div className="p-1 rounded-md bg-slate-100 shrink-0">
                          {demo.icon}
                        </div>
                        <div>
                          <div className="font-bold text-slate-900 text-xs leading-tight">
                            {demo.name}
                          </div>
                          <div className="text-[10px] text-slate-500 font-medium">
                            {demo.roleTitle}
                          </div>
                        </div>
                      </div>
                      <span className={`text-[9px] font-semibold px-1.5 py-0.5 rounded border shrink-0 ${demo.badgeColor}`}>
                        {demo.role.toUpperCase()}
                      </span>
                    </div>

                    <div className="bg-slate-50 p-1.5 rounded-lg border border-slate-100 text-[10px] space-y-0.5 font-mono">
                      <div className="flex items-center justify-between text-slate-600">
                        <span className="text-slate-400 font-sans">ID:</span>
                        <span className="truncate max-w-[150px] font-semibold text-slate-700">{demo.userId}</span>
                      </div>
                      <div className="flex items-center justify-between text-slate-600">
                        <span className="text-slate-400 font-sans">PW:</span>
                        <span className="font-semibold text-indigo-700">{demo.password}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 pt-0.5">
                      <button
                        type="button"
                        onClick={() => handleQuickFillDemo(demo)}
                        className="flex-1 py-1 px-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-[10px] transition-colors text-center"
                        title="Fill fields without submitting"
                      >
                        Quick Fill
                      </button>
                      <button
                        type="button"
                        onClick={() => handleInstantDemoLogin(demo)}
                        className="flex-1 py-1 px-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-[10px] transition-colors flex items-center justify-center gap-1 shadow-sm"
                        title="Directly login with this profile"
                      >
                        <span>Login</span>
                        <ArrowRight className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4 pt-1">
            {/* Platform Role Selector */}
            <div className="space-y-2">
              <label className="font-semibold text-slate-800 flex items-center justify-between">
                <span>Account Role:</span>
                <span className="text-[10px] text-indigo-600 font-normal">Select view perspective</span>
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
                      placeholder="e.g. Rahul Kumar or Priya Sharma"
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
                    placeholder="Institution or Corporate entity"
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none text-xs"
                  />
                </div>
              </div>
            )}

            {/* User ID / Email Input */}
            <div>
              <label className="block text-slate-700 font-semibold mb-1 flex items-center justify-between">
                <span>User ID or Email Address</span>
                <span className="text-[10px] text-slate-400 font-normal">e.g. user@skillnexus.com</span>
              </label>
              <div className="relative">
                <input
                  type="text"
                  required
                  value={userIdOrEmail}
                  onChange={(e) => setUserIdOrEmail(e.target.value)}
                  placeholder="Enter User ID or email"
                  className="w-full pl-9 pr-8 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none text-xs bg-slate-50/50 focus:bg-white transition-colors"
                />
                <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                {userIdOrEmail && (
                  <button
                    type="button"
                    onClick={() => handleCopy(userIdOrEmail, 'user-id')}
                    className="absolute right-2.5 top-2.5 text-slate-400 hover:text-slate-600"
                    title="Copy user ID"
                  >
                    {copiedId === 'user-id' ? (
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                  </button>
                )}
              </div>
            </div>

            {/* Password Input */}
            {authModalTab !== 'forgot' && (
              <div>
                <label className="block text-slate-700 font-semibold mb-1 flex items-center justify-between">
                  <span>Password</span>
                  <button
                    type="button"
                    onClick={() => setAuthModalTab('forgot')}
                    className="text-[10px] text-indigo-600 hover:underline font-normal"
                  >
                    Forgot password?
                  </button>
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter password (e.g. demo@student123)"
                    className="w-full pl-9 pr-16 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none text-xs bg-slate-50/50 focus:bg-white transition-colors font-mono"
                  />
                  <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                  <div className="absolute right-2.5 top-2.5 flex items-center gap-1.5">
                    {password && (
                      <button
                        type="button"
                        onClick={() => handleCopy(password, 'pw')}
                        className="text-slate-400 hover:text-slate-600"
                        title="Copy password"
                      >
                        {copiedId === 'pw' ? (
                          <Check className="w-3.5 h-3.5 text-emerald-600" />
                        ) : (
                          <Copy className="w-3.5 h-3.5" />
                        )}
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="text-slate-400 hover:text-slate-600 p-0.5"
                      title={showPassword ? 'Hide password' : 'Show password'}
                    >
                      {showPassword ? (
                        <EyeOff className="w-3.5 h-3.5" />
                      ) : (
                        <Eye className="w-3.5 h-3.5" />
                      )}
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Remember Me & Security */}
            {authModalTab === 'login' && (
              <div className="flex items-center justify-between text-[11px] text-slate-600">
                <label className="flex items-center gap-2 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="rounded border-slate-300 text-indigo-600 focus:ring-indigo-500 w-3.5 h-3.5"
                  />
                  <span>Remember my credentials</span>
                </label>
                <span className="text-slate-400">SSL Encrypted</span>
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

            {/* Bottom Help Notice */}
            <div className="text-center text-[11px] text-slate-500 pt-1 flex items-center justify-center gap-2">
              <span className="inline-flex items-center gap-1 text-slate-400">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
                Demo Credentials: Use any preset demo account or standard User ID / Password
              </span>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

