/**
 * Portfolio Data Configuration
 * -----------------------------------------------------------------------------
 * Edit the `url` values under `socialLinks` and `projects[*].githubUrl` once
 * your GitHub profile, LinkedIn profile, and project repositories are ready.
 * Leave `url` as an empty string ("") while using editable placeholders.
 */

export const personalInfo = {
  fullName: 'Suprit Ramachandragouda Patil',
  shortName: 'Suprit Patil',
  initials: 'SP',
  greeting: "Hi, I'm Suprit Patil",
  roleTitle: 'Data Analyst | Python Developer | AI/ML Enthusiast',
  heroIntro:
    "I'm a Computer Science undergraduate passionate about transforming data into meaningful insights and building intelligent solutions using Python, Data Analytics, and Machine Learning.",
  expertiseHighlights: [
    'Data Analytics & Exploratory Insights',
    'Python & SQL Data Engineering',
    'Machine Learning & NLP Modeling',
    'Interactive Power BI Dashboards',
  ],
  email: 'rsupritbtech23@ced.alliance.edu.in',
  phone: '+91-7483564058',
  phoneHref: 'tel:+917483564058',
  location: 'Bengaluru, Karnataka',
  resumePath: './Suprit_Patil_Resume.pdf',
  resumeDownloadName: 'Suprit_Patil_Resume.pdf',
  availabilityBadge: 'Open to Internships & Data / AI-ML Opportunities',
};

export const socialLinks = {
  github: {
    label: 'GitHub',
    // Paste your real GitHub profile URL here, e.g. 'https://github.com/suprit-patil'
    url: 'https://github.com/supritp007-sudo',
    placeholder: 'https://github.com/<your-github-username>',
    configPath: 'src/data/portfolioData.js → socialLinks.github.url',
  },
  linkedin: {
    label: 'LinkedIn',
    // Paste your real LinkedIn profile URL here, e.g. 'https://linkedin.com/in/suprit-patil'
    url: '',
    placeholder: 'https://linkedin.com/in/<your-linkedin-handle>',
    configPath: 'src/data/portfolioData.js → socialLinks.linkedin.url',
  },
};

export const navItems = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'contact', label: 'Contact' },
];

export const aboutData = {
  heading: 'About Me',
  paragraphs: [
    "I'm a Computer Science and Engineering undergraduate at Alliance University, Bengaluru. I have practical experience in Python, SQL, Data Analytics, and AI/ML through academic projects.",
    'I enjoy exploring datasets, identifying meaningful patterns, creating interactive visualizations, and developing machine learning solutions to solve real-world problems.',
    "I'm continuously learning new technologies and looking for opportunities to apply my technical knowledge in real-world environments.",
  ],
  infoCards: [
    { label: 'Degree', value: 'B.Tech Computer Science & Engineering', icon: 'GraduationCap' },
    { label: 'University', value: 'Alliance University', icon: 'Building2' },
    { label: 'Graduation', value: '2027', icon: 'Calendar' },
    { label: 'CGPA', value: '7.4', icon: 'Award' },
    { label: 'Location', value: 'Bengaluru, Karnataka', icon: 'MapPin' },
  ],
};

export const skillCategories = [
  {
    id: 'languages',
    title: 'Programming Languages',
    subtitle: 'Core languages for analytics, scripting, and querying',
    icon: 'Code2',
    accent: 'from-purple-500/20 to-indigo-500/10',
    borderHover: 'hover:border-purple-400/40',
    badgeClass: 'border-purple-500/25 bg-purple-500/10 text-purple-200',
    items: ['Python', 'C', 'SQL'],
  },
  {
    id: 'libraries',
    title: 'Libraries and Frameworks',
    subtitle: 'Data manipulation, scientific computing, visualization & NLP',
    icon: 'Layers',
    accent: 'from-blue-500/20 to-cyan-500/10',
    borderHover: 'hover:border-blue-400/40',
    badgeClass: 'border-blue-500/25 bg-blue-500/10 text-blue-200',
    items: ['Pandas', 'NumPy', 'Matplotlib', 'Seaborn', 'NLTK'],
  },
  {
    id: 'tools',
    title: 'Tools',
    subtitle: 'Development environment, BI dashboards, and version control',
    icon: 'Wrench',
    accent: 'from-cyan-500/20 to-teal-500/10',
    borderHover: 'hover:border-cyan-400/40',
    badgeClass: 'border-cyan-500/25 bg-cyan-500/10 text-cyan-200',
    items: ['VS Code', 'Power BI', 'GitHub'],
  },
  {
    id: 'core',
    title: 'Core Subjects',
    subtitle: 'Computer science fundamentals powering scalable systems',
    icon: 'Cpu',
    accent: 'from-indigo-500/20 to-purple-500/10',
    borderHover: 'hover:border-indigo-400/40',
    badgeClass: 'border-indigo-500/25 bg-indigo-500/10 text-indigo-200',
    items: [
      'Data Structures & Algorithms',
      'Object-Oriented Programming',
      'Operating Systems',
      'Database Management Systems',
    ],
  },
];

export const projectsData = [
  {
    id: 'ipl-match-prediction',
    title: 'IPL Match Prediction and Performance Analysis',
    date: 'February 2025',
    category: 'Sports Analytics & Predictive Modeling',
    visualType: 'ipl',
    metricBadge: '2008–2024 Dataset',
    shortDescription:
      'Analyzed 16+ years of IPL match data (2008–2024) to uncover team trends, visualize match dynamics, and build outcome and player performance prediction models.',
    highlights: [
      'Analyzed IPL match data from 2008–2024 to identify trends in team performance and match statistics.',
      'Created visualizations using Matplotlib.',
      'Developed models to predict match outcomes and analyze player performance using historical data.',
    ],
    technologies: ['Python', 'Pandas', 'NumPy', 'Matplotlib', 'Seaborn', 'Power BI'],
    // Paste your repository URL when ready
    githubUrl: '',
    githubPlaceholder: 'https://github.com/<username>/ipl-match-prediction-analysis',
    configPath: 'src/data/portfolioData.js → projectsData[0].githubUrl',
  },
  {
    id: 'traffic-violation-india',
    title: 'Traffic Rules Violation Analysis India',
    date: 'April 2025',
    category: 'Geospatial EDA & Business Intelligence',
    visualType: 'traffic',
    metricBadge: 'Nationwide Hotspots',
    shortDescription:
      'Cleaned and analyzed a nationwide traffic violations dataset to surface regional hotspots, seasonal shifts, and interactive Power BI road-safety insights.',
    highlights: [
      'Analyzed a nationwide traffic violations dataset.',
      'Identified geographic hotspots and seasonal trends.',
      'Applied data cleaning, data wrangling, and exploratory data analysis.',
      'Developed interactive Power BI dashboards featuring violation density maps and trend lines.',
      'Generated data-driven insights for road safety policy.',
    ],
    technologies: ['Python', 'Pandas', 'NumPy', 'Matplotlib', 'Power BI'],
    // Paste your repository URL when ready
    githubUrl: '',
    githubPlaceholder: 'https://github.com/<username>/traffic-violation-analysis-india',
    configPath: 'src/data/portfolioData.js → projectsData[1].githubUrl',
  },
  {
    id: 'fake-news-detection',
    title: 'Fake News Detection System',
    date: 'October 2025',
    category: 'Natural Language Processing & Classification',
    visualType: 'nlp',
    metricBadge: '85% Accuracy',
    shortDescription:
      'Engineered an NLP classification pipeline using text preprocessing, TF-IDF vectorization, and Logistic Regression, achieving 85% accuracy on fake news detection.',
    highlights: [
      'Built a machine learning model using TF-IDF and Logistic Regression.',
      'Achieved 85% accuracy in fake news classification.',
      'Applied text preprocessing and machine learning techniques for prediction.',
    ],
    technologies: ['Python', 'NLP', 'Machine Learning', 'TF-IDF', 'Logistic Regression'],
    // Paste your repository URL when ready
    githubUrl: '',
    githubPlaceholder: 'https://github.com/<username>/fake-news-detection-system',
    configPath: 'src/data/portfolioData.js → projectsData[2].githubUrl',
  },
];

export const educationData = [
  {
    id: 'btech',
    degree: 'B.Tech – Computer Science & Engineering',
    institution: 'Alliance University, Bengaluru',
    period: '2023–2027',
    scoreLabel: 'CGPA',
    scoreValue: '7.4',
    status: 'Currently Pursuing',
    highlights: [
      'Specializing in Data Analytics, Python engineering, and Artificial Intelligence / Machine Learning.',
      'Applied core coursework in DSA, OOP, OS, and DBMS across end-to-end analytical and ML projects.',
    ],
  },
  {
    id: 'puc',
    degree: '12th Grade – PUC',
    institution: 'Tungal Science PU College, Vijayapura',
    period: '2021–2023',
    scoreLabel: 'Percentage',
    scoreValue: '90%',
    status: 'Completed',
    highlights: [
      'Pre-University Science track building a strong quantitative and analytical foundation.',
    ],
  },
  {
    id: 'cbse',
    degree: '10th Grade – CBSE',
    institution: 'Excellent Public School, Bagalkot',
    period: '2020–2021',
    scoreLabel: 'Percentage',
    scoreValue: '70%',
    status: 'Completed',
    highlights: [
      'Central Board of Secondary Education foundational academics.',
    ],
  },
];

export const certificationsData = [
  {
    id: 'coursera-data-analytics',
    title: 'Introduction to Data Analytics',
    issuer: 'Coursera',
    focus: 'Data Lifecycle, Exploratory Analysis & Business Insights',
    accent: 'from-blue-500/20 via-cyan-500/10 to-transparent',
    icon: 'BarChart3',
  },
  {
    id: 'nptel-ml',
    title: 'Introduction to Machine Learning',
    issuer: 'NPTEL',
    focus: 'Supervised & Unsupervised Learning Foundations',
    accent: 'from-purple-500/20 via-indigo-500/10 to-transparent',
    icon: 'BrainCircuit',
  },
  {
    id: 'coursera-power-bi',
    title: 'Data Analysis and Visualization with Power BI',
    issuer: 'Coursera',
    focus: 'Interactive Dashboards, Data Modeling & Reporting',
    accent: 'from-cyan-500/20 via-blue-500/10 to-transparent',
    icon: 'PieChart',
  },
  {
    id: 'microsoft-azure-ai',
    title: 'Microsoft Certified: Azure AI Fundamentals',
    issuer: 'Microsoft',
    focus: 'AI Workloads, Machine Learning & Cognitive Services',
    accent: 'from-indigo-500/20 via-purple-500/10 to-transparent',
    icon: 'Sparkles',
  },
];

export const contactConfig = {
  heading: "Let's Connect",
  description:
    "I'm always interested in connecting with professionals, collaborating on projects, and exploring internship opportunities.",
  // Optional: set a Formspree endpoint (e.g. 'https://formspree.io/f/xxxxxxx') for direct API submission.
  // Leave empty to use built-in validation + instant email client composition / copyable message workflow.
  formspreeEndpoint: '',
};
