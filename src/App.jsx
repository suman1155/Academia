import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import StudentHub from './components/StudentHub';
import IndustryPortal from './components/IndustryPortal';
import UniversityDashboard from './components/UniversityDashboard';
import ClosedLoopSimulator from './components/ClosedLoopSimulator';
import { 
  GraduationCap, 
  Building2, 
  Landmark, 
  RotateCcw, 
  Sparkles,
  Loader2,
  CheckCircle2,
  HelpCircle
} from 'lucide-react';

export default function App() {
  const [currentRole, setCurrentRole] = useState('student'); // 'student' | 'industry' | 'university' | 'simulator'
  const [students, setStudents] = useState([]);
  const [jobs, setJobs] = useState([]);
  const [skills, setSkills] = useState([]);
  const [selectedStudentId, setSelectedStudentId] = useState('std_rahul');
  const [loading, setLoading] = useState(true);
  const [toastMessage, setToastMessage] = useState(null);

  useEffect(() => {
    loadAllData();
  }, []);

  const loadAllData = async () => {
    setLoading(true);
    try {
      const [studentsRes, jobsRes, skillsRes] = await Promise.all([
        fetch('/api/students'),
        fetch('/api/jobs'),
        fetch('/api/skills')
      ]);

      const [studentsData, jobsData, skillsData] = await Promise.all([
        studentsRes.json(),
        jobsRes.json(),
        skillsRes.json()
      ]);

      setStudents(studentsData);
      setJobs(jobsData);
      setSkills(skillsData);

      if (studentsData.length > 0 && !selectedStudentId) {
        setSelectedStudentId(studentsData[0].id);
      }
    } catch (err) {
      console.error('Error loading initial data:', err);
    } finally {
      setLoading(false);
    }
  };

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 4000);
  };

  const handleResetDb = async () => {
    if (confirm('Reset all demo data back to default initial state?')) {
      try {
        await fetch('/api/reset-db', { method: 'POST' });
        await loadAllData();
        showToast('Database reset to initial state!');
      } catch (err) {
        alert('Error resetting database: ' + err.message);
      }
    }
  };

  const handleStudentUpdated = (updatedStudent) => {
    setStudents(prev => prev.map(s => s.id === updatedStudent.id ? updatedStudent : s));
    showToast(`Profile updated: ${updatedStudent.name} verified new credentials!`);
  };

  const handleJobCreated = (newJob) => {
    setJobs(prev => [newJob, ...prev]);
    showToast(`New requirement posted: ${newJob.title}!`);
  };

  const handleFeedbackSubmitted = (feedback) => {
    showToast('Hiring feedback recorded! University curriculum alerts updated.');
  };

  const currentStudent = students.find(s => s.id === selectedStudentId) || students[0];

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 dark:bg-[#0b0f19] dark:text-slate-100 transition-colors duration-200">
      
      {/* Top Navigation Bar */}
      <Navbar
        currentRole={currentRole}
        setCurrentRole={setCurrentRole}
        students={students}
        selectedStudentId={selectedStudentId}
        setSelectedStudentId={setSelectedStudentId}
        onResetDb={handleResetDb}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {loading ? (
          <div className="py-24 flex flex-col items-center justify-center gap-4 text-slate-500">
            <Loader2 className="w-10 h-10 animate-spin text-indigo-600" />
            <p className="text-sm font-medium">Synchronizing live academia-industry database...</p>
          </div>
        ) : (
          <>
            {currentRole === 'student' && (
              <StudentHub
                student={currentStudent}
                jobs={jobs}
                skills={skills}
                onStudentUpdated={handleStudentUpdated}
              />
            )}

            {currentRole === 'industry' && (
              <IndustryPortal
                jobs={jobs}
                skills={skills}
                onJobCreated={handleJobCreated}
                onFeedbackSubmitted={handleFeedbackSubmitted}
              />
            )}

            {currentRole === 'university' && (
              <UniversityDashboard
                onRecommendationApproved={() => showToast('Curriculum recommendation approved and integrated into syllabus!')}
              />
            )}

            {currentRole === 'simulator' && (
              <ClosedLoopSimulator />
            )}
          </>
        )}

      </main>

      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 p-4 rounded-xl bg-slate-900 text-white dark:bg-white dark:text-slate-900 shadow-2xl border border-slate-700 dark:border-slate-300 flex items-center gap-3 animate-fadeIn">
          <CheckCircle2 className="w-5 h-5 text-emerald-400 dark:text-emerald-600 flex-shrink-0" />
          <span className="text-xs sm:text-sm font-semibold">{toastMessage}</span>
        </div>
      )}

      {/* Footer */}
      <footer className="border-t border-slate-200 dark:border-slate-800/80 bg-white/50 dark:bg-slate-900/50 py-8 text-center text-xs text-slate-500 dark:text-slate-400 mt-12 transition-colors">
        <div className="max-w-7xl mx-auto px-4 space-y-2">
          <div className="flex flex-wrap items-center justify-center gap-4 text-xs font-semibold">
            <button onClick={() => setCurrentRole('student')} className="hover:text-indigo-600 dark:hover:text-indigo-400">🎓 Student Portal</button>
            <span>•</span>
            <button onClick={() => setCurrentRole('industry')} className="hover:text-indigo-600 dark:hover:text-indigo-400">🏢 Industry Portal</button>
            <span>•</span>
            <button onClick={() => setCurrentRole('university')} className="hover:text-indigo-600 dark:hover:text-indigo-400">🏛️ University Dashboard</button>
            <span>•</span>
            <button onClick={() => setCurrentRole('simulator')} className="hover:text-indigo-600 dark:hover:text-indigo-400">🔄 7-Stage Closed-Loop Simulator</button>
          </div>
          <p className="pt-2 text-[11px]">
            Academia–Industry Collaboration Portal • Unified Real-Time Dataset Architecture
          </p>
        </div>
      </footer>

    </div>
  );
}
