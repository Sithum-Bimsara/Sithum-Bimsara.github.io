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
    intro: 'I bridge the gap between software engineering, mobile development, machine learning, and cloud infrastructure.',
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
      'I architect resilient cloud platforms, automated CI/CD pipelines, and high-performance web and mobile applications with AI integration.',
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
      { symbol: 'Lg', name: 'LangGraph', group: 'ai', note: 'Stateful multi-agent workflows.' },
      { symbol: 'Hf', name: 'Hugging Face', group: 'ai' },
      { symbol: 'Oa', name: 'OpenAI API', group: 'ai' },

      // DevOps & Cloud & Messaging
      { symbol: 'Dk', name: 'Docker', group: 'devops', note: 'Containerizing services.' },
      { symbol: 'K8', name: 'Kubernetes', group: 'devops' },
      { symbol: 'Tr', name: 'Terraform', group: 'devops', note: 'Infrastructure as Code on AWS.' },
      { symbol: 'Ar', name: 'ArgoCD', group: 'devops', note: 'Declarative GitOps delivery.' },
      { symbol: 'Pr', name: 'Prometheus', group: 'devops', note: 'Cluster & service metrics.' },
      { symbol: 'Gr', name: 'Grafana', group: 'devops', note: 'Observability dashboards.' },
      { symbol: 'Kf', name: 'Kafka', group: 'devops', note: 'Distributed event streaming.' },
      { symbol: 'Nf', name: 'Nginx', group: 'devops', note: 'Reverse proxy and load balancing.' },
      { symbol: 'Aw', name: 'AWS', group: 'devops', note: 'EKS, ECS, Lambda, Bedrock.' },
      { symbol: 'Gh', name: 'GitHub Actions', group: 'devops', note: 'Automated CI/CD pipelines.' },
      { symbol: 'Jk', name: 'Jenkins', group: 'devops', note: 'Continuous integration server.' },
      { symbol: 'Lx', name: 'Linux', group: 'devops', note: 'Server & container environments.' },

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
        company: 'Suntec Information Systems (Pvt) Ltd',
        location: 'Rawathawaththa, Sri Lanka',
        start: '06/2026',
        end: 'Present',
        summary: 'Developing multi-tenant accounting systems, companion mobile applications, and enterprise platforms.',
        highlights: [
          'Engineered a multi-tenant accounting & payroll system and published its companion mobile application to Google Play Store.',
          'Built and enhanced core modules across Accounting ERP (accounts receivable/payable, bank reconciliation, financial reporting), payroll, and e-commerce enterprise systems.',
          'Deployed microservices on self-managed Kubernetes (canary deployments, tenant-level isolation) and AWS ECS/ECR with Docker and Kafka event streaming.',
          'Implemented new features, resolved critical bugs, and improved overall application performance.',
        ],
        stack: ['Flutter', 'Angular', '.NET', 'SQL Server', 'Kubernetes', 'AWS ECS', 'Kafka', 'Docker'],
      },
      {
        role: 'Intern Software Engineer',
        company: 'Fcode Labs (Pvt) Ltd',
        location: 'Nugegoda, Sri Lanka',
        start: '11/2025',
        end: '05/2026',
        summary: 'Built and maintained full-stack enterprise web applications and serverless services.',
        highlights: [
          'Contributed to the development and maintenance of enterprise web applications using React, TypeScript, Node.js, Express.js, and REST APIs.',
          'Designed relational database models and queries with PostgreSQL and Prisma.',
          'Implemented serverless backend workflows and cloud functions using AWS Lambda.',
          'Wrote automated tests with Jest and Supertest, collaborated closely in Agile teams through sprint planning, daily stand-ups, and thorough code reviews.',
          'Utilized AI-assisted development tools (ChatGPT, GitHub Copilot) to accelerate debugging and development speed.',
        ],
        stack: ['React', 'TypeScript', 'Node.js', 'Express.js', 'Prisma', 'PostgreSQL', 'AWS Lambda', 'Jest'],
      },
    ],
    earlier: [
      { role: 'Web Dev Pillar Head', company: 'IESL JIY UIY', years: '2026' },
      { role: 'Special Project Pillar', company: 'MoraSpirit', years: '2025' },
      { role: 'Selection Committee', company: 'SLIoT', years: '2025' },
      { role: 'Logistics Committee', company: 'CSE40 Celebration', years: '2025' },
    ],
    education: [
      {
        degree: 'BSc Eng Hons, Computer Science & Engineering (Data Science & Engineering | CGPA 3.4)',
        school: 'University of Moratuwa',
        years: '2023 – Present',
      },
      {
        degree: 'G.C.E. A/L 2021 (3As) & G.C.E. O/L 2018 (9As)',
        school: 'Maliyadeva College, Kurunegala',
        years: '2008 – 2022',
      },
    ],
  },

  // Leave as [] to hide this section.
  certifications: [
    // { name: 'AWS Certified Cloud Practitioner', issuer: 'AWS', year: '2024' },
  ],

  projects: [
    {
      title: 'Meet Me Maldives',
      tagline: '8-microservice tourism marketplace with gRPC, Kafka, and Saga orchestration.',
      description:
        'A production-grade distributed tourism marketplace connecting travelers, local merchants, and content creators across web and mobile.',
      highlights: [
        'Architected 8 Spring Boot microservices communicating via gRPC and Kafka with Saga orchestration for distributed transactions.',
        'Engineered temporary inventory & price-lock mechanisms, BML payment gateway integration (USD/MVR), and real-time Socket.IO merchant chat.',
        'Automated CI/CD with Jenkins and deployed across AWS (VPC, ECS Fargate, ECR, ALB, RDS, S3, CloudFront, Route 53, IAM).',
      ],
      stack: ['React', 'Flutter', 'Spring Boot', 'Kafka', 'gRPC', 'Socket.IO', 'PostgreSQL', 'MongoDB', 'Redis', 'AWS ECS'],
      status: 'Live',
      images: [
        'media/projects/meet-me-maldives/01-hero.png',
        'media/projects/meet-me-maldives/02-deal-detail.png',
        'media/projects/meet-me-maldives/03-itinerary-lock.png',
        'media/projects/meet-me-maldives/04-destination.png',
        'media/projects/meet-me-maldives/05-merchant-deals.jpeg',
        'media/projects/meet-me-maldives/06-promotions.png',
      ],
      link: { label: 'View GitHub', href: 'https://github.com/Sithum-Bimsara' },
    },
    {
      title: 'AIOps Incident Analysis Platform on AWS',
      tagline: 'AI-powered root-cause analysis with Amazon Bedrock, EKS, and ArgoCD.',
      description:
        'An automated cloud-native incident diagnostics platform that investigates Kubernetes and microservice failures using generative AI.',
      highlights: [
        'Built an AI incident assistant using Amazon Bedrock Agents and AWS Lambda tools to correlate CloudWatch logs, Prometheus metrics, and EKS pod health.',
        'Provisioned AWS infrastructure (VPC, EKS, ECR, IAM) with Terraform and configured GitHub Actions CI + ArgoCD GitOps delivery.',
        'Set up Prometheus–Grafana observability dashboards and Fluent Bit log shipping, validated on a Node.js/React microservices e-commerce app.',
      ],
      stack: ['Python', 'Terraform', 'Kubernetes', 'Helm', 'ArgoCD', 'Prometheus', 'Grafana', 'AWS EKS', 'AWS Bedrock'],
      status: 'Shipped',
      link: { label: 'View GitHub', href: 'https://github.com/Sithum-Bimsara' },
    },
    {
      title: 'Hierarchical Time Series Forecasting',
      tagline: 'Robust deep learning model for probabilistic forecasting (Final Year Project).',
      description:
        'Research and implementation of a robust probabilistic deep learning architecture for interconnected hierarchical time series.',
      highlights: [
        'Investigating probabilistic forecasting methods capable of handling non-Gaussian distributions, skewness, heavy tails, and multimodal uncertainty.',
        'Developing a learnable distributional forecasting head paired with an end-to-end error-correction branch to preserve long-term equilibrium across series.',
      ],
      stack: ['Python', 'PyTorch', 'NumPy', 'Pandas', 'Pytest'],
      status: 'In progress',
      link: { label: 'View GitHub', href: 'https://github.com/Sithum-Bimsara' },
    },
    {
      title: 'CI-Insights',
      tagline: 'Enterprise CI/CD intelligence & observability platform.',
      description:
        'A Turborepo full-stack monorepo unifying GitHub Actions and Jenkins telemetry into an AI-assisted DevSecOps observability hub.',
      highlights: [
        'Integrated Gemini 2.5 Flash for automated YAML workflow security audits, predictive caching optimizations, and root-cause failure diagnostics.',
        'Built a DORA-aligned health dashboard, SVG pipeline dependency & stage reconstruction graph explorer, and OpenSearch-backed log search.',
        'Engineered a custom Java Jenkins plugin alongside a GitHub App ingestion gateway and a built-in DevSecOps Learning Hub.',
      ],
      stack: ['Next.js', 'NestJS', 'TypeScript', 'PostgreSQL', 'OpenSearch', 'Jenkins Plugin', 'Gemini AI'],
      status: 'Shipped',
      images: [
        'media/projects/ci-insights/01-overview.jpeg',
        'media/projects/ci-insights/02-projects.jpeg',
        'media/projects/ci-insights/03-integrations.jpeg',
        'media/projects/ci-insights/04-run-explorer.jpeg',
        'media/projects/ci-insights/05-security.jpeg',
        'media/projects/ci-insights/06-academy.jpeg',
      ],
      link: { label: 'View on GitHub', href: 'https://github.com/Sithum-Bimsara/CI-Insights' },
    },
    {
      title: 'Agentic AI Suite',
      tagline: 'Multi-agent orchestration for web and financial intelligence.',
      description:
        'A multi-agent AI application built on Phidata and Groq LPU that coordinates specialized agents to answer live web and market research queries.',
      highlights: [
        'Orchestrated a Web Search Agent (DuckDuckGo) and a Finance Agent (YFinance) with structured reasoning and source-cited outputs.',
        'Leveraged Groq LPU inference with Llama 3 for low-latency responses across both CLI workflows and an interactive Phidata Playground UI.',
      ],
      stack: ['Python', 'Phidata', 'Groq LPU', 'Llama 3', 'YFinance', 'DuckDuckGo'],
      status: 'Shipped',
      images: [
        'media/projects/agentic-ai/01-playground-web.png',
        'media/projects/agentic-ai/02-playground-finance.png',
        'media/projects/agentic-ai/03-cli-finance-1.png',
        'media/projects/agentic-ai/04-cli-finance-2.png',
        'media/projects/agentic-ai/05-cli-web-1.png',
        'media/projects/agentic-ai/06-cli-web-2.png',
      ],
      link: { label: 'View on GitHub', href: 'https://github.com/Sithum-Bimsara/Agentic-AI-Suite' },
    },
    {
      title: 'Advanced RAG with Groq & Open-Source LLMs',
      tagline: 'Ultra-fast document Q&A with zero proprietary API cost.',
      description:
        'A Retrieval-Augmented Generation pipeline combining local vector embeddings with Groq LPU inference for fast, cost-free document Q&A.',
      highlights: [
        'Implemented web document ingestion with WebBaseLoader, chunking via RecursiveCharacterTextSplitter, and similarity retrieval using FAISS + Ollama embeddings.',
        'Built an interactive Streamlit interface streaming context-grounded answers through LangChain retrieval chains.',
      ],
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
        'A modular Streamlit chatbot demonstrating seamless switching between cloud-hosted OpenAI GPT-3.5 and locally hosted Ollama Llama 3.2.',
      highlights: [
        'Built separate OpenAI (`app.py`) and local Ollama (`localama.py`) pipelines sharing structured LangChain ChatPromptTemplate chains.',
        'Designed for privacy-conscious local inference without external API costs when running on Ollama.',
      ],
      stack: ['Python', 'LangChain', 'OpenAI', 'Ollama', 'Llama 3.2', 'Streamlit'],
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
        'A complete end-to-end compiler and functional runtime evaluator for the RPAL programming language, built in Java.',
      highlights: [
        'Implemented tokenization, recursive-descent parsing into an Abstract Syntax Tree (AST), and tree standardization into a Standardized Tree (ST).',
        'Built the Control Stack Environment (CSE) machine supporting lambda closures, recursion, and CLI flags to inspect AST, ST, or final output.',
      ],
      stack: ['Java', 'Lexical Analysis', 'Parser', 'AST', 'CSE Machine'],
      status: 'Shipped',
      link: { label: 'View on GitHub', href: 'https://github.com/Sithum-Bimsara/lex-analyzer-parser' },
    },
    {
      title: 'PixelBlend',
      tagline: 'Java image processing engine with undo/redo and CLI.',
      description:
        'A Java-based image filtering and enhancement engine supporting multi-stage kernel pipelines with full undo/redo state management.',
      highlights: [
        'Implemented 8 pixel & convolution filters: Grayscale, Brightness, Box Blur, Gaussian Blur, Motion Blur, Emboss, Sharpen, and Laplacian Edge Detection.',
        'Added command-line interface (CLI) support, chained multi-filter application on a single image, and Gradle-backed unit tests.',
      ],
      stack: ['Java', 'Gradle', 'Convolution Kernels', 'CLI', 'Unit Testing'],
      status: 'Shipped',
      link: { label: 'View on GitHub', href: 'https://github.com/Sithum-Bimsara/PixelBlend' },
    },
    {
      title: 'Monster Chase',
      tagline: '2D survival game built in Unity and C#.',
      description:
        'An end-to-end 2D survival game built in Unity, covering gameplay programming, UI navigation, and standalone Windows build packaging.',
      highlights: [
        'Implemented player movement, character selection, active enemy chase AI, collision handling, and a smooth camera-follow system in C#.',
        'Designed Main Menu and Gameplay scenes with interactive HUD controls and exported a playable 64-bit Windows build.',
      ],
      stack: ['Unity', 'C#', '2D Physics', 'Game AI', 'Game UI'],
      status: 'Shipped',
      images: [
        'media/projects/monster-chase.png',
        'media/projects/monster-chase-menu.png',
      ],
      link: { label: 'View on GitHub', href: 'https://github.com/Sithum-Bimsara/Monster-Chase-Unity' },
    },
  ],

  moments: {
    title: 'Proud *moments.*',
    subtitle: 'Competition highlights and hackathon awards.',
    items: [
      {
        value: '2nd',
        unit: 'Runner-Up',
        title: 'Devthon 2026',
        detail: 'Awarded Second Runner-Up at Devthon 2026.',
      },
      {
        value: 'Finalist',
        unit: '2026',
        title: 'Proxy Maze 2026',
        detail: 'Selected as a Finalist in Proxy Maze 2026.',
      },
      {
        value: 'Finalist',
        unit: '2024',
        title: 'Ballerina 2024',
        detail: 'Most Popular Innovation Finalist at Ballerina 2024.',
      },
      {
        value: 'Finalist',
        unit: '2025',
        title: 'Mobitel CodeBlast 2025',
        detail: "Finalist at the Mobitel CodeBlast Hackathon Challenge 2025 during Sri Lanka's First National AI Expo & Conference.",
        image: 'media/moments/mobitel-codeblast-2025.jpg',
      },
    ],
  },

  contact: {
    title: "Let's *talk.*",
    text: 'Interested in working together or hiring for a Full-Stack, Mobile, DevOps, or AI engineering role? My inbox is always open.',
    email: 'sithum.22@cse.mrt.ac.lk',
    links: [
      { label: 'LinkedIn', href: 'https://www.linkedin.com/in/sithumwickramanayake/' },
      { label: 'GitHub', href: 'https://github.com/Sithum-Bimsara' },
      { label: 'Email', href: 'mailto:sithum.22@cse.mrt.ac.lk' },
    ],
  },
};

export default config;
