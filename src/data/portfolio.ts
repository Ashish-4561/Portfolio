import type {
  CertificationItem,
  EducationItem,
  ExperienceItem,
  NavItem,
  ProfileData,
  ProjectItem,
  SkillCategory,
} from '../types/portfolio';

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
];

/**
 * Central editable portfolio configuration.
 * Synced with M. Ashish Goud's latest resume and profile assets.
 */
export const PROFILE_DATA: ProfileData = {
  name: 'M. ASHISH GOUD',
  monogram: 'AG',
  headline: 'Building Intelligent Solutions with AI & Technology.',
  roleLine:
    'Computer Science Student (AI & ML) | AI/ML Developer | Generative AI & LLM Enthusiast | Full-Stack Developer',
  location: 'Hyderabad, Telangana, India',
  profileImageUrl: '/images/profile.jpg',
  profileImageAlt: 'M. Ashish Goud — AI/ML and Full-Stack Developer',
  aboutParagraphs: [
    'I am a Computer Science student specializing in Artificial Intelligence and Machine Learning at GITAM Deemed to be University, passionate about building practical AI solutions and full-stack applications using modern technologies.',
    'I enjoy transforming ideas into real-world applications, developing intelligent systems, and exploring emerging technologies across Machine Learning, Generative AI, Computer Vision, and Large Language Models.',
    'My experience includes AI-powered applications, LLMs, Retrieval-Augmented Generation (RAG), Agentic AI workflows, REST APIs, and interactive web and mobile applications.',
    'My goal is to become a skilled AI and Software Developer who builds meaningful technology that solves real-world problems.',
  ],
  interests: [
    'Artificial Intelligence',
    'Machine Learning',
    'Generative AI',
    'Large Language Models',
    'Agentic AI',
    'Computer Vision',
    'Full-Stack Development',
    'Software Engineering',
  ],
  contactMessage:
    'Open to internship opportunities, entry-level software engineering roles and AI/ML development opportunities.',
  links: {
    email: 'ashishgoud281@gmail.com',
    githubUrl: 'https://github.com/Ashish-4561',
    linkedinUrl: 'https://www.linkedin.com/in/m-ashish-goud-a79003432',
    resumeUrl: '/resume/Ashish_Goud_Resume.pdf',
  },
};

export const PROJECTS: ProjectItem[] = [
  {
    id: 'atri-ems',
    index: '01',
    name: 'Atri EMS',
    category: 'Employee Management System',
    isFeaturedMain: true,
    isTeamProject: false,
    shortDescription:
      'Atri EMS is an employee and organizational management platform designed to streamline business operations through centralized employee management, role-based access, organization management, task tracking, verification, audit management, and read-only operational insights.',
    problemStatement:
      'Organizations managing employees, tasks, approvals, and internal compliance across disconnected tools face fragmented visibility, inconsistent access governance, and slower operational decision-making.',
    objective:
      'Build a centralized employee and organizational management platform that unifies workforce records, structured task execution, role-based access control, audit tracking, and a locally hosted AI assistant for read-only operational insights.',
    featuresTitle: 'Key Modules',
    features: [
      { label: 'Employee Management' },
      { label: 'Organization Management' },
      { label: 'Role-Based Access Control' },
      { label: 'Task Management' },
      { label: 'Verification and Approval' },
      { label: 'Audit Management' },
      { label: 'Notifications' },
      { label: 'Reports and Analytics' },
      { label: 'AI Operations Assistant' },
    ],
    technologies: [
      'React',
      'TypeScript',
      'Tailwind CSS',
      'FastAPI',
      'Python',
      'PostgreSQL',
      'SQLAlchemy',
      'Ollama',
    ],
    individualContributions: [
      'Developing an employee management system with role-based access, organization management, task tracking, verification, and audit management.',
      'Designed the full-stack architecture connecting a React + TypeScript + Tailwind CSS frontend with a FastAPI + SQLAlchemy + PostgreSQL backend.',
      'Integrating a locally hosted AI assistant (Ollama) to provide read-only operational insights from authorized business data.',
    ],
    technicalNote:
      'The AI Operations Assistant uses locally hosted Ollama and is intentionally designed for read-only operational insights from authorized business data.',
    imageUrl: '', // Replace with '/images/projects/atri-ems.png'
    imageAlt: 'Atri EMS platform preview',
    imagePlaceholderHint:
      'Replace with Atri EMS dashboard screenshot (/images/projects/atri-ems.png)',
    repoUrl: '',
    liveUrl: '',
  },
  {
    id: 'krishimitra-llm',
    index: '02',
    name: 'KrishiMitra LLM',
    category: 'AI/ML Capstone Project',
    isTeamProject: true,
    shortDescription:
      'A team-based AI agricultural advisory system powered by Large Language Models (LLMs) and Retrieval-Augmented Generation (RAG), designed to provide crop cultivation guidance and support agricultural queries.',
    problemStatement:
      'Farmers and agricultural stakeholders often lack timely, accessible, and context-relevant guidance on crop cultivation, pest management, and disease identification.',
    objective:
      'Develop a collaborative AI/ML agricultural advisory system leveraging Large Language Models, Retrieval-Augmented Generation (RAG), and Computer Vision to deliver reliable agricultural guidance.',
    featuresTitle: 'Key Features',
    features: [
      { label: 'Agricultural knowledge-based question answering' },
      { label: 'Crop cultivation guidance' },
      { label: 'Pest and disease management assistance' },
      { label: 'Image-based crop disease identification' },
      { label: 'Multilingual and voice-based interaction', planned: true },
    ],
    technologies: [
      'Python',
      'Large Language Models',
      'RAG',
      'Machine Learning',
      'Computer Vision',
    ],
    individualContributions: [
      'Managed team coordination and development activities.',
      'Participated in machine learning model training.',
      'Contributed to the AI/ML agricultural assistant development.',
    ],
    contributionNote:
      'Team Project — developed collaboratively with clearly scoped team coordination and model training contributions.',
    editableFieldsNote:
      'Specific LLM architecture, base model name, and training methodology remain editable in src/data/portfolio.ts until verified.',
    imageUrl: '', // Replace with '/images/projects/krishimitra-llm.png'
    imageAlt: 'KrishiMitra LLM application preview',
    imagePlaceholderHint:
      'Replace with KrishiMitra LLM interface screenshot (/images/projects/krishimitra-llm.png)',
    repoUrl: '',
    liveUrl: '',
  },
  {
    id: 'daytrack',
    index: '03',
    name: 'DayTrack – Activity Tracker',
    category: 'Full-Stack Application',
    shortDescription:
      'A full-stack personal activity and productivity tracking application designed to manage daily activities, groups, and productivity progress with authentication, analytics, and an AI chatbot.',
    problemStatement:
      'Manual spreadsheet-based activity tracking is rigid, tedious on mobile devices, and lacks structured analytics or conversational guidance for day-to-day habit and productivity consistency.',
    objective:
      'Replace static spreadsheets with a dedicated full-stack mobile/web productivity experience featuring grouped activity tracking, analytics, user authentication, and AI chatbot assistance.',
    featuresTitle: 'Key Features',
    features: [
      { label: 'Create and manage activities and groups' },
      { label: 'Track daily activity completion' },
      { label: 'Monitor progress through analytics' },
      { label: 'User authentication and personal accounts' },
      { label: 'AI chatbot integration' },
      { label: 'Smart reminders', planned: true },
      { label: 'Personal Growth Garden', planned: true },
    ],
    technologies: [
      'Flutter',
      'Node.js',
      'Express.js',
      'TypeScript',
      'Supabase PostgreSQL',
      'Render',
    ],
    individualContributions: [
      'Developed a full-stack activity tracking application to manage daily activities, groups, and productivity progress.',
      'Integrated authentication, analytics, and an AI chatbot to support activity management and user interaction.',
    ],
    imageUrl: '', // Replace with '/images/projects/daytrack.png'
    imageAlt: 'DayTrack Activity Tracker preview',
    imagePlaceholderHint:
      'Replace with DayTrack app screenshot (/images/projects/daytrack.png)',
    repoUrl: '',
    liveUrl: '',
  },
  {
    id: 'fruit-sorting-machine',
    index: '04',
    name: 'AI-Based Fruit Sorting Machine',
    category: 'Machine Learning / Computer Vision',
    isTeamProject: true,
    shortDescription:
      'A team-based fruit classification and sorting project using machine learning, image processing, and computer vision techniques.',
    problemStatement:
      'Manual inspection and sorting of fruits can be slow, inconsistent, and labor-intensive across post-harvest workflows.',
    objective:
      'Apply image processing, Computer Vision, and Machine Learning workflows to automate fruit classification and sorting accurately and consistently.',
    featuresTitle: 'Key Areas',
    features: [
      { label: 'Image-based fruit analysis' },
      { label: 'Computer Vision' },
      { label: 'Automated classification and sorting' },
    ],
    technologies: ['Python', 'Machine Learning', 'Computer Vision', 'OpenCV'],
    individualContributions: [
      'Data cleaning and preprocessing.',
      'Dataset preparation for model development.',
      'Model building and contributing to the machine-learning workflow.',
    ],
    contributionNote:
      'Team Project — individual focus on data cleaning, preprocessing, dataset preparation, and model building.',
    editableFieldsNote:
      'Model architecture, dataset name, dataset size, accuracy metrics, and specific preprocessing operations remain editable in src/data/portfolio.ts until verified.',
    imageUrl: '', // Replace with '/images/projects/fruit-sorting.png'
    imageAlt: 'AI-Based Fruit Sorting Machine preview',
    imagePlaceholderHint:
      'Replace with project setup or vision output image (/images/projects/fruit-sorting.png)',
    repoUrl: '',
    liveUrl: '',
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'programming',
    name: 'Programming',
    iconKey: 'code',
    items: ['Python', 'C', 'JavaScript'],
  },
  {
    id: 'ai-ml',
    name: 'AI & Machine Learning',
    iconKey: 'brain',
    items: [
      'Machine Learning',
      'Deep Learning',
      'Generative AI',
      'Computer Vision',
    ],
  },
  {
    id: 'llm-agentic',
    name: 'LLM & Agentic AI',
    iconKey: 'cpu',
    items: [
      'Large Language Models (LLMs)',
      'Prompt Engineering',
      'Retrieval-Augmented Generation (RAG)',
      'Embeddings',
      'Agentic AI',
    ],
  },
  {
    id: 'libraries',
    name: 'Libraries',
    iconKey: 'layers',
    items: [
      'NumPy',
      'Pandas',
      'TensorFlow',
      'OpenCV',
      'Scikit-learn',
      'Matplotlib',
    ],
  },
  {
    id: 'frontend',
    name: 'Frontend',
    iconKey: 'layout',
    items: ['React', 'Flutter', 'TypeScript', 'Tailwind CSS'],
  },
  {
    id: 'backend',
    name: 'Backend',
    iconKey: 'server',
    items: ['FastAPI', 'Node.js', 'Express.js'],
  },
  {
    id: 'databases',
    name: 'Databases',
    iconKey: 'database',
    items: ['Supabase', 'PostgreSQL'],
  },
  {
    id: 'tools',
    name: 'Developer Tools',
    iconKey: 'wrench',
    items: ['Git', 'GitHub', 'VS Code', 'Google Colab', 'Antigravity'],
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'murthi-lab-intern',
    role: 'Machine Learning & Generative AI Intern',
    organization: 'MURTHI-LAB',
    type: 'Internship Experience',
    periodPlaceholder: 'Internship Tenure — Editable in src/data/portfolio.ts',
    responsibilities: [
      'Worked on Machine Learning and Generative AI-based applications.',
      'Explored practical AI implementations and development workflows.',
      'Worked on projects including KrishiMitra LLM and AI-Based Fruit Sorting Machine.',
    ],
    relatedProjects: ['KrishiMitra LLM', 'AI-Based Fruit Sorting Machine'],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    id: 'gitam-btech',
    institution: 'GITAM Deemed to be University',
    degree:
      'B.Tech in Computer Science and Engineering (Artificial Intelligence & Machine Learning)',
    period: '2023 – 2027',
    grade: 'CGPA: 7.12',
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'gen-ai-fundamentals',
    title: 'Generative AI Fundamentals',
    tag: 'Certification',
    editableNote: 'Issuer & completion date editable in src/data/portfolio.ts',
  },
  {
    id: 'sih-selected',
    title: 'Smart India Hackathon (SIH) – Selected',
    tag: 'Achievement',
    editableNote: 'Year & edition details editable in src/data/portfolio.ts',
  },
  {
    id: 'python-data-science',
    title: 'Python with Data Science Essentials',
    tag: 'Certification',
    editableNote: 'Issuer & completion date editable in src/data/portfolio.ts',
  },
];
