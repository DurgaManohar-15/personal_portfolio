export const profile = {
  name: 'Durga Manohar Mallelli',
  email: 'durgamanohar15@gmail.com',
  github: 'https://github.com/DurgaManohar-15',
  linkedin: 'https://www.linkedin.com/in/durga-manohar-mallelli-475ab6253/',
};

export const projects = [
  {
    title: 'HireSense AI',
    category: 'AI & Full-Stack Platform',
    description: 'AI-driven placement readiness assessment and career guidance platform.',
    detail:
      'An enterprise-grade placement readiness intelligence platform featuring a deterministic Placement Readiness Score (PRS), multi-source skill gap analysis, personalized adaptive preparation roadmaps, AI mock interview simulation, and ATS resume diagnostics powered by Spring Boot, React, MySQL, and Gemini AI.',
    stack: ['Java', 'Spring Boot', 'React', 'MySQL', 'Gemini AI', 'Docker'],
    github: `${profile.github}/HireSense-Ai`,
    live: 'https://hire-sense-ai-two-tau.vercel.app',
    image: null,
    imageAlt: null,
    highlights: [
      'Deterministic Placement Readiness Score (0–100) and confidence index',
      'AI mock interview simulation, ATS resume diagnostics, and adaptive study roadmap',
      'Stateless JWT auth with RBAC, Flyway migrations (V1–V6), and Docker Compose',
    ],
    color: 'blue',
  },
  {
    title: 'Stay Sync',
    category: 'Full-Stack Development',
    description: 'Hostel and PG finder platform with student and admin dashboards.',
    detail:
      'Developed a full-stack web application to streamline hostel and PG search for students. Implemented secure login/signup with MySQL, an intuitive search system for institutions, separate dashboards for admins and students, and automated email notifications for bookings.',
    stack: ['React', 'Node.js', 'Express', 'MySQL'],
    github: `${profile.github}/StaySync`,
    live: null,
    image: '/images/stay-sync.jpg',
    imageAlt: 'Stay Sync hostel and PG finder platform interface',
    highlights: [
      'Intuitive hostel and PG search and filtering tools',
      'Role-based secure dashboard for students and hostel owners',
      'Interactive booking system with automated email alerts',
    ],
    color: 'ice',
  },
  {
    title: 'Smart Lib - Library Management System',
    category: 'Database Systems',
    description: 'Full-stack library portal with ISBN mapping and fine calculation.',
    detail:
      'Developed a comprehensive full-stack library management system featuring dedicated portal dashboards for administrators and students. Integrated quick book issuing through student email & ISBN code mapping, real-time borrowing history, and automatic outstanding fine calculations.',
    stack: ['React', 'Node.js', 'Express', 'MySQL'],
    github: `${profile.github}/LibraryManagementSystem`,
    live: null,
    image: '/images/smart-lib.png',
    imageAlt: 'Smart Lib library management system interface',
    highlights: [
      'Dedicated portal dashboards for administrators and students',
      'ISBN-mapped catalog management and transaction log tracking',
      'Automatic fine calculation and borrowing history logs',
    ],
    color: 'paper',
  },
  {
    title: 'Personal Portfolio Website',
    category: 'Next.js & TypeScript',
    description: 'This portfolio — Next.js App Router, GSAP scroll cards, and built-in CMS.',
    detail:
      'Built with Next.js App Router, React, TypeScript, native CSS, Lucide icons, and GSAP scroll animations. Features light and dark themes, self-hosted fonts, a server-rendered /resume PDF download route, and an /admin editor backed by Supabase.',
    stack: ['Next.js', 'TypeScript', 'React', 'GSAP', 'Supabase'],
    github: `${profile.github}/new_portfolio`,
    live: 'https://devfolio-manu.netlify.app',
    image: '/images/portfolio-site.png',
    imageAlt: 'Personal portfolio website showcasing projects and skills',
    highlights: [
      'Overlapping GSAP scroll-pinned project cards with reduced-motion fallback',
      'Built-in /admin CMS with Supabase persistence and live publishing',
      'Light and dark themes, WCAG AA accessibility, and server-side /resume route',
    ],
    color: 'cloud',
  },
  {
    title: 'SeasonGuard',
    category: 'Web Applications',
    description: 'Seasonal disease prevention and preventive healthcare advisory.',
    detail:
      'Developed SeasonGuard, a web application dedicated to seasonal health management, helping users prevent and manage seasonal diseases with categorized precautions, preventive guidelines, and care advisories across Winter, Summer, and Rainy seasons.',
    stack: ['HTML', 'CSS', 'JavaScript', 'Responsive Design'],
    github: `${profile.github}/Season-Guard`,
    live: null,
    image: '/images/seasonguard.png',
    imageAlt: 'SeasonGuard seasonal disease prevention web application',
    highlights: [
      'Categorized health advisories for Winter, Summer, and Monsoon seasons',
      'Symptom tracking tables and disease prevention guides',
      'Lightweight, responsive UI for clear advisory scanning',
    ],
    color: 'blue',
  },
];

export const skills = [
  {
    title: 'Languages',
    description: 'Core languages I build and solve problems with.',
    items: ['Java', 'Python', 'C++', 'SQL'],
  },
  {
    title: 'Backend & Databases',
    description: 'APIs, database connectivity, and server-side logic.',
    items: ['REST APIs', 'JDBC', 'Spring Boot', 'Node.js', 'Express', 'MySQL'],
  },
  {
    title: 'Frontend',
    description: 'Clean, responsive interfaces for the web.',
    items: ['React', 'Next.js', 'TypeScript', 'HTML5', 'CSS3', 'JavaScript'],
  },
  {
    title: 'Tools & Concepts',
    description: 'Foundations and workflows I use every day.',
    items: ['Git', 'GitHub', 'Postman', 'Docker', 'VS Code', 'DSA', 'OOP'],
  },
];

export const repositoryDescriptions: Record<string, string> = {
  'HireSense-Ai': 'AI-driven placement readiness assessment and career guidance platform (Spring Boot, React, MySQL, Gemini AI).',
  StaySync: 'Full-stack hostel and PG finder platform with student & admin dashboards and MySQL.',
  LibraryManagementSystem: 'Smart Lib: full-stack library management system with ISBN mapping and fine calculation.',
  new_portfolio: 'Personal developer portfolio built with Next.js App Router, TypeScript, GSAP, and Supabase.',
};
