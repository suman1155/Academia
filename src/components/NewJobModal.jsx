import React, { useState } from 'react';
import { 
  X, 
  Plus, 
  Trash2, 
  Building2, 
  Briefcase, 
  Sliders, 
  CheckCircle2,
  AlertCircle
} from 'lucide-react';

export default function NewJobModal({ skills, onClose, onJobCreated }) {
  const [formData, setFormData] = useState({
    title: '',
    roleType: 'Internship (6 Months) → PPO',
    location: 'Bengaluru / Hybrid',
    stipend: '₹40,000 / month',
    minCgpa: 7.5,
    maxBacklogs: 0,
    allowedBranches: ['Computer Science & Engineering', 'Information Technology'],
    description: '',
  });

  const [selectedSkills, setSelectedSkills] = useState([
    { skillId: 'sk_python', importance: 'Critical', weight: 40, requiredProficiency: 'Intermediate' },
    { skillId: 'sk_sql', importance: 'Critical', weight: 30, requiredProficiency: 'Intermediate' },
    { skillId: 'sk_rest_api', importance: 'Important', weight: 30, requiredProficiency: 'Intermediate' },
  ]);

  const [saving, setSaving] = useState(false);

  const handleAddSkillRow = () => {
    const available = skills.find(s => !selectedSkills.some(ss => ss.skillId === s.id));
    if (!available) return;
    setSelectedSkills(prev => [
      ...prev,
      { skillId: available.id, importance: 'Important', weight: 20, requiredProficiency: 'Intermediate' }
    ]);
  };

  const handleRemoveSkillRow = (idx) => {
    setSelectedSkills(prev => prev.filter((_, i) => i !== idx));
  };

  const handleSkillChange = (idx, field, value) => {
    setSelectedSkills(prev => {
      const copy = [...prev];
      copy[idx] = { ...copy[idx], [field]: value };
      return copy;
    });
  };

  const totalWeight = selectedSkills.reduce((acc, s) => acc + (Number(s.weight) || 0), 0);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.title || selectedSkills.length === 0) {
      alert('Please fill out the job title and add at least one required skill.');
      return;
    }

    setSaving(true);
    try {
      const payload = {
        companyId: 'comp_nexus', // default to active company partner
        ...formData,
        minCgpa: parseFloat(formData.minCgpa),
        maxBacklogs: parseInt(formData.maxBacklogs),
        requiredSkills: selectedSkills.map(s => ({
          ...s,
          weight: parseInt(s.weight) || 20
        }))
      };

      const res = await fetch('/api/jobs', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const newJob = await res.json();
      onJobCreated(newJob);
      onClose();
    } catch (err) {
      alert('Error creating job posting: ' + err.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm animate-fadeIn">
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl w-full max-w-3xl max-h-[90vh] overflow-y-auto shadow-2xl">
        
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-slate-200 dark:border-slate-800 sticky top-0 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md z-10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-200 dark:border-indigo-800 flex items-center justify-center text-indigo-600 dark:text-indigo-400">
              <Briefcase className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-lg text-slate-900 dark:text-white">
                Post Structured Requirement & Opening
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Define weighted skill taxonomies to receive explainable, AI-ranked candidate shortlists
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

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Role Title *
              </label>
              <input
                type="text"
                required
                placeholder="e.g. Distributed Systems Backend Intern"
                value={formData.title}
                onChange={e => setFormData({ ...formData, title: e.target.value })}
                className="w-full px-3.5 py-2 rounded-xl text-sm border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 focus:ring-2 focus:ring-indigo-500 text-slate-900 dark:text-white"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Role Type
              </label>
              <select
                value={formData.roleType}
                onChange={e => setFormData({ ...formData, roleType: e.target.value })}
                className="w-full px-3.5 py-2 rounded-xl text-sm border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-indigo-500"
              >
                <option>Internship (6 Months) → PPO</option>
                <option>Internship (3 Months Summer)</option>
                <option>Full-Time Graduate Role</option>
                <option>Live Industry Project Statement</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Location
              </label>
              <input
                type="text"
                value={formData.location}
                onChange={e => setFormData({ ...formData, location: e.target.value })}
                className="w-full px-3.5 py-2 rounded-xl text-sm border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Stipend / Compensation
              </label>
              <input
                type="text"
                value={formData.stipend}
                onChange={e => setFormData({ ...formData, stipend: e.target.value })}
                className="w-full px-3.5 py-2 rounded-xl text-sm border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Min. Academic CGPA Cutoff
              </label>
              <input
                type="number"
                step="0.1"
                min="0"
                max="10"
                value={formData.minCgpa}
                onChange={e => setFormData({ ...formData, minCgpa: e.target.value })}
                className="w-full px-3.5 py-2 rounded-xl text-sm border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Max Allowed Active Backlogs
              </label>
              <input
                type="number"
                min="0"
                max="10"
                value={formData.maxBacklogs}
                onChange={e => setFormData({ ...formData, maxBacklogs: e.target.value })}
                className="w-full px-3.5 py-2 rounded-xl text-sm border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Job Description & Problem Statement Overview
            </label>
            <textarea
              rows={2}
              value={formData.description}
              onChange={e => setFormData({ ...formData, description: e.target.value })}
              placeholder="Detail the technical responsibilities and project scope..."
              className="w-full px-3.5 py-2 rounded-xl text-sm border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          {/* Structured Skill Mapping */}
          <div className="space-y-3 pt-2 border-t border-slate-200 dark:border-slate-800">
            <div className="flex items-center justify-between">
              <div>
                <h4 className="font-bold text-sm text-slate-900 dark:text-white">
                  Structured Skill Requirements & Importance Weighting
                </h4>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Total Weight: <span className={totalWeight === 100 ? 'text-emerald-600 font-bold' : 'text-amber-600 font-bold'}>{totalWeight}%</span> (Aim for 100%)
                </p>
              </div>
              <button
                type="button"
                onClick={handleAddSkillRow}
                className="px-3 py-1.5 rounded-lg bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 text-xs font-bold border border-indigo-200 dark:border-indigo-800 flex items-center gap-1.5 hover:bg-indigo-100 transition-colors"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Skill</span>
              </button>
            </div>

            <div className="space-y-2">
              {selectedSkills.map((s, idx) => (
                <div key={idx} className="flex flex-wrap sm:flex-nowrap items-center gap-2.5 p-3 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-700/60">
                  <select
                    value={s.skillId}
                    onChange={e => handleSkillChange(idx, 'skillId', e.target.value)}
                    className="flex-1 min-w-[140px] px-2.5 py-1.5 rounded-lg text-xs font-medium bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
                  >
                    {skills.map(sk => (
                      <option key={sk.id} value={sk.id}>
                        {sk.name} ({sk.category})
                      </option>
                    ))}
                  </select>

                  <select
                    value={s.importance}
                    onChange={e => handleSkillChange(idx, 'importance', e.target.value)}
                    className="px-2.5 py-1.5 rounded-lg text-xs font-medium bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
                  >
                    <option value="Critical">Critical (Core)</option>
                    <option value="Important">Important</option>
                    <option value="Preferred">Preferred (Nice to have)</option>
                  </select>

                  <div className="flex items-center gap-1">
                    <input
                      type="number"
                      min="5"
                      max="100"
                      step="5"
                      value={s.weight}
                      onChange={e => handleSkillChange(idx, 'weight', e.target.value)}
                      className="w-16 px-2 py-1.5 rounded-lg text-xs font-semibold bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-center text-slate-900 dark:text-white"
                    />
                    <span className="text-xs font-bold text-slate-400">%</span>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleRemoveSkillRow(idx)}
                    className="p-1.5 rounded-lg text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Footer Actions */}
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
              disabled={saving}
              className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shadow-md shadow-indigo-500/20 transition-all flex items-center gap-2"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>{saving ? 'Publishing...' : 'Publish Opening & Ingest into Skill Map'}</span>
            </button>
          </div>
        </form>

      </div>
    </div>
  );
}
