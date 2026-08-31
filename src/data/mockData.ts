import {
  Opportunity,
  StudentProfile,
  TargetRoleProfile,
  LearningCourse,
  CollaborationOpportunity,
  InstitutionalAnalytics,
  AssessmentQuestion,
  JobApplication
} from '../types';

export const TARGET_ROLES: TargetRoleProfile[] = [
  {
    id: 'data-analyst',
    title: 'Data Analyst',
    description: 'Transform complex datasets into actionable business insights using SQL, statistical modeling, and interactive visualization dashboards.',
    averageSalary: '₹6.5 - ₹12 LPA',
    demandGrowth: '+34% YoY',
    requiredSkills: [
      { name: 'Python', requiredLevel: 80, category: 'Technical' },
      { name: 'SQL', requiredLevel: 85, category: 'Technical' },
      { name: 'Excel', requiredLevel: 75, category: 'Tools' },
      { name: 'Power BI', requiredLevel: 70, category: 'Tools' },
      { name: 'Data Visualization', requiredLevel: 75, category: 'Technical' },
      { name: 'Problem Solving', requiredLevel: 80, category: 'Soft Skills' },
      { name: 'Business Communication', requiredLevel: 70, category: 'Soft Skills' }
    ]
  },
  {
    id: 'software-developer',
    title: 'Software Developer',
    description: 'Design, develop, and maintain robust full-stack applications, scalable APIs, and modern distributed systems.',
    averageSalary: '₹8.0 - ₹16 LPA',
    demandGrowth: '+28% YoY',
    requiredSkills: [
      { name: 'Python', requiredLevel: 75, category: 'Technical' },
      { name: 'Java', requiredLevel: 80, category: 'Technical' },
      { name: 'React', requiredLevel: 75, category: 'Technical' },
      { name: 'SQL', requiredLevel: 75, category: 'Technical' },
      { name: 'Data Structures & Algorithms', requiredLevel: 85, category: 'Technical' },
      { name: 'REST APIs', requiredLevel: 80, category: 'Technical' },
      { name: 'Problem Solving', requiredLevel: 85, category: 'Soft Skills' }
    ]
  },
  {
    id: 'data-scientist',
    title: 'Data Scientist',
    description: 'Build predictive machine learning models, statistical neural networks, and automated data pipelines for intelligent decision-making.',
    averageSalary: '₹10.0 - ₹22 LPA',
    demandGrowth: '+42% YoY',
    requiredSkills: [
      { name: 'Python', requiredLevel: 90, category: 'Technical' },
      { name: 'Machine Learning', requiredLevel: 85, category: 'Technical' },
      { name: 'SQL', requiredLevel: 80, category: 'Technical' },
      { name: 'Mathematics & Statistics', requiredLevel: 85, category: 'Technical' },
      { name: 'Deep Learning', requiredLevel: 70, category: 'Technical' },
      { name: 'Data Storytelling', requiredLevel: 75, category: 'Soft Skills' }
    ]
  },
  {
    id: 'cybersecurity-analyst',
    title: 'Cybersecurity Analyst',
    description: 'Protect organizational digital assets, monitor vulnerability vectors, execute penetration testing, and ensure compliance.',
    averageSalary: '₹7.5 - ₹15 LPA',
    demandGrowth: '+38% YoY',
    requiredSkills: [
      { name: 'Network Security', requiredLevel: 85, category: 'Technical' },
      { name: 'Linux', requiredLevel: 80, category: 'Technical' },
      { name: 'Python', requiredLevel: 70, category: 'Technical' },
      { name: 'Ethical Hacking', requiredLevel: 75, category: 'Technical' },
      { name: 'Incident Response', requiredLevel: 80, category: 'Technical' },
      { name: 'Critical Thinking', requiredLevel: 85, category: 'Soft Skills' }
    ]
  },
  {
    id: 'cloud-engineer',
    title: 'Cloud Engineer',
    description: 'Architect, deploy, and manage scalable cloud infrastructure, automated CI/CD pipelines, and microservices.',
    averageSalary: '₹9.0 - ₹18 LPA',
    demandGrowth: '+36% YoY',
    requiredSkills: [
      { name: 'AWS / GCP', requiredLevel: 85, category: 'Technical' },
      { name: 'Docker & Kubernetes', requiredLevel: 80, category: 'Tools' },
      { name: 'Linux', requiredLevel: 80, category: 'Technical' },
      { name: 'Python', requiredLevel: 70, category: 'Technical' },
      { name: 'CI/CD Pipelines', requiredLevel: 75, category: 'Tools' },
      { name: 'System Troubleshooting', requiredLevel: 85, category: 'Soft Skills' }
    ]
  },
  {
    id: 'ui-ux-designer',
    title: 'UI/UX Designer',
    description: 'Create intuitive user research flows, accessible design systems, wireframes, and interactive product experiences.',
    averageSalary: '₹6.0 - ₹14 LPA',
    demandGrowth: '+25% YoY',
    requiredSkills: [
      { name: 'Figma', requiredLevel: 90, category: 'Tools' },
      { name: 'User Research', requiredLevel: 80, category: 'Domain' },
      { name: 'Design Systems', requiredLevel: 85, category: 'Domain' },
      { name: 'Wireframing & Prototyping', requiredLevel: 85, category: 'Tools' },
      { name: 'Empathy & Communication', requiredLevel: 90, category: 'Soft Skills' }
    ]
  },
  {
    id: 'embedded-systems-engineer',
    title: 'Embedded Systems Engineer',
    description: 'Program microcontrollers, develop real-time IoT firmware, hardware interfaces, and sensor processing modules.',
    averageSalary: '₹7.0 - ₹15 LPA',
    demandGrowth: '+22% YoY',
    requiredSkills: [
      { name: 'Embedded C/C++', requiredLevel: 85, category: 'Technical' },
      { name: 'Microcontrollers (ARM/ESP32)', requiredLevel: 80, category: 'Technical' },
      { name: 'RTOS', requiredLevel: 75, category: 'Technical' },
      { name: 'Circuit Design & Debugging', requiredLevel: 75, category: 'Technical' },
      { name: 'Hardware Testing', requiredLevel: 80, category: 'Technical' }
    ]
  },
  {
    id: 'electrical-engineer',
    title: 'Electrical Engineer',
    description: 'Design electrical systems, power electronics, renewable grid circuits, and automated industrial control systems.',
    averageSalary: '₹6.0 - ₹13 LPA',
    demandGrowth: '+20% YoY',
    requiredSkills: [
      { name: 'MATLAB / Simulink', requiredLevel: 80, category: 'Tools' },
      { name: 'Power Electronics', requiredLevel: 85, category: 'Technical' },
      { name: 'AutoCAD Electrical', requiredLevel: 75, category: 'Tools' },
      { name: 'Control Systems', requiredLevel: 80, category: 'Technical' },
      { name: 'Industrial Safety Standards', requiredLevel: 75, category: 'Domain' }
    ]
  }
];

export const INITIAL_STUDENT_PROFILE: StudentProfile = {
  id: 'std-rahul-01',
  name: 'Rahul Kumar',
  email: 'rahul.kumar@smit.edu.in',
  phone: '+91 98452 11098',
  avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
  institution: 'National Institute of Engineering & Technology, Bengaluru',
  degree: 'B.Tech in Computer Science & Engineering',
  branch: 'Computer Science & Engineering',
  graduationYear: 2026,
  cgpa: 8.64,
  profileCompletion: 82,
  careerReadiness: 78,
  readinessBreakdown: {
    technicalSkills: 82,
    softSkills: 75,
    industryAlignment: 72,
    experience: 60
  },
  skills: [
    { id: 's1', name: 'Python', category: 'Technical', proficiency: 85, verified: true, verifiedDate: 'Aug 2026', endorsementsCount: 14 },
    { id: 's2', name: 'SQL', category: 'Technical', proficiency: 80, verified: true, verifiedDate: 'Jul 2026', endorsementsCount: 12 },
    { id: 's3', name: 'Java', category: 'Technical', proficiency: 72, verified: false, endorsementsCount: 6 },
    { id: 's4', name: 'React', category: 'Technical', proficiency: 65, verified: false, endorsementsCount: 8 },
    { id: 's5', name: 'Communication', category: 'Soft Skills', proficiency: 78, verified: true, verifiedDate: 'Aug 2026', endorsementsCount: 9 },
    { id: 's6', name: 'Problem Solving', category: 'Soft Skills', proficiency: 86, verified: true, verifiedDate: 'Aug 2026', endorsementsCount: 18 },
    { id: 's7', name: 'Excel', category: 'Tools', proficiency: 60, verified: false, endorsementsCount: 4 },
    { id: 's8', name: 'Power BI', category: 'Tools', proficiency: 35, verified: false, endorsementsCount: 2 }
  ],
  targetRole: 'Data Analyst',
  about: 'Third-year CSE student passionate about leveraging data analytics, machine learning, and clean database architectures to solve industrial challenges. Seeking impactful summer internships with cross-functional product teams.',
  githubUrl: 'https://github.com/rahulkumar-dev',
  linkedinUrl: 'https://linkedin.com/in/rahul-kumar-tech',
  portfolioUrl: 'https://skillnexus.ai/portfolio/rahul-kumar',
  projects: [
    {
      id: 'p1',
      title: 'Real-Time Retail Analytics Dashboard',
      description: 'Built an end-to-end analytical pipeline processing 100K+ transactional records to identify customer churn patterns and forecast weekly sales trends.',
      technologies: ['Python', 'SQL', 'Streamlit', 'Pandas', 'PostgreSQL'],
      githubUrl: 'https://github.com/rahulkumar-dev/retail-analytics',
      metricsOutcome: 'Identified 18% inventory bottlenecks and automated daily sales aggregation.'
    },
    {
      id: 'p2',
      title: 'Academia Placement Eligibility Predictor',
      description: 'Machine learning web app that maps student academic credentials and skill scores against company cutoffs using Random Forest classifier.',
      technologies: ['Python', 'Scikit-Learn', 'FastAPI', 'React'],
      githubUrl: 'https://github.com/rahulkumar-dev/placement-predictor',
      metricsOutcome: 'Achieved 89.4% classification accuracy across 4 academic cohorts.'
    }
  ],
  certifications: [
    {
      id: 'c1',
      title: 'Google Advanced Data Analytics Professional',
      issuer: 'Coursera / Google',
      issueDate: 'May 2026',
      credentialId: 'SN-CERT-88492',
      verified: true
    },
    {
      id: 'c2',
      title: 'Relational Database Design & SQL Mastery',
      issuer: 'SkillNexus Verified Assessment',
      issueDate: 'Jul 2026',
      credentialId: 'SN-VER-91023',
      verified: true
    }
  ],
  internships: [
    {
      id: 'i1',
      role: 'Junior Data Intern (Academic Project)',
      company: 'Centre for Industrial Analytics & Research',
      duration: 'May 2026 - Jul 2026 (2 Months)',
      description: 'Engineered automated ETL scripts in Python to ingest heterogeneous survey telemetry into relational schema for academic publishing.',
      verified: true
    }
  ],
  achievements: [
    'Ranked Top 5% in National Inter-College Hackathon 2026 (Data Track)',
    'Head of Technical Events, ACM Student Chapter 2025-2026',
    'Solved 350+ LeetCode problems (Rating: 1720)'
  ]
};

export const MOCK_OPPORTUNITIES: Opportunity[] = [
  {
    id: 'opp-1',
    title: 'Data Analytics & BI Intern',
    company: 'NexaByte Technologies',
    companyLogo: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=100&auto=format&fit=crop&q=80',
    companyDescription: 'Enterprise intelligence and supply chain software solutions provider based out of Bengaluru.',
    companyWebsite: 'https://nexabyte-example.tech',
    companyLocation: 'Bengaluru, Karnataka',
    type: 'internship',
    category: 'Data Science & Analytics',
    location: 'Bengaluru / Hybrid',
    workMode: 'Hybrid',
    stipendOrSalary: '₹28,000 / month',
    duration: '3 Months (PPO Potential)',
    experienceLevel: 'Entry Level / Fresher',
    requiredSkills: ['Python', 'SQL', 'Power BI', 'Excel', 'Data Visualization', 'Communication'],
    openings: 4,
    postedDate: '2 days ago',
    deadline: '15 Sep 2026',
    aboutRole: 'As a Data Analytics Intern at NexaByte, you will collaborate closely with product managers and business intelligence leads to model operational telemetry and build executive decision boards.',
    responsibilities: [
      'Write optimized SQL queries against Snowflake and PostgreSQL data warehouses',
      'Design and deploy interactive Power BI / Tableau operational dashboards',
      'Perform exploratory data analysis using Python (Pandas, Seaborn) to uncover customer retention drop-offs',
      'Present monthly findings to engineering and business stakeholders'
    ],
    eligibility: [
      'B.Tech / B.E / BCA / MCA students graduating in 2026 or 2027',
      'Minimum 7.0 CGPA or equivalent academic standing',
      'Proficiency in SQL querying and basic dashboarding'
    ],
    learningOutcomes: [
      'Hands-on experience with enterprise data lakes and Snowflake data architectures',
      'Direct mentorship from Senior Business Intelligence Architects',
      'Formal PPO evaluation at conclusion of 3-month tenure'
    ],
    trustScore: {
      score: 94,
      status: 'Verified',
      factors: {
        companyVerification: true,
        recruiterVerification: true,
        clearDescription: true,
        transparentStipend: true,
        companyInformation: true,
        applicationTransparency: true
      },
      explanation: 'Official enterprise entity registered with verified corporate GSTIN, verified HR recruiter credentials, defined stipend schedule, and 98% prompt response rate.'
    },
    applicantCount: 42,
    featured: true
  },
  {
    id: 'opp-2',
    title: 'Junior Software Engineer (Full Stack)',
    company: 'CloudScale Labs',
    companyLogo: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=100&auto=format&fit=crop&q=80',
    companyDescription: 'Next-generation cloud infrastructure orchestration and developer toolkits provider.',
    companyWebsite: 'https://cloudscalelabs-example.io',
    companyLocation: 'Hyderabad, Telangana',
    type: 'job',
    category: 'Software Engineering',
    location: 'Hyderabad / Hybrid',
    workMode: 'Hybrid',
    stipendOrSalary: '₹9.5 - ₹14.0 LPA',
    duration: 'Full-Time Position',
    experienceLevel: 'Entry Level / Fresher',
    requiredSkills: ['React', 'TypeScript', 'Node.js', 'SQL', 'REST APIs', 'Data Structures & Algorithms'],
    openings: 6,
    postedDate: '3 days ago',
    deadline: '20 Sep 2026',
    aboutRole: 'Looking for enthusiastic campus graduates to build high-performance React frontends and Node.js microservices handling millions of cloud event triggers daily.',
    responsibilities: [
      'Develop modern, responsive web UIs using React 19, TypeScript, and Tailwind CSS',
      'Write clean, unit-tested RESTful and GraphQL backend endpoints',
      'Optimize database queries and cache layer using Redis and PostgreSQL',
      'Participate in daily agile standups and code review workflows'
    ],
    eligibility: [
      'BE/B.Tech in CS/IT/ECE or MCA',
      'Strong grasp of Object-Oriented programming and DSA fundamentals',
      'Prior project experience with full-stack web architectures'
    ],
    learningOutcomes: [
      'Scale distributed architectures in multi-region Kubernetes clusters',
      'Fast-track career progression with quarterly engineering reviews'
    ],
    trustScore: {
      score: 96,
      status: 'Verified',
      factors: {
        companyVerification: true,
        recruiterVerification: true,
        clearDescription: true,
        transparentStipend: true,
        companyInformation: true,
        applicationTransparency: true
      },
      explanation: 'Verified Series-B funded startup with active campus hiring partnership history and 100% transparent hiring stages.'
    },
    applicantCount: 68,
    featured: true
  },
  {
    id: 'opp-3',
    title: 'AI & Machine Learning Research Intern',
    company: 'BharatMed AI',
    companyLogo: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=100&auto=format&fit=crop&q=80',
    companyDescription: 'Clinical AI research initiative developing automated diagnostic imaging algorithms for rural healthcare clinics.',
    companyWebsite: 'https://bharatmed-example.org',
    companyLocation: 'Pune, Maharashtra',
    type: 'internship',
    category: 'Artificial Intelligence',
    location: 'Pune / Remote',
    workMode: 'Remote',
    stipendOrSalary: '₹35,000 / month',
    duration: '6 Months',
    experienceLevel: 'Entry Level / Fresher',
    requiredSkills: ['Python', 'Machine Learning', 'Deep Learning', 'PyTorch', 'Mathematics & Statistics', 'Problem Solving'],
    openings: 2,
    postedDate: '1 day ago',
    deadline: '10 Sep 2026',
    aboutRole: 'Collaborate with clinical researchers to train computer vision models detecting early stage retinal and pulmonary abnormalities.',
    responsibilities: [
      'Preprocess multi-modal medical imaging datasets and augment training batches',
      'Fine-tune vision transformers and convolutional architectures in PyTorch',
      'Benchmark model inference speed on edge computing devices',
      'Co-author research technical reports for IEEE symposium submissions'
    ],
    eligibility: [
      '3rd / 4th year B.Tech, M.Tech, or Integrated M.Sc students',
      'Strong mathematical foundation in Linear Algebra and Probability',
      'Familiarity with Git and PyTorch / TensorFlow'
    ],
    learningOutcomes: [
      'Real-world healthcare deployment and edge model quantization',
      'Publication sponsorship and mentorship from IIT alumni researchers'
    ],
    trustScore: {
      score: 92,
      status: 'Verified',
      factors: {
        companyVerification: true,
        recruiterVerification: true,
        clearDescription: true,
        transparentStipend: true,
        companyInformation: true,
        applicationTransparency: true
      },
      explanation: 'Incubated at government biotech science park with verified clinical grants and structured internship guidelines.'
    },
    applicantCount: 54,
    featured: true
  },
  {
    id: 'opp-4',
    title: 'Cybersecurity Threat Hunter Trainee',
    company: 'Indus Security Networks',
    companyLogo: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=100&auto=format&fit=crop&q=80',
    companyDescription: 'Defensive cybersecurity operations and SOC monitoring center for Indian financial institutions.',
    companyWebsite: 'https://indussec-example.in',
    companyLocation: 'Mumbai, Maharashtra',
    type: 'internship',
    category: 'Cybersecurity',
    location: 'Mumbai (On-site)',
    workMode: 'Onsite',
    stipendOrSalary: '₹22,000 / month',
    duration: '4 Months',
    experienceLevel: 'Entry Level / Fresher',
    requiredSkills: ['Network Security', 'Linux', 'Python', 'Incident Response', 'Ethical Hacking'],
    openings: 5,
    postedDate: '4 days ago',
    deadline: '25 Sep 2026',
    aboutRole: 'Monitor real-time security alerts, investigate anomalous network signatures, and assist senior SOC analysts during incident simulations.',
    responsibilities: [
      'Analyze firewall and intrusion detection logs (Splunk/ELK)',
      'Draft preliminary incident root cause summaries',
      'Automate threat intelligence ingestion using Python scripts'
    ],
    eligibility: ['Final year students with coursework in Computer Networks & OS'],
    learningOutcomes: ['SOC tier-1 operational readiness', 'Hands-on SIEM configuration'],
    trustScore: {
      score: 91,
      status: 'Verified',
      factors: {
        companyVerification: true,
        recruiterVerification: true,
        clearDescription: true,
        transparentStipend: true,
        companyInformation: true,
        applicationTransparency: true
      },
      explanation: 'ISO 27001 certified security vendor with vetted background compliance.'
    },
    applicantCount: 31
  },
  {
    id: 'opp-5',
    title: 'Cloud DevOps & SRE Intern',
    company: 'FinVantage Analytics',
    companyLogo: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=100&auto=format&fit=crop&q=80',
    companyDescription: 'Algorithmic trading and risk modeling platform with low-latency execution engines.',
    companyWebsite: 'https://finvantage-example.com',
    companyLocation: 'Gurugram, Haryana',
    type: 'internship',
    category: 'Cloud Engineering',
    location: 'Gurugram / Hybrid',
    workMode: 'Hybrid',
    stipendOrSalary: '₹32,000 / month',
    duration: '6 Months (PPO track)',
    experienceLevel: 'Entry Level / Fresher',
    requiredSkills: ['AWS / GCP', 'Docker & Kubernetes', 'Linux', 'Python', 'CI/CD Pipelines'],
    openings: 3,
    postedDate: '5 days ago',
    deadline: '28 Sep 2026',
    aboutRole: 'Build automated Terraform recipes, maintain observability grafana dashboards, and support continuous zero-downtime deployment pipelines.',
    responsibilities: [
      'Write Infrastructure as Code (IaC) using Terraform',
      'Build Docker multi-stage build files and configure GitHub Actions workflows',
      'Monitor distributed latency metrics and alert thresholds'
    ],
    eligibility: ['Students with hands-on Linux CLI proficiency and containerization basics'],
    learningOutcomes: ['Production AWS architecture management', 'High-availability financial system design'],
    trustScore: {
      score: 95,
      status: 'Verified',
      factors: {
        companyVerification: true,
        recruiterVerification: true,
        clearDescription: true,
        transparentStipend: true,
        companyInformation: true,
        applicationTransparency: true
      },
      explanation: 'Established FinTech enterprise with strict regulatory compliance and audited hiring standards.'
    },
    applicantCount: 47
  },
  {
    id: 'opp-6',
    title: 'Product Design & UI/UX Intern',
    company: 'UrbanKite Logistics',
    companyLogo: 'https://images.unsplash.com/photo-1572021335469-31706a17aaef?w=100&auto=format&fit=crop&q=80',
    companyDescription: 'Last-mile smart electric fleet delivery infrastructure platform across 18 Indian tier-1 cities.',
    companyWebsite: 'https://urbankite-example.in',
    companyLocation: 'Bengaluru, Karnataka',
    type: 'internship',
    category: 'Design & Product',
    location: 'Bengaluru / Remote',
    workMode: 'Remote',
    stipendOrSalary: '₹25,000 / month',
    duration: '3 Months',
    experienceLevel: 'Entry Level / Fresher',
    requiredSkills: ['Figma', 'User Research', 'Design Systems', 'Wireframing & Prototyping', 'Empathy & Communication'],
    openings: 2,
    postedDate: '1 week ago',
    deadline: '18 Sep 2026',
    aboutRole: 'Craft frictionless mobile interfaces for field fleet partners and real-time fleet management desktop consoles.',
    responsibilities: [
      'Conduct usability interviews with delivery partners in local languages',
      'Create high-fidelity interactive Figma prototypes',
      'Maintain design token systems and collaborate with frontend developers'
    ],
    eligibility: ['Students with an active design portfolio demonstrating UX case studies'],
    learningOutcomes: ['Design system scalability', 'Rapid UX experimentation & user metrics tracking'],
    trustScore: {
      score: 93,
      status: 'Verified',
      factors: {
        companyVerification: true,
        recruiterVerification: true,
        clearDescription: true,
        transparentStipend: true,
        companyInformation: true,
        applicationTransparency: true
      },
      explanation: 'Verified corporate entity with public design sprint showcase and transparent evaluation rubric.'
    },
    applicantCount: 39
  },
  {
    id: 'opp-7',
    title: 'Embedded Firmware & IoT Developer',
    company: 'QuantumEdge Robotics',
    companyLogo: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=100&auto=format&fit=crop&q=80',
    companyDescription: 'Autonomous warehouse robotics and automated guided vehicles (AGV) manufacturer.',
    companyWebsite: 'https://quantumedge-example.tech',
    companyLocation: 'Chennai, Tamil Nadu',
    type: 'job',
    category: 'Hardware & Embedded',
    location: 'Chennai (Onsite)',
    workMode: 'Onsite',
    stipendOrSalary: '₹8.0 - ₹12.5 LPA',
    duration: 'Full-Time Position',
    experienceLevel: 'Entry Level / Fresher',
    requiredSkills: ['Embedded C/C++', 'Microcontrollers (ARM/ESP32)', 'RTOS', 'Circuit Design & Debugging', 'Hardware Testing'],
    openings: 4,
    postedDate: '6 days ago',
    deadline: '30 Sep 2026',
    aboutRole: 'Develop mission-critical sensor fusion firmware on STM32 and ESP32 microcontrollers for LiDAR navigation units.',
    responsibilities: [
      'Write deterministic real-time C firmware under FreeRTOS',
      'Interface CAN bus, I2C, SPI, and UART sensor peripherals',
      'Debug hardware timing issues using digital logic analyzers and oscilloscopes'
    ],
    eligibility: ['B.Tech in ECE, EEE, Robotics, Mechatronics, or CSE'],
    learningOutcomes: ['Industrial robotics firmware architecture', 'Motor driver control algorithms'],
    trustScore: {
      score: 89,
      status: 'Verified',
      factors: {
        companyVerification: true,
        recruiterVerification: true,
        clearDescription: true,
        transparentStipend: true,
        companyInformation: true,
        applicationTransparency: true
      },
      explanation: 'Govt. approved robotics manufacturing facility with patent backing.'
    },
    applicantCount: 22
  },
  {
    id: 'opp-8',
    title: 'Data Engineering & Pipeline Intern',
    company: 'Zidio Data Systems',
    companyLogo: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=100&auto=format&fit=crop&q=80',
    companyDescription: 'Scalable cloud data warehousing and real-time streaming infrastructure consultancies.',
    companyWebsite: 'https://zidiodata-example.com',
    companyLocation: 'Noida, Uttar Pradesh',
    type: 'internship',
    category: 'Data Science & Analytics',
    location: 'Noida / Hybrid',
    workMode: 'Hybrid',
    stipendOrSalary: '₹24,000 / month',
    duration: '4 Months',
    experienceLevel: 'Entry Level / Fresher',
    requiredSkills: ['Python', 'SQL', 'REST APIs', 'PostgreSQL', 'Problem Solving'],
    openings: 3,
    postedDate: '3 days ago',
    deadline: '22 Sep 2026',
    aboutRole: 'Construct automated data ingestion pipelines from third-party APIs into central PostgreSQL and BigQuery warehouses.',
    responsibilities: [
      'Write robust Python scrapers and API ingestion scripts with error retry queues',
      'Normalize unstructured JSON payloads into clean relational schemas',
      'Monitor automated pipeline health and data validation checks'
    ],
    eligibility: ['Strong SQL querying and Python programming basics'],
    learningOutcomes: ['Production ETL engineering', 'Airflow workflow DAG scheduling'],
    trustScore: {
      score: 90,
      status: 'Verified',
      factors: {
        companyVerification: true,
        recruiterVerification: true,
        clearDescription: true,
        transparentStipend: true,
        companyInformation: true,
        applicationTransparency: true
      },
      explanation: 'Verified MSME data engineering provider with structured mentor allocation.'
    },
    applicantCount: 35
  },
  {
    id: 'opp-9',
    title: 'Frontend Engineer Trainee (React & TypeScript)',
    company: 'EduBridge Digital',
    companyLogo: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=100&auto=format&fit=crop&q=80',
    companyDescription: 'Higher education gamified learning platforms and interactive assessment solutions.',
    companyWebsite: 'https://edubridge-example.in',
    companyLocation: 'Pune, Maharashtra',
    type: 'job',
    category: 'Software Engineering',
    location: 'Pune / Remote',
    workMode: 'Remote',
    stipendOrSalary: '₹7.0 - ₹10.5 LPA',
    duration: 'Full-Time Position',
    experienceLevel: 'Entry Level / Fresher',
    requiredSkills: ['React', 'TypeScript', 'Tailwind CSS', 'REST APIs', 'Problem Solving'],
    openings: 5,
    postedDate: '2 days ago',
    deadline: '24 Sep 2026',
    aboutRole: 'Develop snappy, accessible student learning interfaces and quiz simulation modules.',
    responsibilities: [
      'Build dynamic React UI components using modern hooks and state machines',
      'Ensure 100% WCAG accessibility compliance across mobile & tablet viewports',
      'Optimize web vitals, bundle size, and lazy loading strategies'
    ],
    eligibility: ['Passionate frontend developers with strong JavaScript / TypeScript fundamentals'],
    learningOutcomes: ['Enterprise SPA optimization', 'Design system integration'],
    trustScore: {
      score: 94,
      status: 'Verified',
      factors: {
        companyVerification: true,
        recruiterVerification: true,
        clearDescription: true,
        transparentStipend: true,
        companyInformation: true,
        applicationTransparency: true
      },
      explanation: 'Direct recruiter verified with clear technical assessment milestones.'
    },
    applicantCount: 58
  },
  {
    id: 'opp-10',
    title: 'Smart Agri-IoT Research Trainee',
    company: 'Prithvi Agritech',
    companyLogo: 'https://images.unsplash.com/photo-1586771107445-d3ca888129ff?w=100&auto=format&fit=crop&q=80',
    companyDescription: 'Precision agriculture IoT sensors and soil moisture telemetry systems for Indian farmers.',
    companyWebsite: 'https://prithviagri-example.org',
    companyLocation: 'Nagpur, Maharashtra',
    type: 'training',
    category: 'Hardware & Embedded',
    location: 'Nagpur / Hybrid',
    workMode: 'Hybrid',
    stipendOrSalary: '₹18,000 / month',
    duration: '3 Months Industrial Training',
    experienceLevel: 'Entry Level / Fresher',
    requiredSkills: ['Embedded C/C++', 'Microcontrollers (ARM/ESP32)', 'Python', 'Hardware Testing'],
    openings: 8,
    postedDate: '1 week ago',
    deadline: '15 Sep 2026',
    aboutRole: 'Participate in hands-on industrial training deploying LoRaWAN soil sensing telemetry across experimental agricultural plots.',
    responsibilities: [
      'Calibrate NPK and moisture sensors with solar-powered ESP32 nodes',
      'Transmit sensor metrics over low-power LoRa wireless protocols',
      'Analyze telemetry in Python to trigger automated drip irrigation valves'
    ],
    eligibility: ['ECE / EEE / Agri-Tech engineering students seeking practical industry training'],
    learningOutcomes: ['Industrial IoT sensor calibration', 'Field deployment reliability testing'],
    trustScore: {
      score: 92,
      status: 'Verified',
      factors: {
        companyVerification: true,
        recruiterVerification: true,
        clearDescription: true,
        transparentStipend: true,
        companyInformation: true,
        applicationTransparency: true
      },
      explanation: 'Recognized by Department of Science & Technology (DST) with certified mentor certificates.'
    },
    applicantCount: 26
  }
];

export const MOCK_APPLICATIONS: JobApplication[] = [
  {
    id: 'app-1',
    opportunityId: 'opp-1',
    opportunity: MOCK_OPPORTUNITIES[0],
    studentId: 'std-rahul-01',
    studentName: 'Rahul Kumar',
    appliedDate: '24 Aug 2026',
    lastUpdated: '28 Aug 2026',
    status: 'assessment',
    expectedResponseDays: '3-5 business days',
    matchScore: 87,
    timeline: [
      { step: 'applied', label: 'Application Submitted', date: '24 Aug 2026', completed: true, current: false, note: 'Resume & verified skill profile received.' },
      { step: 'viewed', label: 'Recruiter Profile Review', date: '25 Aug 2026', completed: true, current: false, note: 'Profile cleared AI keyword & eligibility filter.' },
      { step: 'shortlisted', label: 'Shortlisted for Round 1', date: '27 Aug 2026', completed: true, current: false, note: 'High match on Python & SQL verified scores.' },
      { step: 'assessment', label: 'Technical Assessment', date: 'In Progress (Due 31 Aug)', completed: false, current: true, note: 'SQL Querying & Power BI scenario test sent.' },
      { step: 'interview', label: 'Technical & Domain Interview', completed: false, current: false },
      { step: 'selected', label: 'Offer & PPO Confirmation', completed: false, current: false }
    ],
    coverNote: 'I have hands-on experience building SQL and Python retail analytics pipelines. Excited to contribute to NexaByte’s BI products.'
  },
  {
    id: 'app-2',
    opportunityId: 'opp-2',
    opportunity: MOCK_OPPORTUNITIES[1],
    studentId: 'std-rahul-01',
    studentName: 'Rahul Kumar',
    appliedDate: '18 Aug 2026',
    lastUpdated: '22 Aug 2026',
    status: 'shortlisted',
    expectedResponseDays: '2-4 business days',
    matchScore: 78,
    timeline: [
      { step: 'applied', label: 'Application Submitted', date: '18 Aug 2026', completed: true, current: false },
      { step: 'viewed', label: 'Employer Viewed Profile', date: '20 Aug 2026', completed: true, current: false },
      { step: 'shortlisted', label: 'Shortlisted for Next Stage', date: '22 Aug 2026', completed: true, current: true, note: 'Profile matched core DSA & React requirements.' },
      { step: 'assessment', label: 'Coding Challenge', completed: false, current: false },
      { step: 'interview', label: 'System Design Interview', completed: false, current: false },
      { step: 'selected', label: 'Final Decision', completed: false, current: false }
    ],
    coverNote: 'Eager to build scalable React frontends and Node.js microservices.'
  },
  {
    id: 'app-3',
    opportunityId: 'opp-5',
    opportunity: MOCK_OPPORTUNITIES[4],
    studentId: 'std-rahul-01',
    studentName: 'Rahul Kumar',
    appliedDate: '12 Aug 2026',
    lastUpdated: '16 Aug 2026',
    status: 'interview',
    expectedResponseDays: '1-2 business days',
    matchScore: 74,
    timeline: [
      { step: 'applied', label: 'Application Submitted', date: '12 Aug 2026', completed: true, current: false },
      { step: 'viewed', label: 'Recruiter Viewed', date: '13 Aug 2026', completed: true, current: false },
      { step: 'shortlisted', label: 'Shortlisted', date: '14 Aug 2026', completed: true, current: false },
      { step: 'assessment', label: 'DevOps Scenario Quiz', date: '15 Aug 2026 (Passed 88%)', completed: true, current: false },
      { step: 'interview', label: 'SRE Technical Interview', date: 'Scheduled for 2 Sep', completed: false, current: true, note: 'Focus on Linux CLI & Docker orchestration.' },
      { step: 'selected', label: 'Final Offer', completed: false, current: false }
    ]
  },
  {
    id: 'app-4',
    opportunityId: 'opp-8',
    opportunity: MOCK_OPPORTUNITIES[7],
    studentId: 'std-rahul-01',
    studentName: 'Rahul Kumar',
    appliedDate: '05 Aug 2026',
    lastUpdated: '15 Aug 2026',
    status: 'selected',
    expectedResponseDays: 'Completed',
    matchScore: 89,
    timeline: [
      { step: 'applied', label: 'Application Submitted', date: '05 Aug 2026', completed: true, current: false },
      { step: 'viewed', label: 'Viewed', date: '06 Aug 2026', completed: true, current: false },
      { step: 'shortlisted', label: 'Shortlisted', date: '08 Aug 2026', completed: true, current: false },
      { step: 'assessment', label: 'Data Task Completed', date: '10 Aug 2026', completed: true, current: false },
      { step: 'interview', label: 'Final Discussion', date: '12 Aug 2026', completed: true, current: false },
      { step: 'selected', label: 'Offer Extended & Accepted', date: '15 Aug 2026', completed: true, current: true, note: 'Stipend ₹24,000/mo confirmed.' }
    ]
  }
];

export const MOCK_LEARNING_COURSES: LearningCourse[] = [
  {
    id: 'c-1',
    title: 'Microsoft Power BI for Business Intelligence & Advanced DAX',
    provider: 'SkillNexus Industry Academy',
    skill: 'Power BI',
    duration: '4 Weeks (16 Hours)',
    difficulty: 'Intermediate',
    industryDemand: 'Very High',
    rating: 4.8,
    enrolledCount: 3840,
    thumbnail: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=300&auto=format&fit=crop&q=80',
    tags: ['Data Visualization', 'DAX', 'Dashboards', 'PBIX']
  },
  {
    id: 'c-2',
    title: 'Advanced PostgreSQL & Query Optimization for Analytics',
    provider: 'CloudScale Data Institute',
    skill: 'Advanced SQL',
    duration: '3 Weeks (12 Hours)',
    difficulty: 'Advanced',
    industryDemand: 'Very High',
    rating: 4.9,
    enrolledCount: 4210,
    thumbnail: 'https://images.unsplash.com/photo-1544383835-bda2bc66a55d?w=300&auto=format&fit=crop&q=80',
    tags: ['Window Functions', 'CTEs', 'Indexing', 'Query Plans']
  },
  {
    id: 'c-3',
    title: 'RESTful API Engineering & Backend Architecture with FastAPI',
    provider: 'TechFoundry Labs',
    skill: 'REST APIs',
    duration: '4 Weeks (18 Hours)',
    difficulty: 'Intermediate',
    industryDemand: 'High',
    rating: 4.7,
    enrolledCount: 2950,
    thumbnail: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=300&auto=format&fit=crop&q=80',
    tags: ['Python', 'FastAPI', 'JWT', 'AsyncIO']
  },
  {
    id: 'c-4',
    title: 'Docker & Kubernetes Foundations for Cloud Engineers',
    provider: 'OpenCloud Consortium',
    skill: 'Docker & Kubernetes',
    duration: '5 Weeks (20 Hours)',
    difficulty: 'Intermediate',
    industryDemand: 'Very High',
    rating: 4.85,
    enrolledCount: 5120,
    thumbnail: 'https://images.unsplash.com/photo-1607799279861-4dd421887fb3?w=300&auto=format&fit=crop&q=80',
    tags: ['Containers', 'K8s', 'Helm', 'Deployments']
  },
  {
    id: 'c-5',
    title: 'Modern React 19 & TypeScript Enterprise Architecture',
    provider: 'Frontend Guild India',
    skill: 'React',
    duration: '6 Weeks (24 Hours)',
    difficulty: 'Intermediate',
    industryDemand: 'High',
    rating: 4.88,
    enrolledCount: 6400,
    thumbnail: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=300&auto=format&fit=crop&q=80',
    tags: ['React 19', 'Hooks', 'State Management', 'Tailwind']
  }
];

export const MOCK_ASSESSMENT_QUESTIONS: AssessmentQuestion[] = [
  {
    id: 1,
    category: 'Technical',
    topic: 'Python',
    question: 'What will be the output of the following Python list comprehension snippet?',
    codeSnippet: 'nums = [1, 2, 3, 4, 5]\nresult = [x * 2 for x in nums if x % 2 != 0]\nprint(result)',
    options: ['[2, 4, 6, 8, 10]', '[2, 6, 10]', '[4, 8]', '[1, 3, 5]'],
    correctAnswer: 1,
    explanation: 'The condition `x % 2 != 0` filters only odd numbers [1, 3, 5], which are multiplied by 2 to yield [2, 6, 10].'
  },
  {
    id: 2,
    category: 'Technical',
    topic: 'SQL',
    question: 'Which SQL clause is used to filter aggregated group results rather than individual rows?',
    options: ['WHERE', 'GROUP BY', 'HAVING', 'ORDER BY'],
    correctAnswer: 2,
    explanation: '`HAVING` filters records after `GROUP BY` aggregations (like SUM, COUNT, AVG), while `WHERE` filters rows before aggregation.'
  },
  {
    id: 3,
    category: 'Technical',
    topic: 'SQL',
    question: 'Which Window Function assigns unique sequential integers to rows within a partition starting at 1 with no ties or gaps?',
    options: ['RANK()', 'DENSE_RANK()', 'ROW_NUMBER()', 'NTILE()'],
    correctAnswer: 2,
    explanation: '`ROW_NUMBER()` always assigns consecutive integers (1, 2, 3, ...) without duplicates even if values are identical.'
  },
  {
    id: 4,
    category: 'Technical',
    topic: 'Data Modeling',
    question: 'In Power BI and relational databases, what type of schema features a central fact table surrounded by dimension tables?',
    options: ['Snowflake Schema', 'Star Schema', 'Galaxy Schema', 'Normalized 3NF'],
    correctAnswer: 1,
    explanation: 'A Star Schema is the standard dimensional model where fact tables link directly to denormalized dimension tables.'
  },
  {
    id: 5,
    category: 'Technical',
    topic: 'React',
    question: 'In modern React, what is the primary purpose of the `useMemo` hook?',
    options: [
      'To execute side effects like network requests after render',
      'To cache the result of an expensive calculation between re-renders',
      'To declare persistent mutable references that do not trigger re-renders',
      'To manage global context providers'
    ],
    correctAnswer: 1,
    explanation: '`useMemo` caches the calculated output of a function and only recalculates when dependencies change.'
  },
  {
    id: 6,
    category: 'Technical',
    topic: 'Data Structures',
    question: 'What is the average time complexity to lookup a key in a well-distributed Hash Table?',
    options: ['O(N)', 'O(log N)', 'O(1)', 'O(N log N)'],
    correctAnswer: 2,
    explanation: 'Hash tables achieve average O(1) constant time lookups by hashing the key directly to array memory buckets.'
  },
  {
    id: 7,
    category: 'Aptitude',
    topic: 'Logical Reasoning',
    question: 'A server cluster processes 1,200 requests per minute with 4 worker nodes. If traffic triples and 2 more identical nodes are added, what is the new workload per node per minute?',
    options: ['450 req/min', '600 req/min', '500 req/min', '720 req/min'],
    correctAnswer: 1,
    explanation: 'Tripled traffic = 3,600 req/min. Total nodes = 4 + 2 = 6 nodes. Workload per node = 3,600 / 6 = 600 req/min.'
  },
  {
    id: 8,
    category: 'Aptitude',
    topic: 'Data Interpretation',
    question: 'A company reports a 25% increase in internship applications from Year 1 (800 apps) to Year 2, followed by a 20% decrease in Year 3. What is the total applications in Year 3?',
    options: ['800', '850', '900', '1,000'],
    correctAnswer: 0,
    explanation: 'Year 2 = 800 + 25% (200) = 1,000. Year 3 = 1,000 - 20% (200) = 800 applications.'
  },
  {
    id: 9,
    category: 'Soft Skills',
    topic: 'Workplace Communication',
    question: 'During a daily sprint standup, you realize a critical database migration will take 2 extra days than scheduled. What is the most professional response?',
    options: [
      'Say nothing and work overtime hoping no one notices',
      'Proactively raise the blocker, explain root cause, revised ETA, and impact on dependent tasks',
      'Blame the requirements document for being ambiguous',
      'Wait until the sprint demo day to announce it'
    ],
    correctAnswer: 1,
    explanation: 'Proactive, transparent communication about blockers allows team leads to re-prioritize and manage downstream dependencies.'
  },
  {
    id: 10,
    category: 'Soft Skills',
    topic: 'Problem Solving',
    question: 'When analyzing a drop in user retention on an e-commerce platform, which initial analytical step is most effective?',
    options: [
      'Immediately redesign the homepage banner',
      'Segment churned vs active users by cohort date, device, and drop-off funnel step to isolate root friction',
      'Send a mass generic discount coupon to all users',
      'Rewrite the backend database engine'
    ],
    correctAnswer: 1,
    explanation: 'Funnel segmentation and cohort isolation provide data-backed evidence of the exact friction step before taking action.'
  }
];

export const MOCK_COLLABORATION_OPPORTUNITIES: CollaborationOpportunity[] = [
  {
    id: 'collab-1',
    title: 'Industry Capstone: Edge AI for Renewable Micro-Grids',
    type: 'Live Project',
    hostedBy: 'Tata Power / Renewable Labs & NIET',
    hostType: 'Industry',
    location: 'Bengaluru / Hybrid',
    duration: '4 Months (Spring 2026)',
    compensation: '₹1.5 Lakh Student Team Grant + PPO',
    description: 'Joint academia-industry capstone project mentoring 6 selected final-year student teams to build load-balancing machine learning algorithms for solar inverter telemetry.',
    targetAudience: 'B.Tech / M.Tech CSE, EEE, ECE cohorts',
    skillsInvolved: ['Python', 'Time-Series Forecasting', 'IoT Sensors', 'Embedded C'],
    slotsAvailable: 6,
    deadline: '25 Sep 2026',
    status: 'Open'
  },
  {
    id: 'collab-2',
    title: 'Faculty Industrial Immersion & FDP on Generative AI & MLOps',
    type: 'Workshop',
    hostedBy: 'CloudScale Labs Engineering Academy',
    hostType: 'Industry',
    location: 'Hyderabad / Online',
    duration: '2 Weeks (Certificated)',
    compensation: 'Fully Sponsored by SkillNexus Partner Fund',
    description: 'Hands-on practical Faculty Development Program (FDP) for academic professors to upgrade course curricula with modern LLM orchestration, vector databases, and evaluation benchmarks.',
    targetAudience: 'Engineering College Professors & HODs',
    skillsInvolved: ['Gemini API', 'LangChain', 'Docker', 'MLOps'],
    slotsAvailable: 45,
    deadline: '30 Sep 2026',
    status: 'Open'
  },
  {
    id: 'collab-3',
    title: 'Guest Lecture Series: Scaling Distributed Microservices to 10M DAU',
    type: 'Guest Lecture',
    hostedBy: 'Dr. Arvind Swaminathan (VP Architecture, FinVantage)',
    hostType: 'Industry',
    location: 'In-person / National Campuses',
    duration: '2 Hours Interactive Session',
    description: 'Expert industry architectural masterclass explaining database sharding, caching strategies, and failover topologies with real-world disaster recovery post-mortems.',
    targetAudience: '3rd & 4th Year CS/IT Students and Faculty',
    skillsInvolved: ['System Design', 'PostgreSQL', 'Redis', 'Kafka'],
    slotsAvailable: 8,
    deadline: '15 Oct 2026',
    status: 'Open'
  },
  {
    id: 'collab-4',
    title: 'National Agri-Robotics Innovation Hackathon 2026',
    type: 'Hackathon / Innovation',
    hostedBy: 'Prithvi Agritech & SkillNexus',
    hostType: 'Industry',
    location: 'Hybrid (Grand Finale in Bengaluru)',
    duration: '48-Hour Hackathon + 1 Month Incubation',
    compensation: '₹5 Lakh Total Cash Prize Pool + Seed Incubation',
    description: 'Inter-collegiate challenge inviting student innovators to solve precision water conservation and autonomous weeding robotics.',
    targetAudience: 'Multi-disciplinary student engineering teams',
    skillsInvolved: ['Robotics', 'Computer Vision', 'Microcontrollers', 'React'],
    slotsAvailable: 120,
    deadline: '05 Oct 2026',
    status: 'Open'
  }
];

export const MOCK_INSTITUTIONAL_ANALYTICS: InstitutionalAnalytics = {
  totalStudents: 1200,
  internshipParticipationRate: 68,
  placementReadyRate: 61,
  studentsNeedingUpskillingRate: 39,
  totalPlacements: 732,
  totalOffers: 948,
  averagePackageLPA: 7.8,
  highestPackageLPA: 24.5,
  topRecruiters: [
    { name: 'NexaByte Technologies', hires: 38, avgLPA: 8.5 },
    { name: 'CloudScale Labs', hires: 32, avgLPA: 11.2 },
    { name: 'BharatMed AI', hires: 18, avgLPA: 12.0 },
    { name: 'FinVantage Analytics', hires: 24, avgLPA: 10.5 },
    { name: 'Indus Security Networks', hires: 19, avgLPA: 7.5 }
  ],
  skillProficiencyCohort: [
    { skill: 'Python', studentAverage: 72, industryBenchmark: 80, gap: 8 },
    { skill: 'Java', studentAverage: 61, industryBenchmark: 75, gap: 14 },
    { skill: 'SQL', studentAverage: 54, industryBenchmark: 85, gap: 31 },
    { skill: 'Cloud (AWS/GCP)', studentAverage: 38, industryBenchmark: 75, gap: 37 },
    { skill: 'AI/ML', studentAverage: 31, industryBenchmark: 70, gap: 39 },
    { skill: 'Communication', studentAverage: 69, industryBenchmark: 75, gap: 6 },
    { skill: 'Power BI', studentAverage: 28, industryBenchmark: 65, gap: 37 }
  ],
  industryDemandTrends: [
    { skill: 'Python', demandIndex: 94, trend: 'up', growthRate: '+32%' },
    { skill: 'Cloud & Kubernetes', demandIndex: 91, trend: 'up', growthRate: '+45%' },
    { skill: 'Cybersecurity', demandIndex: 88, trend: 'up', growthRate: '+38%' },
    { skill: 'Data Analytics & SQL', demandIndex: 92, trend: 'up', growthRate: '+34%' },
    { skill: 'AI/ML & GenAI', demandIndex: 96, trend: 'up', growthRate: '+58%' }
  ],
  departmentReadiness: [
    { department: 'Computer Science & Eng (CSE)', totalStudents: 480, readyRate: 74, avgScore: 78 },
    { department: 'Information Technology (IT)', totalStudents: 240, readyRate: 68, avgScore: 73 },
    { department: 'Electronics & Comm (ECE)', totalStudents: 300, readyRate: 54, avgScore: 66 },
    { department: 'Data Science & AI (DS)', totalStudents: 180, readyRate: 79, avgScore: 82 }
  ]
};

export const MOCK_STUDENT_CANDIDATES: StudentProfile[] = [
  INITIAL_STUDENT_PROFILE,
  {
    id: 'std-ananya-02',
    name: 'Ananya Iyer',
    email: 'ananya.iyer@smit.edu.in',
    phone: '+91 98452 99881',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80',
    institution: 'National Institute of Engineering & Technology, Bengaluru',
    degree: 'B.Tech in Artificial Intelligence & Data Science',
    branch: 'Data Science & AI',
    graduationYear: 2026,
    cgpa: 9.12,
    profileCompletion: 95,
    careerReadiness: 88,
    readinessBreakdown: { technicalSkills: 92, softSkills: 85, industryAlignment: 88, experience: 82 },
    skills: [
      { id: 's20', name: 'Python', category: 'Technical', proficiency: 92, verified: true, endorsementsCount: 22 },
      { id: 's21', name: 'Machine Learning', category: 'Technical', proficiency: 88, verified: true, endorsementsCount: 19 },
      { id: 's22', name: 'SQL', category: 'Technical', proficiency: 84, verified: true, endorsementsCount: 15 },
      { id: 's23', name: 'Deep Learning', category: 'Technical', proficiency: 80, verified: false, endorsementsCount: 10 },
      { id: 's24', name: 'Power BI', category: 'Tools', proficiency: 72, verified: true, endorsementsCount: 8 }
    ],
    targetRole: 'Data Scientist',
    about: 'Passionate about Deep Learning and Natural Language Processing. Co-authored 1 IEEE conference paper on sentiment analysis for vernacular languages.',
    projects: [],
    certifications: [],
    internships: [],
    achievements: ['Gold Medalist, State Math Olympiad', 'Kaggle Competitions Master']
  },
  {
    id: 'std-rohan-03',
    name: 'Rohan Sharma',
    email: 'rohan.sharma@smit.edu.in',
    phone: '+91 98452 55667',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    institution: 'National Institute of Engineering & Technology, Bengaluru',
    degree: 'B.Tech in Computer Science & Engineering',
    branch: 'Computer Science',
    graduationYear: 2026,
    cgpa: 8.45,
    profileCompletion: 88,
    careerReadiness: 82,
    readinessBreakdown: { technicalSkills: 85, softSkills: 80, industryAlignment: 82, experience: 75 },
    skills: [
      { id: 's30', name: 'React', category: 'Technical', proficiency: 88, verified: true, endorsementsCount: 18 },
      { id: 's31', name: 'TypeScript', category: 'Technical', proficiency: 85, verified: true, endorsementsCount: 14 },
      { id: 's32', name: 'Node.js', category: 'Technical', proficiency: 78, verified: true, endorsementsCount: 11 },
      { id: 's33', name: 'SQL', category: 'Technical', proficiency: 75, verified: false, endorsementsCount: 9 }
    ],
    targetRole: 'Software Developer',
    about: 'Full-stack developer with experience building production React applications and REST APIs.',
    projects: [],
    certifications: [],
    internships: [],
    achievements: ['Smart India Hackathon Finalist']
  }
];
