import React, { useState, useRef, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import {
  Compass,
  Briefcase,
  GraduationCap,
  Sparkles,
  BarChart2,
  Users,
  Search,
  Bell,
  CheckCircle2,
  ChevronDown,
  Layers,
  FileText,
  MapPin,
  Building2,
  LogOut,
  User,
  ShieldCheck,
  LogIn,
  Key
} from 'lucide-react';

export const Navbar: React.FC = () => {
  const {
    currentView,
    setCurrentView,
    userRole,
    setUserRole,
    currentUser,
    isAuthenticated,
    logoutUser,
    notifications,
    markNotificationAsRead,
    clearNotifications,
    setIsAuthModalOpen,
    setAuthModalTab,
    setGlobalSearchQuery
  } = useApp();

  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const notifRef = useRef<HTMLDivElement>(null);
  const userMenuRef = useRef<HTMLDivElement>(null);

  const unreadCount = notifications.filter((n) => !n.read).length;

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (notifRef.current && !notifRef.current.contains(event.target as Node)) {
        setIsNotificationsOpen(false);
      }
      if (userMenuRef.current && !userMenuRef.current.contains(event.target as Node)) {
        setIsUserMenuOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'marketplace', label: 'Explore Opportunities' },
    { id: 'skill-gap', label: 'Skill Analysis' },
    { id: 'roadmap', label: 'Career Roadmap' },
    { id: 'assessment', label: 'Skill Assessment' },
    { id: 'learning', label: 'Learning' },
    { id: 'collaboration', label: 'Collaboration Hub' }
  ];

  return (
    <header className="sticky top-[33px] z-30 bg-white/95 backdrop-blur-md border-b border-slate-200 transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-8">
            <button
              onClick={() => setCurrentView('home')}
              className="flex items-center gap-2.5 group text-left focus:outline-none"
            >
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 to-blue-500 flex items-center justify-center text-white shadow-md shadow-indigo-200 group-hover:scale-105 transition-transform">
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="font-extrabold text-xl tracking-tight bg-gradient-to-r from-slate-900 via-indigo-950 to-indigo-700 bg-clip-text text-transparent">
                    SkillNexus
                  </span>
                  <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-indigo-50 text-indigo-700 border border-indigo-100 uppercase tracking-wider">
                    AI
                  </span>
                </div>
                <div className="text-[10px] font-medium text-slate-500 hidden sm:block">
                  Bridge Your Skills to Your Career
                </div>
              </div>
            </button>

            {/* Desktop Navigation Links */}
            <nav className="hidden lg:flex items-center gap-1 text-sm font-medium text-slate-600">
              {navLinks.map((link) => {
                const isActive = currentView === link.id;
                return (
                  <button
                    key={link.id}
                    onClick={() => setCurrentView(link.id)}
                    className={`px-3 py-1.5 rounded-lg transition-all ${
                      isActive
                        ? 'text-indigo-600 bg-indigo-50 font-semibold'
                        : 'hover:text-slate-900 hover:bg-slate-50'
                    }`}
                  >
                    {link.label}
                  </button>
                );
              })}
            </nav>
          </div>

          {/* Right Header Actions */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Quick search input */}
            <div className="relative hidden md:block">
              <input
                type="text"
                placeholder="Search skills, roles, companies..."
                onChange={(e) => {
                  setGlobalSearchQuery(e.target.value);
                  if (currentView !== 'marketplace' && e.target.value.trim().length > 1) {
                    setCurrentView('marketplace');
                  }
                }}
                className="w-48 lg:w-60 pl-8 pr-3 py-1.5 text-xs bg-slate-100 hover:bg-slate-100/80 focus:bg-white focus:ring-2 focus:ring-indigo-500 rounded-lg border border-transparent focus:border-indigo-300 transition-all outline-none"
              />
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2.5 pointer-events-none" />
            </div>

            {/* Authenticated Controls vs Unauthenticated Auth Actions */}
            {isAuthenticated ? (
              <>
                {/* My Dashboard portal badge */}
                <button
                  onClick={() => {
                    if (userRole === 'student') setCurrentView('dashboard');
                    else if (userRole === 'industry') setCurrentView('industry-dashboard');
                    else if (userRole === 'academician') setCurrentView('academician-dashboard');
                    else setCurrentView('institution-dashboard');
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg bg-indigo-50 text-indigo-700 hover:bg-indigo-100 border border-indigo-200 transition-colors"
                >
                  <BarChart2 className="w-3.5 h-3.5 text-indigo-600" />
                  <span>
                    {userRole === 'student'
                      ? 'Student Portal'
                      : userRole === 'industry'
                      ? 'Recruiter Portal'
                      : userRole === 'academician'
                      ? 'Faculty Portal'
                      : 'Institution Portal'}
                  </span>
                </button>

                {/* Notification Center Bell */}
                <div className="relative" ref={notifRef}>
                  <button
                    type="button"
                    onClick={() => setIsNotificationsOpen(!isNotificationsOpen)}
                    className="relative p-2 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors"
                    title="Notifications"
                  >
                    <Bell className="w-4 h-4" />
                    {unreadCount > 0 && (
                      <span className="absolute top-1 right-1 w-2 h-2 bg-indigo-600 rounded-full ring-2 ring-white"></span>
                    )}
                  </button>

                  {isNotificationsOpen && (
                    <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-white rounded-xl shadow-2xl border border-slate-200 p-4 z-50 text-xs animate-in fade-in">
                      <div className="flex items-center justify-between border-b border-slate-100 pb-2 mb-2">
                        <div className="font-bold text-slate-900 text-sm flex items-center gap-2">
                          <span>Notifications</span>
                          {unreadCount > 0 && (
                            <span className="px-1.5 py-0.5 rounded-full bg-indigo-100 text-indigo-700 font-bold text-[10px]">
                              {unreadCount} New
                            </span>
                          )}
                        </div>
                        {notifications.length > 0 && (
                          <button
                            onClick={clearNotifications}
                            className="text-slate-400 hover:text-indigo-600 text-[11px]"
                          >
                            Clear all
                          </button>
                        )}
                      </div>

                      <div className="max-h-72 overflow-y-auto divide-y divide-slate-100">
                        {notifications.length === 0 ? (
                          <div className="py-8 text-center text-slate-400">
                            <CheckCircle2 className="w-8 h-8 mx-auto mb-2 text-slate-300" />
                            You're all caught up!
                          </div>
                        ) : (
                          notifications.map((notif) => (
                            <div
                              key={notif.id}
                              onClick={() => {
                                markNotificationAsRead(notif.id);
                                if (notif.actionUrl) {
                                  setCurrentView(notif.actionUrl);
                                  setIsNotificationsOpen(false);
                                }
                              }}
                              className={`py-2.5 px-1 hover:bg-slate-50 cursor-pointer transition-colors ${
                                !notif.read ? 'bg-indigo-50/40 font-medium' : ''
                              }`}
                            >
                              <div className="flex items-center justify-between text-[11px] text-slate-500 mb-0.5">
                                <span className="font-semibold text-slate-800">{notif.title}</span>
                                <span className="text-[10px]">{notif.timestamp}</span>
                              </div>
                              <p className="text-slate-600 text-[11px] leading-relaxed">
                                {notif.message}
                              </p>
                            </div>
                          ))
                        )}
                      </div>
                    </div>
                  )}
                </div>

                {/* User Profile Avatar & Menu */}
                <div className="relative" ref={userMenuRef}>
                  <button
                    type="button"
                    onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                    className="flex items-center gap-2 p-1 pl-1.5 pr-2 rounded-full hover:bg-slate-100 border border-slate-200 transition-all text-left"
                  >
                    <img
                      src={currentUser.avatar}
                      alt={currentUser.name}
                      className="w-7 h-7 rounded-full object-cover ring-1 ring-indigo-500/20"
                    />
                    <span className="hidden sm:inline font-semibold text-xs text-slate-800 max-w-[100px] truncate">
                      {currentUser.name.split(' ')[0]}
                    </span>
                    <ChevronDown className="w-3 h-3 text-slate-400" />
                  </button>

                  {isUserMenuOpen && (
                    <div className="absolute right-0 mt-2 w-64 bg-white rounded-xl shadow-2xl border border-slate-200 p-2 z-50 text-xs animate-in fade-in">
                      <div className="p-3 border-b border-slate-100 mb-1 bg-slate-50 rounded-lg">
                        <div className="font-bold text-slate-900">{currentUser.name}</div>
                        <div className="text-[11px] text-slate-500 truncate">{currentUser.email}</div>
                        <div className="mt-1 inline-flex items-center gap-1 text-[10px] font-semibold text-indigo-700 bg-indigo-100/60 px-2 py-0.5 rounded">
                          <ShieldCheck className="w-3 h-3 text-indigo-600" />
                          {currentUser.role.toUpperCase()}
                        </div>
                      </div>

                      <button
                        onClick={() => {
                          setCurrentView('dashboard');
                          setIsUserMenuOpen(false);
                        }}
                        className="w-full text-left px-3 py-2 rounded-lg hover:bg-slate-100 flex items-center gap-2 text-slate-700"
                      >
                        <BarChart2 className="w-3.5 h-3.5 text-indigo-600" />
                        Student Dashboard
                      </button>

                      <button
                        onClick={() => {
                          setCurrentView('portfolio');
                          setIsUserMenuOpen(false);
                        }}
                        className="w-full text-left px-3 py-2 rounded-lg hover:bg-slate-100 flex items-center gap-2 text-slate-700"
                      >
                        <User className="w-3.5 h-3.5 text-indigo-600" />
                        Verified Digital Portfolio
                      </button>

                      <button
                        onClick={() => {
                          setCurrentView('applications');
                          setIsUserMenuOpen(false);
                        }}
                        className="w-full text-left px-3 py-2 rounded-lg hover:bg-slate-100 flex items-center gap-2 text-slate-700"
                      >
                        <FileText className="w-3.5 h-3.5 text-indigo-600" />
                        Application Intelligence
                      </button>

                      <button
                        onClick={() => {
                          setCurrentView('resume-analyzer');
                          setIsUserMenuOpen(false);
                        }}
                        className="w-full text-left px-3 py-2 rounded-lg hover:bg-slate-100 flex items-center gap-2 text-slate-700"
                      >
                        <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
                        Resume AI Analyzer
                      </button>

                      <div className="border-t border-slate-100 my-1 pt-1 space-y-0.5">
                        <button
                          onClick={() => {
                            setIsAuthModalOpen(true);
                            setAuthModalTab('login');
                            setIsUserMenuOpen(false);
                          }}
                          className="w-full text-left px-3 py-2 rounded-lg hover:bg-slate-100 flex items-center gap-2 text-slate-600"
                        >
                          <LogIn className="w-3.5 h-3.5 text-indigo-600" />
                          Switch Account / Login
                        </button>
                        <button
                          onClick={() => {
                            logoutUser();
                            setIsUserMenuOpen(false);
                          }}
                          className="w-full text-left px-3 py-2 rounded-lg hover:bg-rose-50 flex items-center gap-2 text-rose-600"
                        >
                          <LogOut className="w-3.5 h-3.5 text-rose-500" />
                          Sign Out
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </>
            ) : (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setAuthModalTab('login');
                    setIsAuthModalOpen(true);
                  }}
                  className="px-3.5 py-1.5 text-xs font-semibold text-slate-700 hover:text-indigo-600 hover:bg-slate-100 rounded-lg transition-colors flex items-center gap-1.5 border border-transparent hover:border-slate-200"
                >
                  <LogIn className="w-3.5 h-3.5" />
                  <span>Log In</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setAuthModalTab('register');
                    setIsAuthModalOpen(true);
                  }}
                  className="px-3.5 py-1.5 text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 rounded-lg shadow-sm transition-all flex items-center gap-1.5"
                >
                  <User className="w-3.5 h-3.5" />
                  <span>Sign Up</span>
                </button>
              </div>
            )}

            {/* Mobile menu toggle */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 text-slate-600 hover:text-slate-900 rounded-lg hover:bg-slate-100"
            >
              <Layers className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-white border-t border-slate-200 px-4 py-3 space-y-1 shadow-lg">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => {
                setCurrentView(link.id);
                setIsMobileMenuOpen(false);
              }}
              className={`w-full text-left px-3 py-2 rounded-lg text-sm font-medium ${
                currentView === link.id
                  ? 'bg-indigo-50 text-indigo-600 font-semibold'
                  : 'text-slate-700 hover:bg-slate-50'
              }`}
            >
              {link.label}
            </button>
          ))}
          <div className="pt-2 border-t border-slate-100 flex flex-col gap-1">
            <button
              onClick={() => {
                setCurrentView('resume-analyzer');
                setIsMobileMenuOpen(false);
              }}
              className="w-full text-left px-3 py-2 rounded-lg text-sm text-slate-700 hover:bg-slate-50 font-medium"
            >
              Resume AI Analyzer
            </button>
            <button
              onClick={() => {
                setCurrentView('portfolio');
                setIsMobileMenuOpen(false);
              }}
              className="w-full text-left px-3 py-2 rounded-lg text-sm text-slate-700 hover:bg-slate-50 font-medium"
            >
              Verified Portfolio
            </button>

            {/* Mobile Auth Actions */}
            <div className="pt-2 border-t border-slate-100 flex items-center gap-2">
              {isAuthenticated ? (
                <button
                  onClick={() => {
                    logoutUser();
                    setIsMobileMenuOpen(false);
                  }}
                  className="w-full py-2 px-3 text-center text-xs font-semibold text-rose-600 bg-rose-50 hover:bg-rose-100 rounded-lg flex items-center justify-center gap-1.5"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span>Sign Out</span>
                </button>
              ) : (
                <>
                  <button
                    onClick={() => {
                      setAuthModalTab('login');
                      setIsAuthModalOpen(true);
                      setIsMobileMenuOpen(false);
                    }}
                    className="flex-1 py-2 px-3 text-center text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg flex items-center justify-center gap-1.5"
                  >
                    <LogIn className="w-3.5 h-3.5" />
                    <span>Log In</span>
                  </button>
                  <button
                    onClick={() => {
                      setAuthModalTab('register');
                      setIsAuthModalOpen(true);
                      setIsMobileMenuOpen(false);
                    }}
                    className="flex-1 py-2 px-3 text-center text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg flex items-center justify-center gap-1.5"
                  >
                    <User className="w-3.5 h-3.5" />
                    <span>Sign Up</span>
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
