import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DB_FILE = path.join(__dirname, 'database.json');

// Initial seed data representing realistic entities
const initialData = {
  skills: [
    { id: 'sk_python', name: 'Python', category: 'Programming', demandLevel: 'Critical', growthRate: '+18%', trend: 'trending_up', description: 'Core language for backend, automation, and AI workflows' },
    { id: 'sk_sql', name: 'SQL', category: 'Database', demandLevel: 'Critical', growthRate: '+12%', trend: 'stable', description: 'Relational database querying, normalization, and optimization' },
    { id: 'sk_rest_api', name: 'REST API', category: 'Backend', demandLevel: 'Critical', growthRate: '+32%', trend: 'trending_up', description: 'API architecture, HTTP methods, authentication, status codes, OpenAPI' },
    { id: 'sk_docker', name: 'Docker', category: 'DevOps', demandLevel: 'High', growthRate: '+40%', trend: 'trending_up', description: 'Containerization, Dockerfile creation, image optimization, multi-stage builds' },
    { id: 'sk_kubernetes', name: 'Kubernetes', category: 'DevOps', demandLevel: 'High', growthRate: '+55%', trend: 'trending_up', description: 'Container orchestration, pods, deployments, service discovery' },
    { id: 'sk_react', name: 'React', category: 'Frontend', demandLevel: 'Critical', growthRate: '+20%', trend: 'trending_up', description: 'Modern UI components, state management, hooks, performance' },
    { id: 'sk_nodejs', name: 'Node.js', category: 'Backend', demandLevel: 'High', growthRate: '+15%', trend: 'stable', description: 'Asynchronous JavaScript runtime, Express, event-driven architecture' },
    { id: 'sk_git', name: 'Git & GitHub', category: 'Core CS', demandLevel: 'Critical', growthRate: '+10%', trend: 'stable', description: 'Version control, branch workflows, pull requests, merge conflict resolution' },
    { id: 'sk_ml', name: 'Machine Learning', category: 'AI/ML', demandLevel: 'High', growthRate: '+45%', trend: 'trending_up', description: 'Scikit-Learn, supervised/unsupervised learning, model evaluation' },
    { id: 'sk_pytorch', name: 'PyTorch', category: 'AI/ML', demandLevel: 'High', growthRate: '+50%', trend: 'trending_up', description: 'Deep learning frameworks, neural networks, tensor operations' },
    { id: 'sk_fastapi', name: 'FastAPI', category: 'Backend', demandLevel: 'High', growthRate: '+38%', trend: 'trending_up', description: 'Modern, fast Python web framework for building async APIs' },
    { id: 'sk_linux', name: 'Linux CLI', category: 'Core CS', demandLevel: 'High', growthRate: '+15%', trend: 'stable', description: 'Command line operations, bash scripting, permissions, process management' },
    { id: 'sk_cicd', name: 'CI/CD Pipelines', category: 'DevOps', demandLevel: 'High', growthRate: '+42%', trend: 'trending_up', description: 'GitHub Actions, automated test suites, deployment pipelines' },
    { id: 'sk_cloud_aws', name: 'AWS Cloud', category: 'Cloud', demandLevel: 'Critical', growthRate: '+35%', trend: 'trending_up', description: 'EC2, S3, RDS, Lambda, IAM, and serverless architectures' },
    { id: 'sk_dbms_theory', name: 'DBMS Theory (Legacy)', category: 'Academic', demandLevel: 'Low', growthRate: '-14%', trend: 'declining', description: 'Traditional relational algebra without hands-on cloud database practice' },
    { id: 'sk_sys_design', name: 'System Design', category: 'Architecture', demandLevel: 'Critical', growthRate: '+48%', trend: 'trending_up', description: 'Distributed systems, caching, load balancing, message queues' },
    { id: 'sk_graphql', name: 'GraphQL', category: 'Backend', demandLevel: 'Medium', growthRate: '+22%', trend: 'trending_up', description: 'Query language for APIs, schemas, resolvers, mutations' },
    { id: 'sk_security_auth', name: 'OAuth & JWT Security', category: 'Security', demandLevel: 'High', growthRate: '+36%', trend: 'trending_up', description: 'Authentication protocols, token validation, RBAC, web security' }
  ],

  students: [
    {
      id: 'std_rahul',
      name: 'Rahul M.',
      email: 'rahul.m@college.edu',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
      department: 'Computer Science & Engineering',
      year: 'Final Year (4th Year)',
      cgpa: 8.4,
      backlogs: 0,
      careerInterest: 'Backend Engineering & Cloud Systems',
      bio: 'Strong algorithmic problem solver and DBMS enthusiast looking to bridge classroom knowledge with production-grade backend deployment.',
      readinessScore: 78,
      skills: [
        { skillId: 'sk_python', proficiency: 'Advanced', verified: true, verifiedDate: '2026-02-10', score: 95 },
        { skillId: 'sk_sql', proficiency: 'Advanced', verified: true, verifiedDate: '2026-01-15', score: 90 },
        { skillId: 'sk_git', proficiency: 'Intermediate', verified: true, verifiedDate: '2026-01-20', score: 85 },
        { skillId: 'sk_linux', proficiency: 'Intermediate', verified: false, verifiedDate: null, score: 70 },
        { skillId: 'sk_dbms_theory', proficiency: 'Advanced', verified: true, verifiedDate: '2025-11-12', score: 98 }
      ],
      projects: [
        {
          id: 'proj_1',
          title: 'Campus Course & Grade Portal DB',
          description: 'A relational database management system managing 10,000+ student enrollment records with indexed relational queries and stored procedures.',
          techStack: ['Python', 'SQL', 'PostgreSQL', 'Tkinter'],
          github: 'https://github.com/rahulm/campus-db-system',
          liveUrl: ''
        },
        {
          id: 'proj_2',
          title: 'Algorithmic Trading Backtester',
          description: 'Python engine computing moving averages and momentum strategies against historical equity datasets.',
          techStack: ['Python', 'Pandas', 'NumPy'],
          github: 'https://github.com/rahulm/algo-backtest',
          liveUrl: ''
        }
      ],
      certifications: [
        { id: 'cert_1', title: 'Relational Database Design Masterclass', issuer: 'NPTEL / IIT Madras', year: '2025', verified: true },
        { id: 'cert_2', title: 'Python Core Specialist', issuer: 'HackerRank Certified', year: '2025', verified: true }
      ]
    },
    {
      id: 'std_priya',
      name: 'Priya S.',
      email: 'priya.s@college.edu',
      avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80',
      department: 'Computer Science & Engineering',
      year: 'Final Year (4th Year)',
      cgpa: 9.1,
      backlogs: 0,
      careerInterest: 'Cloud Backend & Microservices',
      bio: 'Hands-on developer with deep experience building containerized REST APIs, distributed microservices, and automated CI/CD pipelines.',
      readinessScore: 96,
      skills: [
        { skillId: 'sk_python', proficiency: 'Advanced', verified: true, verifiedDate: '2026-02-01', score: 98 },
        { skillId: 'sk_sql', proficiency: 'Advanced', verified: true, verifiedDate: '2026-01-10', score: 92 },
        { skillId: 'sk_rest_api', proficiency: 'Advanced', verified: true, verifiedDate: '2026-02-14', score: 96 },
        { skillId: 'sk_docker', proficiency: 'Intermediate', verified: true, verifiedDate: '2026-02-18', score: 90 },
        { skillId: 'sk_fastapi', proficiency: 'Advanced', verified: true, verifiedDate: '2026-02-20', score: 94 },
        { skillId: 'sk_git', proficiency: 'Advanced', verified: true, verifiedDate: '2025-12-05', score: 95 }
      ],
      projects: [
        {
          id: 'proj_priya_1',
          title: 'Containerized Microservice E-Commerce API',
          description: 'High-throughput FastAPI microservice with Redis caching, PostgreSQL persistence, and Docker Compose orchestration.',
          techStack: ['Python', 'FastAPI', 'Docker', 'PostgreSQL', 'Redis'],
          github: 'https://github.com/priyas/microservice-api',
          liveUrl: 'https://api.priyas.dev'
        }
      ],
      certifications: [
        { id: 'cert_p1', title: 'Docker Certified Associate Prep', issuer: 'Coursera', year: '2026', verified: true },
        { id: 'cert_p2', title: 'RESTful API Design in Python', issuer: 'Udemy', year: '2025', verified: true }
      ]
    },
    {
      id: 'std_ankit',
      name: 'Ankit D.',
      email: 'ankit.d@college.edu',
      avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150&auto=format&fit=crop&q=80',
      department: 'Information Technology',
      year: 'Third Year (3rd Year)',
      cgpa: 7.6,
      backlogs: 0,
      careerInterest: 'Software Development & Systems',
      bio: 'Junior coder exploring backend engineering. Good foundation in data structures; working on mastering modern deployment tools.',
      readinessScore: 65,
      skills: [
        { skillId: 'sk_python', proficiency: 'Intermediate', verified: false, verifiedDate: null, score: 72 },
        { skillId: 'sk_sql', proficiency: 'Intermediate', verified: false, verifiedDate: null, score: 70 },
        { skillId: 'sk_git', proficiency: 'Beginner', verified: true, verifiedDate: '2025-10-10', score: 80 }
      ],
      projects: [
        {
          id: 'proj_ankit_1',
          title: 'CLI Inventory Tracker',
          description: 'Terminal-based inventory manager in Python saving catalog data to flat CSV/SQLite files.',
          techStack: ['Python', 'SQLite'],
          github: 'https://github.com/ankitd/cli-inventory',
          liveUrl: ''
        }
      ],
      certifications: []
    },
    {
      id: 'std_sneha',
      name: 'Sneha Patel',
      email: 'sneha.p@college.edu',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80',
      department: 'Artificial Intelligence & Data Science',
      year: 'Final Year (4th Year)',
      cgpa: 8.9,
      backlogs: 0,
      careerInterest: 'AI/ML Engineering & NLP',
      bio: 'Machine Learning specialist with expertise in PyTorch, computer vision models, and production LLM integration.',
      readinessScore: 92,
      skills: [
        { skillId: 'sk_python', proficiency: 'Advanced', verified: true, verifiedDate: '2026-01-10', score: 98 },
        { skillId: 'sk_ml', proficiency: 'Advanced', verified: true, verifiedDate: '2026-02-15', score: 94 },
        { skillId: 'sk_pytorch', proficiency: 'Intermediate', verified: true, verifiedDate: '2026-02-12', score: 90 },
        { skillId: 'sk_sql', proficiency: 'Intermediate', verified: true, verifiedDate: '2025-12-20', score: 86 }
      ],
      projects: [
        {
          id: 'proj_s1',
          title: 'Medical Image Segmentation with PyTorch',
          description: 'U-Net architecture achieving 94.2% Dice score on MRI tumor segmentation datasets.',
          techStack: ['Python', 'PyTorch', 'OpenCV', 'FastAPI'],
          github: 'https://github.com/snehap/mri-segmentation',
          liveUrl: ''
        }
      ],
      certifications: [
        { id: 'cert_s1', title: 'Deep Learning Specialization', issuer: 'DeepLearning.AI', year: '2025', verified: true }
      ]
    },
    {
      id: 'std_vikram',
      name: 'Vikram Joshi',
      email: 'vikram.j@college.edu',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
      department: 'Computer Science & Engineering',
      year: 'Third Year (3rd Year)',
      cgpa: 8.1,
      backlogs: 0,
      careerInterest: 'Full Stack Web Development',
      bio: 'Passionate about crafting fast, accessible, and responsive user interfaces with React, Node.js, and Tailwind CSS.',
      readinessScore: 84,
      skills: [
        { skillId: 'sk_react', proficiency: 'Advanced', verified: true, verifiedDate: '2026-02-05', score: 94 },
        { skillId: 'sk_nodejs', proficiency: 'Intermediate', verified: true, verifiedDate: '2026-01-28', score: 88 },
        { skillId: 'sk_rest_api', proficiency: 'Intermediate', verified: true, verifiedDate: '2026-02-10', score: 86 },
        { skillId: 'sk_git', proficiency: 'Intermediate', verified: true, verifiedDate: '2025-11-30', score: 90 }
      ],
      projects: [
        {
          id: 'proj_v1',
          title: 'Real-Time Collaborative Code Scratchpad',
          description: 'React application with WebSockets enabling synchronous pair-programming and syntax highlighting.',
          techStack: ['React', 'Node.js', 'Socket.io', 'TailwindCSS'],
          github: 'https://github.com/vikramj/code-collab',
          liveUrl: 'https://collab.vikramj.dev'
        }
      ],
      certifications: [
        { id: 'cert_v1', title: 'Full Stack Web Development Bootcamp', issuer: 'Meta / Coursera', year: '2025', verified: true }
      ]
    }
  ],

  companies: [
    {
      id: 'comp_nexus',
      name: 'Nexus Cloud Systems',
      logo: '⚡',
      industry: 'Cloud Infrastructure & Microservices',
      location: 'Bengaluru, India (Hybrid)',
      website: 'https://nexuscloud.io',
      description: 'Building next-generation distributed container engines and serverless developer platforms for global enterprises.'
    },
    {
      id: 'comp_apex',
      name: 'Apex FinTech Labs',
      logo: '💎',
      industry: 'Financial Technology & High-Frequency APIs',
      location: 'Mumbai, India (On-site)',
      website: 'https://apexfintech.com',
      description: 'High-throughput transactional APIs processing millions of daily financial settlements with sub-millisecond latencies.'
    },
    {
      id: 'comp_datapulse',
      name: 'DataPulse AI',
      logo: '🔮',
      industry: 'Enterprise Artificial Intelligence',
      location: 'Hyderabad, India (Remote)',
      website: 'https://datapulse.ai',
      description: 'Pioneering multimodal AI agents and automated data pipeline intelligence for Fortune 500 enterprises.'
    },
    {
      id: 'comp_cybershield',
      name: 'CyberShield Global',
      logo: '🛡️',
      industry: 'Cybersecurity & DevSecOps',
      location: 'Pune, India (Hybrid)',
      website: 'https://cybershield.net',
      description: 'Automated vulnerability scanning, container security posture management, and zero-trust identity architectures.'
    }
  ],

  jobs: [
    {
      id: 'job_python_backend',
      companyId: 'comp_nexus',
      title: 'Python Backend Intern',
      roleType: 'Internship (6 Months) → PPO',
      location: 'Bengaluru / Hybrid',
      stipend: '₹45,000 / month',
      minCgpa: 7.5,
      maxBacklogs: 0,
      allowedBranches: ['Computer Science & Engineering', 'Information Technology', 'AI & Data Science'],
      description: 'Join our core platform engineering pod to design high-throughput REST APIs, optimize PostgreSQL query bottlenecks, and package cloud microservices into production Docker containers.',
      postedDate: '2026-02-20',
      status: 'Active',
      requiredSkills: [
        { skillId: 'sk_python', importance: 'Critical', weight: 40, requiredProficiency: 'Intermediate' },
        { skillId: 'sk_sql', importance: 'Critical', weight: 38, requiredProficiency: 'Intermediate' },
        { skillId: 'sk_rest_api', importance: 'Important', weight: 12, requiredProficiency: 'Intermediate' },
        { skillId: 'sk_docker', importance: 'Important', weight: 10, requiredProficiency: 'Beginner' }
      ]
    },
    {
      id: 'job_cloud_devops',
      companyId: 'comp_nexus',
      title: 'Cloud DevOps & SRE Intern',
      roleType: 'Internship (6 Months)',
      location: 'Bengaluru / Hybrid',
      stipend: '₹50,000 / month',
      minCgpa: 7.0,
      maxBacklogs: 0,
      allowedBranches: ['Computer Science & Engineering', 'Information Technology', 'Electronics'],
      description: 'Work with our platform team to orchestrate Kubernetes clusters, build automated GitHub Actions CI/CD workflows, and monitor distributed cloud services.',
      postedDate: '2026-02-18',
      status: 'Active',
      requiredSkills: [
        { skillId: 'sk_docker', importance: 'Critical', weight: 30, requiredProficiency: 'Intermediate' },
        { skillId: 'sk_kubernetes', importance: 'Critical', weight: 30, requiredProficiency: 'Beginner' },
        { skillId: 'sk_linux', importance: 'Important', weight: 20, requiredProficiency: 'Intermediate' },
        { skillId: 'sk_cicd', importance: 'Important', weight: 20, requiredProficiency: 'Beginner' }
      ]
    },
    {
      id: 'job_fullstack_react',
      companyId: 'comp_apex',
      title: 'Full Stack React / Node Developer',
      roleType: 'Full-Time Graduate Role',
      location: 'Mumbai / On-site',
      stipend: '₹14 - 18 LPA',
      minCgpa: 7.5,
      maxBacklogs: 0,
      allowedBranches: ['Computer Science & Engineering', 'Information Technology'],
      description: 'Build real-time trader interfaces and low-latency API gateways. Requires strong mastery of React, modern Node.js backends, REST endpoints, and relational data structures.',
      postedDate: '2026-02-15',
      status: 'Active',
      requiredSkills: [
        { skillId: 'sk_react', importance: 'Critical', weight: 30, requiredProficiency: 'Advanced' },
        { skillId: 'sk_nodejs', importance: 'Critical', weight: 25, requiredProficiency: 'Intermediate' },
        { skillId: 'sk_rest_api', importance: 'Critical', weight: 25, requiredProficiency: 'Intermediate' },
        { skillId: 'sk_sql', importance: 'Important', weight: 20, requiredProficiency: 'Intermediate' }
      ]
    },
    {
      id: 'job_ai_ml_intern',
      companyId: 'comp_datapulse',
      title: 'AI / ML Platform Intern',
      roleType: 'Internship (3 Months)',
      location: 'Remote',
      stipend: '₹60,000 / month',
      minCgpa: 8.0,
      maxBacklogs: 0,
      allowedBranches: ['Computer Science & Engineering', 'AI & Data Science', 'Mathematics & Computing'],
      description: 'Collaborate on training fine-tuned transformer models, evaluating multi-modal embeddings, and packaging inference services into containerized microservices.',
      postedDate: '2026-02-22',
      status: 'Active',
      requiredSkills: [
        { skillId: 'sk_python', importance: 'Critical', weight: 35, requiredProficiency: 'Advanced' },
        { skillId: 'sk_ml', importance: 'Critical', weight: 30, requiredProficiency: 'Intermediate' },
        { skillId: 'sk_pytorch', importance: 'Important', weight: 20, requiredProficiency: 'Intermediate' },
        { skillId: 'sk_docker', importance: 'Preferred', weight: 15, requiredProficiency: 'Beginner' }
      ]
    }
  ],

  learningResources: [
    {
      id: 'res_rest_api_1',
      skillId: 'sk_rest_api',
      title: 'RESTful API Engineering & HTTP Fundamentals',
      provider: 'FastAPI & MDN Official Course',
      type: 'Course & Interactive Labs',
      durationHours: 6,
      rating: 4.9,
      isFree: true,
      url: 'https://fastapi.tiangolo.com/tutorial/',
      description: 'Master routing, request/response models, Pydantic data validation, JWT authentication, and Swagger OpenAPI documentation.'
    },
    {
      id: 'res_docker_1',
      skillId: 'sk_docker',
      title: 'Docker & Containerization for Backend Developers',
      provider: 'Docker Labs & Play with Docker',
      type: 'Hands-on Lab',
      durationHours: 4,
      rating: 4.8,
      isFree: true,
      url: 'https://labs.play-with-docker.com/',
      description: 'Learn Dockerfiles, layer caching, volume mounts, port binding, environment variables, and Docker Compose networking.'
    },
    {
      id: 'res_proj_rest_sql',
      skillId: 'sk_rest_api',
      title: 'Recommended Mini-Project: REST API Wrapper around SQL DB',
      provider: 'Portal Guided Project',
      type: 'Mini-Project',
      durationHours: 12,
      rating: 5.0,
      isFree: true,
      url: '#guided-project',
      description: 'Exercise missing skills directly: Take your existing Campus DB System and build a secure FastAPI REST API with CRUD endpoints, OpenAPI docs, and Docker containerization.'
    },
    {
      id: 'res_k8s_1',
      skillId: 'sk_kubernetes',
      title: 'Kubernetes for Beginners (Hands-on MiniKube)',
      provider: 'Kubernetes.io Interactive Labs',
      type: 'Course',
      durationHours: 8,
      rating: 4.9,
      isFree: true,
      url: 'https://kubernetes.io/docs/tutorials/',
      description: 'Understand Pods, Services, Ingress Controllers, ConfigMaps, and Rolling Deployments.'
    },
    {
      id: 'res_react_1',
      skillId: 'sk_react',
      title: 'Modern React 19: Hooks, State & Performance',
      provider: 'React.dev Official Course',
      type: 'Course',
      durationHours: 10,
      rating: 4.9,
      isFree: true,
      url: 'https://react.dev/learn',
      description: 'Deep dive into component architecture, custom hooks, context, memoization, and API integration.'
    }
  ],

  curriculumModules: [
    {
      id: 'curr_cs_sem5_web',
      department: 'Computer Science & Engineering',
      semester: 'Semester 5',
      courseCode: 'CS504',
      courseName: 'Web Technologies & Internet Programming',
      syllabusOverview: 'HTML5, CSS, basic JavaScript DOM manipulation, introductory PHP, and Apache setup.',
      coveredSkills: ['sk_git'],
      missingIndustrySkills: ['sk_rest_api', 'sk_docker', 'sk_security_auth'],
      lastRevisedYear: 2021,
      status: 'Needs Modernization'
    },
    {
      id: 'curr_cs_sem4_dbms',
      department: 'Computer Science & Engineering',
      semester: 'Semester 4',
      courseCode: 'CS402',
      courseName: 'Database Management Systems',
      syllabusOverview: 'Relational algebra, ER modeling, B-Trees, Normalization (1NF-BCNF), and standard SQL queries.',
      coveredSkills: ['sk_sql', 'sk_dbms_theory'],
      missingIndustrySkills: ['sk_fastapi', 'sk_sys_design'],
      lastRevisedYear: 2022,
      status: 'Satisfactory Theoretical, Lacks Cloud Integration'
    },
    {
      id: 'curr_cs_sem6_se',
      department: 'Computer Science & Engineering',
      semester: 'Semester 6',
      courseCode: 'CS601',
      courseName: 'Software Engineering & Cloud Deployments',
      syllabusOverview: 'Agile methodologies, UML diagrams, basic testing concepts.',
      coveredSkills: ['sk_git'],
      missingIndustrySkills: ['sk_cicd', 'sk_docker', 'sk_kubernetes'],
      lastRevisedYear: 2020,
      status: 'Needs Modernization'
    }
  ],

  curriculumRecommendations: [
    {
      id: 'rec_rest_docker_sem5',
      department: 'Computer Science & Engineering',
      targetCourse: 'CS504 - Web Technologies Lab (Semester 5)',
      targetSkillIds: ['sk_rest_api', 'sk_docker'],
      title: 'Add REST API & Docker Containerization Module to Web Tech Lab',
      reason: '68% skill gap detected across 40 final-year CS applicants applying to backend engineering roles. Industry partners report strong SQL theory but missing API deployment readiness.',
      affectedStudentsCount: 142,
      affectedStudentsPct: 68,
      hiringCycle: '2025-2026 Campus Placement Cycle',
      recommendedAction: 'Replace outdated PHP module with a 4-week FastAPI + Docker hands-on lab requiring students to containerize their Semester 4 DBMS projects.',
      status: 'Pending University Board Approval',
      urgency: 'High',
      createdAt: '2026-02-21'
    },
    {
      id: 'rec_cicd_sem6',
      department: 'Computer Science & Engineering',
      targetCourse: 'CS601 - Software Engineering Lab (Semester 6)',
      targetSkillIds: ['sk_cicd', 'sk_kubernetes'],
      title: 'Incorporate Automated CI/CD Pipelines with GitHub Actions',
      reason: '74% of DevOps & Full Stack job openings require automated test pipelines and container orchestration, currently not taught in conventional syllabus.',
      affectedStudentsCount: 160,
      affectedStudentsPct: 74,
      hiringCycle: '2025-2026 Campus Placement Cycle',
      recommendedAction: 'Introduce mandatory 2-week continuous integration lab with GitHub Actions and Docker image publishing.',
      status: 'Approved',
      urgency: 'Medium',
      createdAt: '2026-02-15'
    }
  ],

  industryFeedback: [
    {
      id: 'fb_1',
      companyId: 'comp_nexus',
      companyName: 'Nexus Cloud Systems',
      department: 'Computer Science & Engineering',
      batchYear: '2026 Batch',
      hiringRole: 'Python Backend Intern',
      candidatesEvaluated: 18,
      candidatesShortlisted: 4,
      strengths: 'Exceptional fundamentals in SQL schema design, algorithm complexity, and Python scripting syntax.',
      weaknesses: '68% of candidates had zero hands-on experience structuring REST API endpoints or packaging code into Docker containers. Required 2-3 weeks of remedial onboarding training.',
      recommendedTopics: ['FastAPI / Flask REST Architecture', 'Docker Compose & Container Networking', 'Postman / Swagger OpenAPI testing'],
      rating: 4.2,
      createdAt: '2026-02-22'
    },
    {
      id: 'fb_2',
      companyId: 'comp_apex',
      companyName: 'Apex FinTech Labs',
      department: 'Information Technology',
      batchYear: '2026 Batch',
      hiringRole: 'Full Stack React / Node Developer',
      candidatesEvaluated: 24,
      candidatesShortlisted: 6,
      strengths: 'Good understanding of React component hierarchy and JavaScript array methods.',
      weaknesses: 'Candidates lacked exposure to JWT authentication flows, CORS troubleshooting, and async state caching.',
      recommendedTopics: ['OAuth2 / JWT Security', 'TanStack Query / API State Management', 'Node.js Middleware Architecture'],
      rating: 4.0,
      createdAt: '2026-02-18'
    }
  ],

  skillQuizzes: [
    {
      skillId: 'sk_rest_api',
      title: 'REST API & HTTP Architecture Verification',
      questions: [
        {
          id: 'q1',
          question: 'Which HTTP method should be used for making an idempotent update that replaces the entire resource representation?',
          options: ['POST', 'PUT', 'PATCH', 'CONNECT'],
          correctIndex: 1,
          explanation: 'PUT is defined by RFC 7231 as idempotent and replaces the entire target resource with the request payload.'
        },
        {
          id: 'q2',
          question: 'Which HTTP status code is most appropriate when a client sends valid syntax but the server refuses to fulfill due to authorization/permission constraints?',
          options: ['401 Unauthorized', '403 Forbidden', '404 Not Found', '422 Unprocessable Entity'],
          correctIndex: 1,
          explanation: '403 Forbidden indicates the server understood the request and authenticated identity, but refuses authorization.'
        },
        {
          id: 'q3',
          question: 'In modern REST APIs, how should pagination metadata for a large collection typically be returned?',
          options: [
            'In standard query parameters with response payload containing items array, total_count, page, and limit',
            'By concatenating all database rows into a single cookie',
            'By returning status code 300 Multiple Choices',
            'By writing to a temporary file on the client disk'
          ],
          correctIndex: 0,
          explanation: 'Standard REST conventions return envelope or headers with page, limit, total count, and the resource array.'
        }
      ]
    },
    {
      skillId: 'sk_docker',
      title: 'Docker & Containerization Verification',
      questions: [
        {
          id: 'q1',
          question: 'What is the primary benefit of multi-stage Docker builds?',
          options: [
            'To run multiple containers on different operating systems simultaneously',
            'To separate build tools and intermediate artifacts from the final lightweight production image',
            'To encrypt source code inside the Docker daemon',
            'To replace the host Linux kernel with a virtualized BIOS'
          ],
          correctIndex: 1,
          explanation: 'Multi-stage builds drastically reduce final container image sizes by discarding compiler toolchains.'
        },
        {
          id: 'q2',
          question: 'What is the difference between EXPOSE and -p (port publishing) in Docker?',
          options: [
            'EXPOSE functions as documentation metadata inside the Dockerfile, while -p actually binds the container port to the host interface',
            'EXPOSE binds the port to the public internet, -p binds to localhost only',
            'They are identical aliases in modern Docker versions',
            'EXPOSE is for UDP traffic and -p is for TCP traffic'
          ],
          correctIndex: 0,
          explanation: 'EXPOSE declares intended ports for documentation, whereas docker run -p <host>:<container> actively maps network ports.'
        },
        {
          id: 'q3',
          question: 'How should persistent database data (e.g. PostgreSQL data directory) be stored when running in Docker?',
          options: [
            'Inside the container root filesystem layer',
            'In named Docker Volumes or Host Bind Mounts to survive container restarts and upgrades',
            'In temporary environment variables',
            'In the Docker daemon cache'
          ],
          correctIndex: 1,
          explanation: 'Named volumes provide persistent, isolated storage that remains intact across container rebuilds.'
        }
      ]
    },
    {
      skillId: 'sk_python',
      title: 'Python Core & Async Verification',
      questions: [
        {
          id: 'q1',
          question: 'What is the key advantage of using Python generators with the `yield` keyword over returning a full list?',
          options: [
            'Generators evaluate lazily on-demand, consuming minimal memory (O(1) auxiliary space) for massive sequences',
            'Generators compile into C++ binaries automatically',
            'Generators disable the Python GIL permanently',
            'Generators allow multi-threading without locks'
          ],
          correctIndex: 0,
          explanation: 'Generators yield items one by one lazily, avoiding allocating memory for large lists all at once.'
        },
        {
          id: 'q2',
          question: 'What does the `asyncio` event loop in Python do during an `await` expression on an I/O operation?',
          options: [
            'Blocks the entire CPU thread until the I/O finishes',
            'Yields control back to the event loop to execute other concurrent coroutines while waiting for I/O',
            'Spawns a new operating system process',
            'Throws a StopIteration exception'
          ],
          correctIndex: 1,
          explanation: 'Async/await allows non-blocking concurrency by freeing the event loop during socket/disk waits.'
        }
      ]
    }
  ]
};

class DatabaseManager {
  constructor() {
    this.data = null;
    this.init();
  }

  init() {
    try {
      if (fs.existsSync(DB_FILE)) {
        const raw = fs.readFileSync(DB_FILE, 'utf-8');
        this.data = JSON.parse(raw);
      } else {
        this.data = JSON.parse(JSON.stringify(initialData));
        this.save();
      }
    } catch (err) {
      console.error('Error reading DB file, initializing with fresh seed data:', err);
      this.data = JSON.parse(JSON.stringify(initialData));
      this.save();
    }
  }

  save() {
    try {
      fs.writeFileSync(DB_FILE, JSON.stringify(this.data, null, 2), 'utf-8');
    } catch (err) {
      console.error('Error saving DB to disk:', err);
    }
  }

  resetToSeed() {
    this.data = JSON.parse(JSON.stringify(initialData));
    this.save();
    return this.data;
  }

  // Skills
  getAllSkills() {
    return this.data.skills || [];
  }

  getSkillById(id) {
    return this.data.skills.find(s => s.id === id);
  }

  // Students
  getAllStudents() {
    return this.data.students || [];
  }

  getStudentById(id) {
    const student = this.data.students.find(s => s.id === id);
    if (!student) return null;
    // Enrich student skills with skill metadata
    const enrichedSkills = student.skills.map(sk => {
      const meta = this.getSkillById(sk.skillId) || {};
      return {
        ...sk,
        skillName: meta.name || sk.skillId,
        category: meta.category || 'General',
        demandLevel: meta.demandLevel || 'Medium',
        trend: meta.trend || 'stable'
      };
    });
    return { ...student, skills: enrichedSkills };
  }

  updateStudent(id, updates) {
    const idx = this.data.students.findIndex(s => s.id === id);
    if (idx === -1) return null;
    this.data.students[idx] = { ...this.data.students[idx], ...updates };
    this.save();
    return this.getStudentById(id);
  }

  addStudentSkill(studentId, { skillId, proficiency, verified = false, score = 0 }) {
    const student = this.data.students.find(s => s.id === studentId);
    if (!student) return null;
    const existingIdx = student.skills.findIndex(sk => sk.skillId === skillId);
    if (existingIdx >= 0) {
      student.skills[existingIdx] = {
        ...student.skills[existingIdx],
        proficiency: proficiency || student.skills[existingIdx].proficiency,
        verified: verified !== undefined ? verified : student.skills[existingIdx].verified,
        score: score || student.skills[existingIdx].score,
        verifiedDate: verified ? new Date().toISOString().split('T')[0] : student.skills[existingIdx].verifiedDate
      };
    } else {
      student.skills.push({
        skillId,
        proficiency: proficiency || 'Intermediate',
        verified,
        score: score || 85,
        verifiedDate: verified ? new Date().toISOString().split('T')[0] : null
      });
    }
    this.save();
    return this.getStudentById(studentId);
  }

  addStudentProject(studentId, project) {
    const student = this.data.students.find(s => s.id === studentId);
    if (!student) return null;
    const newProject = {
      id: 'proj_' + Date.now(),
      ...project
    };
    student.projects.push(newProject);
    this.save();
    return this.getStudentById(studentId);
  }

  // Jobs
  getAllJobs() {
    return (this.data.jobs || []).map(job => {
      const company = this.data.companies.find(c => c.id === job.companyId) || {};
      const enrichedRequiredSkills = job.requiredSkills.map(rs => {
        const meta = this.getSkillById(rs.skillId) || {};
        return {
          ...rs,
          skillName: meta.name || rs.skillId,
          category: meta.category || 'General'
        };
      });
      return {
        ...job,
        companyName: company.name || 'Enterprise Partner',
        companyLogo: company.logo || '🏢',
        companyIndustry: company.industry || 'Technology',
        requiredSkills: enrichedRequiredSkills
      };
    });
  }

  getJobById(id) {
    const job = this.data.jobs.find(j => j.id === id);
    if (!job) return null;
    const company = this.data.companies.find(c => c.id === job.companyId) || {};
    const enrichedRequiredSkills = job.requiredSkills.map(rs => {
      const meta = this.getSkillById(rs.skillId) || {};
      return {
        ...rs,
        skillName: meta.name || rs.skillId,
        category: meta.category || 'General',
        growthRate: meta.growthRate || '+0%'
      };
    });
    return {
      ...job,
      companyName: company.name,
      companyLogo: company.logo,
      companyIndustry: company.industry,
      companyDescription: company.description,
      requiredSkills: enrichedRequiredSkills
    };
  }

  addJob(jobData) {
    const newJob = {
      id: 'job_' + Date.now(),
      postedDate: new Date().toISOString().split('T')[0],
      status: 'Active',
      ...jobData
    };
    this.data.jobs.unshift(newJob);
    this.save();
    return this.getJobById(newJob.id);
  }

  // Skill Gap Engine
  analyzeGap(studentId, jobId) {
    const student = this.getStudentById(studentId);
    const job = this.getJobById(jobId);
    if (!student || !job) return null;

    let totalWeight = 0;
    let earnedWeight = 0;
    const skillBreakdown = [];
    const missingGaps = [];
    const matchedSkills = [];

    job.requiredSkills.forEach(req => {
      const weight = req.weight || 25;
      totalWeight += weight;

      const studentSkill = student.skills.find(sk => sk.skillId === req.skillId);
      const isMatched = !!studentSkill;
      const isVerified = studentSkill?.verified || false;

      if (isMatched) {
        // Full points if verified, 80% if self-declared unverified
        const verifiedFactor = isVerified ? 1.0 : 0.8;
        const score = weight * verifiedFactor;
        earnedWeight += score;
        matchedSkills.push({
          skillId: req.skillId,
          skillName: req.skillName,
          category: req.category,
          importance: req.importance,
          proficiency: studentSkill.proficiency,
          verified: isVerified,
          status: isVerified ? 'Verified Match' : 'Unverified Match'
        });
      } else {
        missingGaps.push({
          skillId: req.skillId,
          skillName: req.skillName,
          category: req.category,
          importance: req.importance,
          requiredProficiency: req.requiredProficiency,
          status: 'Gap'
        });
      }

      skillBreakdown.push({
        skillId: req.skillId,
        skillName: req.skillName,
        importance: req.importance,
        required: true,
        studentHas: isMatched,
        verified: isVerified,
        status: isMatched ? (isVerified ? 'Match' : 'Partial Match') : 'Gap'
      });
    });

    const matchScore = totalWeight > 0 ? Math.round((earnedWeight / totalWeight) * 100) : 0;
    const cgpaEligible = student.cgpa >= (job.minCgpa || 0);
    const backlogEligible = (student.backlogs || 0) <= (job.maxBacklogs || 0);
    const branchEligible = !job.allowedBranches || job.allowedBranches.length === 0 || job.allowedBranches.includes(student.department);

    // Fetch recommendations for missing gaps
    const recommendations = missingGaps.map(gap => {
      const resources = (this.data.learningResources || []).filter(r => r.skillId === gap.skillId);
      return {
        gapSkill: gap.skillName,
        skillId: gap.skillId,
        resources: resources,
        suggestedProject: `Build a real-world ${gap.skillName} component or API integration on top of your existing ${student.projects[0]?.title || 'portfolio projects'}.`,
        estimatedHoursToClose: resources.reduce((acc, r) => acc + (r.durationHours || 4), 0) || 6
      };
    });

    const totalEstHours = recommendations.reduce((acc, r) => acc + r.estimatedHoursToClose, 0);

    return {
      studentId,
      studentName: student.name,
      jobId,
      jobTitle: job.title,
      companyName: job.companyName,
      matchScore,
      eligibility: {
        isEligible: cgpaEligible && backlogEligible && branchEligible,
        cgpaEligible,
        backlogEligible,
        branchEligible,
        minCgpa: job.minCgpa,
        studentCgpa: student.cgpa
      },
      skillBreakdown,
      matchedSkills,
      missingGaps,
      recommendations,
      estimatedTimeToClose: totalEstHours > 0 ? `~${Math.ceil(totalEstHours / 8)} - ${Math.ceil(totalEstHours / 4)} days (${totalEstHours} hours)` : 'Instant Readiness',
      summaryAdvice: missingGaps.length === 0
        ? `100% Ready! You meet all verified technical requirements for ${job.title}. Apply now!`
        : `${matchScore}% match — Complete the suggested learning modules (${recommendations.map(r => r.gapSkill).join(' & ')}) to raise your readiness to 95%+ for this role.`
    };
  }

  // Candidate Ranking Engine for Industry
  rankCandidatesForJob(jobId) {
    const job = this.getJobById(jobId);
    if (!job) return [];

    const candidates = this.data.students.map(student => {
      const gapAnalysis = this.analyzeGap(student.id, jobId);
      return {
        studentId: student.id,
        name: student.name,
        avatar: student.avatar,
        department: student.department,
        year: student.year,
        cgpa: student.cgpa,
        careerInterest: student.careerInterest,
        matchScore: gapAnalysis.matchScore,
        eligibility: gapAnalysis.eligibility,
        missingGaps: gapAnalysis.missingGaps,
        matchedSkills: gapAnalysis.matchedSkills,
        estimatedHoursNeeded: gapAnalysis.recommendations.reduce((acc, r) => acc + r.estimatedHoursToClose, 0),
        status: gapAnalysis.matchScore >= 90 ? 'High Match (Direct Hire Ready)' : (gapAnalysis.matchScore >= 70 ? 'Strong Fundamentals (Short Training Needed)' : 'Significant Gap')
      };
    });

    // Sort by Match Score descending, then CGPA descending
    candidates.sort((a, b) => {
      if (b.matchScore !== a.matchScore) return b.matchScore - a.matchScore;
      return b.cgpa - a.cgpa;
    });

    return candidates;
  }

  // University Analytics
  getUniversityStats() {
    const students = this.data.students;
    const skills = this.data.skills;
    const jobs = this.data.jobs;

    // Calculate skill gap frequency across all students
    const skillDemandVsStudentPreparedness = skills.map(skill => {
      const totalStudentsWithSkill = students.filter(std => std.skills.some(sk => sk.skillId === skill.id)).length;
      const verifiedStudentsWithSkill = students.filter(std => std.skills.some(sk => sk.skillId === skill.id && sk.verified)).length;
      const totalJobsRequiringSkill = jobs.filter(job => job.requiredSkills.some(rs => rs.skillId === skill.id)).length;

      const studentReadinessPct = students.length > 0 ? Math.round((totalStudentsWithSkill / students.length) * 100) : 0;
      const verifiedReadinessPct = students.length > 0 ? Math.round((verifiedStudentsWithSkill / students.length) * 100) : 0;
      const industryDemandScore = totalJobsRequiringSkill * 25 + (skill.growthRate ? parseInt(skill.growthRate) || 10 : 10);

      const gapPercentage = Math.max(0, Math.min(100, 100 - studentReadinessPct));

      return {
        skillId: skill.id,
        skillName: skill.name,
        category: skill.category,
        studentReadinessPct,
        verifiedReadinessPct,
        industryDemandScore,
        growthRate: skill.growthRate,
        trend: skill.trend,
        gapPercentage
      };
    });

    return {
      totalStudents: students.length,
      averageBatchReadiness: Math.round(students.reduce((acc, s) => acc + (s.readinessScore || 75), 0) / students.length),
      activeIndustryPartners: this.data.companies.length,
      activeJobRoles: jobs.length,
      skillDemandVsStudentPreparedness,
      curriculumModules: this.data.curriculumModules,
      curriculumRecommendations: this.data.curriculumRecommendations,
      industryFeedback: this.data.industryFeedback
    };
  }

  // Industry Feedback & Curriculum Evolution Loop
  addIndustryFeedback(feedbackData) {
    const newFeedback = {
      id: 'fb_' + Date.now(),
      createdAt: new Date().toISOString().split('T')[0],
      ...feedbackData
    };
    this.data.industryFeedback.unshift(newFeedback);

    // Automatically generate curriculum recommendation based on feedback if weaknesses mention specific gaps
    if (feedbackData.weaknesses && feedbackData.recommendedTopics?.length > 0) {
      const topic = feedbackData.recommendedTopics[0];
      const autoRec = {
        id: 'rec_' + Date.now(),
        department: feedbackData.department || 'Computer Science & Engineering',
        targetCourse: 'Semester 5 Web & Systems Lab',
        targetSkillIds: ['sk_rest_api', 'sk_docker'],
        title: `Curriculum Update from ${feedbackData.companyName || 'Industry Partner'} Hiring Feedback`,
        reason: feedbackData.weaknesses,
        affectedStudentsCount: 150,
        affectedStudentsPct: 65,
        hiringCycle: feedbackData.batchYear || '2026 Batch',
        recommendedAction: `Integrate ${feedbackData.recommendedTopics.join(', ')} directly into the lab coursework as requested by hiring partners.`,
        status: 'Pending University Board Approval',
        urgency: 'High',
        createdAt: new Date().toISOString().split('T')[0]
      };
      this.data.curriculumRecommendations.unshift(autoRec);
    }

    this.save();
    return newFeedback;
  }

  updateCurriculumRecommendationStatus(recId, status) {
    const rec = this.data.curriculumRecommendations.find(r => r.id === recId);
    if (rec) {
      rec.status = status;
      this.save();
    }
    return rec;
  }

  // Skill Quiz Verification
  getQuizForSkill(skillId) {
    return this.data.skillQuizzes.find(q => q.skillId === skillId);
  }

  verifyStudentSkillQuiz(studentId, skillId, userAnswers) {
    const quiz = this.getQuizForSkill(skillId);
    if (!quiz) return { success: false, message: 'No quiz available for this skill' };

    let correctCount = 0;
    const feedback = quiz.questions.map((q, idx) => {
      const isCorrect = userAnswers[idx] === q.correctIndex;
      if (isCorrect) correctCount++;
      return {
        question: q.question,
        userAnswer: userAnswers[idx],
        correctAnswer: q.correctIndex,
        isCorrect,
        explanation: q.explanation
      };
    });

    const scorePct = Math.round((correctCount / quiz.questions.length) * 100);
    const passed = scorePct >= 66;

    if (passed) {
      this.addStudentSkill(studentId, {
        skillId,
        proficiency: scorePct >= 90 ? 'Advanced' : 'Intermediate',
        verified: true,
        score: scorePct
      });
    }

    return {
      success: passed,
      passed,
      scorePct,
      correctCount,
      totalQuestions: quiz.questions.length,
      feedback,
      student: this.getStudentById(studentId)
    };
  }
}

export const db = new DatabaseManager();
export default db;
