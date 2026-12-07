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
    title: 'Full-Stack *Engineer.*',
    intro: 'I architect resilient cloud platforms, automated CI/CD pipelines, and high-performance web and mobile applications with AI integration.',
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
      { value: 'Cloud & DevOps', label: 'AWS, K8s, Docker & CI/CD' },
      { value: 'Full-Stack', label: 'Web, mobile & enterprise apps' },
      { value: 'AI & ML', label: 'LLMs, PyTorch & smart automation' },
    ],
  },

  about: {
    greeting: "Hi, I'm *Sithum.*",
    paragraphs: [
      'I bridge the gap between software engineering, mobile development, machine learning, and cloud infrastructure.',
      'From creating responsive web platforms and cross-platform mobile apps to fine-tuning AI workflows and automating deployment pipelines, I build reliable, production-ready software systems.',
      'Beyond core engineering, I actively lead university and community initiatives — serving as Web Development Pillar Head for IESL JIY UIY 2026, Event Logistics Lead for MoraSpirit Agera, and contributing to flagship tech events like Codejam by CSE, SLIoT, and Sakura (CSE40).',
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
    subtitle: 'My periodic table across Frontend, Backend, Mobile, AI/ML, DevOps, and Databases. Hover any element.',
    groups: [
      { id: 'frontend', label: 'Frontend' },
      { id: 'backend', label: 'Backend' },
      { id: 'mobile', label: 'Mobile' },
      { id: 'ai', label: 'AI & ML' },
      { id: 'devops', label: 'DevOps & Cloud' },
      { id: 'data', label: 'Data & DB' },
    ],
    // symbol = 1 or 2 letters. group must match an id above. note is optional.
    elements: [
      // Frontend
      { symbol: 'An', name: 'Angular', group: 'frontend', note: 'Component-based enterprise SPAs.' },
      { symbol: 'Re', name: 'React', group: 'frontend', note: 'Modern interactive UIs.' },
      { symbol: 'Nx', name: 'Next.js', group: 'frontend', note: 'Full-stack SSR and API routes.' },
      { symbol: 'Ts', name: 'TypeScript', group: 'frontend', note: 'Type-safe scalable code.' },
      { symbol: 'Tl', name: 'Tailwind CSS', group: 'frontend' },

      // Backend
      { symbol: 'No', name: 'Node.js', group: 'backend', note: 'Server-side JavaScript runtime.' },
      { symbol: 'Ex', name: 'Express', group: 'backend', note: 'Lightweight REST APIs.' },
      { symbol: 'Ns', name: 'NestJS', group: 'backend', note: 'Modular enterprise architecture.' },
      { symbol: 'Sb', name: 'Spring Boot', group: 'backend', note: 'Enterprise Java microservices.' },
      { symbol: 'Nt', name: '.NET', group: 'backend', note: 'High-performance Web APIs.' },
      { symbol: 'Fa', name: 'FastAPI', group: 'backend', note: 'FastAPI, scripting, and APIs.' },
      { symbol: 'Ph', name: 'PHP', group: 'backend', note: 'Server-side web scripting.' },
      { symbol: 'La', name: 'Laravel', group: 'backend', note: 'MVC web application framework.' },

      // Mobile
      { symbol: 'Fl', name: 'Flutter', group: 'mobile', note: 'Cross-platform mobile engineering.' },
      { symbol: 'Rn', name: 'React Native', group: 'mobile', note: 'Cross-platform mobile apps.' },

      // AI & ML
      { symbol: 'Pt', name: 'PyTorch', group: 'ai', note: 'Model training and deep learning.' },
      { symbol: 'Tf', name: 'TensorFlow', group: 'ai' },
      { symbol: 'Lc', name: 'LangChain', group: 'ai', note: 'Building LLM applications.' },
      { symbol: 'Hf', name: 'Hugging Face', group: 'ai' },
      { symbol: 'Oa', name: 'OpenAI API', group: 'ai' },

      // DevOps & Cloud & Messaging
      { symbol: 'Dk', name: 'Docker', group: 'devops', note: 'Containerizing services.' },
      { symbol: 'K8', name: 'Kubernetes', group: 'devops' },
      { symbol: 'Kf', name: 'Kafka', group: 'devops', note: 'Distributed event streaming.' },
      { symbol: 'Nf', name: 'Nginx', group: 'devops', note: 'Reverse proxy and load balancing.' },
      { symbol: 'Aw', name: 'AWS', group: 'devops', note: 'ECR, ECS, Lambda, compute.' },
      { symbol: 'Gh', name: 'GitHub Actions', group: 'devops', note: 'Automated CI/CD pipelines.' },
      { symbol: 'Jk', name: 'Jenkins', group: 'devops', note: 'Continuous integration server.' },

      // Data & DB
      { symbol: 'My', name: 'MySQL', group: 'data', note: 'Relational database management.' },
      { symbol: 'Pg', name: 'PostgreSQL', group: 'data', note: 'Relational data modeling.' },
      { symbol: 'Ms', name: 'SQL Server', group: 'data', note: 'Enterprise relational database.' },
      { symbol: 'Mg', name: 'MongoDB', group: 'data' },
      { symbol: 'Rd', name: 'Redis', group: 'data', note: 'Caching & message queues.' },
    ],
  },

  // Your work history.
  experience: {
    title: 'Engineering *journey.*',
    subtitle: 'From web and mobile applications to scalable cloud architectures.',
    jobs: [
      {
        role: 'Associate Software Engineer',
        company: 'Suntec Solutions (Pvt) Ltd',
        location: 'Rawathawaththa, Sri Lanka',
        start: '07/2026',
        end: 'Present',
        summary: 'Developing multi-tenant accounting systems, companion mobile applications, and enterprise platforms.',
        highlights: [
          'Engineered a multi-tenant accounting system and published its companion mobile application to Google Play Store.',
          'Built core business modules across payroll and e-commerce enterprise systems.',
          'Containerized microservices with Docker and deployed to AWS ECS and ECR with Kafka event streaming.',
          'Implemented new features, resolved critical bugs, and improved overall application performance.',
        ],
        stack: ['Flutter', 'Angular', '.NET', 'SQL Server', 'AWS ECS', 'Kafka', 'Docker'],
      },
      {
        role: 'Intern Software Engineer',
        company: 'Fcode Labs (Pvt) Ltd',
        location: 'Nugegoda, Sri Lanka',
        start: '11/2025',
        end: '05/2026',
        summary: 'Built and maintained full-stack enterprise web applications and serverless services.',
        highlights: [
          'Contributed to the development and maintenance of enterprise web applications using React, TypeScript, Node.js, and REST APIs.',
          'Designed relational database models and queries with PostgreSQL.',
          'Implemented serverless backend workflows and cloud functions using AWS Lambda.',
          'Collaborated closely in Agile teams through sprint planning, daily stand-ups, and thorough code reviews.',
          'Utilized AI-assisted development tools (ChatGPT, GitHub Copilot) to accelerate debugging and development speed.',
        ],
        stack: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'AWS Lambda', 'REST APIs'],
      },
    ],
    earlier: [
      { role: 'Web Development Pillar Head', company: 'IESL JIY UIY', years: '2026' },
      { role: 'Event Logistics Lead (Agera)', company: 'MoraSpirit Special Projects', years: '2025 – 2026' },
      { role: 'Selection Team & Organizing Member', company: 'SLIoT, Sakura (CSE40), Codejam by CSE', years: '2024 – 2025' },
      { role: 'School Leaver Trainee', company: 'Bank of Ceylon (BOC)', years: '2021' },
    ],
    education: [
      {
        degree: 'BSc. Engineering (Hons) in Computer Science & Engineering (GPA 3.35)',
        school: 'University of Moratuwa',
        years: '2023 – Present',
      },
      {
        degree: 'G.C.E. Advanced Level – Physical Science (3 As, District 31st)',
        school: 'Maliyadeva College, Kurunegala',
        years: '2021',
      },
    ],
  },

  // Leave as [] to hide this section.
  certifications: [
    { name: 'AWS Certified Cloud Practitioner', issuer: 'AWS', year: '2024' },
  ],

  projects: [
    {
      title: 'CI-Insights',
      tagline: 'Enterprise CI/CD intelligence & observability platform.',
      description:
        'A Turborepo monorepo centralizing GitHub Actions and Jenkins pipeline telemetry with Gemini 2.5 Flash security audits, DORA health dashboards, and OpenSearch log analytics.',
      stack: ['Next.js', 'NestJS', 'TypeScript', 'PostgreSQL', 'OpenSearch', 'Gemini AI'],
      status: 'Shipped',
      link: { label: 'View on GitHub', href: 'https://github.com/Sithum-Bimsara/CI-Insights' },
    },
    {
      title: 'Agentic AI Suite',
      tagline: 'Multi-agent orchestration for web and financial intelligence.',
      description:
        'A multi-agent AI system built with Phidata and Groq LPU that coordinates specialized Web and Finance agents for real-time market insights, analyst summaries, and interactive Playground sessions.',
      stack: ['Python', 'Phidata', 'Groq LPU', 'Llama 3', 'YFinance'],
      status: 'Shipped',
      image: 'media/projects/agentic-ai.png',
      link: { label: 'View on GitHub', href: 'https://github.com/Sithum-Bimsara/Agentic-AI-Suite' },
    },
    {
      title: 'Advanced RAG with Groq & Open-Source LLMs',
      tagline: 'Ultra-fast document Q&A with zero proprietary API cost.',
      description:
        'A Retrieval-Augmented Generation pipeline powered by LangChain, FAISS vector search, Ollama embeddings, and Groq LPU inference with an interactive Streamlit interface.',
      stack: ['Python', 'LangChain', 'Groq', 'Ollama', 'FAISS', 'Streamlit'],
      status: 'Shipped',
      link: {
        label: 'View on GitHub',
        href: 'https://github.com/Sithum-Bimsara/Advanced-RAG-with-Open-Source-LLMs-and-Groq',
      },
    },
    {
      title: 'LangChain Dual-LLM Chatbot',
      tagline: 'Conversational AI switching between cloud and local models.',
      description:
        'An interactive Streamlit chatbot supporting both OpenAI GPT-3.5 and local Ollama Llama 3.2 inference through modular LangChain prompt pipelines.',
      stack: ['Python', 'LangChain', 'OpenAI', 'Ollama', 'Streamlit'],
      status: 'Shipped',
      link: {
        label: 'View on GitHub',
        href: 'https://github.com/Sithum-Bimsara/LangChain-Chatbot-with-OpenAI-and-Ollama-LLMs',
      },
    },
    {
      title: 'RPAL Compiler & CSE Machine',
      tagline: 'Lexical analyzer, AST parser, standardizer, and runtime.',
      description:
        'A complete compiler and Control Stack Environment (CSE) evaluator for the functional RPAL language, supporting AST/ST inspection and program execution in Java.',
      stack: ['Java', 'Compiler Design', 'AST', 'CSE Machine'],
      status: 'Shipped',
      link: { label: 'View on GitHub', href: 'https://github.com/Sithum-Bimsara/lex-analyzer-parser' },
    },
    {
      title: 'PixelBlend',
      tagline: 'Java image processing engine with undo/redo and CLI.',
      description:
        'A desktop and CLI image filtering application implementing grayscale, brightness, Gaussian/motion/box blur, emboss, sharpen, and Laplacian edge-detection kernels with full undo/redo history.',
      stack: ['Java', 'Gradle', 'Image Processing', 'CLI'],
      status: 'Shipped',
      link: { label: 'View on GitHub', href: 'https://github.com/Sithum-Bimsara/PixelBlend' },
    },
    {
      title: 'Monster Chase',
      tagline: '2D survival game built in Unity and C#.',
      description:
        'An end-to-end 2D survival game featuring character selection, enemy chase AI, smooth camera follow, and custom Main Menu and Gameplay scenes exported as a standalone Windows build.',
      stack: ['Unity', 'C#', '2D Physics', 'Game UI'],
      status: 'Shipped',
      image: 'media/projects/monster-chase.png',
      link: { label: 'View on GitHub', href: 'https://github.com/Sithum-Bimsara/Monster-Chase-Unity' },
    },
  ],

  moments: {
    title: 'Proud *moments.*',
    subtitle: 'Leadership, teamwork, and engineering milestones.',
    items: [
      {
        value: '2nd',
        unit: 'Runner-Up',
        title: 'Devthon 3.0 National Hackathon',
        detail: 'Awarded 2nd Runner-Up among 200+ teams across 22 universities in a national web development competition (Feb–Mar 2026).',
      },
      { value: 'Pillar', unit: 'Head', title: 'Web Development Lead', detail: 'Led the Web Development Pillar for IESL JIY UIY 2026.' },
      { value: 'Logistics', unit: 'Lead', title: 'MoraSpirit Special Projects', detail: 'Headed event logistics for MoraSpirit Agera, coordinating execution across teams.' },
      { value: '4+', unit: 'Events', title: 'Community & Teamwork', detail: 'Contributed to SLIoT Selection Team, MoraSpirit, Sakura (CSE40 Celebration), and Codejam by CSE.' },
      { value: 'GPA', unit: '3.35', title: 'Academic Excellence', detail: 'BSc Engineering (Hons) in Computer Science & Engineering at University of Moratuwa.' },
      { value: '31st', unit: 'Rank', title: 'District Rank (A/L)', detail: '3 As (Distinction) in Physical Science at G.C.E. Advanced Level Examination.' },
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
