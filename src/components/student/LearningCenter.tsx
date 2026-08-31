import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { MOCK_LEARNING_COURSES } from '../../data/mockData';
import { LearningCourse } from '../../types';
import {
  BookOpen,
  Clock,
  Award,
  Star,
  ExternalLink,
  PlayCircle,
  Sparkles,
  Filter,
  CheckCircle2
} from 'lucide-react';

export const LearningCenter: React.FC = () => {
  const { studentProfile, setCurrentView } = useApp();
  const [selectedSkill, setSelectedSkill] = useState<string>('All');
  const [courses, setCourses] = useState<LearningCourse[]>(MOCK_LEARNING_COURSES);
  const [enrolledIds, setEnrolledIds] = useState<string[]>(['course-1', 'course-2']);

  const skillsList = ['All', 'Python', 'SQL', 'Power BI', 'Excel', 'Data Visualization'];

  const filteredCourses = courses.filter((c) => {
    if (selectedSkill === 'All') return true;
    return c.skill.toLowerCase() === selectedSkill.toLowerCase();
  });

  const handleEnroll = (courseId: string) => {
    if (!enrolledIds.includes(courseId)) {
      setEnrolledIds((prev) => [...prev, courseId]);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200 pb-5">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full bg-indigo-50 text-indigo-700 text-xs font-bold border border-indigo-200 flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-indigo-600" />
              AI-Curated Upskilling Academy
            </span>
            <span className="text-xs text-slate-500 font-medium">
              Target: {studentProfile.targetRole}
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
            SkillNexus Learning & Upskilling Center
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 mt-1">
            Industry-aligned coursework and sandboxes designed specifically to close your high-priority skill gaps.
          </p>
        </div>

        <button
          onClick={() => setCurrentView('roadmap')}
          className="px-4 py-2.5 bg-slate-900 hover:bg-slate-800 text-white font-semibold text-xs rounded-xl shadow-xs transition-colors self-start"
        >
          View Roadmap Milestones →
        </button>
      </div>

      {/* Skill Filter Pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
        {skillsList.map((skill) => (
          <button
            key={skill}
            onClick={() => setSelectedSkill(skill)}
            className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${
              selectedSkill === skill
                ? 'bg-indigo-600 text-white shadow-xs'
                : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
            }`}
          >
            {skill}
          </button>
        ))}
      </div>

      {/* Course Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredCourses.map((course) => {
          const isEnrolled = enrolledIds.includes(course.id);

          return (
            <div
              key={course.id}
              className="bg-white rounded-2xl border border-slate-200 hover:border-indigo-300 hover:shadow-lg transition-all overflow-hidden flex flex-col justify-between"
            >
              <div>
                {/* Thumbnail */}
                <div className="relative h-40 bg-slate-100 overflow-hidden">
                  <img
                    src={course.thumbnail}
                    alt={course.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-slate-900/80 backdrop-blur-xs text-white text-[10px] font-bold uppercase tracking-wider">
                    {course.skill}
                  </span>
                  <span className="absolute top-3 right-3 px-2 py-0.5 rounded-md bg-white/90 backdrop-blur-xs text-slate-800 text-[10px] font-bold shadow-xs">
                    {course.level}
                  </span>
                </div>

                {/* Body */}
                <div className="p-5 space-y-2.5">
                  <div className="flex items-center justify-between text-[11px] text-slate-500">
                    <span>{course.provider}</span>
                    <div className="flex items-center gap-1 text-amber-500 font-bold">
                      <Star className="w-3.5 h-3.5 fill-current" />
                      <span>{course.rating}</span>
                    </div>
                  </div>

                  <h3 className="text-sm font-bold text-slate-900 leading-snug">
                    {course.title}
                  </h3>

                  <div className="flex items-center gap-3 text-xs text-slate-500 pt-1">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-slate-400" />
                      {course.duration}
                    </span>
                    <span>•</span>
                    <span className="font-semibold text-emerald-600">
                      {course.cost}
                    </span>
                  </div>
                </div>
              </div>

              {/* Action Button */}
              <div className="p-5 pt-0">
                {isEnrolled ? (
                  <button
                    onClick={() => handleEnroll(course.id)}
                    className="w-full py-2.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 font-bold text-xs flex items-center justify-center gap-1.5"
                  >
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    <span>In Progress • Continue Learning</span>
                  </button>
                ) : (
                  <button
                    onClick={() => handleEnroll(course.id)}
                    className="w-full py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-sm transition-colors flex items-center justify-center gap-1.5"
                  >
                    <PlayCircle className="w-4 h-4" />
                    <span>Enroll Now (Free)</span>
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
