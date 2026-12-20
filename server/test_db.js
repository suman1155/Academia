import { db } from './db.js';

console.log('Testing DB Engine:');
console.log('Students count:', db.getAllStudents().length);
console.log('Skills count:', db.getAllSkills().length);
console.log('Jobs count:', db.getAllJobs().length);

const rahulAnalysis = db.analyzeGap('std_rahul', 'job_python_backend');
console.log('\n--- Rahul M. Gap Analysis on Python Backend Intern ---');
console.log('Match Score:', rahulAnalysis.matchScore + '%');
console.log('Matched Skills:', rahulAnalysis.matchedSkills.map(s => s.skillName));
console.log('Missing Gaps:', rahulAnalysis.missingGaps.map(g => g.skillName));
console.log('Recommendations count:', rahulAnalysis.recommendations.length);

const ranked = db.rankCandidatesForJob('job_python_backend');
console.log('\n--- Candidate Ranking for Python Backend Intern ---');
ranked.forEach((c, idx) => {
  console.log(`${idx + 1}. ${c.name} - ${c.matchScore}% Match (${c.status})`);
});

const stats = db.getUniversityStats();
console.log('\n--- University Analytics ---');
console.log('Average Batch Readiness:', stats.averageBatchReadiness + '%');
console.log('Curriculum Recommendations count:', stats.curriculumRecommendations.length);

console.log('\nDB Test Passed Successfully!');
