export type UserRole = 'student' | 'industry' | 'academician' | 'institution';

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar: string;
  headline?: string;
  institutionOrCompany?: string;
  location?: string;
  verified?: boolean;
}

export interface SkillItem {
  id: string;
  name: string;
  category: 'Technical' | 'Soft Skills' | 'Domain' | 'Tools';
  proficiency: number; // 0 - 100
  verified: boolean;
  verifiedDate?: string;
  endorsementsCount?: number;
}

export interface SkillGapItem {
  skill: string;
  currentLevel: number;
  requiredLevel: number;
  priority: 'High' | 'Medium' | 'Low';
  gapDescription: string;
  recommendedCourseId?: string;
  recommendedCourseTitle?: string;
}

export interface TargetRoleProfile {
  id: string;
  title: string;
  description: string;
  averageSalary: string;
  demandGrowth: string;
  requiredSkills: { name: string; requiredLevel: number; category: string }[];
}

export interface RoadmapStep {
  id: string;
  title: string;
  skill: string;
  status: 'completed' | 'in_progress' | 'upcoming';
  priority: 'High' | 'Medium' | 'Low';
  estimatedWeeks: string;
  resources: { name: string; type: 'Course' | 'Project' | 'Docs' | 'Certification'; duration: string; url?: string }[];
  keyOutcomes: string[];
}

export interface CareerRoadmap {
  targetRoleId: string;
  targetRoleTitle: string;
  overallProgress: number; // percentage
  steps: RoadmapStep[];
}

export interface TrustScoreBreakdown {
  score: number; // 0 - 100
  status: 'Verified' | 'Needs Review' | 'High Risk';
  factors: {
    companyVerification: boolean;
    recruiterVerification: boolean;
    clearDescription: boolean;
    transparentStipend: boolean;
    companyInformation: boolean;
    applicationTransparency: boolean;
  };
  explanation: string;
}

export interface ExplainableMatch {
  overallScore: number; // percentage, e.g., 87
  skillsWeight: number; // e.g. 45/50
  educationWeight: number; // e.g. 15/15
  interestWeight: number; // e.g. 13/15
  eligibilityWeight: number; // e.g. 10/10
  locationWeight: number; // e.g. 4/10
  matchedSkills: string[];
  missingSkills: string[];
  eligibilityStatus: 'Eligible' | 'Partially Eligible' | 'Ineligible';
  reasoning: string;
}

export interface Opportunity {
  id: string;
  title: string;
  company: string;
  companyLogo: string;
  companyDescription: string;
  companyWebsite: string;
  companyLocation: string;
  type: 'internship' | 'job' | 'training' | 'project' | 'mentorship';
  category: string;
  location: string;
  workMode: 'Remote' | 'Hybrid' | 'Onsite';
  stipendOrSalary: string;
  duration: string;
  experienceLevel: 'Entry Level / Fresher' | '0-1 Years' | '1-3 Years';
  requiredSkills: string[];
  openings: number;
  postedDate: string;
  deadline: string;
  aboutRole: string;
  responsibilities: string[];
  eligibility: string[];
  learningOutcomes: string[];
  trustScore: TrustScoreBreakdown;
  applicantCount: number;
  featured?: boolean;
}

export type ApplicationStatus =
  | 'applied'
  | 'viewed'
  | 'shortlisted'
  | 'assessment'
  | 'interview'
  | 'selected'
  | 'rejected';

export interface ApplicationTimelineEvent {
  step: ApplicationStatus;
  label: string;
  date?: string;
  completed: boolean;
  current: boolean;
  note?: string;
}

export interface JobApplication {
  id: string;
  opportunityId: string;
  opportunity: Opportunity;
  studentId: string;
  studentName: string;
  appliedDate: string;
  lastUpdated: string;
  status: ApplicationStatus;
  expectedResponseDays: string;
  timeline: ApplicationTimelineEvent[];
  coverNote?: string;
  matchScore: number;
}

export interface AssessmentQuestion {
  id: number;
  category: 'Technical' | 'Aptitude' | 'Soft Skills';
  topic: string;
  question: string;
  codeSnippet?: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

export interface AssessmentResult {
  completedAt: string;
  overallScore: number;
  technicalScore: number;
  aptitudeScore: number;
  softSkillsScore: number;
  skillBreakdown: { [skillName: string]: number };
  answers: { [questionId: number]: number };
}

export interface StudentProfile {
  id: string;
  name: string;
  email: string;
  phone: string;
  avatar: string;
  institution: string;
  degree: string;
  branch: string;
  graduationYear: number;
  cgpa: number;
  profileCompletion: number;
  careerReadiness: number;
  readinessBreakdown: {
    technicalSkills: number;
    softSkills: number;
    industryAlignment: number;
    experience: number;
  };
  skills: SkillItem[];
  targetRole: string;
  about: string;
  githubUrl?: string;
  linkedinUrl?: string;
  portfolioUrl?: string;
  projects: {
    id: string;
    title: string;
    description: string;
    technologies: string[];
    liveDemoUrl?: string;
    githubUrl?: string;
    metricsOutcome?: string;
  }[];
  certifications: {
    id: string;
    title: string;
    issuer: string;
    issueDate: string;
    credentialId: string;
    verified: boolean;
  }[];
  internships: {
    id: string;
    role: string;
    company: string;
    duration: string;
    description: string;
    verified: boolean;
  }[];
  achievements: string[];
}

export interface LearningCourse {
  id: string;
  title: string;
  provider: string;
  skill: string;
  duration: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  industryDemand: 'Very High' | 'High' | 'Growing';
  rating: number;
  enrolledCount: number;
  thumbnail: string;
  tags: string[];
  url?: string;
}

export interface CollaborationOpportunity {
  id: string;
  title: string;
  type: 'Mentorship' | 'Live Project' | 'Workshop' | 'Guest Lecture' | 'Hackathon / Innovation' | 'Research' | 'Consultancy' | 'Industrial Visit';
  hostedBy: string;
  hostType: 'Industry' | 'Institution' | 'Faculty';
  location: string;
  duration: string;
  compensation?: string;
  description: string;
  targetAudience: string;
  skillsInvolved: string[];
  slotsAvailable: number;
  deadline: string;
  status: 'Open' | 'In Review' | 'Filled';
}

export interface InstitutionalAnalytics {
  totalStudents: number;
  internshipParticipationRate: number; // e.g. 68%
  placementReadyRate: number; // e.g. 61%
  studentsNeedingUpskillingRate: number; // e.g. 39%
  totalPlacements: number;
  totalOffers: number;
  averagePackageLPA: number;
  highestPackageLPA: number;
  topRecruiters: { name: string; hires: number; avgLPA: number }[];
  skillProficiencyCohort: { skill: string; studentAverage: number; industryBenchmark: number; gap: number }[];
  industryDemandTrends: { skill: string; demandIndex: number; trend: 'up' | 'stable' | 'down'; growthRate: string }[];
  departmentReadiness: { department: string; totalStudents: number; readyRate: number; avgScore: number }[];
}

export interface AppNotification {
  id: string;
  title: string;
  message: string;
  type: 'opportunity' | 'application' | 'assessment' | 'roadmap' | 'message';
  timestamp: string;
  read: boolean;
  actionUrl?: string;
}
