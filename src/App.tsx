import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Navbar } from './components/common/Navbar';
import { Footer } from './components/common/Footer';
import { RoleSwitcherBanner } from './components/common/RoleSwitcherBanner';
import { AIChatAssistant } from './components/common/AIChatAssistant';
import { AuthModal } from './components/auth/AuthModal';

// Views
import { LandingPage } from './components/landing/LandingPage';
import { StudentDashboard } from './components/student/StudentDashboard';
import { SkillAssessment } from './components/student/SkillAssessment';
import { SkillGapAnalysis } from './components/student/SkillGapAnalysis';
import { CareerRoadmap } from './components/student/CareerRoadmap';
import { Marketplace } from './components/student/Marketplace';
import { ApplicationIntelligence } from './components/student/ApplicationIntelligence';
import { ResumeAnalyzer } from './components/student/ResumeAnalyzer';
import { VerifiedPortfolio } from './components/student/VerifiedPortfolio';
import { LearningCenter } from './components/student/LearningCenter';
import { IndustryDashboard } from './components/industry/IndustryDashboard';
import { AcademicianDashboard } from './components/academician/AcademicianDashboard';
import { InstitutionDashboard } from './components/institution/InstitutionDashboard';
import { CollaborationHub } from './components/collaboration/CollaborationHub';

const MainContent: React.FC = () => {
  const { currentView, userRole } = useApp();

  const renderView = () => {
    switch (currentView) {
      case 'landing':
        return <LandingPage />;

      // Student Views
      case 'dashboard':
        return <StudentDashboard />;
      case 'assessment':
        return <SkillAssessment />;
      case 'skill-gap':
        return <SkillGapAnalysis />;
      case 'roadmap':
        return <CareerRoadmap />;
      case 'marketplace':
        return <Marketplace />;
      case 'applications':
        return <ApplicationIntelligence />;
      case 'resume-analyzer':
        return <ResumeAnalyzer />;
      case 'portfolio':
        return <VerifiedPortfolio />;
      case 'learning':
        return <LearningCenter />;

      // Industry / Recruiter Views
      case 'industry-dashboard':
        return <IndustryDashboard />;

      // Academician / Faculty Views
      case 'academician-dashboard':
        return <AcademicianDashboard />;

      // Institution Intelligence Views
      case 'institution-dashboard':
        return <InstitutionDashboard />;

      // Collaboration Hub
      case 'collaboration':
        return <CollaborationHub />;

      default:
        return <LandingPage />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 selection:bg-indigo-500 selection:text-white">
      {/* Top Demo Role Switcher Bar */}
      <RoleSwitcherBanner />

      {/* Primary Navigation Bar */}
      <Navbar />

      {/* Main Content Area */}
      <main className="flex-1">
        {renderView()}
      </main>

      {/* Footer */}
      <Footer />

      {/* Floating AI Copilot Assistant */}
      <AIChatAssistant />

      {/* Authentication & Role Switcher Modal */}
      <AuthModal />
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <MainContent />
    </AppProvider>
  );
}
