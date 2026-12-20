import React, { useState, useEffect } from 'react';
import { 
  Award, 
  CheckCircle2, 
  XCircle, 
  BookOpen, 
  Briefcase, 
  Sparkles, 
  Target, 
  TrendingUp, 
  Code2, 
  Clock, 
  ExternalLink, 
  Layers, 
  FileCheck, 
  AlertCircle,
  Play,
  ArrowRight,
  ShieldCheck,
  ChevronRight,
  Plus
} from 'lucide-react';
import QuizModal from './QuizModal';

export default function StudentHub({ student, jobs, skills, onStudentUpdated }) {
  const [selectedJobId, setSelectedJobId] = useState(jobs[0]?.id || 'job_python_backend');
  const [gapAnalysis, setGapAnalysis] = useState(null);
  const [loadingGap, setLoadingGap] = useState(false);
  const [quizSkill, setQuizSkill] = useState(null);
  const [appliedJobs, setAppliedJobs] = useState({});
  const [activeTab, setActiveTab] = useState('gap-analyzer'); // 'gap-analyzer' | 'roadmap' | 'jobs' | 'profile'

  useEffect(() => {
    if (student && selectedJobId) {
      fetchGapAnalysis(student.id, selectedJobId);
    }
  }, [student?.id, selectedJobId]);

  const fetchGapAnalysis = async (studentId, jobId) => {
    setLoadingGap(true);
    try {
      const res = await fetch(`/api/analyze-gap?studentId=${studentId}&jobId=${jobId}`);
      if (res.ok) {
        const data = await res.json();
        setGapAnalysis(data);
      }
    } catch (err) {
      console.error('Error fetching gap analysis:', err);
    } finally {
      setLoadingGap(false);
    }
  };

  const handleApply = (jobId) => {
    setAppliedJobs(prev => ({
      ...prev,
      [jobId]: true
    }));
  };

  const handleQuizSuccess = (result) => {
    if (onStudentUpdated && result.student) {
      onStudentUpdated(result.student);
    }
    // Refresh gap analysis
    if (student && selectedJobId) {
      fetchGapAnalysis(student.id, selectedJobId);
    }
  };

  if (!student) {
    return <div className="p-8 text-center text-slate-500">Loading student profile...</div>;
  }

  const selectedJob = jobs.find(j => j.id === selectedJobId) || jobs[0];

  return (
    <div className="space-y-8 animate-fadeIn">
      
      {/* Top Banner: Living Student Profile Overview */}
      <div className="glass-panel rounded-2xl p-6 sm:p-8 relative overflow-hidden border border-slate-200/80 dark:border-slate-800">
        <div className="absolute top-0 right-0 -mt-8 -mr-8 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="relative flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          
          <div className="flex items-start sm:items-center gap-4 sm:gap-6">
            <div className="relative">
              <img 
                src={student.avatar} 
                alt={student.name} 
                className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl object-cover border-2 border-indigo-500/40 shadow-md"
              />
              <span className="absolute -bottom-1 -right-1 w-5 h-5 bg-emerald-500 border-2 border-white dark:border-slate-900 rounded-full flex items-center justify-center text-white text-[10px]">
                ✓
              </span>
            </div>

            <div>
              <div className="flex flex-wrap items-center gap-2.5">
                <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                  {student.name}
                </h1>
                <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-indigo-50 dark:bg-indigo-950/70 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800">
                  {student.year}
                </span>
                <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                  {student.department}
                </span>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1 max-w-2xl">
                {student.bio}
              </p>
              <div className="flex flex-wrap items-center gap-4 mt-3 text-xs font-medium text-slate-500 dark:text-slate-400">
                <span className="flex items-center gap-1.5">
                  <Target className="w-3.5 h-3.5 text-indigo-500" />
                  Target: <strong className="text-slate-700 dark:text-slate-200">{student.careerInterest}</strong>
                </span>
                <span className="flex items-center gap-1.5">
                  <FileCheck className="w-3.5 h-3.5 text-emerald-500" />
                  CGPA: <strong className="text-slate-700 dark:text-slate-200">{student.cgpa} / 10.0</strong> ({student.backlogs} Backlogs)
                </span>
              </div>
            </div>
          </div>

          {/* Overall Readiness Metric Card */}
          <div className="w-full md:w-auto flex-shrink-0 bg-white/70 dark:bg-slate-800/80 p-4 rounded-xl border border-slate-200/80 dark:border-slate-700/80 shadow-sm flex items-center justify-between md:flex-col md:items-end gap-2">
            <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Living Industry Readiness
            </span>
            <div className="flex items-baseline gap-1.5">
              <span className="text-3xl font-black bg-gradient-to-r from-indigo-600 to-violet-600 dark:from-indigo-400 dark:to-violet-400 bg-clip-text text-transparent">
                {student.readinessScore || 78}%
              </span>
              <span className="text-xs text-emerald-600 dark:text-emerald-400 font-semibold flex items-center">
                <TrendingUp className="w-3 h-3 mr-0.5" /> Live
              </span>
            </div>
            <span className="text-[11px] text-slate-400">
              {student.skills.filter(s => s.verified).length} of {student.skills.length} skills verified ✅
            </span>
          </div>

        </div>

        {/* Tab Navigation */}
        <div className="flex overflow-x-auto gap-2 mt-6 pt-4 border-t border-slate-200/70 dark:border-slate-800/70 scrollbar-none">
          <button
            onClick={() => setActiveTab('gap-analyzer')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
              activeTab === 'gap-analyzer'
                ? 'bg-indigo-600 text-white shadow-md shadow-indigo-500/20'
                : 'bg-white/50 dark:bg-slate-800/50 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            <Sparkles className="w-4 h-4" />
            <span>Module 3: Skill Gap Analyzer</span>
          </button>

          <button
            onClick={() => setActiveTab('roadmap')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
              activeTab === 'roadmap'
                ? 'bg-indigo-600 text-white shadow-md shadow-indigo-500/20'
                : 'bg-white/50 dark:bg-slate-800/50 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            <span>Module 4: Personalized Roadmap</span>
          </button>

          <button
            onClick={() => setActiveTab('jobs')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
              activeTab === 'jobs'
                ? 'bg-indigo-600 text-white shadow-md shadow-indigo-500/20'
                : 'bg-white/50 dark:bg-slate-800/50 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            <Briefcase className="w-4 h-4" />
            <span>Module 5: Placement Matching</span>
          </button>

          <button
            onClick={() => setActiveTab('profile')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
              activeTab === 'profile'
                ? 'bg-indigo-600 text-white shadow-md shadow-indigo-500/20'
                : 'bg-white/50 dark:bg-slate-800/50 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            <Layers className="w-4 h-4" />
            <span>Module 1: Living Portfolio</span>
          </button>
        </div>
      </div>

      {/* TAB 1: Skill Gap Analyzer (The Core Innovation & Worked Example) */}
      {activeTab === 'gap-analyzer' && (
        <div className="space-y-6 animate-fadeIn">
          
          {/* Target Role Selector Bar */}
          <div className="glass-card p-4 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 flex items-center justify-center text-indigo-600 dark:text-indigo-400">
                <Target className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-sm text-slate-900 dark:text-white">
                  Select Target Industry Opening to Run Real-Time Gap Check
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Runs set-difference comparison: <code className="px-1 py-0.5 rounded bg-slate-100 dark:bg-slate-800 font-mono text-indigo-600 dark:text-indigo-400 font-semibold">Required Skills − Student Verified Skills = Gap</code>
                </p>
              </div>
            </div>

            <select
              value={selectedJobId}
              onChange={(e) => setSelectedJobId(e.target.value)}
              className="w-full sm:w-auto px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:ring-2 focus:ring-indigo-500 cursor-pointer shadow-sm"
            >
              {jobs.map(j => (
                <option key={j.id} value={j.id}>
                  {j.title} @ {j.companyName}
                </option>
              ))}
            </select>
          </div>

          {/* Gap Analysis Main Dashboard */}
          {gapAnalysis && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              
              {/* Left Column: Match Score & Actionable Summary */}
              <div className="glass-card p-6 flex flex-col justify-between space-y-6">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                      Explainable Match Score
                    </span>
                    <span className="text-xs px-2 py-0.5 rounded-full font-semibold bg-indigo-50 text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300">
                      Weighted by Importance
                    </span>
                  </div>

                  <div className="mt-4 flex items-center justify-center py-6">
                    <div className="relative w-40 h-40 flex items-center justify-center">
                      <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                        <circle
                          cx="50"
                          cy="50"
                          r="40"
                          stroke="currentColor"
                          strokeWidth="10"
                          fill="transparent"
                          className="text-slate-100 dark:text-slate-800"
                        />
                        <circle
                          cx="50"
                          cy="50"
                          r="40"
                          stroke="currentColor"
                          strokeWidth="10"
                          fill="transparent"
                          strokeDasharray={251.2}
                          strokeDashoffset={251.2 - (251.2 * gapAnalysis.matchScore) / 100}
                          strokeLinecap="round"
                          className={`transition-all duration-1000 ease-out ${
                            gapAnalysis.matchScore >= 90
                              ? 'text-emerald-500'
                              : gapAnalysis.matchScore >= 70
                              ? 'text-indigo-500'
                              : 'text-amber-500'
                          }`}
                        />
                      </svg>
                      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                        <span className="text-3xl font-black text-slate-900 dark:text-white">
                          {gapAnalysis.matchScore}%
                        </span>
                        <span className="text-[10px] font-bold uppercase text-slate-400 tracking-wider">
                          Ready
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Summary Advice Banner */}
                  <div className="p-4 rounded-xl bg-indigo-50/70 dark:bg-indigo-950/40 border border-indigo-100 dark:border-indigo-800/50 text-xs space-y-2">
                    <div className="flex items-center gap-1.5 font-bold text-indigo-700 dark:text-indigo-300">
                      <Sparkles className="w-4 h-4 text-indigo-500" />
                      <span>AI Gap Prescription:</span>
                    </div>
                    <p className="text-slate-700 dark:text-slate-300 leading-relaxed font-medium">
                      {gapAnalysis.summaryAdvice}
                    </p>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100 dark:border-slate-800 space-y-2 text-xs">
                  <div className="flex justify-between text-slate-500">
                    <span>Est. Time to Close Gap:</span>
                    <strong className="text-slate-800 dark:text-slate-200">{gapAnalysis.estimatedTimeToClose}</strong>
                  </div>
                  <div className="flex justify-between text-slate-500">
                    <span>CGPA Cutoff Status:</span>
                    <strong className={gapAnalysis.eligibility.cgpaEligible ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600'}>
                      {gapAnalysis.eligibility.cgpaEligible ? `✅ Eligible (${student.cgpa} ≥ ${gapAnalysis.eligibility.minCgpa})` : `❌ Below Cutoff (${student.cgpa} < ${gapAnalysis.eligibility.minCgpa})`}
                    </strong>
                  </div>
                </div>
              </div>

              {/* Right Columns (2-wide): The Worked Example Skill-by-Skill Breakdown Table */}
              <div className="lg:col-span-2 glass-card p-6 space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-bold text-base text-slate-900 dark:text-white">
                      Skill-by-Skill Comparison Breakdown
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Direct analysis against <span className="font-semibold text-slate-800 dark:text-slate-200">{gapAnalysis.jobTitle}</span> requirements
                    </p>
                  </div>
                  <span className="text-xs px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 font-semibold text-slate-600 dark:text-slate-300">
                    {gapAnalysis.matchedSkills.length} Matched • {gapAnalysis.missingGaps.length} Gaps
                  </span>
                </div>

                {/* Table representation matching prompt specification */}
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs sm:text-sm">
                    <thead>
                      <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-400 font-semibold uppercase tracking-wider text-[11px]">
                        <th className="pb-3">Required Skill</th>
                        <th className="pb-3 text-center">Required</th>
                        <th className="pb-3 text-center">Student Has</th>
                        <th className="pb-3 text-center">Status</th>
                        <th className="pb-3 text-right">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60">
                      {gapAnalysis.skillBreakdown.map((row, idx) => {
                        const isMatch = row.studentHas;
                        const isVerified = row.verified;
                        return (
                          <tr key={idx} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-colors">
                            <td className="py-3.5 font-semibold text-slate-800 dark:text-slate-200">
                              <div className="flex items-center gap-2">
                                <span>{row.skillName}</span>
                                <span className={`text-[10px] px-1.5 py-0.5 rounded font-bold ${
                                  row.importance === 'Critical'
                                    ? 'bg-rose-50 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300 border border-rose-200 dark:border-rose-800/50'
                                    : 'bg-indigo-50 text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800/50'
                                }`}>
                                  {row.importance}
                                </span>
                              </div>
                            </td>

                            <td className="py-3.5 text-center">
                              <span className="text-emerald-600 dark:text-emerald-400 text-base">✅</span>
                            </td>

                            <td className="py-3.5 text-center">
                              {isMatch ? (
                                <span className="text-emerald-600 dark:text-emerald-400 text-base">✅</span>
                              ) : (
                                <span className="text-rose-500 dark:text-rose-400 text-base">❌</span>
                              )}
                            </td>

                            <td className="py-3.5 text-center">
                              {isMatch ? (
                                isVerified ? (
                                  <span className="badge-verified">
                                    <CheckCircle2 className="w-3 h-3" /> Verified Match
                                  </span>
                                ) : (
                                  <span className="badge-unverified">
                                    Partial Match
                                  </span>
                                )
                              ) : (
                                <span className="badge-gap">
                                  <XCircle className="w-3 h-3" /> Identified Gap
                                </span>
                              )}
                            </td>

                            <td className="py-3.5 text-right">
                              {isMatch && !isVerified ? (
                                <button
                                  onClick={() => setQuizSkill({ id: row.skillId, name: row.skillName })}
                                  className="px-2.5 py-1 rounded-lg text-xs font-bold bg-amber-500 hover:bg-amber-600 text-white transition-colors"
                                >
                                  Take Quiz
                                </button>
                              ) : isMatch && isVerified ? (
                                <span className="text-[11px] font-semibold text-emerald-600 dark:text-emerald-400 flex items-center justify-end gap-1">
                                  <ShieldCheck className="w-3.5 h-3.5" /> Verified
                                </span>
                              ) : (
                                <button
                                  onClick={() => {
                                    setQuizSkill({ id: row.skillId, name: row.skillName });
                                  }}
                                  className="px-2.5 py-1 rounded-lg text-xs font-bold bg-indigo-600 hover:bg-indigo-700 text-white transition-colors"
                                >
                                  Close Gap →
                                </button>
                              )}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>

                {/* Instant Action CTA */}
                {gapAnalysis.missingGaps.length > 0 && (
                  <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200/80 dark:border-slate-700/80 flex items-center justify-between">
                    <div>
                      <h4 className="text-xs font-bold text-slate-800 dark:text-slate-200">
                        {gapAnalysis.missingGaps.length} missing skill{gapAnalysis.missingGaps.length > 1 ? 's' : ''} preventing direct hire readiness
                      </h4>
                      <p className="text-[11px] text-slate-500">
                        Follow the personalized micro-curriculum to bridge {gapAnalysis.missingGaps.map(g => g.skillName).join(', ')}.
                      </p>
                    </div>
                    <button
                      onClick={() => setActiveTab('roadmap')}
                      className="px-3.5 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold flex items-center gap-1.5 shadow-sm transition-all whitespace-nowrap"
                    >
                      <span>View Roadmap</span>
                      <ArrowRight className="w-3 h-3" />
                    </button>
                  </div>
                )}
              </div>

            </div>
          )}

        </div>
      )}

      {/* TAB 2: Personalized Recommendation System (Module 4) */}
      {activeTab === 'roadmap' && gapAnalysis && (
        <div className="space-y-6 animate-fadeIn">
          <div className="glass-card p-6 border-l-4 border-indigo-600">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-extrabold text-lg text-slate-900 dark:text-white">
                  Targeted Learning Roadmap for {gapAnalysis.jobTitle}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  Actionable, precisely scoped resources to turn identified deficiencies into immediate interview readiness.
                </p>
              </div>
              <span className="text-xs font-bold px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800">
                {gapAnalysis.estimatedTimeToClose}
              </span>
            </div>
          </div>

          {/* Recommendation Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {gapAnalysis.recommendations.map((rec, idx) => (
              <div key={idx} className="glass-card p-6 space-y-4 flex flex-col justify-between border-t-2 border-indigo-500">
                
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="badge-gap">
                      Missing Skill Gap: {rec.gapSkill}
                    </span>
                    <span className="text-xs font-semibold text-slate-400 flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" /> ~{rec.estimatedHoursToClose} hrs
                    </span>
                  </div>

                  <h4 className="font-bold text-base text-slate-900 dark:text-white">
                    Closing the {rec.gapSkill} Deficiency
                  </h4>

                  {/* Curated Course Links */}
                  <div className="space-y-2 pt-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                      Curated Fast-Track Modules:
                    </span>
                    {rec.resources.map((res, rIdx) => (
                      <a
                        key={rIdx}
                        href={res.url}
                        target="_blank"
                        rel="noreferrer"
                        className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/80 hover:border-indigo-400 dark:hover:border-indigo-600 block transition-all group"
                      >
                        <div className="flex items-start justify-between">
                          <h5 className="font-semibold text-xs text-slate-800 dark:text-slate-200 group-hover:text-indigo-600 dark:group-hover:text-indigo-400">
                            {res.title}
                          </h5>
                          <ExternalLink className="w-3.5 h-3.5 text-slate-400 group-hover:text-indigo-600" />
                        </div>
                        <p className="text-[11px] text-slate-500 mt-1 line-clamp-2">
                          {res.description}
                        </p>
                        <div className="flex items-center gap-3 mt-2 text-[10px] font-medium text-slate-400">
                          <span>🏫 {res.provider}</span>
                          <span>⭐ {res.rating}★</span>
                          <span>⏱️ {res.durationHours} hrs</span>
                          <span className="text-emerald-600 dark:text-emerald-400 font-bold">FREE</span>
                        </div>
                      </a>
                    ))}
                  </div>

                  {/* Suggested Mini-Project based on existing student projects */}
                  <div className="p-3.5 rounded-xl bg-amber-50/70 dark:bg-amber-950/30 border border-amber-200/70 dark:border-amber-800/50 text-xs space-y-1.5">
                    <div className="flex items-center gap-1.5 font-bold text-amber-800 dark:text-amber-300">
                      <Code2 className="w-4 h-4" />
                      <span>Suggested Portfolio Mini-Project:</span>
                    </div>
                    <p className="text-amber-900/80 dark:text-amber-200/80 leading-relaxed">
                      {rec.suggestedProject}
                    </p>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                  <span className="text-[11px] text-slate-400">Ready to test knowledge?</span>
                  <button
                    onClick={() => setQuizSkill({ id: rec.skillId, name: rec.gapSkill })}
                    className="px-3.5 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold flex items-center gap-1.5 shadow-sm transition-all"
                  >
                    <span>Take Skill Verification Quiz</span>
                    <Play className="w-3 h-3 fill-current" />
                  </button>
                </div>

              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 3: Placement & Internship Matching Feed (Module 5) */}
      {activeTab === 'jobs' && (
        <div className="space-y-6 animate-fadeIn">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-bold text-lg text-slate-900 dark:text-white">
                AI-Scored Internship & Placement Opportunities
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Transparent ranking factored by Skill Match %, Interest Alignment, and Eligibility Criteria
              </p>
            </div>
            <span className="text-xs px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800 font-semibold text-slate-600 dark:text-slate-300">
              {jobs.length} Active Openings
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {jobs.map(job => {
              const isApplied = appliedJobs[job.id];
              const isCurrentSelected = job.id === selectedJobId;
              return (
                <div 
                  key={job.id} 
                  className={`glass-card p-6 space-y-4 flex flex-col justify-between transition-all ${
                    isCurrentSelected ? 'ring-2 ring-indigo-500' : ''
                  }`}
                >
                  <div className="space-y-3">
                    
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <div className="w-11 h-11 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-xl shadow-sm">
                          {job.companyLogo || '🏢'}
                        </div>
                        <div>
                          <h4 className="font-bold text-base text-slate-900 dark:text-white">
                            {job.title}
                          </h4>
                          <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                            {job.companyName} • {job.location}
                          </p>
                        </div>
                      </div>

                      <span className="px-2.5 py-1 rounded-lg text-xs font-bold bg-indigo-50 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800">
                        {job.stipend}
                      </span>
                    </div>

                    <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-2">
                      {job.description}
                    </p>

                    {/* Required Skills Chips */}
                    <div className="space-y-1.5 pt-1">
                      <span className="text-[11px] font-semibold text-slate-400">Required Skills:</span>
                      <div className="flex flex-wrap gap-1.5">
                        {job.requiredSkills.map((rs, idx) => {
                          const hasSkill = student.skills.some(sk => sk.skillId === rs.skillId);
                          const isVerified = student.skills.some(sk => sk.skillId === rs.skillId && sk.verified);
                          return (
                            <span
                              key={idx}
                              className={`text-[11px] px-2 py-0.5 rounded-md font-semibold flex items-center gap-1 ${
                                hasSkill
                                  ? isVerified 
                                    ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800'
                                    : 'bg-amber-50 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300 border border-amber-200 dark:border-amber-800'
                                  : 'bg-rose-50 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300 border border-rose-200 dark:border-rose-800'
                              }`}
                            >
                              <span>{hasSkill ? '✓' : '✗'} {rs.skillName}</span>
                              <span className="text-[9px] opacity-70">({rs.weight}%)</span>
                            </span>
                          );
                        })}
                      </div>
                    </div>

                  </div>

                  {/* Actions & Eligibility Status */}
                  <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                    <button
                      onClick={() => {
                        setSelectedJobId(job.id);
                        setActiveTab('gap-analyzer');
                      }}
                      className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline flex items-center gap-1"
                    >
                      <span>Analyze Gap</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>

                    <button
                      onClick={() => handleApply(job.id)}
                      disabled={isApplied}
                      className={`px-4 py-2 rounded-xl text-xs font-bold transition-all shadow-sm ${
                        isApplied
                          ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-200 cursor-default'
                          : 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-indigo-500/20'
                      }`}
                    >
                      {isApplied ? 'Applied ✓' : '1-Click Apply'}
                    </button>
                  </div>

                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 4: Living Portfolio & Skills Matrix (Module 1) */}
      {activeTab === 'profile' && (
        <div className="space-y-6 animate-fadeIn">
          
          {/* Skills Matrix */}
          <div className="glass-card p-6 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-bold text-base text-slate-900 dark:text-white">
                  Living Skills Inventory & Verification Badges
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Skills validated via automated rubric assessments and project submissions
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
              {student.skills.map((sk, idx) => (
                <div 
                  key={idx} 
                  className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200/70 dark:border-slate-700/60 flex items-center justify-between"
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-xs text-slate-900 dark:text-white">
                        {sk.skillName}
                      </span>
                      {sk.verified ? (
                        <span className="badge-verified">
                          <CheckCircle2 className="w-3 h-3" /> Verified
                        </span>
                      ) : (
                        <span className="badge-unverified">
                          Unverified
                        </span>
                      )}
                    </div>
                    <p className="text-[11px] text-slate-500 mt-0.5">
                      {sk.proficiency} Proficiency • {sk.category}
                    </p>
                  </div>

                  {!sk.verified && (
                    <button
                      onClick={() => setQuizSkill({ id: sk.skillId, name: sk.skillName })}
                      className="px-2 py-1 rounded-lg text-[11px] font-bold bg-indigo-600 hover:bg-indigo-700 text-white"
                    >
                      Verify
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Student Projects with Tech Stack Metadata */}
          <div className="glass-card p-6 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-bold text-base text-slate-900 dark:text-white">
                  Validated Projects with Searchable Tech Stacks
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Projects automatically parsed for metadata to provide structured matching signals
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {student.projects.map(proj => (
                <div key={proj.id} className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200/70 dark:border-slate-700/60 space-y-3">
                  <div className="flex items-start justify-between">
                    <h4 className="font-bold text-sm text-slate-900 dark:text-white">
                      {proj.title}
                    </h4>
                    {proj.github && (
                      <a href={proj.github} target="_blank" rel="noreferrer" className="text-slate-400 hover:text-slate-700 dark:hover:text-slate-200">
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-400">
                    {proj.description}
                  </p>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {proj.techStack.map((tech, tIdx) => (
                      <span key={tIdx} className="text-[10px] px-2 py-0.5 rounded-full font-mono bg-indigo-50 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Certifications */}
          <div className="glass-card p-6 space-y-4">
            <h3 className="font-bold text-base text-slate-900 dark:text-white">
              Accredited Certifications
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {student.certifications.map(cert => (
                <div key={cert.id} className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200/70 dark:border-slate-700/60 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
                      <Award className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="font-bold text-xs text-slate-900 dark:text-white">{cert.title}</h4>
                      <p className="text-[11px] text-slate-500">{cert.issuer} • {cert.year}</p>
                    </div>
                  </div>
                  <span className="badge-verified text-[10px]">Verified ✓</span>
                </div>
              ))}
            </div>
          </div>

        </div>
      )}

      {/* Skill Quiz Assessment Modal */}
      {quizSkill && (
        <QuizModal
          skillId={quizSkill.id}
          skillName={quizSkill.name}
          studentId={student.id}
          onClose={() => setQuizSkill(null)}
          onQuizCompleted={handleQuizSuccess}
        />
      )}

    </div>
  );
}
