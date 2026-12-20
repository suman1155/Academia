import React from 'react';
import { useTheme } from '../context/ThemeContext';
import { 
  GraduationCap, 
  Building2, 
  Landmark, 
  RotateCcw, 
  Sun, 
  Moon, 
  Sparkles, 
  RefreshCw, 
  CheckCircle2,
  ChevronDown
} from 'lucide-react';

export default function Navbar({ 
  currentRole, 
  setCurrentRole, 
  students, 
  selectedStudentId, 
  setSelectedStudentId,
  onResetDb
}) {
  const { theme, toggleTheme, isDark } = useTheme();

  const roles = [
    { id: 'student', label: 'Student Portal', icon: GraduationCap, badge: 'Living Profile & Gaps' },
    { id: 'industry', label: 'Industry Portal', icon: Building2, badge: 'Job Match & Shortlist' },
    { id: 'university', label: 'University Dashboard', icon: Landmark, badge: 'Curriculum Intelligence' },
    { id: 'simulator', label: 'Closed-Loop Simulator', icon: RotateCcw, badge: '7-Stage Cycle' },
  ];

  const currentStudent = students.find(s => s.id === selectedStudentId);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-200 dark:border-slate-800 bg-white/85 dark:bg-slate-900/85 backdrop-blur-md transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo & Portal Title */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 via-indigo-500 to-purple-500 flex items-center justify-center text-white shadow-md shadow-indigo-500/20">
              <Sparkles className="w-5 h-5 animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-lg tracking-tight bg-gradient-to-r from-indigo-600 to-violet-600 dark:from-indigo-400 dark:to-violet-400 bg-clip-text text-transparent">
                  Academia–Industry
                </span>
                <span className="text-xs px-2 py-0.5 rounded-full font-semibold bg-indigo-100 text-indigo-700 dark:bg-indigo-950/70 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800">
                  AI Closed-Loop
                </span>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 font-medium hidden sm:block">
                Unified Skill Intelligence & Curriculum Evolution Portal
              </p>
            </div>
          </div>

          {/* Role Navigation Switcher */}
          <nav className="hidden md:flex items-center gap-1 bg-slate-100 dark:bg-slate-800/70 p-1 rounded-xl border border-slate-200 dark:border-slate-700/60">
            {roles.map(role => {
              const Icon = role.icon;
              const isActive = currentRole === role.id;
              return (
                <button
                  key={role.id}
                  onClick={() => setCurrentRole(role.id)}
                  className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-sm font-medium transition-all duration-150 ${
                    isActive
                      ? 'bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-sm border border-slate-200/60 dark:border-slate-700'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 hover:bg-slate-200/50 dark:hover:bg-slate-700/50'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? 'text-indigo-600 dark:text-indigo-400' : ''}`} />
                  <span>{role.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Right Actions: Student Switcher, Dark/Light Toggle, Reset */}
          <div className="flex items-center gap-2 sm:gap-3">
            
            {/* Student Selector (Active when on student view or general testing) */}
            {students && students.length > 0 && (
              <div className="relative group">
                <select
                  value={selectedStudentId}
                  onChange={(e) => setSelectedStudentId(e.target.value)}
                  className="appearance-none bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs sm:text-sm font-medium text-slate-700 dark:text-slate-200 rounded-lg pl-3 pr-8 py-1.5 focus:outline-none focus:ring-2 focus:ring-indigo-500 cursor-pointer shadow-sm"
                  title="Switch Active Student Persona"
                >
                  {students.map(std => (
                    <option key={std.id} value={std.id}>
                      👤 {std.name} ({std.cgpa} CGPA • {std.department.includes('Computer') ? 'CS' : std.department.split(' ')[0]})
                    </option>
                  ))}
                </select>
                <ChevronDown className="w-3.5 h-3.5 text-slate-400 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
            )}

            {/* Dark / Light Mode Toggle */}
            <button
              onClick={toggleTheme}
              aria-label="Toggle Dark and Light Mode"
              className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 transition-colors border border-slate-200 dark:border-slate-700 shadow-sm"
              title={`Switch to ${isDark ? 'Light' : 'Dark'} Mode`}
            >
              {isDark ? (
                <Sun className="w-4 h-4 text-amber-400 transition-transform rotate-0 hover:rotate-45" />
              ) : (
                <Moon className="w-4 h-4 text-indigo-600 transition-transform -rotate-12 hover:rotate-0" />
              )}
            </button>

            {/* Database Reset Button */}
            <button
              onClick={onResetDb}
              aria-label="Reset Seed Data"
              className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-100 transition-colors border border-slate-200 dark:border-slate-700 shadow-sm hidden sm:flex items-center gap-1.5 text-xs font-medium"
              title="Reset Database to Default Seed State"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Reset Data</span>
            </button>

          </div>
        </div>

        {/* Mobile Navigation Row */}
        <div className="flex md:hidden overflow-x-auto py-2 gap-1 border-t border-slate-200/80 dark:border-slate-800/80 scrollbar-none">
          {roles.map(role => {
            const Icon = role.icon;
            const isActive = currentRole === role.id;
            return (
              <button
                key={role.id}
                onClick={() => setCurrentRole(role.id)}
                className={`flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-medium whitespace-nowrap ${
                  isActive
                    ? 'bg-indigo-600 text-white shadow-sm'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{role.label}</span>
              </button>
            );
          })}
        </div>

      </div>
    </header>
  );
}
