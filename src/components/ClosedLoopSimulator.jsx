import React, { useState } from 'react';
import { 
  RotateCcw, 
  Play, 
  CheckCircle2, 
  ArrowRight, 
  Sparkles, 
  Building2, 
  GraduationCap, 
  Landmark, 
  BookOpen, 
  Users, 
  MessageSquarePlus, 
  Lightbulb, 
  ChevronRight,
  TrendingUp
} from 'lucide-react';

export default function ClosedLoopSimulator() {
  const [activeStep, setActiveStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const loopStages = [
    {
      id: 1,
      title: 'Stage 1: Industry Requirements',
      role: 'Industry / Company',
      icon: Building2,
      color: 'from-blue-600 to-indigo-600',
      tag: 'Demand Ingestion',
      headline: 'Company posts structured opening with weighted competencies',
      detail: 'Nexus Cloud Systems posts "Python Backend Intern" requiring Python (40%), SQL (38%), REST APIs (12%), and Docker (10%). Rather than a static PDF resume dump, requirements are structured data.',
      exampleData: {
        role: 'Python Backend Intern',
        skills: ['Python (40%)', 'SQL (38%)', 'REST API (12%)', 'Docker (10%)'],
        stipend: '₹45,000 / mo'
      }
    },
    {
      id: 2,
      title: 'Stage 2: Skill Mapping Engine',
      role: 'System NLP & Taxonomy',
      icon: Sparkles,
      color: 'from-indigo-600 to-violet-600',
      tag: 'Live Taxonomy',
      headline: 'Requirement is mapped to the live Industry Skill Demand Map',
      detail: 'The platform ingests the requirement into the campus-wide taxonomy, immediately flagging that REST API and Docker demands have surged +32% and +40% across partner openings.',
      exampleData: {
        taxonomyUpdated: 'Backend & DevOps',
        trendAlert: 'Docker (+40% YoY demand surge)',
        activePartnersSeeking: '18 Open Roles'
      }
    },
    {
      id: 3,
      title: 'Stage 3: Real-Time Skill Gap Analysis',
      role: 'Student & Engine',
      icon: GraduationCap,
      color: 'from-violet-600 to-purple-600',
      tag: 'Mathematical Set-Difference',
      headline: 'Candidate profiles evaluated: Required Skills − Verified Skills = Gap',
      detail: 'Rahul M. (4th Year CSE) is evaluated: Python (✅ Verified), SQL (✅ Verified), REST API (❌ Missing), Docker (❌ Missing). Result: 78% explainable match score.',
      exampleData: {
        candidate: 'Rahul M. (CGPA 8.4)',
        matches: ['Python ✅', 'SQL ✅'],
        gaps: ['REST API ❌', 'Docker ❌'],
        matchScore: '78% Readiness'
      }
    },
    {
      id: 4,
      title: 'Stage 4: Personalized Micro-Curriculum',
      role: 'Recommendation Engine',
      icon: BookOpen,
      color: 'from-purple-600 to-pink-600',
      tag: 'Prescriptive Learning',
      headline: 'Actionable roadmap generated to close the identified deficiency',
      detail: 'Instead of generic "learn coding" advice, Rahul receives a 6h REST API course, a 4h Docker lab, and a targeted mini-project: "Build a FastAPI REST wrapper around your Semester 4 DBMS project" (Est. time: ~10 hours).',
      exampleData: {
        prescribedCourse: 'FastAPI REST Architecture (6h)',
        handsOnLab: 'Docker Containers (4h)',
        suggestedMiniProject: 'REST API wrapper for Campus DB project'
      }
    },
    {
      id: 5,
      title: 'Stage 5: Placement & Internship Matching',
      role: 'Recruiter & Placement Cell',
      icon: Users,
      color: 'from-pink-600 to-rose-600',
      tag: 'Explainable Shortlist',
      headline: 'Ranked candidate shortlist with transparent onboarding estimates',
      detail: 'Nexus Cloud receives an explainable shortlist: Priya S. (100% Match - Direct Hire), Rahul M. (78% Match - 10h Onboarding), Ankit D. (62% Match - 16h Onboarding). Zero guesswork from resumes.',
      exampleData: {
        shortlist: [
          '1. Priya S. — 100% Match (Direct Hire)',
          '2. Rahul M. — 78% Match (10h Onboarding)',
          '3. Ankit D. — 62% Match (16h Onboarding)'
        ]
      }
    },
    {
      id: 6,
      title: 'Stage 6: Post-Hiring Cycle Feedback',
      role: 'Industry Recruiter Panel',
      icon: MessageSquarePlus,
      color: 'from-rose-600 to-amber-600',
      tag: 'Telemetry Feedback',
      headline: 'Structured hiring outcome telemetry flows back to academia',
      detail: 'Nexus Cloud engineers submit hiring feedback: "Candidates were strong in SQL theory and Python coding, but 68% lacked hands-on experience structuring REST APIs and Docker containers."',
      exampleData: {
        evaluatedBatch: '2026 CS Batch',
        observedStrength: 'Strong SQL theory & algorithmic problem solving',
        observedWeakness: '68% gap in API design & Docker containerization'
      }
    },
    {
      id: 7,
      title: 'Stage 7: University Curriculum Adaptation',
      role: 'University Board & Faculty',
      icon: Landmark,
      color: 'from-emerald-600 to-teal-600',
      tag: 'Self-Correcting Ecosystem',
      headline: 'Quantified evidence drives immediate syllabus and lab reform',
      detail: 'The University Dashboard generates an automated recommendation: "Add REST API & Docker module to Semester 5 Web Tech Lab — 68% gap detected in final-year CS applicants." The Academic Board approves it with one click!',
      exampleData: {
        action: 'Approve Curriculum Update for CS504 Web Lab',
        reform: 'Replace legacy PHP module with FastAPI + Docker container lab',
        impact: 'Next year\'s graduating batch enters with 96%+ direct hire readiness!'
      }
    }
  ];

  const handlePlaySimulation = () => {
    setIsPlaying(true);
    let step = 0;
    setActiveStep(0);
    const interval = setInterval(() => {
      step++;
      if (step < loopStages.length) {
        setActiveStep(step);
      } else {
        clearInterval(interval);
        setIsPlaying(false);
      }
    }, 2800);
  };

  const currentStage = loopStages[activeStep];
  const Icon = currentStage.icon;

  return (
    <div className="space-y-8 animate-fadeIn">
      
      {/* Hero Header */}
      <div className="glass-panel rounded-2xl p-6 sm:p-8 relative overflow-hidden border border-slate-200/80 dark:border-slate-800">
        <div className="absolute top-0 right-0 -mt-8 -mr-8 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="relative flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          
          <div className="flex items-center gap-4 sm:gap-5">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-indigo-600 via-purple-600 to-pink-600 flex items-center justify-center text-white text-2xl shadow-lg shadow-indigo-500/20">
              <RotateCcw className="w-8 h-8 animate-spin-slow" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2.5">
                <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                  The Closed-Loop Self-Reinforcing Simulation
                </h1>
                <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-indigo-50 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800">
                  Continuous Self-Correction
                </span>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1 max-w-2xl">
                Unlike one-directional job boards, every match, gap, and hiring outcome becomes training data that continuously refines university curricula and student preparation.
              </p>
            </div>
          </div>

          <button
            onClick={handlePlaySimulation}
            disabled={isPlaying}
            className="px-5 py-3 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white text-xs sm:text-sm font-bold flex items-center gap-2 shadow-lg shadow-indigo-500/25 transition-all disabled:opacity-60"
          >
            <Play className="w-4 h-4 fill-current" />
            <span>{isPlaying ? 'Running Simulation...' : 'Run Automated Full Cycle'}</span>
          </button>

        </div>

        {/* 7-Step Progression Pipeline Bar */}
        <div className="mt-8 pt-6 border-t border-slate-200/70 dark:border-slate-800/70">
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2">
            {loopStages.map((stage, idx) => {
              const isCurrent = activeStep === idx;
              const isCompleted = activeStep > idx;
              return (
                <button
                  key={stage.id}
                  onClick={() => setActiveStep(idx)}
                  className={`p-2.5 rounded-xl text-left transition-all border ${
                    isCurrent
                      ? 'bg-indigo-50 dark:bg-indigo-950/80 border-indigo-500 shadow-md'
                      : isCompleted
                      ? 'bg-white dark:bg-slate-800/80 border-emerald-300 dark:border-emerald-800/60'
                      : 'bg-white/40 dark:bg-slate-800/30 border-slate-200/60 dark:border-slate-800 text-slate-400'
                  }`}
                >
                  <div className="flex items-center justify-between text-[10px] font-bold">
                    <span className={isCurrent ? 'text-indigo-600 dark:text-indigo-400' : isCompleted ? 'text-emerald-600' : 'text-slate-400'}>
                      Step {stage.id}
                    </span>
                    {isCompleted && <span className="text-emerald-500">✓</span>}
                  </div>
                  <p className="text-xs font-bold text-slate-800 dark:text-slate-200 mt-1 line-clamp-1">
                    {stage.title.split(': ')[1]}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Main Focus Card for the Active Loop Stage */}
      <div className="glass-card p-6 sm:p-8 space-y-6 border-l-8 border-indigo-600">
        
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-3">
            <div className={`w-12 h-12 rounded-2xl bg-gradient-to-tr ${currentStage.color} flex items-center justify-center text-white shadow-md`}>
              <Icon className="w-6 h-6" />
            </div>
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                {currentStage.tag} • {currentStage.role}
              </span>
              <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white">
                {currentStage.title}
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setActiveStep(prev => Math.max(0, prev - 1))}
              disabled={activeStep === 0}
              className="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-600 dark:text-slate-300 disabled:opacity-30"
            >
              Previous
            </button>
            <button
              onClick={() => setActiveStep(prev => (prev + 1) % loopStages.length)}
              className="px-4 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold flex items-center gap-1 shadow-sm"
            >
              <span>{activeStep === loopStages.length - 1 ? 'Restart Loop (Stage 1) ➔' : 'Next Stage'}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Narrative & Deep Explanation */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">
              {currentStage.headline}
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed font-medium">
              {currentStage.detail}
            </p>

            <div className="p-4 rounded-xl bg-indigo-50/70 dark:bg-indigo-950/40 border border-indigo-100 dark:border-indigo-800/50 text-xs text-indigo-900 dark:text-indigo-200 space-y-1">
              <span className="font-bold flex items-center gap-1.5 text-indigo-700 dark:text-indigo-300">
                <Lightbulb className="w-4 h-4" />
                Why this step transforms the traditional paradigm:
              </span>
              <p className="text-slate-600 dark:text-slate-400">
                {activeStep === 0 && 'Turns passive job descriptions into structured skill vectors that students and colleges can immediately analyze.'}
                {activeStep === 1 && 'Eliminates multi-year syllabus lag by surfacing trending competencies as they happen in real industry postings.'}
                {activeStep === 2 && 'Replaces vague resume rejection with an exact, mathematical set-difference diagnosis (Required − Student = Gap).'}
                {activeStep === 3 && 'Converts a discouraging rejection into an actionable micro-roadmap that can be completed in days.'}
                {activeStep === 4 && 'Provides companies with explainable candidate shortlists with calculated onboarding training hours instead of raw resume screening.'}
                {activeStep === 5 && 'Captures recruiter panel findings as reusable feedback data rather than letting it evaporate after interview calls.'}
                {activeStep === 6 && 'Closes the loop by giving college academic boards evidence-based justifications to modernize labs and syllabus!'}
              </p>
            </div>
          </div>

          {/* Live Data Payload Box */}
          <div className="p-5 rounded-2xl bg-slate-900 text-slate-100 space-y-3 font-mono text-xs shadow-inner">
            <div className="flex items-center justify-between text-slate-400 border-b border-slate-800 pb-2">
              <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-400">Live Stage Payload</span>
              <span className="text-[10px]">JSON Schema</span>
            </div>

            <div className="space-y-2 pt-1">
              {Object.entries(currentStage.exampleData).map(([key, value]) => (
                <div key={key} className="space-y-0.5">
                  <span className="text-slate-400 text-[11px]">"{key}":</span>
                  <div className="pl-3 text-emerald-400 font-semibold">
                    {Array.isArray(value) ? (
                      <div className="space-y-1 pl-1">
                        {value.map((v, i) => (
                          <div key={i} className="text-amber-300">{v}</div>
                        ))}
                      </div>
                    ) : (
                      <span>"{value}"</span>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-3 border-t border-slate-800 flex items-center justify-between text-[10px] text-slate-500 font-sans">
              <span>Status: Synchronized Across 3 Portals</span>
              <span className="text-emerald-400 font-bold">● Active</span>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
}
