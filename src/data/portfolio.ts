import type { Project, Experience, CertGroup, Event } from '../types';

export const skills: string[] = [
  'TypeScript', 'React', 'JavaScript', 'HTML', 'CSS',
  'SQL', 'Ant Design', 'React Router', 'Git', 'GitHub',
];

export const stats = [
  { num: '1+', label: 'Years Experience' },
  { num: '6+', label: 'Projects Built' },
  { num: '10+', label: 'Technologies' },
  { num: '∞', label: 'Remote-Ready' },
];

export const interests: string[] = [
  'Component-Based UI', 'Responsive Web Design',
  'Database Integration', 'System Usability', 'Frontend Architecture',
];

export const education = {
  degree: 'Bachelor of Science in Information Technology',
  school: 'Notre Dame of Kidapawan College',
  period: '2026 – Present',
  note: 'Focusing on web development, system design, and database management.',
};

export const experiences: Experience[] = [
  {
    role: 'Web Developer (OJT)',
    company: 'Davao City Water District',
    period: '2024 – Present',
    description:
      'Contributing to the development of an HRP System — improving UI components, building reusable modules, and enhancing system usability using React and TypeScript.',
  },
  {
    role: 'Web Developer (Project-Based)',
    company: 'Freelance / School Projects',
    period: '2024 – Present',
    description:
      'Built a web-based judging system for College Fest and Mutya ng Lanao 2025, and a QR Code Attendance System used during school intramurals.',
  },
];

export const projects: Project[] = [
  {
    id: 1,
    title: 'Human Resource Payroll (HRP) System',
    description:
      'Internal HRP system built during OJT at Davao City Water District. Developed and improved UI components, built reusable modules for employee and HR management features.',
    stack: ['React', 'TypeScript', 'Ant Design', 'SQL'],
    emoji: '🏢',
    featured: true,
    liveUrl: '',
    codeUrl: '',
  },
  {
    id: 2,
    title: 'QR Code Attendance System',
    description:
      'Web-based attendance tracking system with QR code scanning for automated attendance logging, time recording, and receipt generation. Used during school intramurals.',
    stack: ['React', 'TypeScript', 'JavaScript', 'SQL'],
    emoji: '📷',
    featured: true,
    liveUrl: 'https://ndkcattendance.com',
    codeUrl: 'https://github.com/MarianPolicar/QR-Attendance-System',
  },
  {
    id: 3,
    title: 'Judging System for Events',
    description:
      'Web-based judging application enabling digital score submission and automated tabulation. Used live during College Fest socio-cultural event and Mutya ng Lanao 2025.',
    stack: ['React', 'TypeScript', 'JavaScript', 'CSS'],
    emoji: '🏆',
    featured: true,
    liveUrl: 'https://judge-scoring-system-web.vercel.app',
    codeUrl: 'https://github.com/MarianPolicar/Judge-App-final-',
  },
  {
    id: 4,
    title: 'Hospital Management Information System (HMIS)',
    description:
      'A web-based Hospital Management Information System built to streamline hospital operations. Features patient records management, appointment scheduling, and administrative workflows using a component-based architecture.',
    stack: ['React', 'TypeScript', 'SQL'],
    emoji: '🏥',
    featured: false,
    liveUrl: 'https://hmis-two.vercel.app',
    codeUrl: 'https://github.com/MarianPolicar/HMIS',
  },
  {
    id: 5,
    title: 'SmartSpend',
    description:
      'A web-based expense and budget tracker that helps users monitor their spending, manage budgets, and gain better control of their personal finances through a clean and intuitive interface.',
    stack: ['React', 'TypeScript'],
    emoji: '💸',
    featured: false,
    liveUrl: 'https://smart-spend-gamma.vercel.app',
    codeUrl: 'https://github.com/MarianPolicar/SmartSpend',
  },
];

export const portfolioEvent: Event = {
  title: 'Mutya ng Lanao 2025 — Live Event Judging System',
  year: '2025',
  location: 'Lanao, Philippines',
  role: 'Developer',
  description:
    'Deployed and maintained a live web-based judging system during the Mutya ng Lanao 2025 pageant and the College Fest socio-cultural event. Enabled judges to submit scores digitally with real-time automated tabulation of results.',
  highlights: [
    'Live System Deployment',
    'Digital Score Submission',
    'Automated Tabulation',
    'Real-World Event Usage',
  ],
  paperUrl: '',
  presentationUrl: '',
};

export const certGroups: CertGroup[] = [];