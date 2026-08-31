import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  Award,
  ShieldCheck,
  CheckCircle2,
  FolderGit2,
  ExternalLink,
  Share2,
  Copy,
  Check,
  QrCode,
  Sparkles,
  GraduationCap,
  Briefcase,
  Globe,
  Mail,
  MapPin,
  Calendar,
  X
} from 'lucide-react';

export const VerifiedPortfolio: React.FC = () => {
  const { studentProfile, setCurrentView } = useApp();
  const [isShareModalOpen, setIsShareModalOpen] = useState(false);
  const [isCopied, setIsCopied] = useState(false);

  const portfolioUrl = `https://skillnexus.ai/portfolio/${studentProfile.id}`;

  const handleCopyLink = () => {
    navigator.clipboard.writeText(portfolioUrl);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Header Banner */}
      <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-xs relative overflow-hidden space-y-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-start gap-4">
            <img
              src={studentProfile.avatar}
              alt={studentProfile.name}
              className="w-20 h-20 rounded-2xl object-cover ring-4 ring-indigo-50 border-2 border-white shadow-md"
            />
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <h1 className="text-2xl font-extrabold text-slate-900">
                  {studentProfile.name}
                </h1>
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold border border-emerald-200">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                  Verified Candidate
                </span>
              </div>
              <p className="text-xs text-slate-600 font-medium">
                {studentProfile.degree} • {studentProfile.branch} ({studentProfile.year})
              </p>
              <p className="text-xs text-slate-500 flex items-center gap-2">
                <span>{studentProfile.institution}</span>
                <span>•</span>
                <span className="font-bold text-indigo-600">CGPA: {studentProfile.cgpa}</span>
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 self-start">
            <button
              onClick={() => setIsShareModalOpen(true)}
              className="px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-md transition-all flex items-center gap-1.5"
            >
              <Share2 className="w-3.5 h-3.5" />
              <span>Share Verified Portfolio</span>
            </button>
          </div>
        </div>

        {/* Bio */}
        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-4">
          {studentProfile.bio}
        </p>
      </div>

      {/* Verified Skills Section */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
            <Award className="w-5 h-5 text-indigo-600" />
            <span>Verified Skills & Competencies</span>
          </h2>
          <button
            onClick={() => setCurrentView('assessment')}
            className="text-xs text-indigo-600 font-semibold hover:underline"
          >
            Take Skill Assessment →
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
          {studentProfile.skills.map((skill) => (
            <div
              key={skill.id}
              className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80 space-y-2"
            >
              <div className="flex items-center justify-between">
                <span className="font-bold text-slate-800 text-xs">{skill.name}</span>
                {skill.verified ? (
                  <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                    <CheckCircle2 className="w-3 h-3" />
                    Verified
                  </span>
                ) : (
                  <span className="text-[10px] text-slate-400 font-medium">Self-declared</span>
                )}
              </div>

              <div className="w-full bg-slate-200 rounded-full h-1.5 overflow-hidden">
                <div
                  className="bg-indigo-600 h-1.5 rounded-full"
                  style={{ width: `${skill.proficiency}%` }}
                />
              </div>

              <div className="flex items-center justify-between text-[10px] text-slate-500">
                <span>Proficiency: {skill.proficiency}%</span>
                <span>{skill.endorsementsCount} Faculty Endorsements</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Projects Showcase */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4">
        <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
          <FolderGit2 className="w-5 h-5 text-indigo-600" />
          <span>Real-World Projects & Capstones</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {studentProfile.projects.map((proj) => (
            <div
              key={proj.id}
              className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex flex-col justify-between space-y-3"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <h3 className="font-bold text-slate-900 text-xs">{proj.title}</h3>
                  {proj.verified && (
                    <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
                      ✓ Faculty Verified
                    </span>
                  )}
                </div>
                <p className="text-[11px] text-slate-600 leading-relaxed">
                  {proj.description}
                </p>

                <div className="flex flex-wrap gap-1">
                  {proj.skillsUsed.map((s, idx) => (
                    <span
                      key={idx}
                      className="px-2 py-0.5 rounded bg-white border border-slate-200 text-[10px] text-slate-700 font-medium"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-3 pt-2 border-t border-slate-200 text-[11px]">
                {proj.githubUrl && (
                  <a
                    href={proj.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="text-indigo-600 hover:text-indigo-800 font-semibold flex items-center gap-1"
                  >
                    <FolderGit2 className="w-3.5 h-3.5" />
                    <span>View GitHub Repo</span>
                  </a>
                )}
                {proj.liveUrl && (
                  <a
                    href={proj.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="text-indigo-600 hover:text-indigo-800 font-semibold flex items-center gap-1"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span>Live Demo</span>
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Certifications & Academic Awards */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4">
        <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
          <Award className="w-5 h-5 text-indigo-600" />
          <span>Certifications & Verified Credentials</span>
        </h2>

        <div className="space-y-3">
          {studentProfile.certifications.map((cert) => (
            <div
              key={cert.id}
              className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between"
            >
              <div>
                <h4 className="font-bold text-slate-900 text-xs">{cert.name}</h4>
                <div className="text-[11px] text-slate-500">
                  {cert.issuer} • Issued {cert.issueDate}
                </div>
              </div>
              <span className="text-[10px] font-mono text-indigo-600 bg-indigo-50 px-2.5 py-1 rounded-md font-bold">
                ID: {cert.credentialId}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Share Modal */}
      {isShareModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm animate-in fade-in">
          <div className="bg-white w-full max-w-md rounded-2xl shadow-2xl border border-slate-200 p-6 space-y-5">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-emerald-600" />
                <h3 className="font-bold text-slate-900 text-sm">
                  Share Verified Portfolio
                </h3>
              </div>
              <button
                onClick={() => setIsShareModalOpen(false)}
                className="text-slate-400 hover:text-slate-600 p-1"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* QR Mockup */}
            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 text-center space-y-3">
              <div className="w-28 h-28 mx-auto bg-white p-2 rounded-xl shadow-xs border border-slate-200 flex items-center justify-center">
                <QrCode className="w-24 h-24 text-slate-900" />
              </div>
              <div className="text-xs text-slate-600 font-medium">
                Recruiters can scan to verify your credentials on the blockchain ledger.
              </div>
            </div>

            {/* Copyable Link */}
            <div className="space-y-1.5">
              <label className="text-[11px] font-bold text-slate-700">Public Link:</label>
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  readOnly
                  value={portfolioUrl}
                  className="flex-1 px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl outline-none text-slate-700 font-mono"
                />
                <button
                  onClick={handleCopyLink}
                  className="px-3.5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-semibold flex items-center gap-1 transition-all"
                >
                  {isCopied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                  <span>{isCopied ? 'Copied!' : 'Copy'}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
