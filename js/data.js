/* ==========================================================================
   Portfolio Data — Single Source of Truth
   Update any link marked with "// UPDATE:" whenever new URLs are ready.
   ========================================================================== */

export const PROFILE = {
  fullName: 'Jangamrajupalli Venkata Mahitha',
  shortName: 'Mahitha JV',
  monogram: 'MJ',
  role: 'AI/ML Engineer | Software Developer',
  roleParts: ['AI/ML Engineer', 'Software Developer'],
  statusText: 'Open to Software & AI/ML Internships',
  intro:
    'Pre-final year Computer Science undergraduate focused on Artificial Intelligence, Machine Learning, Generative AI, LLMs, and RAG. I enjoy turning complex ideas into clean, reliable, real-world software applications.',
  educationLine: 'Pre-final year B.Tech CSE student at IIIT Pune · Graduating 2028',
  location: 'Pune, India',
  email: 'jvmahitha495@gmail.com',
  phone: '+91-9391545020',
  phoneHref: 'tel:+919391545020',
  resumeUrl: 'resume.pdf',
  portraitImg: 'assets/mahitha-portrait.png',
  codingImg: 'assets/mahitha-coding.jpg',
  spokenLanguages: ['English', 'Telugu', 'Hindi'],
  socials: {
    github: 'https://github.com/MahithaJV',
    linkedin: 'https://www.linkedin.com/in/mahitha-jv-b6a1a0328/',
    portfolio: 'https://mahithajv.github.io/portfolio/',
    // UPDATE: Add your exact coding profile URLs below
    leetcode: '',
    codechef: '',
    geeksforgeeks: '',
  },
  quickStats: [
    { value: '450+', label: 'LeetCode' },
    { value: '8.66', label: 'GPA' },
    { value: '2028', label: 'Class of' },
  ],
};

export const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'contact', label: 'Contact' },
];

export const ABOUT = {
  journeyBadge: 'ECE → CSE · IIIT Pune',
  paragraphs: [
    'I am a pre-final year <strong>B.Tech Computer Science and Engineering</strong> student at <strong>IIIT Pune</strong> (Class of 2028, GPA: 8.66). My academic path began in Electronics and Communication Engineering before transitioning into <strong>Computer Science</strong>—a shift driven by a genuine curiosity for algorithms, software systems, and intelligent applications.',
    'Today, my work centers around <strong>AI/ML, Generative AI, LLMs, and Retrieval-Augmented Generation (RAG)</strong>, paired with full-stack engineering across React, FastAPI, Node.js, and Python. I focus on building practical, user-friendly systems that solve real problems—from agricultural decision support to AI-assisted outreach and campus utilities.',
    'Beyond coursework, I stay sharp through consistent <strong>Data Structures & Algorithms</strong> practice, collaborative hackathons, open-source programs, and mentoring peers through the <strong>Quantum Math Club</strong> at IIIT Pune.',
  ],
  highlights: [
    {
      icon: 'sparkles',
      title: 'AI/ML & GenAI',
      desc: 'LLMs, RAG pipelines, semantic search, LangChain, NLP, and applied ML models.',
    },
    {
      icon: 'swap',
      title: 'ECE → CSE Transition',
      desc: 'Deliberately moved into core Computer Science, algorithms, and systems engineering.',
    },
    {
      icon: 'code',
      title: 'Problem Solving',
      desc: '400+ LeetCode problems solved, max rating 1520, and 2★ rating on CodeChef.',
    },
    {
      icon: 'users',
      title: 'Hackathons & OSS',
      desc: 'SIH internal qualifier, MumbaiHacks Top 100, ISRO Hackathon, GSSoC & SSoC 2026.',
    },
  ],
};

export const SKILL_CATEGORIES = [
  {
    id: 'programming',
    title: 'Programming',
    subtitle: 'Core languages & problem solving',
    icon: 'terminal',
    skills: ['C', 'C++', 'Python', 'Java', 'JavaScript'],
  },
  {
    id: 'aiml',
    title: 'AI / ML',
    subtitle: 'Applied ML, LLMs & retrieval systems',
    icon: 'brain',
    skills: [
      'Machine Learning',
      'NLP',
      'Generative AI',
      'LLMs',
      'LangChain',
      'RAG',
      'Prompt Engineering',
      'Scikit-learn',
      'Pandas',
      'NumPy',
    ],
  },
  {
    id: 'backend',
    title: 'Backend',
    subtitle: 'APIs, microservices & server logic',
    icon: 'server',
    skills: ['Python', 'FastAPI', 'Flask', 'Node.js', 'Express.js'],
  },
  {
    id: 'frontend',
    title: 'Frontend',
    subtitle: 'Responsive & interactive interfaces',
    icon: 'layout',
    skills: ['HTML', 'CSS', 'JavaScript', 'React'],
  },
  {
    id: 'databases',
    title: 'Databases',
    subtitle: 'Relational, document & vector stores',
    icon: 'database',
    skills: ['MongoDB', 'MySQL', 'PostgreSQL', 'ChromaDB'],
  },
  {
    id: 'tools',
    title: 'Tools',
    subtitle: 'Version control & containerization',
    icon: 'wrench',
    skills: ['Git', 'GitHub', 'Docker'],
  },
];

export const CORE_CS_FOUNDATIONS = [
  'Data Structures & Algorithms',
  'Object-Oriented Programming',
  'DBMS',
  'Operating Systems',
  'Computer Networks',
  'Streamlit',
  'Groq API',
  'Vite',
  'Render',
];

export const PROJECTS = [
  {
    id: 'kisandeep',
    index: '01',
    featured: true,
    badge: 'Featured · SmartAgri',
    badgeTone: 'emerald',
    title: 'KISANdeep — Smart Farming System',
    shortDesc:
      'A full-stack AI-powered agricultural platform helping Indian farmers make informed decisions across pre-, during-, and post-cultivation stages using machine learning, live weather data, and government scheme discovery.',
    impact:
      'Brings crop recommendation, weather-driven farm safety, and subsidy discovery into one accessible React + FastAPI platform.',
    features: [
      'Developed a full-stack AI-powered platform supporting Indian farmers across pre-, during-, and post-cultivation stages.',
      'Implemented a location-based crop recommendation engine using ML models trained on soil and climate parameters.',
      'Built a real-time farm safety module with weather-based analytics and geofenced safe-zone tracking.',
      'Created a Government Schemes Hub that surfaces relevant subsidies and policies based on farmer profile and location.',
      'Designed an interactive React dashboard integrated with FastAPI services for visualization and farm insights.',
    ],
    tech: [
      'React.js',
      'FastAPI',
      'Python',
      'Scikit-learn',
      'Pandas',
      'OpenWeatherMap API',
    ],
    githubUrl: 'https://github.com/MahithaJV/KISANdeep',
    liveUrl: 'https://kisa-ndeep.vercel.app/',
    liveLabel: 'Live Demo',
    mockupType: 'kisandeep',
  },
  {
    id: 'lost-and-found',
    index: '02',
    featured: false,
    badge: 'Deployed on Render',
    badgeTone: 'indigo',
    title: 'Campus Lost & Found Portal',
    shortDesc:
      'A centralized campus web application where students can report, search, and recover lost and found belongings through a clean, accessible reporting workflow.',
    impact:
      'Deployed live on Render for real campus use, simplifying how lost items are reported and tracked.',
    features: [
      'Built a centralized platform for students to report, search, and recover lost and found items across campus.',
      'Designed a simple, responsive reporting flow so anyone can quickly post an item with its details.',
      'Deployed live on Render for real campus use, with ongoing feature enhancements planned.',
    ],
    tech: ['Full-Stack', 'JavaScript', 'Web Development', 'Render'],
    githubUrl: 'https://github.com/MahithaJV/lostAndfounditems',
    liveUrl: 'https://lostandfounditems.onrender.com/',
    liveLabel: 'Live Demo',
    mockupType: 'lostfound',
  },
  {
    id: 'cold-mail',
    index: '03',
    featured: false,
    badge: 'GenAI · RAG',
    badgeTone: 'indigo',
    title: 'AI Cold Email Generator',
    shortDesc:
      'An AI-powered B2B cold email generator built for software, IT consulting, and staff augmentation teams using Groq LLMs, LangChain web scraping, and ChromaDB semantic search.',
    impact:
      'Automates job-requirement extraction and matches portfolio work semantically to generate tailored outreach drafts.',
    features: [
      'Built an AI-powered B2B cold email generator using Groq LLMs for software and IT consulting outreach.',
      'Automated extraction of job requirements from public careers pages using LangChain-based scraping and structured parsing.',
      'Implemented semantic search with ChromaDB to match required skills against portfolio projects and attach relevant work.',
      'Generated personalized, ready-to-send outreach emails through a clean Streamlit interface.',
    ],
    tech: ['Python', 'LangChain', 'Groq LLMs', 'ChromaDB', 'Streamlit'],
    githubUrl: 'https://github.com/MahithaJV/cold-mail-genartor',
    // UPDATE: Replace null with your deployed URL when ready, e.g. 'https://your-app.streamlit.app'
    liveUrl: null,
    liveLabel: 'Live Demo Soon',
    mockupType: 'coldmail',
  },
];

export const MORE_REPOS = [
  { name: 'SIH', url: 'https://github.com/MahithaJV/SIH', lang: 'Hackathon' },
  { name: 'Hotel-Booking', url: 'https://github.com/MahithaJV/Hotel-Booking', lang: 'EJS' },
  { name: 'prognos', url: 'https://github.com/MahithaJV/prognos', lang: 'JavaScript' },
];

export const EXPERIENCES = [
  {
    title: 'GirlScript Summer of Code (GSSoC)',
    year: '2026',
    role: 'Open-Source Contributor',
    status: 'Contributor',
    tone: 'emerald',
    desc: 'Contributing bug fixes, feature enhancements, and code quality improvements to community open-source repositories.',
  },
  {
    title: 'Social Summer of Code (SSoC)',
    year: '2026',
    role: 'Open-Source Contributor',
    status: 'Contributor',
    tone: 'emerald',
    desc: 'Collaborating with maintainers and developers across open-source projects on fixes, improvements, and feature pull requests.',
  },
  {
    title: 'MumbaiHacks',
    year: 'Hackathon',
    role: 'Team Leader',
    status: 'Top 100 · Round 1 Participation',
    tone: 'indigo',
    desc: 'Led the team through Round 1 participation at MumbaiHacks, finishing in the Top 100 teams through rapid ideation, teamwork, and execution.',
  },
  {
    title: 'Smart India Hackathon (SIH)',
    year: 'Hackathon',
    role: 'Team Member',
    status: 'Internal Round Qualified',
    tone: 'indigo',
    desc: 'Qualified the internal institutional round of Smart India Hackathon through collaborative problem solving and solution architecture.',
  },
  {
    title: 'ISRO Hackathon',
    year: 'Hackathon',
    role: 'Participant',
    status: 'Participation',
    tone: 'default',
    desc: 'Participated in the ISRO Hackathon, collaborating on technical problem solving, engineering ideation, and prototype development.',
  },
  {
    title: 'Quantum Math Club — IIIT Pune',
    year: 'Campus Role',
    role: 'Head of Social Media · Content Writer & Doubt Solver',
    status: 'Leadership',
    tone: 'amber',
    desc: 'Create and publish educational content on advanced mathematical and quantitative topics, mentor peers on math and algorithmic logic, and lead the club’s social media outreach.',
  },
  {
    title: 'Coding Clubs — IIIT Pune',
    year: 'Campus',
    role: 'Active Member',
    status: 'Community',
    tone: 'default',
    desc: 'Actively participate in competitive programming contests, hackathons, and collaborative software development projects.',
  },
];

export const CERTIFICATIONS = [
  {
    title: 'Machine Learning Certification',
    issuer: 'Udemy',
    category: 'AI / Machine Learning',
    status: 'Completed',
    desc: 'Completed structured coursework covering core machine learning concepts, supervised and unsupervised modeling workflows, evaluation techniques, and practical Python implementation.',
    // UPDATE: Add credentialUrl if you'd like to link directly to your certificate
    credentialUrl: '',
  },
];

export const ACHIEVEMENTS = [
  {
    icon: 'code',
    value: '450+',
    countTo: 450,
    suffix: '+',
    label: 'LeetCode Problems Solved',
    desc: 'Consistent practice across data structures, algorithms, dynamic programming, graphs, and trees.',
  },
  {
    icon: 'trending',
    value: '1600',
    countTo: 1600,
    suffix: '',
    label: 'LeetCode Max Rating',
    desc: 'Peak contest rating demonstrating steady progress in timed algorithmic problem solving.',
  },
  {
    icon: 'star',
    value: '2★',
    countTo: null,
    label: 'CodeChef Rating',
    desc: 'Earned a 2-star competitive programming rating through regular CodeChef contest participation.',
  },
  {
    icon: 'trophy',
    value: 'Top 100',
    countTo: null,
    label: 'MumbaiHacks',
    desc: 'Placed in the Top 100 while leading the team during Round 1 participation.',
  },
  {
    icon: 'award',
    value: 'Qualified',
    countTo: null,
    label: 'SIH Internal Round',
    desc: 'Cleared the internal round of Smart India Hackathon through team-based innovation.',
  },
  {
    icon: 'layers',
    value: 'GFG',
    countTo: null,
    label: 'GeeksforGeeks Practice',
    desc: 'Ongoing problem-solving experience across core computer science and DSA fundamentals.',
  },
];

export const ACHIEVEMENTS_FOOTNOTE =
  'Resume also reflects 450+ combined DSA problems solved across LeetCode and GeeksforGeeks.';

export const EDUCATION = {
  primary: {
    school: 'Indian Institute of Information Technology (IIIT), Pune',
    degree: 'B.Tech in Computer Science and Engineering',
    period: 'Expected Graduation: 2028',
    score: '8.66',
    scoreLabel: 'Current GPA',
    desc: 'Pre-final year undergraduate focused on Data Structures & Algorithms, Core CS (OS, DBMS, CN, OOP), Machine Learning, Generative AI, and full-stack software development. Transitioned from ECE to CSE.',
  },
  secondary: [
    {
      school: 'Sri Vivekananda Junior College, Anantapur',
      degree: 'Intermediate (Class XII)',
      period: '2022 – 2024',
      score: '97.6%',
    },
    {
      school: 'Sri Chaitanya School, Anantapur',
      degree: 'Class X (SSC)',
      period: '2022',
      score: '95.83%',
    },
  ],
};

export const CODING_PROFILES = [
  {
    name: 'GitHub',
    icon: 'github',
    stat: 'Projects & Open Source',
    handle: '@MahithaJV',
    url: PROFILE.socials.github,
  },
  {
    name: 'Portfolio',
    icon: 'globe',
    stat: 'Live Developer Site',
    handle: 'mahithajv.github.io',
    url: PROFILE.socials.portfolio,
  },
  {
    name: 'LeetCode',
    icon: 'leetcode',
    stat: '400+ Solved · Max 1520',
    handle: 'Add profile URL',
    url: PROFILE.socials.leetcode,
  },
  {
    name: 'CodeChef',
    icon: 'codechef',
    stat: '2★ Rated Coder',
    handle: 'Add profile URL',
    url: PROFILE.socials.codechef,
  },
  {
    name: 'GeeksforGeeks',
    icon: 'gfg',
    stat: 'DSA Problem Solving',
    handle: 'Add profile URL',
    url: PROFILE.socials.geeksforgeeks,
  },
];
