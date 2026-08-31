import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  UserRole,
  UserProfile,
  StudentProfile,
  Opportunity,
  JobApplication,
  AppNotification,
  AssessmentResult,
  CareerRoadmap,
  TargetRoleProfile
} from '../types';
import {
  INITIAL_STUDENT_PROFILE,
  MOCK_OPPORTUNITIES,
  MOCK_APPLICATIONS,
  TARGET_ROLES
} from '../data/mockData';
import confetti from 'canvas-confetti';

interface AppContextType {
  userRole: UserRole;
  setUserRole: (role: UserRole) => void;
  currentUser: UserProfile;
  studentProfile: StudentProfile;
  updateStudentProfile: (updater: Partial<StudentProfile> | ((prev: StudentProfile) => StudentProfile)) => void;
  currentView: string;
  setCurrentView: (view: string) => void;
  selectedOpportunityId: string | null;
  setSelectedOpportunityId: (id: string | null) => void;
  opportunities: Opportunity[];
  addOpportunity: (opp: Opportunity) => void;
  applications: JobApplication[];
  applyToOpportunity: (opportunityId: string, coverNote?: string) => boolean;
  savedOpportunityIds: string[];
  toggleSaveOpportunity: (id: string) => void;
  notifications: AppNotification[];
  markNotificationAsRead: (id: string) => void;
  clearNotifications: () => void;
  assessmentResult: AssessmentResult | null;
  saveAssessmentResult: (result: AssessmentResult) => void;
  activeTargetRole: TargetRoleProfile;
  setActiveTargetRoleId: (roleId: string) => void;
  careerRoadmap: CareerRoadmap;
  toggleRoadmapStep: (stepId: string) => void;
  isAuthenticated: boolean;
  setIsAuthenticated: (auth: boolean) => void;
  loginUser: (profileData?: Partial<StudentProfile>, role?: UserRole) => void;
  logoutUser: () => void;
  isAuthModalOpen: boolean;
  setIsAuthModalOpen: (open: boolean) => void;
  authModalTab: 'login' | 'register' | 'forgot';
  setAuthModalTab: (tab: 'login' | 'register' | 'forgot') => void;
  isAiChatOpen: boolean;
  setIsAiChatOpen: (open: boolean) => void;
  globalSearchQuery: string;
  setGlobalSearchQuery: (query: string) => void;
  triggerHackathonDemo: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [userRole, setUserRole] = useState<UserRole>('student');
  const [currentView, setCurrentView] = useState<string>('home');
  const [selectedOpportunityId, setSelectedOpportunityId] = useState<string | null>(null);
  const [studentProfile, setStudentProfile] = useState<StudentProfile>(INITIAL_STUDENT_PROFILE);
  const [opportunities, setOpportunities] = useState<Opportunity[]>(MOCK_OPPORTUNITIES);
  const [applications, setApplications] = useState<JobApplication[]>(MOCK_APPLICATIONS);
  const [savedOpportunityIds, setSavedOpportunityIds] = useState<string[]>(['opp-1', 'opp-3']);
  const [activeTargetRoleId, setActiveTargetRoleId] = useState<string>('data-analyst');
  const [assessmentResult, setAssessmentResult] = useState<AssessmentResult | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(true);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState<boolean>(false);
  const [authModalTab, setAuthModalTab] = useState<'login' | 'register' | 'forgot'>('login');
  const [isAiChatOpen, setIsAiChatOpen] = useState<boolean>(false);
  const [globalSearchQuery, setGlobalSearchQuery] = useState<string>('');

  const [notifications, setNotifications] = useState<AppNotification[]>([
    {
      id: 'n1',
      title: 'New 87% Match Opportunity!',
      message: 'NexaByte Technologies posted Data Analytics & BI Intern in Bengaluru matching your verified Python & SQL skills.',
      type: 'opportunity',
      timestamp: '10m ago',
      read: false,
      actionUrl: 'marketplace'
    },
    {
      id: 'n2',
      title: 'Application Shortlisted',
      message: 'CloudScale Labs shortlisted your profile for Junior Software Engineer. Technical round scheduled.',
      type: 'application',
      timestamp: '2h ago',
      read: false,
      actionUrl: 'applications'
    },
    {
      id: 'n3',
      title: 'Skill Assessment Reminder',
      message: 'Complete the verified Power BI quiz to boost your Data Analyst career readiness from 78% to 86%.',
      type: 'assessment',
      timestamp: '1d ago',
      read: true,
      actionUrl: 'assessment'
    }
  ]);

  const activeTargetRole = TARGET_ROLES.find((r) => r.id === activeTargetRoleId) || TARGET_ROLES[0];

  const [careerRoadmap, setCareerRoadmap] = useState<CareerRoadmap>({
    targetRoleId: 'data-analyst',
    targetRoleTitle: 'Data Analyst',
    overallProgress: 62,
    steps: [
      {
        id: 'step-1',
        title: 'Excel & Data Manipulation Fundamentals',
        skill: 'Excel',
        status: 'completed',
        priority: 'Medium',
        estimatedWeeks: '1-2 Weeks',
        resources: [
          { name: 'Advanced VLOOKUP, INDEX-MATCH & Pivot Tables', type: 'Course', duration: '6 hrs' },
          { name: 'Financial Model Sandbox', type: 'Project', duration: '4 hrs' }
        ],
        keyOutcomes: ['Pivot Tables & Charts', 'Nested logic formulas', 'Data cleaning shortcuts']
      },
      {
        id: 'step-2',
        title: 'Relational Database & SQL Fundamentals',
        skill: 'SQL',
        status: 'completed',
        priority: 'High',
        estimatedWeeks: '2-3 Weeks',
        resources: [
          { name: 'PostgreSQL Mastery from Scratch', type: 'Course', duration: '10 hrs' },
          { name: 'SkillNexus Verified SQL Assessment', type: 'Certification', duration: '45 mins' }
        ],
        keyOutcomes: ['Multi-table JOINs', 'Aggregate functions', 'Relational database schema design']
      },
      {
        id: 'step-3',
        title: 'Advanced SQL & Query Optimization',
        skill: 'Advanced SQL',
        status: 'in_progress',
        priority: 'High',
        estimatedWeeks: '2 Weeks',
        resources: [
          { name: 'Window Functions & CTE Deep Dive', type: 'Course', duration: '8 hrs' },
          { name: 'E-commerce Telemetry Query Optimization', type: 'Project', duration: '6 hrs' }
        ],
        keyOutcomes: ['ROW_NUMBER / RANK / DENSE_RANK', 'Common Table Expressions', 'B-Tree Index tuning']
      },
      {
        id: 'step-4',
        title: 'Power BI & Interactive Business Intelligence',
        skill: 'Power BI',
        status: 'upcoming',
        priority: 'High',
        estimatedWeeks: '3 Weeks',
        resources: [
          { name: 'Microsoft Power BI Complete DAX Guide', type: 'Course', duration: '14 hrs' },
          { name: 'Executive Sales Performance Dashboard', type: 'Project', duration: '8 hrs' }
        ],
        keyOutcomes: ['DAX calculated measures', 'Interactive drill-down reports', 'Power BI Service publishing']
      },
      {
        id: 'step-5',
        title: 'Exploratory Data Visualization & Storytelling',
        skill: 'Data Visualization',
        status: 'upcoming',
        priority: 'Medium',
        estimatedWeeks: '2 Weeks',
        resources: [
          { name: 'Seaborn & Plotly Interactive Charts', type: 'Course', duration: '6 hrs' },
          { name: 'Executive Presentation Playbook', type: 'Docs', duration: '3 hrs' }
        ],
        keyOutcomes: ['Data storytelling for leadership', 'Heatmaps and distribution curves']
      },
      {
        id: 'step-6',
        title: 'Real-World Capstone Data Pipeline Project',
        skill: 'Capstone Project',
        status: 'upcoming',
        priority: 'High',
        estimatedWeeks: '3 Weeks',
        resources: [
          { name: 'End-to-End Retail Intelligence Capstone', type: 'Project', duration: '15 hrs' }
        ],
        keyOutcomes: ['Automated ETL scripts', 'Live interactive web dashboard', 'Published GitHub case study']
      },
      {
        id: 'step-7',
        title: 'Targeted Internship Application & Technical Interview',
        skill: 'Placement Readiness',
        status: 'upcoming',
        priority: 'High',
        estimatedWeeks: '2 Weeks',
        resources: [
          { name: 'SkillNexus AI Match Opportunities (85%+ Match)', type: 'Certification', duration: 'Live' },
          { name: 'Data Analyst Mock Technical Assessment', type: 'Project', duration: '2 hrs' }
        ],
        keyOutcomes: ['Verified Digital Portfolio', '3+ Corporate Interview Shortlists']
      }
    ]
  });

  const currentUser: UserProfile = {
    id: studentProfile.id,
    name: userRole === 'student' ? studentProfile.name : userRole === 'industry' ? 'Vikram Malhotra (HR Director, NexaByte)' : userRole === 'academician' ? 'Dr. Sunita Deshmukh (Prof & HOD, NIET)' : 'Dr. R. K. Verma (Dean Academics & Placements, NIET)',
    email: userRole === 'student' ? studentProfile.email : userRole === 'industry' ? 'vikram.m@nexabyte.tech' : userRole === 'academician' ? 'dr.sunita@niet.edu.in' : 'dean.placements@niet.edu.in',
    role: userRole,
    avatar: userRole === 'student' ? studentProfile.avatar : userRole === 'industry' ? 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80' : userRole === 'academician' ? 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80' : 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&auto=format&fit=crop&q=80',
    institutionOrCompany: userRole === 'student' || userRole === 'academician' || userRole === 'institution' ? 'National Institute of Engineering & Technology, Bengaluru' : 'NexaByte Technologies',
    location: 'Bengaluru, Karnataka',
    verified: true
  };

  const updateStudentProfile = (
    updater: Partial<StudentProfile> | ((prev: StudentProfile) => StudentProfile)
  ) => {
    setStudentProfile((prev) => {
      if (typeof updater === 'function') {
        return updater(prev);
      }
      return { ...prev, ...updater };
    });
  };

  const addOpportunity = (newOpp: Opportunity) => {
    setOpportunities((prev) => [newOpp, ...prev]);
    // Add notification
    setNotifications((prev) => [
      {
        id: 'n-' + Date.now(),
        title: 'New Opportunity Created',
        message: `Successfully posted ${newOpp.title} with AI Trust Score ${newOpp.trustScore.score}/100.`,
        type: 'opportunity',
        timestamp: 'Just now',
        read: false
      },
      ...prev
    ]);
  };

  const applyToOpportunity = (opportunityId: string, coverNote?: string): boolean => {
    const opp = opportunities.find((o) => o.id === opportunityId);
    if (!opp) return false;

    // Check if already applied
    if (applications.some((a) => a.opportunityId === opportunityId)) {
      return false;
    }

    const newApp: JobApplication = {
      id: 'app-' + Date.now(),
      opportunityId,
      opportunity: opp,
      studentId: studentProfile.id,
      studentName: studentProfile.name,
      appliedDate: 'Today',
      lastUpdated: 'Today',
      status: 'applied',
      expectedResponseDays: '3-5 business days',
      matchScore: 87,
      timeline: [
        {
          step: 'applied',
          label: 'Application Submitted',
          date: 'Today',
          completed: true,
          current: true,
          note: 'Verified digital skill portfolio attached.'
        },
        { step: 'viewed', label: 'Employer Profile Review', completed: false, current: false },
        { step: 'shortlisted', label: 'Shortlist Screening', completed: false, current: false },
        { step: 'assessment', label: 'Technical Assessment', completed: false, current: false },
        { step: 'interview', label: 'Interview Round', completed: false, current: false },
        { step: 'selected', label: 'Offer & Onboarding', completed: false, current: false }
      ],
      coverNote
    };

    setApplications((prev) => [newApp, ...prev]);

    // Add notification
    setNotifications((prev) => [
      {
        id: 'n-' + Date.now(),
        title: 'Application Sent Successfully! 🎉',
        message: `Your verified profile was submitted to ${opp.company} for ${opp.title}. Track progress in Application Intelligence.`,
        type: 'application',
        timestamp: 'Just now',
        read: false,
        actionUrl: 'applications'
      },
      ...prev
    ]);

    // Trigger celebration confetti!
    try {
      confetti({
        particleCount: 60,
        spread: 70,
        origin: { y: 0.6 }
      });
    } catch (e) {
      // ignore
    }

    return true;
  };

  const toggleSaveOpportunity = (id: string) => {
    setSavedOpportunityIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const markNotificationAsRead = (id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  };

  const clearNotifications = () => {
    setNotifications([]);
  };

  const saveAssessmentResult = (result: AssessmentResult) => {
    setAssessmentResult(result);

    // Update student skills from assessment
    setStudentProfile((prev) => {
      const updatedSkills = [...prev.skills];
      Object.entries(result.skillBreakdown).forEach(([skillName, score]) => {
        const existingIdx = updatedSkills.findIndex(
          (s) => s.name.toLowerCase() === skillName.toLowerCase()
        );
        if (existingIdx >= 0) {
          updatedSkills[existingIdx] = {
            ...updatedSkills[existingIdx],
            proficiency: Math.round(score),
            verified: true,
            verifiedDate: 'Aug 2026'
          };
        } else {
          updatedSkills.push({
            id: 's-' + Date.now() + Math.random(),
            name: skillName,
            category: 'Technical',
            proficiency: Math.round(score),
            verified: true,
            verifiedDate: 'Aug 2026',
            endorsementsCount: 5
          });
        }
      });

      // Recalculate career readiness
      const newReadiness = Math.min(
        95,
        Math.round(result.overallScore * 0.5 + prev.careerReadiness * 0.5)
      );

      return {
        ...prev,
        careerReadiness: newReadiness,
        skills: updatedSkills,
        readinessBreakdown: {
          ...prev.readinessBreakdown,
          technicalSkills: Math.round(result.technicalScore),
          softSkills: Math.round(result.softSkillsScore)
        }
      };
    });

    // Add notification
    setNotifications((prev) => [
      {
        id: 'n-' + Date.now(),
        title: 'Skill Assessment Verified! 🏆',
        message: `Your verified assessment score of ${result.overallScore}% has updated your Skill Profile and increased your Career Readiness to ${Math.round(result.overallScore * 0.5 + 78 * 0.5)}%!`,
        type: 'assessment',
        timestamp: 'Just now',
        read: false,
        actionUrl: 'skill-gap'
      },
      ...prev
    ]);

    try {
      confetti({
        particleCount: 100,
        spread: 90,
        origin: { y: 0.5 }
      });
    } catch {}
  };

  const toggleRoadmapStep = (stepId: string) => {
    setCareerRoadmap((prev) => {
      const newSteps = prev.steps.map((step) => {
        if (step.id === stepId) {
          const nextStatus =
            step.status === 'completed'
              ? 'in_progress'
              : step.status === 'in_progress'
              ? 'completed'
              : 'in_progress';
          return { ...step, status: nextStatus };
        }
        return step;
      });

      const completedCount = newSteps.filter((s) => s.status === 'completed').length;
      const overallProgress = Math.round((completedCount / newSteps.length) * 100);

      return {
        ...prev,
        steps: newSteps,
        overallProgress
      };
    });
  };

  // Hackathon demo shortcut to walk judges through the primary flow
  const triggerHackathonDemo = () => {
    setIsAuthenticated(true);
    setCurrentView('assessment');
    setIsAiChatOpen(false);
  };

  const loginUser = (profileData?: Partial<StudentProfile>, role?: UserRole) => {
    setIsAuthenticated(true);
    if (role) setUserRole(role);
    if (profileData) {
      updateStudentProfile(profileData);
    }
  };

  const logoutUser = () => {
    setIsAuthenticated(false);
    setCurrentView('landing');
  };

  return (
    <AppContext.Provider
      value={{
        userRole,
        setUserRole,
        currentUser,
        studentProfile,
        updateStudentProfile,
        currentView,
        setCurrentView,
        selectedOpportunityId,
        setSelectedOpportunityId,
        opportunities,
        addOpportunity,
        applications,
        applyToOpportunity,
        savedOpportunityIds,
        toggleSaveOpportunity,
        notifications,
        markNotificationAsRead,
        clearNotifications,
        assessmentResult,
        saveAssessmentResult,
        activeTargetRole,
        setActiveTargetRoleId,
        careerRoadmap,
        toggleRoadmapStep,
        isAuthenticated,
        setIsAuthenticated,
        loginUser,
        logoutUser,
        isAuthModalOpen,
        setIsAuthModalOpen,
        authModalTab,
        setAuthModalTab,
        isAiChatOpen,
        setIsAiChatOpen,
        globalSearchQuery,
        setGlobalSearchQuery,
        triggerHackathonDemo
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
