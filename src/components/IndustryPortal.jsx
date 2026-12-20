import React, { useState, useEffect } from 'react';
import { 
  Building2, 
  Plus, 
  Users, 
  TrendingUp, 
  FileText, 
  MessageSquarePlus, 
  Sparkles, 
  CheckCircle2, 
  XCircle, 
  Clock, 
  Briefcase, 
  Sliders, 
  ChevronRight, 
  Award,
  BookOpen,
  Filter,
  Layers
} from 'lucide-react';
import NewJobModal from './NewJobModal';
import FeedbackModal from './FeedbackModal';

export default function IndustryPortal({ jobs, skills, onJobCreated, onFeedbackSubmitted }) {
  const [selectedJobId, setSelectedJobId] = useState(jobs[0]?.id || 'job_python_backend');
  const [candidates, setCandidates] = useState([]);
  const [loadingCandidates, setLoadingCandidates] = useState(false);
  const [showNewJobModal, setShowNewJobModal] = useState(false);
  const [showFeedbackModal, setShowFeedbackModal] = useState(false);
  const [activeTab, setActiveTab] = useState('ranking'); // 'ranking' | 'openings' | 'workshops'

  useEffect(() => {
    if (selectedJobId) {
      fetchCandidates(selectedJobId);
    }
  }, [selectedJobId]);

  const fetchCandidates = async (jobId) => {
    setLoadingCandidates(true);
    try {
      const res = await fetch(`/api/candidates/${jobId}`);
      if (res.ok) {
        const data = await res.json();
        setCandidates(data);
      }
    } catch (err) {
      console.error('Error fetching candidates:', err);
    } finally {
      setLoadingCandidates(false);
    }
  };

  const selectedJob = jobs.find(j => j.id === selectedJobId) || jobs[0];

  return (
    <div className="space-y-8 animate-fadeIn">
      
      {/* Industry Header Banner */}
      <div className="glass-panel rounded-2xl p-6 sm:p-8 relative overflow-hidden border border-slate-200/80 dark:border-slate-800">
        <div className="absolute top-0 right-0 -mt-8 -mr-8 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="relative flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          
          <div className="flex items-center gap-4 sm:gap-5">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-purple-600 via-indigo-600 to-blue-600 flex items-center justify-center text-white text-2xl shadow-lg shadow-purple-500/20">
              🏢
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2.5">
                <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                  Industry & Enterprise Portal
                </h1>
                <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-purple-50 dark:bg-purple-950/70 text-purple-700 dark:text-purple-300 border border-purple-200 dark:border-purple-800">
                  Active Hiring Partner
                </span>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1 max-w-2xl">
                Nexus Cloud Systems • Post structured skill requirements, view explainable candidate readiness rankings, and feed post-hiring data back to universities.
              </p>
            </div>
          </div>

          {/* Quick Action Buttons */}
          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={() => setShowFeedbackModal(true)}
              className="px-4 py-2.5 rounded-xl bg-purple-50 dark:bg-purple-950/60 hover:bg-purple-100 text-purple-700 dark:text-purple-300 border border-purple-200 dark:border-purple-800 text-xs font-bold flex items-center gap-2 shadow-sm transition-all"
            >
              <MessageSquarePlus className="w-4 h-4" />
              <span>Submit Hiring Feedback</span>
            </button>

            <button
              onClick={() => setShowNewJobModal(true)}
              className="px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold flex items-center gap-2 shadow-md shadow-indigo-500/20 transition-all"
            >
              <Plus className="w-4 h-4" />
              <span>Post New Requirement</span>
            </button>
          </div>

        </div>

        {/* Tab Switcher */}
        <div className="flex overflow-x-auto gap-2 mt-6 pt-4 border-t border-slate-200/70 dark:border-slate-800/70 scrollbar-none">
          <button
            onClick={() => setActiveTab('ranking')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
              activeTab === 'ranking'
                ? 'bg-indigo-600 text-white shadow-md shadow-indigo-500/20'
                : 'bg-white/50 dark:bg-slate-800/50 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            <Users className="w-4 h-4" />
            <span>Explainable Candidate Ranking (Module 5)</span>
          </button>

          <button
            onClick={() => setActiveTab('openings')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
              activeTab === 'openings'
                ? 'bg-indigo-600 text-white shadow-md shadow-indigo-500/20'
                : 'bg-white/50 dark:bg-slate-800/50 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            <Briefcase className="w-4 h-4" />
            <span>Structured Requirements & Openings</span>
          </button>

          <button
            onClick={() => setActiveTab('workshops')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
              activeTab === 'workshops'
                ? 'bg-indigo-600 text-white shadow-md shadow-indigo-500/20'
                : 'bg-white/50 dark:bg-slate-800/50 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            <Sparkles className="w-4 h-4" />
            <span>Virtual Workshops & Problem Statements</span>
          </button>
        </div>
      </div>

      {/* TAB 1: AI-Driven Explainable Candidate Ranking (Module 5) */}
      {activeTab === 'ranking' && (
        <div className="space-y-6 animate-fadeIn">
          
          {/* Job Opening Selector & Stats Bar */}
          <div className="glass-card p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 flex items-center justify-center text-indigo-600 dark:text-indigo-400">
                <Sliders className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-sm text-slate-900 dark:text-white">
                  Active Candidate Talent Pool for:
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {selectedJob?.title} • Requirements: {selectedJob?.requiredSkills?.map(s => `${s.skillName} (${s.weight}%)`).join(', ')}
                </p>
              </div>
            </div>

            <select
              value={selectedJobId}
              onChange={(e) => setSelectedJobId(e.target.value)}
              className="w-full sm:w-auto px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white shadow-sm"
            >
              {jobs.map(j => (
                <option key={j.id} value={j.id}>
                  {j.title} ({j.companyName})
                </option>
              ))}
            </select>
          </div>

          {/* Explainable Candidate Ranking Cards List (Worked Example Representation) */}
          <div className="space-y-4">
            <div className="flex items-center justify-between px-1">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Ranked Candidate Shortlist ({candidates.length} Applicants Evaluated)
              </span>
              <span className="text-xs text-slate-500">
                Ranked by AI Skill Match Score & Verified Competency
              </span>
            </div>

            {candidates.map((c, idx) => {
              const isTopMatch = c.matchScore >= 90;
              const isModerate = c.matchScore >= 70 && c.matchScore < 90;
              return (
                <div
                  key={c.studentId}
                  className={`glass-card p-5 sm:p-6 transition-all duration-200 ${
                    idx === 0 ? 'border-indigo-500/80 shadow-md ring-1 ring-indigo-500/30' : ''
                  }`}
                >
                  <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
                    
                    {/* Candidate Identity & Match Status */}
                    <div className="flex items-start gap-4">
                      <div className="relative">
                        <img
                          src={c.avatar}
                          alt={c.name}
                          className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl object-cover border border-slate-200 dark:border-slate-700 shadow-sm"
                        />
                        <span className="absolute -top-2 -left-2 w-6 h-6 rounded-full bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 text-xs font-black flex items-center justify-center shadow-md">
                          #{idx + 1}
                        </span>
                      </div>

                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="font-extrabold text-base sm:text-lg text-slate-900 dark:text-white">
                            {c.name}
                          </h3>
                          <span className={`text-xs px-2.5 py-0.5 rounded-full font-bold ${
                            isTopMatch
                              ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/70 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800'
                              : isModerate
                              ? 'bg-indigo-50 text-indigo-700 dark:bg-indigo-950/70 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800'
                              : 'bg-amber-50 text-amber-700 dark:bg-amber-950/70 dark:text-amber-300 border border-amber-200 dark:border-amber-800'
                          }`}>
                            {c.status}
                          </span>
                        </div>

                        <p className="text-xs text-slate-500 dark:text-slate-400">
                          {c.department} • {c.year} • <strong className="text-slate-700 dark:text-slate-200">CGPA: {c.cgpa}</strong>
                        </p>

                        <p className="text-xs text-slate-600 dark:text-slate-300 font-medium">
                          Interest: {c.careerInterest}
                        </p>
                      </div>
                    </div>

                    {/* Middle: Explainable Skill Breakdown (Matches vs Gaps) */}
                    <div className="flex-1 w-full lg:max-w-md space-y-2 bg-slate-50/70 dark:bg-slate-800/40 p-3.5 rounded-xl border border-slate-200/60 dark:border-slate-700/60 text-xs">
                      
                      <div className="flex items-center justify-between font-semibold">
                        <span className="text-slate-500">Explainable Skill Breakdown:</span>
                        <span className="text-indigo-600 dark:text-indigo-400">
                          {c.matchedSkills.length} Verified / {c.matchedSkills.length + c.missingGaps.length} Required
                        </span>
                      </div>

                      {/* Verified Matches */}
                      <div className="flex flex-wrap gap-1.5 items-center">
                        <span className="text-[10px] font-bold text-emerald-600 dark:text-emerald-400 uppercase">Matches:</span>
                        {c.matchedSkills.length > 0 ? (
                          c.matchedSkills.map((m, mIdx) => (
                            <span key={mIdx} className="badge-verified text-[11px]">
                              ✓ {m.skillName}
                            </span>
                          ))
                        ) : (
                          <span className="text-[11px] text-slate-400 italic">None</span>
                        )}
                      </div>

                      {/* Missing Gaps */}
                      <div className="flex flex-wrap gap-1.5 items-center pt-1 border-t border-slate-200/60 dark:border-slate-700/60">
                        <span className="text-[10px] font-bold text-rose-600 dark:text-rose-400 uppercase">Missing Gaps:</span>
                        {c.missingGaps.length > 0 ? (
                          c.missingGaps.map((g, gIdx) => (
                            <span key={gIdx} className="badge-gap text-[11px]">
                              ✗ {g.skillName}
                            </span>
                          ))
                        ) : (
                          <span className="text-[11px] text-emerald-600 dark:text-emerald-400 font-semibold">Zero Technical Gaps! Direct Hire Ready</span>
                        )}
                      </div>

                    </div>

                    {/* Right: Score Gauge & Decision Action */}
                    <div className="w-full lg:w-auto flex items-center justify-between lg:flex-col lg:items-end gap-3 flex-shrink-0">
                      
                      <div className="text-right">
                        <span className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
                          {c.matchScore}%
                        </span>
                        <p className="text-[10px] text-slate-400 font-medium">
                          {c.estimatedHoursNeeded > 0 ? `~${c.estimatedHoursNeeded}h onboarding training` : '0h Onboarding Needed'}
                        </p>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => alert(`Candidate interview invitation sent to ${c.name}!`)}
                          className="px-3.5 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shadow-sm transition-all"
                        >
                          Shortlist Candidate
                        </button>
                      </div>

                    </div>

                  </div>
                </div>
              );
            })}
          </div>

        </div>
      )}

      {/* TAB 2: Structured Requirements Manager */}
      {activeTab === 'openings' && (
        <div className="space-y-6 animate-fadeIn">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-bold text-lg text-slate-900 dark:text-white">
                Company Job Requirements & Live Taxonomy Mappings
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Requirements automatically update the University Skill Demand Map
              </p>
            </div>
            <button
              onClick={() => setShowNewJobModal(true)}
              className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold flex items-center gap-1.5 shadow-sm"
            >
              <Plus className="w-4 h-4" />
              <span>Post Requirement</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {jobs.map(job => (
              <div key={job.id} className="glass-card p-6 space-y-4">
                <div className="flex items-start justify-between">
                  <div>
                    <h4 className="font-bold text-base text-slate-900 dark:text-white">{job.title}</h4>
                    <p className="text-xs text-slate-500">{job.location} • {job.stipend}</p>
                  </div>
                  <span className="text-xs px-2.5 py-1 rounded-full font-bold bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
                    Active
                  </span>
                </div>

                <div className="space-y-2 pt-2 border-t border-slate-100 dark:border-slate-800">
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Required Skills & Weights:</span>
                  <div className="space-y-1.5">
                    {job.requiredSkills.map((rs, idx) => (
                      <div key={idx} className="flex items-center justify-between text-xs p-2 rounded-lg bg-slate-50 dark:bg-slate-800/50">
                        <span className="font-semibold text-slate-700 dark:text-slate-300">{rs.skillName} ({rs.importance})</span>
                        <span className="font-bold text-indigo-600 dark:text-indigo-400">{rs.weight}%</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 3: Virtual Workshops & Live Problem Statements */}
      {activeTab === 'workshops' && (
        <div className="space-y-6 animate-fadeIn">
          <div className="glass-card p-6 border-l-4 border-purple-600">
            <h3 className="font-bold text-lg text-slate-900 dark:text-white">
              Campus Problem Statements & Skill Drives
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Engage students directly with real industry problem statements before formal hiring drives begin.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="glass-card p-6 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs px-2.5 py-0.5 rounded-full font-bold bg-purple-50 text-purple-700 dark:bg-purple-950 dark:text-purple-300">
                  Live Problem Statement
                </span>
                <span className="text-xs text-slate-400">Prize: ₹75,000 + PPO</span>
              </div>
              <h4 className="font-bold text-base text-slate-900 dark:text-white">
                High-Throughput Microservice Rate Limiter in FastAPI & Redis
              </h4>
              <p className="text-xs text-slate-600 dark:text-slate-400">
                Design and containerize a token-bucket rate-limiting middleware capable of filtering 20,000 concurrent requests/sec with Docker Compose deployment.
              </p>
              <div className="flex items-center justify-between pt-2 text-xs font-semibold text-slate-500">
                <span>34 Student Teams Enrolled</span>
                <button className="text-indigo-600 dark:text-indigo-400 font-bold hover:underline">
                  View Submissions →
                </button>
              </div>
            </div>

            <div className="glass-card p-6 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs px-2.5 py-0.5 rounded-full font-bold bg-indigo-50 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">
                  Upcoming Masterclass Drive
                </span>
                <span className="text-xs text-slate-400">March 5, 2026</span>
              </div>
              <h4 className="font-bold text-base text-slate-900 dark:text-white">
                Enterprise Kubernetes & Cloud Deployment Masterclass
              </h4>
              <p className="text-xs text-slate-600 dark:text-slate-400">
                Nexus Cloud architects lead a hands-on session for 3rd and 4th-year engineering students on pod scaling and CI/CD pipelines.
              </p>
              <div className="flex items-center justify-between pt-2 text-xs font-semibold text-slate-500">
                <span>120 Registrations</span>
                <button className="text-indigo-600 dark:text-indigo-400 font-bold hover:underline">
                  Manage Attendance →
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Modals */}
      {showNewJobModal && (
        <NewJobModal
          skills={skills}
          onClose={() => setShowNewJobModal(false)}
          onJobCreated={(newJob) => {
            if (onJobCreated) onJobCreated(newJob);
            setSelectedJobId(newJob.id);
          }}
        />
      )}

      {showFeedbackModal && (
        <FeedbackModal
          onClose={() => setShowFeedbackModal(false)}
          onFeedbackSubmitted={(feedback) => {
            if (onFeedbackSubmitted) onFeedbackSubmitted(feedback);
            alert('Feedback recorded! University curriculum recommendations have been generated automatically.');
          }}
        />
      )}

    </div>
  );
}
