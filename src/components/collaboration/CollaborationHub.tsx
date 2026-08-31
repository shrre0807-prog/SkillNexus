import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  Users,
  Building2,
  GraduationCap,
  Sparkles,
  Award,
  FolderGit2,
  Calendar,
  Clock,
  Plus,
  CheckCircle2,
  X,
  Send,
  MessageSquare,
  Globe,
  Briefcase
} from 'lucide-react';

interface CollaborationItem {
  id: string;
  type: 'Live Project' | 'Mentorship' | 'Hackathon' | 'Guest Lecture' | 'Joint Research' | 'Industrial Visit';
  title: string;
  organization: string;
  partnerInstitution: string;
  description: string;
  status: 'Open for Applications' | 'In Progress' | 'Upcoming';
  spotsOrSeats: string;
  deadline: string;
  tags: string[];
}

export const CollaborationHub: React.FC = () => {
  const { userRole, currentUser } = useApp();
  const [selectedType, setSelectedType] = useState<string>('All');
  const [isProposalModalOpen, setIsProposalModalOpen] = useState(false);
  const [proposalSuccess, setProposalSuccess] = useState(false);

  const [collaborations, setCollaborations] = useState<CollaborationItem[]>([
    {
      id: 'collab-1',
      type: 'Live Project',
      title: 'Smart City Real-Time Traffic Telemetry Pipeline',
      organization: 'NexaByte Technologies',
      partnerInstitution: 'National Institute of Engineering & Technology',
      description: 'Industry-guided live capstone for 3rd/4th year students to build streaming ingestion with Apache Kafka and PostgreSQL.',
      status: 'Open for Applications',
      spotsOrSeats: '4 Student Teams (16 Seats)',
      deadline: '10 Sep 2026',
      tags: ['Kafka', 'Python', 'SQL', 'IoT']
    },
    {
      id: 'collab-2',
      type: 'Hackathon',
      title: 'National Generative AI in Healthcare Innovation Sprint',
      organization: 'CloudScale Labs',
      partnerInstitution: 'AICTE / NIET Consortium',
      description: '48-hour national hackathon with ₹3 Lakh prize pool and direct internship interviews for winning teams.',
      status: 'Upcoming',
      spotsOrSeats: '500+ Participants',
      deadline: '20 Sep 2026',
      tags: ['Gemini API', 'Healthcare AI', 'FastAPI', 'React']
    },
    {
      id: 'collab-3',
      type: 'Mentorship',
      title: 'Women in Tech 1-on-1 Engineering Mentorship Circle',
      organization: 'FinTech Secure Systems',
      partnerInstitution: 'Multi-College Chapter',
      description: '12-week structured mentorship pairing women engineering students with Principal Architects and VP of Engineering.',
      status: 'Open for Applications',
      spotsOrSeats: '25 Mentees',
      deadline: '05 Sep 2026',
      tags: ['Career Guidance', 'System Design', 'Mock Interviews']
    },
    {
      id: 'collab-4',
      type: 'Guest Lecture',
      title: 'Architecting Scalable Microservices at 10M DAU Scale',
      organization: 'DataMinds AI Solutions',
      partnerInstitution: 'Dept of Computer Science, NIET',
      description: 'Keynote technical session and interactive Q&A by Chief Technology Officer for faculty and students.',
      status: 'Upcoming',
      spotsOrSeats: 'Auditorium (300 Seats)',
      deadline: '12 Sep 2026',
      tags: ['Microservices', 'Kubernetes', 'Cloud Architecture']
    }
  ]);

  const [newTitle, setNewTitle] = useState('');
  const [newType, setNewType] = useState<CollaborationItem['type']>('Live Project');
  const [newDesc, setNewDesc] = useState('');

  const types = [
    'All',
    'Live Project',
    'Mentorship',
    'Hackathon',
    'Guest Lecture',
    'Joint Research',
    'Industrial Visit'
  ];

  const filtered = collaborations.filter((c) => {
    if (selectedType === 'All') return true;
    return c.type === selectedType;
  });

  const handlePostProposal = (e: React.FormEvent) => {
    e.preventDefault();
    const item: CollaborationItem = {
      id: 'collab-' + Date.now(),
      type: newType,
      title: newTitle,
      organization: currentUser.institutionOrCompany || 'NexaByte Technologies',
      partnerInstitution: 'National Institute of Engineering & Technology',
      description: newDesc,
      status: 'Open for Applications',
      spotsOrSeats: '10 Participants',
      deadline: '30 Sep 2026',
      tags: ['AI', 'Industry Collab', 'Upskilling']
    };

    setCollaborations((prev) => [item, ...prev]);
    setProposalSuccess(true);
    setTimeout(() => {
      setProposalSuccess(false);
      setIsProposalModalOpen(false);
      setNewTitle('');
      setNewDesc('');
    }, 1000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-indigo-900 rounded-3xl p-6 sm:p-8 text-white shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-2 max-w-2xl">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-500/30 text-indigo-200 text-xs font-semibold border border-indigo-400/30">
            <Users className="w-3.5 h-3.5 text-indigo-300" />
            <span>Academia–Industry Collaboration Ecosystem</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
            Academia–Industry Collaboration Hub
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            Bridging academic pedagogy and real-world industrial demands through live corporate capstones, student mentorship, innovation hackathons, and faculty immersion.
          </p>
        </div>

        <button
          onClick={() => setIsProposalModalOpen(true)}
          className="px-5 py-3 rounded-xl bg-indigo-500 hover:bg-indigo-400 text-white font-bold text-xs shadow-md transition-all flex items-center gap-2 shrink-0 self-start md:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Post Collaboration Proposal</span>
        </button>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-1 overflow-x-auto pb-1 scrollbar-none border-b border-slate-200">
        {types.map((t) => (
          <button
            key={t}
            onClick={() => setSelectedType(t)}
            className={`px-4 py-2 text-xs font-semibold rounded-xl whitespace-nowrap transition-all ${
              selectedType === t
                ? 'bg-indigo-600 text-white shadow-xs'
                : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      {/* Collaboration Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {filtered.map((item) => (
          <div
            key={item.id}
            className="bg-white rounded-2xl border border-slate-200 hover:border-indigo-300 hover:shadow-md transition-all p-6 flex flex-col justify-between space-y-4"
          >
            <div className="space-y-3">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="px-2.5 py-0.5 rounded-full bg-indigo-50 text-indigo-700 text-[10px] font-bold uppercase tracking-wider border border-indigo-200">
                    {item.type}
                  </span>
                  <h3 className="text-base font-bold text-slate-900 mt-1 leading-snug">
                    {item.title}
                  </h3>
                  <div className="text-xs text-slate-500 font-medium mt-0.5 flex items-center gap-1.5">
                    <Building2 className="w-3.5 h-3.5 text-indigo-600" />
                    <span>{item.organization}</span>
                    <span>•</span>
                    <span className="text-slate-400">{item.partnerInstitution}</span>
                  </div>
                </div>

                <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-md border border-emerald-200 shrink-0">
                  {item.status}
                </span>
              </div>

              <p className="text-xs text-slate-600 leading-relaxed">{item.description}</p>

              <div className="flex flex-wrap gap-1.5 pt-1">
                {item.tags.map((tag, idx) => (
                  <span
                    key={idx}
                    className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 text-[10px] font-medium"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between pt-3 border-t border-slate-100 text-xs">
              <div className="text-slate-500 text-[11px]">
                Capacity: <strong>{item.spotsOrSeats}</strong> • By {item.deadline}
              </div>

              <button
                onClick={() => alert(`Joined ${item.title}! Confirmation sent to your portal.`)}
                className="px-4 py-2 bg-slate-900 hover:bg-indigo-600 text-white font-semibold text-xs rounded-xl shadow-xs transition-colors"
              >
                Join Initiative
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Post Proposal Modal */}
      {isProposalModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm animate-in fade-in">
          <div className="bg-white w-full max-w-lg rounded-2xl shadow-2xl border border-slate-200 p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-indigo-600" />
                <h3 className="font-bold text-slate-900 text-sm">
                  Post Collaboration Proposal
                </h3>
              </div>
              <button
                onClick={() => setIsProposalModalOpen(false)}
                className="text-slate-400 hover:text-slate-600 p-1"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {proposalSuccess ? (
              <div className="p-6 text-center space-y-2 bg-emerald-50 rounded-xl border border-emerald-200">
                <CheckCircle2 className="w-8 h-8 text-emerald-600 mx-auto" />
                <div className="font-bold text-emerald-950 text-sm">Proposal Published!</div>
                <div className="text-xs text-emerald-700">
                  Institutions and corporate leaders have been notified.
                </div>
              </div>
            ) : (
              <form onSubmit={handlePostProposal} className="space-y-3 text-xs">
                <div>
                  <label className="block font-semibold text-slate-800 mb-1">Proposal Title</label>
                  <input
                    type="text"
                    required
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                    placeholder="e.g. AI-Driven Smart Agriculture Live Capstone"
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none text-xs"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-800 mb-1">Type</label>
                  <select
                    value={newType}
                    onChange={(e) => setNewType(e.target.value as any)}
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl bg-slate-50 outline-none text-xs"
                  >
                    <option value="Live Project">Live Project</option>
                    <option value="Mentorship">Mentorship</option>
                    <option value="Hackathon">Hackathon</option>
                    <option value="Guest Lecture">Guest Lecture</option>
                    <option value="Joint Research">Joint Research</option>
                    <option value="Industrial Visit">Industrial Visit</option>
                  </select>
                </div>

                <div>
                  <label className="block font-semibold text-slate-800 mb-1">
                    Description & Expected Student Outcomes
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={newDesc}
                    onChange={(e) => setNewDesc(e.target.value)}
                    placeholder="Describe the scope, tools used, and deliverables..."
                    className="w-full p-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none text-xs"
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl shadow-md transition-all flex items-center justify-center gap-1.5"
                  >
                    <Send className="w-4 h-4" />
                    <span>Publish Collaboration Proposal</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
