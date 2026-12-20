import React, { useState, useEffect } from 'react';
import { 
  Landmark, 
  TrendingUp, 
  TrendingDown, 
  AlertTriangle, 
  CheckCircle2, 
  BookOpen, 
  Users, 
  Building2, 
  Briefcase, 
  Layers, 
  ArrowUpRight, 
  Check, 
  Clock, 
  BarChart3,
  Sparkles,
  RefreshCw
} from 'lucide-react';
import { 
  ResponsiveContainer, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  Tooltip, 
  Legend, 
  CartesianGrid,
  Cell
} from 'recharts';

export default function UniversityDashboard({ onRecommendationApproved }) {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [filterDepartment, setFilterDepartment] = useState('All');
  const [approvingId, setApprovingId] = useState(null);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/university/stats');
      if (res.ok) {
        const data = await res.json();
        setStats(data);
      }
    } catch (err) {
      console.error('Error fetching university stats:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleApproveRecommendation = async (recId) => {
    setApprovingId(recId);
    try {
      const res = await fetch(`/api/curriculum-recommendations/${recId}/status`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: 'Approved for 2026-2027 Syllabus' })
      });
      if (res.ok) {
        fetchStats();
        if (onRecommendationApproved) onRecommendationApproved(recId);
      }
    } catch (err) {
      alert('Error updating recommendation: ' + err.message);
    } finally {
      setApprovingId(null);
    }
  };

  if (loading || !stats) {
    return (
      <div className="py-20 flex flex-col items-center justify-center gap-3 text-slate-500">
        <RefreshCw className="w-8 h-8 animate-spin text-indigo-600" />
        <p className="text-sm">Aggregating batch readiness metrics & industry telemetry...</p>
      </div>
    );
  }

  // Prepare chart data for Skill Demand vs Student Preparedness
  const chartData = stats.skillDemandVsStudentPreparedness.slice(0, 8).map(s => ({
    name: s.skillName,
    "Student Readiness %": s.studentReadinessPct,
    "Industry Demand Index": Math.min(100, s.industryDemandScore),
    gap: s.gapPercentage
  }));

  return (
    <div className="space-y-8 animate-fadeIn">
      
      {/* University Header Banner */}
      <div className="glass-panel rounded-2xl p-6 sm:p-8 relative overflow-hidden border border-slate-200/80 dark:border-slate-800">
        <div className="absolute top-0 right-0 -mt-8 -mr-8 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="relative flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          
          <div className="flex items-center gap-4 sm:gap-5">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-emerald-600 via-teal-600 to-indigo-600 flex items-center justify-center text-white text-2xl shadow-lg shadow-emerald-500/20">
              🏛️
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2.5">
                <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                  University Curriculum & Placement Dashboard
                </h1>
                <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-50 dark:bg-emerald-950/70 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
                  Evidence-Based Reform
                </span>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1 max-w-2xl">
                Real-time visibility into student cohort readiness against live hiring demand, empowering department boards with quantified syllabus intervention data.
              </p>
            </div>
          </div>

          <button
            onClick={fetchStats}
            className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 text-xs font-bold flex items-center gap-2 transition-colors border border-slate-200 dark:border-slate-700 shadow-sm"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Sync Live Telemetry</span>
          </button>

        </div>

        {/* High-Level Metric Tiles */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6 pt-6 border-t border-slate-200/70 dark:border-slate-800/70">
          <div className="p-4 rounded-xl bg-white/60 dark:bg-slate-800/40 border border-slate-200/60 dark:border-slate-700/60">
            <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">Average Cohort Readiness</span>
            <div className="text-2xl sm:text-3xl font-black text-indigo-600 dark:text-indigo-400 mt-1">
              {stats.averageBatchReadiness}%
            </div>
            <p className="text-[10px] text-slate-500 mt-0.5">Across Final & Pre-Final Batches</p>
          </div>

          <div className="p-4 rounded-xl bg-white/60 dark:bg-slate-800/40 border border-slate-200/60 dark:border-slate-700/60">
            <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">Active Hiring Partners</span>
            <div className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white mt-1">
              {stats.activeIndustryPartners}
            </div>
            <p className="text-[10px] text-emerald-600 dark:text-emerald-400 font-semibold mt-0.5">+2 Partner Pipelines</p>
          </div>

          <div className="p-4 rounded-xl bg-white/60 dark:bg-slate-800/40 border border-slate-200/60 dark:border-slate-700/60">
            <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">Systemic Gaps Detected</span>
            <div className="text-2xl sm:text-3xl font-black text-rose-600 dark:text-rose-400 mt-1">
              3 Gaps
            </div>
            <p className="text-[10px] text-slate-500 mt-0.5">REST API, Docker, CI/CD</p>
          </div>

          <div className="p-4 rounded-xl bg-white/60 dark:bg-slate-800/40 border border-slate-200/60 dark:border-slate-700/60">
            <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">Curriculum Action Items</span>
            <div className="text-2xl sm:text-3xl font-black text-purple-600 dark:text-purple-400 mt-1">
              {stats.curriculumRecommendations.length}
            </div>
            <p className="text-[10px] text-purple-600 dark:text-purple-400 font-semibold mt-0.5">Ready for Board Review</p>
          </div>
        </div>
      </div>

      {/* SECTION 1: Actionable Curriculum Recommendations (Module 7 Climax) */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
              <span>Evidence-Based Curriculum Recommendations</span>
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Automated interventions synthesized directly from aggregate student skill gaps & partner hiring feedback
            </p>
          </div>
          <span className="text-xs px-2.5 py-1 rounded-full bg-indigo-50 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300 font-bold">
            Loop Feedback Stage 7
          </span>
        </div>

        <div className="grid grid-cols-1 gap-4">
          {stats.curriculumRecommendations.map((rec) => {
            const isApproved = rec.status.includes('Approved');
            return (
              <div 
                key={rec.id}
                className={`glass-card p-5 sm:p-6 border-l-4 transition-all ${
                  isApproved ? 'border-emerald-500 bg-emerald-50/10' : 'border-indigo-600'
                }`}
              >
                <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
                  
                  <div className="space-y-2 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                        {rec.department}
                      </span>
                      <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-indigo-50 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300">
                        {rec.targetCourse}
                      </span>
                      <span className={`text-xs px-2.5 py-0.5 rounded-full font-bold ${
                        isApproved
                          ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-800'
                          : 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300 border border-amber-300 dark:border-amber-800'
                      }`}>
                        {rec.status}
                      </span>
                    </div>

                    <h3 className="font-extrabold text-base text-slate-900 dark:text-white">
                      {rec.title}
                    </h3>

                    {/* Quantified Reason & Hiring Data (Worked Example context) */}
                    <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/60 dark:border-slate-700/60 text-xs space-y-1.5">
                      <p className="text-slate-700 dark:text-slate-300 leading-relaxed font-medium">
                        <strong className="text-rose-600 dark:text-rose-400">Quantified Gap Evidence: </strong>
                        {rec.reason}
                      </p>
                      <p className="text-slate-600 dark:text-slate-400">
                        <strong className="text-indigo-600 dark:text-indigo-400">Recommended Syllabus Action: </strong>
                        {rec.recommendedAction}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-4 text-[11px] font-medium text-slate-400">
                      <span>📊 Affected Students: <strong className="text-slate-700 dark:text-slate-200">{rec.affectedStudentsCount} ({rec.affectedStudentsPct}%)</strong></span>
                      <span>📅 Placement Cycle: <strong className="text-slate-700 dark:text-slate-200">{rec.hiringCycle}</strong></span>
                    </div>
                  </div>

                  {/* Approve Button */}
                  <div className="w-full lg:w-auto flex items-center justify-end flex-shrink-0">
                    {isApproved ? (
                      <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 px-4 py-2.5 rounded-xl border border-emerald-200 dark:border-emerald-800">
                        <Check className="w-4 h-4" />
                        <span>Integrated into 2026-27 Syllabus</span>
                      </div>
                    ) : (
                      <button
                        onClick={() => handleApproveRecommendation(rec.id)}
                        disabled={approvingId === rec.id}
                        className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shadow-md shadow-indigo-500/20 transition-all flex items-center justify-center gap-2"
                      >
                        <CheckCircle2 className="w-4 h-4" />
                        <span>{approvingId === rec.id ? 'Approving...' : 'Approve for Next Semester Syllabus'}</span>
                      </button>
                    )}
                  </div>

                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* SECTION 2: Skill Demand vs Student Preparedness Visualization & Trend Radar */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left: Recharts Bar Chart (Readiness vs Industry Demand) */}
        <div className="lg:col-span-2 glass-card p-6 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-bold text-base text-slate-900 dark:text-white">
                Student Cohort Readiness vs. Industry Demand Index
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Visualizing systemic skill discrepancies across current enrolled batches
              </p>
            </div>
            <span className="text-xs px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 font-semibold text-slate-600 dark:text-slate-300">
              Department: CSE
            </span>
          </div>

          <div className="h-72 w-full pt-4">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 20 }}>
                <CartesianGrid strokeDasharray="3 3" opacity={0.15} />
                <XAxis 
                  dataKey="name" 
                  tick={{ fontSize: 11, fill: '#888' }} 
                  angle={-20}
                  textAnchor="end"
                />
                <YAxis tick={{ fontSize: 11, fill: '#888' }} />
                <Tooltip 
                  contentStyle={{
                    backgroundColor: '#1e1b4b',
                    borderColor: '#4338ca',
                    borderRadius: '12px',
                    color: '#fff',
                    fontSize: '12px'
                  }}
                />
                <Legend wrapperStyle={{ fontSize: '11px', paddingTop: '10px' }} />
                <Bar dataKey="Student Readiness %" fill="#6366f1" radius={[4, 4, 0, 0]} />
                <Bar dataKey="Industry Demand Index" fill="#10b981" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Right: Industry Skill Demand Map & Growth Trends (Module 2) */}
        <div className="glass-card p-6 space-y-4">
          <div>
            <h3 className="font-bold text-base text-slate-900 dark:text-white">
              Live Industry Skill Demand Map
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Constantly updated taxonomy of rising vs declining skills
            </p>
          </div>

          <div className="space-y-3 pt-2">
            {stats.skillDemandVsStudentPreparedness.slice(0, 6).map((skill, idx) => {
              const isTrendingUp = skill.trend === 'trending_up';
              const isDeclining = skill.trend === 'declining';
              return (
                <div 
                  key={idx}
                  className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200/60 dark:border-slate-700/60 flex items-center justify-between"
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-xs text-slate-900 dark:text-white">{skill.skillName}</span>
                      <span className="text-[10px] px-1.5 py-0.2 rounded font-medium bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300">
                        {skill.category}
                      </span>
                    </div>
                    <p className="text-[10px] text-slate-400 mt-0.5">
                      Cohort Gap: <strong className="text-rose-500 font-semibold">{skill.gapPercentage}% missing</strong>
                    </p>
                  </div>

                  <div className="flex items-center gap-1.5 text-xs font-bold">
                    {isTrendingUp ? (
                      <span className="flex items-center gap-0.5 text-emerald-600 dark:text-emerald-400">
                        <TrendingUp className="w-3.5 h-3.5" />
                        {skill.growthRate}
                      </span>
                    ) : isDeclining ? (
                      <span className="flex items-center gap-0.5 text-rose-500">
                        <TrendingDown className="w-3.5 h-3.5" />
                        {skill.growthRate}
                      </span>
                    ) : (
                      <span className="text-slate-400">
                        {skill.growthRate}
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>

      {/* SECTION 3: Recent Industry Hiring Feedback Feed */}
      <div className="glass-card p-6 space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-bold text-base text-slate-900 dark:text-white">
              Direct Industry Feedback Telemetry (From Hiring Drives)
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Qualitative feedback submitted by recruiter engineering panels
            </p>
          </div>
          <span className="text-xs px-2.5 py-1 rounded-lg bg-purple-50 text-purple-700 dark:bg-purple-950 dark:text-purple-300 font-semibold">
            {stats.industryFeedback.length} Hiring Reports
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
          {stats.industryFeedback.map((fb) => (
            <div key={fb.id} className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200/70 dark:border-slate-700/60 space-y-2.5">
              <div className="flex items-start justify-between">
                <div>
                  <h4 className="font-bold text-xs sm:text-sm text-slate-900 dark:text-white">
                    {fb.companyName} • {fb.hiringRole}
                  </h4>
                  <p className="text-[11px] text-slate-400">
                    {fb.department} • {fb.batchYear} • Evaluated {fb.candidatesEvaluated} Candidates
                  </p>
                </div>
                <span className="text-xs font-bold text-amber-500 flex items-center">
                  ⭐ {fb.rating}★
                </span>
              </div>

              <div className="space-y-1.5 text-xs">
                <p className="text-emerald-700 dark:text-emerald-300">
                  <strong>Strengths: </strong>{fb.strengths}
                </p>
                <p className="text-rose-700 dark:text-rose-300">
                  <strong>Weaknesses / Remedial Needs: </strong>{fb.weaknesses}
                </p>
              </div>

              <div className="flex flex-wrap gap-1 pt-1">
                {fb.recommendedTopics.map((topic, tIdx) => (
                  <span key={tIdx} className="text-[10px] px-2 py-0.5 rounded-full font-medium bg-purple-50 dark:bg-purple-950 text-purple-700 dark:text-purple-300 border border-purple-200 dark:border-purple-800">
                    {topic}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
