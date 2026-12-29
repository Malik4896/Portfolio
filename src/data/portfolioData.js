export const PERSONAL_INFO = {
  name: 'Abdul Malik B J',
  brandMark: 'AM',
  title: 'AI/ML Engineer',
  animatedTitles: [
    'AI/ML Engineer',
    'Artificial Intelligence Enthusiast',
    'Full Stack Developer',
    'Cloud & DevOps Enthusiast',
  ],
  availability: 'AVAILABLE FOR AI/ML OPPORTUNITIES',
  heroSupportingText:
    'I build intelligent systems, machine learning solutions, and scalable applications that transform complex data into meaningful real-world solutions.',
  location: 'Chennai, Tamil Nadu, India',
  email: 'abdulmalikbj06@gmail.com',
  phone: '+91 7550365320',
  githubUsername: 'Malik4896',
  githubUrl: 'https://github.com/Malik4896',
  linkedinUrl: 'https://www.linkedin.com/in/abdul-malik-b-j-1215462ba/',
  portraitPath: '/profile.png',
  resumePdfPath: '/Abdul_Malik_BJ_Resume.pdf',
  resumeDownloadName: 'Abdul_Malik_BJ_Resume.pdf',
};

export const HERO_METRICS = [
  {
    id: 'cgpa',
    value: '8.20',
    numericTarget: 8.2,
    decimals: 2,
    label: 'Academic CGPA',
    popupTitle: 'Academic Performance — 8.20 CGPA',
    popupSubtitle: 'B.Tech Artificial Intelligence & Data Science',
    details: [
      'Institution: Aalim Muhammed Salegh College of Engineering, Avadi (Affiliated to Anna University)',
      'Current CGPA: 8.20 / 10 (up to sixth semester)',
      'Duration: 2023 – 2027 (Final Year)',
      'Class XII (2022): 77.5% — Tamil Nadu State Board',
      'Class X (2020): All Pass — Tamil Nadu State Board',
    ],
    targetSection: 'education',
  },
  {
    id: 'internships',
    value: '03',
    numericTarget: 3,
    decimals: 0,
    padZero: true,
    label: 'Industry Internships',
    popupTitle: 'Industry Experience — 03 Internships',
    popupSubtitle: 'DevOps, Full Stack & Data Science',
    details: [
      'HTGE Technologies Pvt. Ltd. — DevOps Intern (July 2025 – August 2025): AWS cloud monitoring, Docker containerization, and Terraform IaC.',
      'AdroIT Technologies Innovative Solutions Pvt. Ltd. — Virtual Intern, Full Stack Development (Dec 2025 – Feb 2026): Built WORK-FORGE with React.js, Node.js, Express.js, and Tailwind CSS.',
      'Altsence — Data Science Intern (June 2026 – July 2026, 1 month): Data preprocessing, exploratory data analysis, and predictive modeling in Python.',
    ],
    targetSection: 'experience',
  },
  {
    id: 'certifications',
    value: '04',
    numericTarget: 4,
    decimals: 0,
    padZero: true,
    label: 'Certifications',
    popupTitle: 'Verified Credentials — 04 Certifications',
    popupSubtitle: 'AI, Generative AI & Cloud Computing',
    details: [
      'NPTEL — Cloud Computing (Elite, 69% Final Score)',
      'IBM SkillsBuild — AI Fundamentals (October 2026)',
      'Google Cloud — Introduction to Generative AI (January 2026)',
      'AWS — AWS Cloud Practitioner (Foundational) (August 2025)',
    ],
    targetSection: 'certifications',
  },
  {
    id: 'graduation',
    value: '2027',
    numericTarget: 2027,
    decimals: 0,
    label: 'Graduation Year',
    popupTitle: 'Graduation Timeline — Class of 2027',
    popupSubtitle: 'Final-Year B.Tech AI & Data Science',
    details: [
      'Expected Graduation: 2027',
      'University: Anna University (Aalim Muhammed Salegh College of Engineering)',
      'Availability: Open to AI/ML internships and entry-level engineering roles.',
    ],
    targetSection: 'education',
  },
];

export const ABOUT_CONTENT = {
  heading: 'Beyond the Code.',
  secondaryHeading: 'Building Intelligence. Creating Impact.',
  paragraphs: [
    'I am a final-year B.Tech Artificial Intelligence and Data Science student at Aalim Muhammed Salegh College of Engineering, Chennai, with a CGPA of 8.20.',
    'My interests include artificial intelligence, machine learning, deep learning, predictive analytics, data science, and full-stack development. I enjoy solving real-world problems by combining intelligent algorithms with scalable software applications.',
    'I have hands-on experience developing machine learning models, performing data preprocessing and analysis, building interactive dashboards, and working with cloud infrastructure using AWS, Docker, and Terraform.',
    'I am currently seeking AI/ML internships and entry-level engineering opportunities where I can contribute to meaningful projects and strengthen my technical expertise.',
  ],
  identityNodes: [
    {
      id: 'ai',
      title: 'Artificial Intelligence',
      shortCode: 'AI // 01',
      shape: 'icosahedron',
      description:
        'My primary technical interest focuses on machine learning, predictive analytics, deep learning, and intelligent systems.',
      relatedTech: ['Python', 'Scikit-learn', 'Pandas', 'NLP', 'Anomaly Detection'],
      relatedProject: 'PrescientIQ',
      filterDomain: 'AI & ML',
    },
    {
      id: 'ds',
      title: 'Data Science',
      shortCode: 'DS // 02',
      shape: 'octahedron',
      description:
        'Transforming raw, complex datasets into actionable intelligence through preprocessing, statistical analysis, and interactive visualization.',
      relatedTech: ['Pandas', 'NumPy', 'MySQL', 'Power BI', 'Jupyter Notebook'],
      relatedProject: 'AI Agent Usage Analytics (2023–2025)',
      filterDomain: 'Data Science & Analytics',
    },
    {
      id: 'swe',
      title: 'Software Engineering',
      shortCode: 'SE // 03',
      shape: 'box',
      description:
        'Designing responsive, maintainable full-stack applications and developer tooling with clean APIs and structured workflows.',
      relatedTech: ['React.js', 'TypeScript', 'Node.js', 'Express.js', 'MongoDB'],
      relatedProject: 'C2X & WORK-FORGE',
      filterDomain: 'Full Stack Development',
    },
    {
      id: 'cloud',
      title: 'Cloud Computing',
      shortCode: 'CC // 04',
      shape: 'torus',
      description:
        'Containerizing applications, monitoring cloud metrics, and automating reproducible infrastructure with Infrastructure as Code.',
      relatedTech: ['AWS EC2', 'AWS S3', 'Docker', 'Terraform', 'Git'],
      relatedProject: 'HTGE Technologies DevOps Internship',
      filterDomain: 'All Projects',
    },
  ],
};

export const SKILL_CLUSTERS = [
  {
    id: 'ai-ml',
    title: 'Artificial Intelligence & ML',
    shortTitle: 'AI & ML',
    color: '#3B82F6',
    skills: [
      'Machine Learning',
      'Deep Learning',
      'Natural Language Processing',
      'Predictive Analytics',
      'Anomaly Detection',
      'Model Training',
      'Model Evaluation',
    ],
  },
  {
    id: 'data-science',
    title: 'Data Science & Analytics',
    shortTitle: 'Data Science',
    color: '#67E8F9',
    skills: [
      'Pandas',
      'Scikit-learn',
      'Data Analysis',
      'Data Preprocessing',
      'Data Visualization',
      'Predictive Analytics',
    ],
  },
  {
    id: 'languages',
    title: 'Programming Languages',
    shortTitle: 'Languages',
    color: '#60A5FA',
    skills: ['Python', 'SQL', 'Java (Basic)', 'HTML5', 'CSS3', 'TypeScript'],
  },
  {
    id: 'fullstack',
    title: 'Full Stack Development',
    shortTitle: 'Full Stack',
    color: '#38BDF8',
    skills: [
      'React.js',
      'Node.js',
      'Express.js',
      'Tailwind CSS',
      'MERN Stack',
      'Monaco Editor',
    ],
  },
  {
    id: 'databases',
    title: 'Databases',
    shortTitle: 'Databases',
    color: '#818CF8',
    skills: ['MySQL', 'MongoDB', 'Oracle Database', 'SQLite'],
  },
  {
    id: 'cloud-devops',
    title: 'Cloud & DevOps',
    shortTitle: 'Cloud & DevOps',
    color: '#2DD4BF',
    skills: [
      'AWS EC2',
      'AWS S3',
      'Docker',
      'Terraform',
      'Cloud Computing',
      'Infrastructure as Code',
      'Git',
      'GitHub',
    ],
  },
];

export const DEV_TOOLS_SKILLS = [
  'Visual Studio Code',
  'Jupyter Notebook',
  'Data Structures and Algorithms',
];

export const SKILL_DETAILS = {
  Python: {
    category: 'Programming / Artificial Intelligence',
    usedFor: [
      'Machine learning model development',
      'Data preprocessing',
      'Predictive analytics',
      'Data analysis',
    ],
    relatedLibraries: ['Pandas', 'Scikit-learn'],
    relatedProject: 'PrescientIQ, AI Agent Usage Analytics (2023–2025), Customer Behavior Dashboard',
  },
  Docker: {
    category: 'Cloud & DevOps',
    usedFor: [
      'Application containerization and consistent deployment workflows',
      'Packaging services for staging and cloud environments',
    ],
    relatedLibraries: ['Terraform', 'AWS EC2', 'AWS S3'],
    relatedProject: 'DevOps Internship — HTGE Technologies Pvt. Ltd.',
  },
  Terraform: {
    category: 'Cloud & DevOps / Infrastructure as Code',
    usedFor: [
      'Automated cloud infrastructure provisioning',
      'Repeatable Infrastructure as Code (IaC) templates',
    ],
    relatedLibraries: ['AWS EC2', 'AWS S3', 'Docker'],
    relatedProject: 'DevOps Internship — HTGE Technologies Pvt. Ltd.',
  },
  'Scikit-learn': {
    category: 'AI / Machine Learning',
    usedFor: [
      'Building demand prediction, risk assessment, anomaly detection, and resource optimization models',
      'Model training and evaluation pipelines',
    ],
    relatedLibraries: ['Python', 'Pandas'],
    relatedProject: 'PrescientIQ – AI-Powered Predictive Management System',
  },
  Pandas: {
    category: 'Data Science & Analytics',
    usedFor: [
      'Data cleaning, preprocessing, and tabular feature engineering',
      'Historical trend analysis and exploratory data analysis',
    ],
    relatedLibraries: ['Python', 'Scikit-learn', 'Jupyter Notebook'],
    relatedProject: 'PrescientIQ & AI Agent Usage Analytics (2023–2025)',
  },
  'React.js': {
    category: 'Full Stack Development',
    usedFor: [
      'Building interactive analytics dashboards and IDE interfaces',
      'Role-based project management frontends',
    ],
    relatedLibraries: ['Tailwind CSS', 'TypeScript', 'Monaco Editor'],
    relatedProject: 'PrescientIQ, C2X, WORK-FORGE',
  },
  'Node.js': {
    category: 'Full Stack Development',
    usedFor: [
      'Building RESTful backend services and API orchestration',
      'Connecting web frontends to MongoDB and Python ML services',
    ],
    relatedLibraries: ['Express.js', 'MongoDB', 'React.js'],
    relatedProject: 'PrescientIQ & WORK-FORGE (AdroIT Technologies Internship)',
  },
  MongoDB: {
    category: 'Databases',
    usedFor: [
      'NoSQL document storage for MERN stack applications',
      'Persisting project workflows, tasks, and predictive insights',
    ],
    relatedLibraries: ['Express.js', 'Node.js', 'React.js'],
    relatedProject: 'PrescientIQ & WORK-FORGE',
  },
  'Monaco Editor': {
    category: 'Developer Tools / Full Stack',
    usedFor: [
      'Powering browser-based code editing with syntax highlighting and multi-tab support',
    ],
    relatedLibraries: ['React.js', 'TypeScript'],
    relatedProject: 'C2X – AI-Powered Desktop IDE & Developer Platform',
  },
  'AWS EC2': {
    category: 'Cloud & DevOps',
    usedFor: [
      'Monitoring cloud infrastructure metrics and optimizing resource usage',
      'Supporting cloud application deployments',
    ],
    relatedLibraries: ['AWS S3', 'Docker', 'Terraform'],
    relatedProject: 'DevOps Internship — HTGE Technologies Pvt. Ltd.',
  },
};

export function getSkillPopupData(skillName, clusterTitle) {
  const specific = SKILL_DETAILS[skillName];
  if (specific) {
    return { name: skillName, ...specific };
  }
  return {
    name: skillName,
    category: clusterTitle || 'Technical Expertise',
    usedFor: [
      `Applied within ${clusterTitle || 'engineering'} workflows, academic coursework, and hands-on projects.`,
    ],
    relatedLibraries: [],
    relatedProject: 'Verified across portfolio projects and resume.',
  };
}

export const DOMAIN_DESCRIPTIONS = {
  'All Projects': 'Complete engineering showcase spanning AI, Deep Learning, AI & ML, Cybersecurity, Data Science, Full Stack, and Developer Tools.',
  'AI & ML': 'Machine learning pipelines, predictive intelligence, anomaly detection, and autonomous decision systems.',
  'Deep Learning': 'Neural architectures, representation learning, and intelligent inference workflows.',
  'Cybersecurity': 'Role-based access control, security-focused architecture, and anomaly/risk monitoring.',
  'Data Science & Analytics': 'Exploratory data analysis, SQL querying, trend analytics, and business intelligence dashboards.',
  'Full Stack Development': 'End-to-end MERN and TypeScript web applications with role-based workflows and REST APIs.',
  'Developer Tools': 'Browser-based IDE architecture, code editing engines, and developer productivity tooling.',
};

export const PROJECT_DOMAINS = Object.keys(DOMAIN_DESCRIPTIONS);

export const PRESCIENTIQ_MODELS = [
  {
    id: 'demand',
    name: 'Demand Prediction',
    tag: 'MODEL // 01',
    purpose: 'Forecasts future operational and resource demand from historical time-series patterns so teams can plan capacity proactively.',
    tech: ['Python', 'Scikit-learn', 'Pandas'],
  },
  {
    id: 'risk',
    name: 'Risk Assessment',
    tag: 'MODEL // 02',
    purpose: 'Evaluates operational variables to surface elevated risk indicators early and support data-driven mitigation.',
    tech: ['Python', 'Scikit-learn', 'Pandas'],
  },
  {
    id: 'anomaly',
    name: 'Anomaly Detection',
    tag: 'MODEL // 03',
    purpose: 'Identifies irregular behavioral spikes or outliers across operational metrics before they escalate into disruptions.',
    tech: ['Python', 'Scikit-learn', 'Pandas'],
  },
  {
    id: 'optimization',
    name: 'Resource Optimization',
    tag: 'MODEL // 04',
    purpose: 'Synthesizes demand and risk signals to recommend balanced resource allocation across workflows.',
    tech: ['Python', 'Scikit-learn', 'Pandas'],
  },
];

export const FEATURED_PROJECTS = [
  {
    id: 'prescientiq',
    number: '01',
    repoName: 'prescientIQ',
    title: 'PrescientIQ – AI-Powered Predictive Management System',
    shortTitle: 'PrescientIQ',
    domains: ['AI & ML', 'Deep Learning', 'Full Stack Development'],
    status: 'Completed',
    description:
      'An AI-powered management platform integrating four Python machine learning models to support predictive business intelligence and data-driven decision-making.',
    overview:
      'PrescientIQ is an end-to-end predictive management platform that bridges machine learning inference with an executive web dashboard. It integrates a React.js frontend, Node.js/Express.js API layer, MongoDB persistence, and four dedicated Python ML models.',
    problemStatement:
      'Organizations often rely on fragmented spreadsheets and reactive reporting, making it difficult to forecast demand shifts, detect operational anomalies early, or allocate resources proactively.',
    proposedSolution:
      'Built a unified MERN + Python ML architecture combining four scikit-learn and Pandas models for demand prediction, risk assessment, anomaly detection, and resource optimization behind interactive dashboards and automated reporting.',
    features: [
      'Demand prediction',
      'Risk assessment',
      'Anomaly detection',
      'Resource optimization',
      'Interactive analytics dashboards',
      'Automated report generation',
      'Historical trend analysis',
      'Predictive insights',
    ],
    techStack: [
      'React.js',
      'Node.js',
      'Express.js',
      'MongoDB',
      'Python',
      'Scikit-learn',
      'Pandas',
    ],
    implementationDetails:
      'Structured as a decoupled full-stack system where the Node.js/Express.js backend orchestrates REST endpoints and MongoDB records while Python ML pipelines preprocess historical operational metrics and return structured predictive insights.',
    githubUrl: 'https://github.com/Malik4896/prescientIQ',
    liveDemoUrl: null,
    image: '/projects/prescientiq.png',
  },
  {
    id: 'c2x',
    number: '02',
    repoName: null,
    title: 'C2X – AI-Powered Desktop IDE & Developer Platform',
    shortTitle: 'C2X',
    domains: ['Developer Tools', 'Full Stack Development'],
    status: 'In Development',
    description:
      'A VS Code-inspired browser-based development environment designed to improve developer productivity and workspace management.',
    overview:
      'C2X brings a desktop-class code editing workflow to the browser using TypeScript, React.js, and the Monaco Editor engine, tailored for fast multi-file navigation and developer productivity.',
    problemStatement:
      'Lightweight web editors often lack structured workspace state, multi-tab ergonomics, and responsive syntax diagnostics needed for serious engineering workflows.',
    proposedSolution:
      'Engineered a modular React + TypeScript IDE shell around Monaco Editor with multi-tab state management, file hierarchy browsing, and extensible productivity tools.',
    features: [
      'Monaco code editor (Implemented)',
      'Syntax highlighting (Implemented)',
      'Multi-tab editing (Implemented)',
      'File management (Implemented)',
      'Workspace management (In Development)',
      'Developer productivity tools (In Development)',
    ],
    techStack: ['React.js', 'TypeScript', 'Monaco Editor'],
    implementationDetails:
      'Uses strongly typed TypeScript interfaces to manage open editor buffers, active tab focus, file tree state, and Monaco language-service configurations without blocking UI responsiveness.',
    githubUrl: null,
    liveDemoUrl: null,
    image: '/projects/c2x.jpg',
  },
  {
    id: 'work-forge',
    number: '03',
    repoName: 'Project-management-Application',
    title: 'WORK-FORGE – Project Management System',
    shortTitle: 'WORK-FORGE',
    domains: ['Full Stack Development', 'Cybersecurity'],
    status: 'Completed',
    description:
      'A role-based project and task management application developed during an internship to support team collaboration and structured task management.',
    overview:
      'Developed as the core engineering deliverable during the AdroIT Technologies virtual internship, WORK-FORGE centralizes project creation, team coordination, and granular task tracking with role-based access control.',
    problemStatement:
      'Engineering teams need clear permission boundaries and real-time visibility into task ownership across multiple organizational roles without heavy enterprise bloat.',
    proposedSolution:
      'Implemented a MERN stack platform with Tailwind CSS supporting 5+ distinct user roles, real-time CRUD task workflows, and structured project tracking.',
    features: [
      'Role-based access',
      'Team management',
      'Task management',
      'Support for five or more roles',
      'Real-time CRUD operations',
      'Project workflow management',
    ],
    techStack: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Tailwind CSS'],
    implementationDetails:
      'Built RESTful Express.js APIs backed by MongoDB schemas for users, roles, projects, and tasks, paired with a responsive React.js + Tailwind CSS interface for instant status updates.',
    githubUrl: 'https://github.com/Malik4896/Project-management-Application',
    liveDemoUrl: null,
    image: '/projects/work-forge.jpg',
  },
  {
    id: 'ai-agent-usage-analytics',
    number: '04',
    repoName: 'AI-Agent-Usage-Analytics-2023-2025',
    title: 'AI Agent Usage Analytics (2023–2025)',
    shortTitle: 'AI Agent Usage Analytics',
    domains: ['Data Science & Analytics'],
    status: 'Completed',
    description:
      'A data analytics project exploring AI agent adoption, engagement patterns, tool popularity, and user satisfaction across 2023–2025 using Python, MySQL, and Power BI.',
    overview:
      'AI Agent Usage Analytics analyzes structured AI adoption datasets from 2023 to 2025, comparing AI tools across countries, professions, usage frequency, session duration, and user satisfaction.',
    problemStatement:
      'Rapid AI tool adoption between 2023 and 2025 created fragmented usage signals across regions and professions without clear comparative benchmarks.',
    proposedSolution:
      'Combined Python exploratory data analysis in Jupyter Notebook with MySQL querying and interactive Power BI dashboards to surface adoption, engagement, and satisfaction trends.',
    features: [
      'AI adoption trend analysis (2023–2025)',
      'Tool popularity & market comparison',
      'Country & profession segmentation',
      'Usage frequency & session time metrics',
    ],
    techStack: ['Python', 'MySQL', 'Power BI', 'Jupyter Notebook', 'Pandas'],
    implementationDetails:
      'Data is cleaned and explored in Jupyter Notebook using Python, queried relationally via MySQL for cross-segment aggregations, and visualized in Power BI.',
    githubUrl: 'https://github.com/Malik4896/AI-Agent-Usage-Analytics-2023-2025',
    liveDemoUrl: null,
    image: '/projects/ai-agent-dashboard.jpg',
  },
  {
    id: 'customer-behavior-analysis',
    number: '05',
    repoName: 'Customer-shopping-analysis',
    title: 'Customer Behavior Dashboard – Shopping Analysis',
    shortTitle: 'Customer Behavior Dashboard',
    domains: ['Data Science & Analytics'],
    status: 'Completed',
    description:
      'A data analytics project showcasing Python, SQL, interactive dashboarding, and business insights from customer transaction data across 3.9K customers.',
    overview:
      'Customer Behavior Dashboard analyzes customer shopping transactions to uncover subscription trends, category revenue, sales distribution, shipping preferences, and age-group purchasing behavior.',
    problemStatement:
      'Retail teams need unified visibility into how customer demographics, subscription status, and shipping preferences drive revenue and review ratings.',
    proposedSolution:
      'Built an end-to-end analytics workflow combining Python data preparation, SQL querying, and an interactive Power BI dashboard tracking KPIs such as customer count (3.9K), average rating (3.75), and average purchase amount ($59.76).',
    features: [
      'Subscription status & gender segmentation',
      'Revenue & sales by product category',
      'Age group purchasing trend analysis',
      'Shipping type preference breakdown',
    ],
    techStack: ['Python', 'SQL', 'Power BI', 'Jupyter Notebook', 'Pandas'],
    implementationDetails:
      'Processed raw customer transaction records in Python and Jupyter Notebook, structured aggregations via SQL, and built an interactive Power BI dashboard with dynamic slicers.',
    githubUrl: 'https://github.com/Malik4896/Customer-shopping-analysis',
    liveDemoUrl: null,
    image: '/projects/customer-behavior.jpg',
  },
];

export const EDUCATION_DATA = [
  {
    id: 'secondary',
    milestone: 'Milestone 01',
    period: '2020',
    degree: 'Secondary School Leaving Certificate — Class X (10th Std)',
    field: 'Tamil Nadu State Board',
    institution: 'The Seetha Kingston House Matric. Hr. Sec. School',
    affiliation: 'Tamil Nadu State Board',
    score: 'Result: All Pass',
    status: 'Completed',
  },
  {
    id: 'higher-secondary',
    milestone: 'Milestone 02',
    period: '2022',
    degree: 'Higher Secondary Certificate — Class XII',
    field: 'Tamil Nadu State Board',
    institution: 'The National Matriculation Higher Secondary School, Kanchipuram',
    affiliation: 'Tamil Nadu State Board',
    score: 'Percentage: 77.5%',
    status: 'Completed',
  },
  {
    id: 'btech',
    milestone: 'Milestone 03',
    period: '2023–2027',
    degree: 'Bachelor of Technology',
    field: 'Artificial Intelligence & Data Science',
    institution: 'Aalim Muhammed Salegh College of Engineering, Avadi',
    affiliation: 'Affiliated to Anna University',
    score: 'CGPA: 8.20 / 10 (up to sixth semester)',
    status: 'Pursuing',
  },
];

export const EXPERIENCE_DATA = [
  {
    id: 'htge',
    index: '01',
    company: 'HTGE Technologies Pvt. Ltd.',
    role: 'DevOps Intern',
    duration: 'July 2025 – August 2025',
    visualType: 'cloud',
    responsibilities: [
      'Monitored AWS cloud infrastructure metrics.',
      'Identified resource usage patterns to support cost efficiency.',
      'Containerized applications using Docker.',
      'Automated infrastructure provisioning using Terraform.',
      'Worked with cloud infrastructure and deployment workflows.',
    ],
    technologies: ['AWS', 'Docker', 'Terraform', 'Infrastructure as Code'],
    relevantProject: 'Cloud Infrastructure Monitoring & IaC Automation',
    skillsDeveloped: ['AWS EC2/S3 Monitoring', 'Docker Containerization', 'Terraform Provisioning'],
  },
  {
    id: 'adroit',
    index: '02',
    company: 'AdroIT Technologies Innovative Solutions Pvt. Ltd.',
    role: 'Virtual Intern – Full Stack Development',
    duration: 'December 2025 – February 2026 (6 weeks)',
    visualType: 'architecture',
    responsibilities: [
      'Developed a project management application.',
      'Implemented role-based access functionality.',
      'Built frontend interfaces using React.js and Tailwind CSS.',
      'Developed backend functionality using Node.js and Express.js.',
      'Implemented project and task management workflows.',
    ],
    technologies: ['React.js', 'Node.js', 'Express.js', 'Tailwind CSS'],
    relevantProject: 'WORK-FORGE – Project Management System',
    skillsDeveloped: ['Role-Based Access Control', 'REST API Design', 'React + Tailwind UI'],
  },
  {
    id: 'altsence',
    index: '03',
    company: 'Altsence',
    role: 'Data Science Intern',
    duration: 'June 2026 – July 2026 (1 month)',
    visualType: 'datascience',
    responsibilities: [
      'Performed data cleaning, preprocessing, and exploratory data analysis on real-world datasets.',
      'Built and evaluated machine learning and predictive analytics models using Python.',
      'Visualized key insights and trends to support data-driven decision-making.',
    ],
    technologies: ['Python', 'Pandas', 'Scikit-learn', 'Data Analysis'],
    relevantProject: 'Data Science & Predictive Analytics Workflows',
    skillsDeveloped: ['Data Preprocessing', 'Exploratory Data Analysis', 'ML Modeling'],
  },
];

export const CERTIFICATIONS_DATA = [
  {
    id: 'nptel-cloud',
    title: 'Cloud Computing',
    issuer: 'NPTEL',
    issuerCode: 'NPTEL',
    level: 'Elite',
    score: '69%',
    domain: 'Cloud Computing',
    date: null,
    status: 'Successfully Completed',
    featured: true,
    description:
      'Completed the NPTEL Cloud Computing certification with an Elite designation and a final score of 69%.',
  },
  {
    id: 'ibm-ai-fundamentals',
    title: 'AI Fundamentals',
    issuer: 'IBM SkillsBuild',
    issuerCode: 'IBM',
    level: null,
    score: null,
    domain: 'Artificial Intelligence',
    date: 'October 2026',
    status: 'Completed',
    featured: false,
    description:
      'Completed IBM SkillsBuild AI Fundamentals covering core artificial intelligence concepts, machine learning paradigms, and practical AI applications.',
  },
  {
    id: 'gcp-gen-ai',
    title: 'Introduction to Generative AI',
    issuer: 'Google Cloud',
    issuerCode: 'GCP',
    level: null,
    score: null,
    domain: 'Generative Artificial Intelligence',
    date: 'January 2026',
    status: 'Completed',
    featured: false,
    description:
      'Completed Google Cloud Introduction to Generative AI covering generative AI fundamentals and foundation model concepts.',
  },
  {
    id: 'aws-cloud-practitioner',
    title: 'AWS Cloud Practitioner (Foundational)',
    issuer: 'AWS',
    issuerCode: 'AWS',
    level: null,
    score: null,
    domain: 'Cloud Computing',
    date: 'August 2025',
    status: 'Completed',
    featured: false,
    description:
      'Completed foundational AWS Cloud Practitioner training covering core AWS cloud services, architecture, and infrastructure concepts.',
  },
];

export const LANGUAGES_DATA = ['English', 'Tamil', 'Arabic (Reading)'];
