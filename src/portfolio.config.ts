import type { PortfolioConfig } from './types.ts';

/*
  ============================================================
  THIS IS THE ONLY FILE YOU NEED TO EDIT.
  ============================================================
  1. Replace every example below with your own details.
  2. Put your photos and video in /public/media.
  3. Tip: wrap a word in *asterisks* in any title to make it italic serif.
     Example: 'Hi, I\'m *Sithum.*'
  Save, and the site updates instantly while `npm run dev` is running.
*/

const config: PortfolioConfig = {
  site: {
    title: 'Sithum Bimsara | Full-Stack, Mobile, DevOps & AI Engineer',
    description: 'Full-Stack, Mobile, DevOps & AI/ML Engineer. Building scalable applications and intelligent cloud systems.',
    logo: 'Sithum Bimsara',
    // One accent colour. Everything else stays black and white.
    accent: '#F5A623',
    // Keeps a small "Template by Vishal Nigam" link in the footer. Set to false to remove it.
    showCredit: true,
    // Optional: a "Download resume" button. Upload a resume WITHOUT your phone or home address.
    // resumePdf: 'media/resume.pdf',
  },

  hero: {
    eyebrow: 'Full-Stack • Mobile • DevOps • AI/ML Engineer',
    title: 'Full-Stack & *AI Engineer.*',
    intro: 'I engineer intelligent web and mobile apps, integrate AI/ML models, and automate scalable cloud infrastructure.',
    backdropWord: 'SITHUM',
    // Your animated hero. Full guide: README, "Create your animated hero".
    video: 'media/hero.mp4',
    poster: 'media/hero.jpg',
    // Optional: the same video with a transparent background (.webm) so your name shows around you.
    videoTransparent: '',
    posterTransparent: '',
    primaryCta: { label: 'See my work', href: '#work' },
    secondaryCta: { label: 'Download resume', href: 'media/resume.pdf' },
    quickFacts: [
      { value: 'Full-Stack', label: 'Web & mobile applications' },
      { value: 'End-to-End', label: 'From concept to cloud deployment' },
    ],
  },

  about: {
    greeting: "Hi, I'm *Sithum.*",
    paragraphs: [
      'I bridge the gap between software engineering, mobile development, machine learning, and cloud infrastructure.',
      'From creating responsive web platforms and cross-platform mobile apps to fine-tuning AI workflows and automating deployment pipelines, I build reliable, production-ready software systems.',
      'Passionate about continuous learning, modern developer tooling, and shipping high-impact products that solve real-world problems.',
    ],
    buttons: [
      { label: 'Connect on LinkedIn', href: 'https://www.linkedin.com/in/sithumwickramanayake/' },
      { label: 'View GitHub', href: 'https://github.com/Sithum-Bimsara' },
    ],
    facts: [
      { label: 'Focus', value: 'Full-Stack, Mobile & AI/ML' },
      { label: 'Cloud & Ops', value: 'AWS, Docker & CI/CD' },
      { label: 'Mobile', value: 'Cross-platform & Native' },
      { label: 'Open to', value: 'Software & Engineering Roles' },
    ],
    badge: {
      org: 'Engineering',
      // A square headshot. Example: 'media/headshot.jpg'
      photo: 'media/headshot.jpg',
      role: 'Full-Stack & AI Engineer',
      idNumber: 'SBW-2003-DEV',
      back: [
        { label: 'Specialty', value: 'Full-Stack & Mobile' },
        { label: 'DevOps', value: 'Cloud Automation' },
        { label: 'AI/ML', value: 'LLMs & Vision' },
        { label: 'Status', value: 'Available' },
      ],
    },
  },

  skills: {
    title: 'Tools of the *trade.*',
    subtitle: 'My periodic table across Full-Stack, Mobile, AI/ML, and DevOps. Hover any element.',
    groups: [
      { id: 'fullstack', label: 'Full-Stack' },
      { id: 'mobile', label: 'Mobile' },
      { id: 'ai', label: 'AI & ML' },
      { id: 'devops', label: 'DevOps & Cloud' },
      { id: 'data', label: 'Data & DB' },
    ],
    // symbol = 1 or 2 letters. group must match an id above. note is optional.
    elements: [
      { symbol: 'Ts', name: 'TypeScript', group: 'fullstack', note: 'Type-safe scalable code.' },
      { symbol: 'Js', name: 'JavaScript', group: 'fullstack' },
      { symbol: 'Re', name: 'React', group: 'fullstack', note: 'Modern interactive UIs.' },
      { symbol: 'Nx', name: 'Next.js', group: 'fullstack', note: 'Full-stack SSR and API routes.' },
      { symbol: 'No', name: 'Node.js', group: 'fullstack' },
      { symbol: 'Py', name: 'Python', group: 'fullstack', note: 'AI, scripting, and APIs.' },
      { symbol: 'Fp', name: 'FastAPI', group: 'fullstack', note: 'High-performance Python APIs.' },
      { symbol: 'Tl', name: 'Tailwind CSS', group: 'fullstack' },

      { symbol: 'Rn', name: 'React Native', group: 'mobile', note: 'Cross-platform mobile apps.' },
      { symbol: 'Fl', name: 'Flutter', group: 'mobile' },
      { symbol: 'Kt', name: 'Kotlin', group: 'mobile' },
      { symbol: 'Sw', name: 'Swift', group: 'mobile' },

      { symbol: 'Pt', name: 'PyTorch', group: 'ai', note: 'Model training and deep learning.' },
      { symbol: 'Tf', name: 'TensorFlow', group: 'ai' },
      { symbol: 'Lc', name: 'LangChain', group: 'ai', note: 'Building LLM applications.' },
      { symbol: 'Hf', name: 'Hugging Face', group: 'ai' },
      { symbol: 'Oa', name: 'OpenAI API', group: 'ai' },

      { symbol: 'Aw', name: 'AWS', group: 'devops', note: 'Cloud architecture & compute.' },
      { symbol: 'Dk', name: 'Docker', group: 'devops', note: 'Containerizing everything.' },
      { symbol: 'K8', name: 'Kubernetes', group: 'devops' },
      { symbol: 'Gh', name: 'GitHub Actions', group: 'devops', note: 'Automated CI/CD workflows.' },
      { symbol: 'Nf', name: 'Nginx', group: 'devops' },

      { symbol: 'Pg', name: 'PostgreSQL', group: 'data', note: 'Relational data modeling.' },
      { symbol: 'Mg', name: 'MongoDB', group: 'data' },
      { symbol: 'Rd', name: 'Redis', group: 'data', note: 'Caching & message queues.' },
      { symbol: 'Sq', name: 'SQLite', group: 'data' },
    ],
  },

  // Your work history. You can edit this when you add your detailed resume jobs.
  experience: {
    title: 'Engineering *journey.*',
    subtitle: 'Building systems from code to cloud.',
    jobs: [
      {
        role: 'Full-Stack & AI/ML Engineer',
        company: 'Independent / Projects',
        location: 'Remote',
        start: '2023',
        end: 'Present',
        summary: 'Architecting full-stack web and mobile apps, deploying AI models, and managing cloud infrastructure.',
        highlights: [
          'Developed modern web and cross-platform mobile applications with high-performance architectures.',
          'Integrated generative AI and machine learning pipelines into live production products.',
          'Automated CI/CD deployment workflows and containerized services with Docker and AWS.',
        ],
        stack: ['React', 'TypeScript', 'Python', 'AWS', 'Docker', 'FastAPI'],
      },
    ],
    earlier: [],
    education: [
      { degree: 'Software Engineering / Computer Science', school: 'University', years: '2022 – Present' },
    ],
  },

  // Leave as [] to hide this section.
  certifications: [
    { name: 'AWS Certified Cloud Practitioner', issuer: 'AWS', year: '2024' },
  ],

  projects: [
    {
      title: 'AI-Powered Full-Stack Platform',
      tagline: 'Intelligent automation from frontend to cloud.',
      description:
        'A comprehensive full-stack platform integrating generative AI workflows, scalable backend services, and automated cloud pipelines.',
      stack: ['Next.js', 'FastAPI', 'Python', 'Docker', 'AWS'],
      status: 'In development',
      link: { label: 'View GitHub', href: 'https://github.com/Sithum-Bimsara' },
    },
    {
      title: 'Cross-Platform Mobile Application',
      tagline: 'Smooth, performant mobile experience.',
      description:
        'A responsive mobile app built with clean architecture, offline-first capabilities, and real-time backend synchronization.',
      stack: ['React Native', 'TypeScript', 'Tailwind', 'Node.js'],
      status: 'Shipped',
      link: { label: 'View GitHub', href: 'https://github.com/Sithum-Bimsara' },
    },
  ],

  moments: {
    title: 'Proud *moments.*',
    subtitle: 'Keep scrolling.',
    items: [
      { value: '4+', unit: 'Domains', title: 'Multi-disciplinary', detail: 'Covering Full-Stack, Mobile, DevOps, and Machine Learning.' },
      { value: '99.9', unit: '%', title: 'Pipeline Reliability', detail: 'Automating tests, linting, and continuous delivery.' },
      { value: '100', unit: '%', title: 'End-to-End Delivery', detail: 'From concept design and UX to API and cloud deployments.' },
      { value: 'AI', title: 'Modern Workflows', detail: 'Integrating cutting-edge LLMs and computer vision models.' },
    ],
  },

  contact: {
    title: "Let's *talk.*",
    text: 'Interested in working together or hiring for a Full-Stack, Mobile, DevOps, or AI engineering role? My inbox is always open.',
    email: 'sithumwickramanayake2003@gmail.com',
    links: [
      { label: 'LinkedIn', href: 'https://www.linkedin.com/in/sithumwickramanayake/' },
      { label: 'GitHub', href: 'https://github.com/Sithum-Bimsara' },
      { label: 'Email', href: 'mailto:sithumwickramanayake2003@gmail.com' },
    ],
  },
};

export default config;
