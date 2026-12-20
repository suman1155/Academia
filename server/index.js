import express from 'express';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';
import { db } from './db.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DIST_PATH = path.join(__dirname, '../dist');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Serve static assets if built
app.use(express.static(DIST_PATH));

// Log incoming requests
app.use((req, res, next) => {
  console.log(`[API] ${req.method} ${req.url}`);
  next();
});

// Skills Endpoints
app.get('/api/skills', (req, res) => {
  try {
    const skills = db.getAllSkills();
    res.json(skills);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Students Endpoints
app.get('/api/students', (req, res) => {
  try {
    const students = db.getAllStudents();
    res.json(students);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/students/:id', (req, res) => {
  try {
    const student = db.getStudentById(req.params.id);
    if (!student) return res.status(404).json({ error: 'Student not found' });
    res.json(student);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.put('/api/students/:id', (req, res) => {
  try {
    const updated = db.updateStudent(req.params.id, req.body);
    if (!updated) return res.status(404).json({ error: 'Student not found' });
    res.json(updated);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/students/:id/skills', (req, res) => {
  try {
    const updated = db.addStudentSkill(req.params.id, req.body);
    if (!updated) return res.status(404).json({ error: 'Student not found' });
    res.json(updated);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/students/:id/projects', (req, res) => {
  try {
    const updated = db.addStudentProject(req.params.id, req.body);
    if (!updated) return res.status(404).json({ error: 'Student not found' });
    res.json(updated);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Jobs Endpoints
app.get('/api/jobs', (req, res) => {
  try {
    const jobs = db.getAllJobs();
    res.json(jobs);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/jobs/:id', (req, res) => {
  try {
    const job = db.getJobById(req.params.id);
    if (!job) return res.status(404).json({ error: 'Job not found' });
    res.json(job);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/jobs', (req, res) => {
  try {
    const newJob = db.addJob(req.body);
    res.status(201).json(newJob);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Gap Analysis Engine (Module 3 & 4)
app.get('/api/analyze-gap', (req, res) => {
  try {
    const { studentId, jobId } = req.query;
    if (!studentId || !jobId) {
      return res.status(400).json({ error: 'Both studentId and jobId query parameters are required' });
    }
    const analysis = db.analyzeGap(studentId, jobId);
    if (!analysis) return res.status(404).json({ error: 'Student or Job not found' });
    res.json(analysis);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Candidate Matching & Shortlisting Engine (Module 5)
app.get('/api/candidates/:jobId', (req, res) => {
  try {
    const rankedCandidates = db.rankCandidatesForJob(req.params.jobId);
    res.json(rankedCandidates);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// University Analytics (Module 7)
app.get('/api/university/stats', (req, res) => {
  try {
    const stats = db.getUniversityStats();
    res.json(stats);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Industry Feedback Submission (Module 6 -> Module 7 Loop)
app.post('/api/industry-feedback', (req, res) => {
  try {
    const feedback = db.addIndustryFeedback(req.body);
    res.status(201).json(feedback);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/curriculum-recommendations/:id/status', (req, res) => {
  try {
    const { status } = req.body;
    const updated = db.updateCurriculumRecommendationStatus(req.params.id, status);
    if (!updated) return res.status(404).json({ error: 'Recommendation not found' });
    res.json(updated);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Skill Quiz Verification API
app.get('/api/quiz/:skillId', (req, res) => {
  try {
    const quiz = db.getQuizForSkill(req.params.skillId);
    if (!quiz) {
      return res.status(404).json({ error: 'No verification quiz found for this skill' });
    }
    // Don't send correct answers to frontend before test is submitted
    const safeQuestions = quiz.questions.map(q => ({
      id: q.id,
      question: q.question,
      options: q.options
    }));
    res.json({
      skillId: quiz.skillId,
      title: quiz.title,
      questions: safeQuestions
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/quiz/verify', (req, res) => {
  try {
    const { studentId, skillId, userAnswers } = req.body;
    if (!studentId || !skillId || !userAnswers) {
      return res.status(400).json({ error: 'studentId, skillId, and userAnswers are required' });
    }
    const result = db.verifyStudentSkillQuiz(studentId, skillId, userAnswers);
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Reset Database API
app.post('/api/reset-db', (req, res) => {
  try {
    const data = db.resetToSeed();
    res.json({ success: true, message: 'Database reset to seed state', data });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Wildcard SPA Fallback
app.get('*', (req, res) => {
  const indexPath = path.join(DIST_PATH, 'index.html');
  res.sendFile(indexPath);
});

app.listen(PORT, () => {
  console.log(`🚀 Academia-Industry Collaboration Portal Server running on http://localhost:${PORT}`);
});
