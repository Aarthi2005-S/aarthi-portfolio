import type { LucideIcon } from 'lucide-react';
import {
  Code2,
  Layout,
  Server,
  Database,
  Wrench,
  BrainCircuit,
  Briefcase,
  Trophy,
  Award,
} from 'lucide-react';

export interface SkillCategory {
  title: string;
  icon: LucideIcon;
  skills: string[];
}

export const skillCategories: SkillCategory[] = [
  {
    title: 'Programming',
    icon: Code2,
    skills: ['Java', 'Python', 'JavaScript', 'C', 'C++'],
  },
  {
    title: 'Frontend',
    icon: Layout,
    skills: ['HTML', 'CSS', 'React.js'],
  },
  {
    title: 'Backend',
    icon: Server,
    skills: ['Node.js', 'Express.js', 'FastAPI'],
  },
  {
    title: 'Database',
    icon: Database,
    skills: ['SQL', 'PostgreSQL', 'MongoDB'],
  },
  {
    title: 'Tools',
    icon: Wrench,
    skills: ['Git', 'GitHub', 'Docker', 'Streamlit', 'n8n'],
  },
  {
    title: 'Concepts',
    icon: BrainCircuit,
    skills: ['OOP', 'DSA', 'REST API', 'Machine Learning', 'DevOps'],
  },
];

export interface Internship {
  role: string;
  company: string;
  date: string;
  icon: LucideIcon;
  points: string[];
}

export const internships: Internship[] = [
  {
    role: 'Software Development Intern',
    company: 'Sanmina SCI India Pvt. Ltd.',
    date: '2024',
    icon: Briefcase,
    points: [
      'Contributed to enterprise software modules used in manufacturing workflows.',
      'Collaborated with senior engineers on full-stack features and bug fixes.',
      'Gained hands-on exposure to SDLC, version control, and code review practices.',
    ],
  },
  {
    role: 'Full Stack Development Intern',
    company: 'ARFFY Technologies Private Limited',
    date: '2024',
    icon: Code2,
    points: [
      'Built and maintained full-stack web applications using React and FastAPI.',
      'Designed REST APIs and integrated them with frontend interfaces.',
      'Worked with PostgreSQL for data persistence and query optimization.',
    ],
  },
  {
    role: 'Data Analytics Intern',
    company: 'Adventure Technology Solution Pvt. Ltd.',
    date: '2023',
    icon: Database,
    points: [
      'Analyzed large datasets to uncover actionable business insights.',
      'Built dashboards and reports to visualize key metrics.',
      'Used Python and SQL for data cleaning, transformation, and analysis.',
    ],
  },
  {
    role: 'Front-End Web Development Intern',
    company: 'Genuine IT Solution',
    date: '2023',
    icon: Layout,
    points: [
      'Developed responsive, accessible web interfaces using HTML, CSS, and JavaScript.',
      'Translated design mockups into pixel-perfect, cross-browser UI.',
      'Improved page performance and user experience through modern CSS techniques.',
    ],
  },
];

export interface Project {
  id: number;
  title: string;
  description: string;
  tech: string[];
  category: string;
  icon: LucideIcon;
  image?: string;
  contribution?: string;
  links?: {
    liveDemo?: string;
    github?: string;
    viewProject?: string;
  };
}

export const projects: Project[] = [
  {
    id: 1,
    title: 'Restaurant Ordering App',
    description:
      'A modern restaurant ordering web application that allows users to browse food items, explore categories, add items to a cart, and manage their orders through a clean and responsive interface.',
    tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'JavaScript', 'HTML', 'CSS'],
    category: 'Full Stack Web Application',
    icon: Server,
    image: '/projects/restaurant-ordering.png',
  },
  {
    id: 2,
    title: 'Analytics Dashboard',
    description:
      'A modern analytics dashboard designed to present customers, balances, products, tasks, comments, and business metrics through a clean and responsive interface.',
    tech: ['React.js', 'JavaScript', 'HTML', 'CSS', 'Responsive UI'],
    category: 'Frontend / Dashboard Application',
    icon: Layout,
    image: '/projects/analytics-dashboard.png',
  },
  {
    id: 3,
    title: 'AI Legal Assistant',
    description:
      'An AI-powered legal assistant that allows users to interact with uploaded contracts, ask questions, receive summarized and clause-based answers, and interact with the system through a simple interface.',
    tech: ['Python', 'Gradio', 'Google Gemini', 'NLP', 'Machine Learning'],
    category: 'AI / Machine Learning',
    icon: BrainCircuit,
    image: '/projects/ai-legal-assistant.png',
  },
  {
    id: 4,
    title: 'AI Automation Workflow',
    description:
      'An AI-powered automation workflow that processes spreadsheet data, uses Google Gemini AI agents for intelligent processing, applies conditional workflow logic, and automatically sends email responses.',
    tech: ['n8n', 'Google Gemini', 'Google Sheets', 'Gmail', 'JavaScript', 'AI Agents', 'Workflow Automation'],
    category: 'AI Automation / Workflow Automation',
    icon: Wrench,
    image: '/projects/ai-automation.png',
  },
  {
    id: 5,
    title: 'SPECTRA — Compliance Portal',
    description:
      'A compliance portal for managing and processing technical compliance documents and related workflows. The project involves modern frontend, backend, database, caching, messaging, search, and containerized infrastructure.',
    tech: ['React', 'Vite', 'FastAPI', 'Python', 'PostgreSQL', 'Redis', 'RabbitMQ', 'Celery', 'Elasticsearch', 'Docker', 'Docker Compose'],
    category: 'DevOps / Full Stack',
    icon: Server,
    image: '/projects/spectra.png',
    contribution: 'DevOps Engineer Intern — Package Processing Module',
  },
];

export interface Achievement {
  title: string;
  description: string;
  icon: LucideIcon;
}

export const achievements: Achievement[] = [
  {
    title: 'AI Poster Presentation',
    description: 'Presented an AI Poster at Anna University Regional Campus, showcasing research and ideas to faculty and peers.',
    icon: Trophy,
  },
  {
    title: '2nd Prize — Volleyball Tournament',
    description: 'Won 2nd Prize in an Inter College Volleyball Tournament, demonstrating teamwork and leadership.',
    icon: Award,
  },
];

export interface Certificate {
  title: string;
  issuer: string;
  year: string;
}

export const certificates: Certificate[] = [
  { title: 'Full Stack Development', issuer: 'ARFFY Technologies', year: '2024' },
  { title: 'Data Analytics', issuer: 'Adventure Technology Solution', year: '2023' },
  { title: 'Front-End Web Development', issuer: 'Genuine IT Solution', year: '2023' },
  { title: 'Software Development', issuer: 'Sanmina SCI India', year: '2024' },
];

export const profile = {
  name: 'Aarthi S',
  roles: [
    'Aspiring Software Engineer',
    'Full Stack Developer',
    'AI Enthusiast',
    'DevOps Learner',
  ],
  headline:
    'I build scalable web applications, AI-powered solutions, and modern digital experiences.',
  email: 'ebima2112@gmail.com',
  github: 'https://github.com/Aarthi2005-S',
  githubUser: 'Aarthi2005-S',
  linkedin: 'https://www.linkedin.com/in/aarthisivakumar',
  location: 'Coimbatore, Tamil Nadu, India',
  resumeUrl: '/resume/Aarthi_S_Resume.pdf',
  about: {
    degree: 'B.E Computer Science Engineering',
    college: 'SNS College of Technology',
    cgpa: '8.2',
    graduation: '2027',
    description:
      'I am passionate about Full Stack Development, Artificial Intelligence, DevOps, and Software Engineering. I enjoy building real-world applications that solve practical problems. I continuously learn modern technologies and love transforming ideas into impactful digital products.',
  },
};
