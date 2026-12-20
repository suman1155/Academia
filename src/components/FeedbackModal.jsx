import React, { useState } from 'react';
import { 
  X, 
  MessageSquarePlus, 
  Send, 
  Sparkles, 
  Building2, 
  Star, 
  AlertTriangle, 
  CheckCircle2,
  Plus,
  Trash2
} from 'lucide-react';

export default function FeedbackModal({ onClose, onFeedbackSubmitted }) {
  const [formData, setFormData] = useState({
    companyName: 'Nexus Cloud Systems',
    department: 'Computer Science & Engineering',
    batchYear: '2026 Batch',
    hiringRole: 'Python Backend Intern',
    candidatesEvaluated: 15,
    candidatesShortlisted: 3,
    rating: 4.0,
    strengths: 'Solid fundamentals in SQL normalization, data structures, and Python core scripting syntax.',
    weaknesses: '68% of candidates were unfamiliar with REST API routing conventions, HTTP status codes, and containerizing backend code with Docker. Required 2-3 weeks remedial training.',
  });

  const [recommendedTopics, setRecommendedTopics] = useState([
    'FastAPI / Flask REST API Architecture & OpenAPI',
    'Docker Compose & Microservice Containerization',
    'Postman / Automated API Integration Testing'
  ]);

  const [newTopic, setNewTopic] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleAddTopic = () => {
    if (!newTopic.trim()) return;
    setRecommendedTopics(prev => [...prev, newTopic.trim()]);
    setNewTopic('');
  };

  const handleRemoveTopic = (idx) => {
    setRecommendedTopics(prev => prev.filter((_, i) => i !== idx));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const payload = {
        companyId: 'comp_nexus',
        ...formData,
        candidatesEvaluated: parseInt(formData.candidatesEvaluated) || 10,
        candidatesShortlisted: parseInt(formData.candidatesShortlisted) || 2,
        rating: parseFloat(formData.rating) || 4.0,
        recommendedTopics
      };

      const res = await fetch('/api/industry-feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const data = await res.json();
      onFeedbackSubmitted(data);
      onClose();
    } catch (err) {
      alert('Error submitting feedback: ' + err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm animate-fadeIn">
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl">
        
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-slate-200 dark:border-slate-800 sticky top-0 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md z-10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-purple-50 dark:bg-purple-950/60 border border-purple-200 dark:border-purple-800 flex items-center justify-center text-purple-600 dark:text-purple-400">
              <MessageSquarePlus className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-lg text-slate-900 dark:text-white">
                Submit Post-Hiring Cycle Feedback
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Feed real candidate performance data directly into University Curriculum Dashboards
              </p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          <div className="p-3.5 bg-indigo-50/60 dark:bg-indigo-950/30 rounded-xl border border-indigo-100 dark:border-indigo-800/40 text-xs text-indigo-700 dark:text-indigo-300 flex items-center gap-2">
            <Sparkles className="w-4 h-4 flex-shrink-0" />
            <span>This feedback automatically triggers actionable curriculum recommendations on the University Dashboard to close identified batch gaps!</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Company Name
              </label>
              <input
                type="text"
                value={formData.companyName}
                onChange={e => setFormData({ ...formData, companyName: e.target.value })}
                className="w-full px-3.5 py-2 rounded-xl text-sm border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Evaluated Department
              </label>
              <select
                value={formData.department}
                onChange={e => setFormData({ ...formData, department: e.target.value })}
                className="w-full px-3.5 py-2 rounded-xl text-sm border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
              >
                <option>Computer Science & Engineering</option>
                <option>Information Technology</option>
                <option>AI & Data Science</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Role Evaluated
              </label>
              <input
                type="text"
                value={formData.hiringRole}
                onChange={e => setFormData({ ...formData, hiringRole: e.target.value })}
                className="w-full px-3.5 py-2 rounded-xl text-sm border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Overall Batch Preparedness Rating (1-5★)
              </label>
              <input
                type="number"
                step="0.1"
                min="1"
                max="5"
                value={formData.rating}
                onChange={e => setFormData({ ...formData, rating: e.target.value })}
                className="w-full px-3.5 py-2 rounded-xl text-sm border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Observed Batch Strengths
            </label>
            <textarea
              rows={2}
              value={formData.strengths}
              onChange={e => setFormData({ ...formData, strengths: e.target.value })}
              className="w-full px-3.5 py-2 rounded-xl text-sm border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Observed Skill Gaps & Weaknesses (Generates Curriculum Alert)
            </label>
            <textarea
              rows={2}
              value={formData.weaknesses}
              onChange={e => setFormData({ ...formData, weaknesses: e.target.value })}
              className="w-full px-3.5 py-2 rounded-xl text-sm border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
            />
          </div>

          {/* Recommended Curriculum Additions */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
              Specific Modules Recommended for College Labs & Syllabus
            </label>
            <div className="flex gap-2 mb-2">
              <input
                type="text"
                placeholder="e.g. Docker Containerization Lab (2-week module)"
                value={newTopic}
                onChange={e => setNewTopic(e.target.value)}
                onKeyDown={e => { if (e.key === 'Enter') { e.preventDefault(); handleAddTopic(); } }}
                className="flex-1 px-3 py-1.5 rounded-lg text-xs border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
              />
              <button
                type="button"
                onClick={handleAddTopic}
                className="px-3 py-1.5 rounded-lg bg-purple-600 text-white text-xs font-semibold hover:bg-purple-700 flex items-center gap-1"
              >
                <Plus className="w-3 h-3" />
                <span>Add</span>
              </button>
            </div>

            <div className="flex flex-wrap gap-2">
              {recommendedTopics.map((topic, idx) => (
                <span
                  key={idx}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-medium bg-purple-50 text-purple-700 dark:bg-purple-950/60 dark:text-purple-300 border border-purple-200 dark:border-purple-800"
                >
                  <span>{topic}</span>
                  <button
                    type="button"
                    onClick={() => handleRemoveTopic(idx)}
                    className="hover:text-purple-900 dark:hover:text-white"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </span>
              ))}
            </div>
          </div>

          {/* Footer */}
          <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="px-5 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold shadow-md shadow-purple-500/20 transition-all flex items-center gap-2"
            >
              <Send className="w-4 h-4" />
              <span>{submitting ? 'Submitting...' : 'Submit Feedback & Close Loop'}</span>
            </button>
          </div>
        </form>

      </div>
    </div>
  );
}
