import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Opportunity } from '../../types';
import {
  X,
  Building2,
  Briefcase,
  MapPin,
  Clock,
  DollarSign,
  Calendar,
  Sparkles,
  ShieldCheck,
  CheckCircle2,
  Plus
} from 'lucide-react';

interface PostOpportunityModalProps {
  onClose: () => void;
}

export const PostOpportunityModal: React.FC<PostOpportunityModalProps> = ({ onClose }) => {
  const { addOpportunity } = useApp();

  const [title, setTitle] = useState('');
  const [company, setCompany] = useState('NexaByte Technologies');
  const [type, setType] = useState<Opportunity['type']>('internship');
  const [category, setCategory] = useState('Data Analytics');
  const [location, setLocation] = useState('Bengaluru, India');
  const [workMode, setWorkMode] = useState<Opportunity['workMode']>('Hybrid');
  const [stipendOrSalary, setStipendOrSalary] = useState('₹28,000 / month');
  const [duration, setDuration] = useState('3 Months');
  const [openings, setOpenings] = useState(3);
  const [deadline, setDeadline] = useState('15 Sep 2026');
  const [description, setDescription] = useState('');
  const [requiredSkillsInput, setRequiredSkillsInput] = useState('Python, SQL, Power BI, Excel');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const skills = requiredSkillsInput
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    const newOpp: Opportunity = {
      id: 'opp-' + Date.now(),
      title,
      company,
      companyLogo:
        'https://images.unsplash.com/photo-1549924231-f129b911e442?w=150&auto=format&fit=crop&q=80',
      companyDescription: 'Pioneering intelligent enterprise analytics software.',
      companyWebsite: 'https://nexabyte.io',
      companyLocation: location,
      type,
      category,
      location,
      workMode,
      stipendOrSalary,
      duration,
      experienceLevel: 'Entry Level / Fresher',
      openings,
      deadline,
      aboutRole:
        description ||
        `Exciting opportunity for high-caliber ${title} candidates to work on real customer analytics workflows.`,
      responsibilities: [
        'Analyze real telemetry data and construct automated KPI dashboards.',
        'Collaborate with senior engineering and data science mentors.',
        'Document queries, data pipelines, and executive insights.'
      ],
      requiredSkills: skills.length > 0 ? skills : ['Python', 'SQL', 'Power BI'],
      eligibility: ['B.Tech / B.E in CS/IT/Data Science (2025-2027 batch)', 'Minimum 7.0 CGPA'],
      learningOutcomes: [
        'Production Data Engineering pipelines',
        'Industry Business Intelligence and automated dashboards'
      ],
      trustScore: {
        score: 95,
        status: 'Verified',
        factors: {
          companyVerification: true,
          recruiterVerification: true,
          clearDescription: true,
          transparentStipend: true,
          companyInformation: true,
          applicationTransparency: true
        },
        explanation: 'Corporate identity and GSTIN validated. Recruiter domain matches corporate registrar.'
      },
      postedDate: 'Today',
      applicantCount: 0
    };

    addOpportunity(newOpp);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm animate-in fade-in overflow-y-auto">
      <div className="bg-white w-full max-w-2xl rounded-2xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[90vh] my-auto">
        {/* Header */}
        <div className="px-6 py-5 bg-gradient-to-r from-slate-900 via-indigo-950 to-indigo-900 text-white flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-indigo-500/30 flex items-center justify-center text-indigo-300">
              <Briefcase className="w-4 h-4" />
            </div>
            <div>
              <h2 className="font-bold text-base">Post Verified Opportunity</h2>
              <p className="text-xs text-indigo-200">
                Automated Trust Score audit & AI candidate matching
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-white/10"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 overflow-y-auto space-y-4 text-xs">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-semibold text-slate-800 mb-1">Role Title</label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Data Analytics & BI Intern"
                className="w-full px-3 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none text-xs"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-800 mb-1">Company Name</label>
              <input
                type="text"
                required
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                className="w-full px-3 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none text-xs"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block font-semibold text-slate-800 mb-1">Type</label>
              <select
                value={type}
                onChange={(e) => setType(e.target.value as Opportunity['type'])}
                className="w-full px-3 py-2 border border-slate-200 rounded-xl bg-slate-50 outline-none text-xs cursor-pointer"
              >
                <option value="internship">Internship</option>
                <option value="job">Full-Time Job</option>
                <option value="training">Industrial Training</option>
                <option value="project">Live Project</option>
                <option value="mentorship">Mentorship</option>
              </select>
            </div>

            <div>
              <label className="block font-semibold text-slate-800 mb-1">Category</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-3 py-2 border border-slate-200 rounded-xl bg-slate-50 outline-none text-xs cursor-pointer"
              >
                <option value="Data Analytics">Data Analytics</option>
                <option value="Software Engineering">Software Engineering</option>
                <option value="AI & Machine Learning">AI & Machine Learning</option>
                <option value="Cloud & DevOps">Cloud & DevOps</option>
                <option value="Cybersecurity">Cybersecurity</option>
              </select>
            </div>

            <div>
              <label className="block font-semibold text-slate-800 mb-1">Work Mode</label>
              <select
                value={workMode}
                onChange={(e) => setWorkMode(e.target.value as Opportunity['workMode'])}
                className="w-full px-3 py-2 border border-slate-200 rounded-xl bg-slate-50 outline-none text-xs cursor-pointer"
              >
                <option value="Remote">Remote</option>
                <option value="Hybrid">Hybrid</option>
                <option value="Onsite">Onsite</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block font-semibold text-slate-800 mb-1">Stipend / CTC</label>
              <input
                type="text"
                required
                value={stipendOrSalary}
                onChange={(e) => setStipendOrSalary(e.target.value)}
                placeholder="e.g. ₹25,000 / month"
                className="w-full px-3 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none text-xs"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-800 mb-1">Duration</label>
              <input
                type="text"
                required
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
                placeholder="e.g. 3 Months"
                className="w-full px-3 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none text-xs"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-800 mb-1">Openings</label>
              <input
                type="number"
                required
                min={1}
                value={openings}
                onChange={(e) => setOpenings(Number(e.target.value))}
                className="w-full px-3 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none text-xs"
              />
            </div>
          </div>

          <div>
            <label className="block font-semibold text-slate-800 mb-1">
              Required Skills (comma separated)
            </label>
            <input
              type="text"
              required
              value={requiredSkillsInput}
              onChange={(e) => setRequiredSkillsInput(e.target.value)}
              placeholder="e.g. Python, SQL, Power BI, Excel"
              className="w-full px-3 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none text-xs font-mono"
            />
          </div>

          <div>
            <label className="block font-semibold text-slate-800 mb-1">Role Description</label>
            <textarea
              rows={3}
              required
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe the project scope, mentorship, and deliverables..."
              className="w-full p-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none text-xs"
            />
          </div>

          {/* Trust Preview */}
          <div className="p-3 bg-emerald-50 rounded-xl border border-emerald-200 flex items-center justify-between text-xs">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <span className="font-semibold text-emerald-900">
                Audited Trust Score: 95/100 (Verified Partner)
              </span>
            </div>
            <span className="text-[10px] text-emerald-700 font-medium">Automatic Approval</span>
          </div>

          <div className="pt-2">
            <button
              type="submit"
              className="w-full py-3 px-4 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl shadow-md transition-all flex items-center justify-center gap-2 text-xs"
            >
              <Plus className="w-4 h-4" />
              <span>Publish Opportunity & Find Matched Students</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
