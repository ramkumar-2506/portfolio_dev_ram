import avatarImg from '../assets/selfie.jpeg';

// Centralized portfolio data
export const portfolioData = {
  personalInfo: {
    name: "Ram kumar",
    title: "Senior Frontend Architect & UI/UX Engineer",
    subtitles: [
      "Frontend Architect",
      "UI/UX Engineer",
      "React Specialist",
      "Creative Developer"
    ],
    avatar: avatarImg, // placeholder, can use generate_image or Unsplash
    bio: "I design and build high-performance web applications with stunning user interfaces. Specializing in React, complex animations, design systems, and frontend architecture.",
    resumeUrl: "#", // To be replaced or downloaded as placeholder
    email: "ramkumar25062004@gmail.com",
    githubUrl: "https://github.com",
    linkedinUrl: "https://linkedin.com",
    twitterUrl: "https://twitter.com",
    location: "Tirunelveli, Tamil Nadu, India",
    experienceYears: "Fresher",
  },
  
  stats: [
    { id: "projects", value: 5, suffix: "+", label: "Projects Completed" },
    { id: "tech", value: 10, suffix: "", label: "Technologies Mastered" },
    { id: "experience", value: "Fresher", suffix: "", label: "Experience" },
    { id: "certs", value: 2, suffix: "", label: "Certifications Earned" }
  ],
  
  about: {
    summary: "I am a passionate Frontend Architect and UI/UX Engineer with a strong focus on building high-performance web applications. With expertise in React, complex animations, and design systems, I strive to create seamless user experiences that are both visually appealing and functionally robust.",
    bullets: [
      "Proficient in React, JavaScript, and modern frontend frameworks.",
      "Experienced in creating complex animations and interactive UI components.",
      "Skilled in designing and implementing design systems for scalable applications.",
      "Strong understanding of web performance optimization and best practices.",
      "Passionate about user experience and accessibility in web applications."
    ]
  },
  
  education: [
    {
      id: 1,
      degree: "12th Standard",
      institution: "Rose Mary Matric Hr Sec School",
      period: "2021 - 2022",
      description: "Percentage: 74%",
      type: "School"
    },
    {
      id: 2,
      degree: "B.TECH - Computer Science and Engineering",
      institution: "B.S Abdur Rahman Crescent Institute of Science and Technology",
      period: "2022 - 2026",
      description: "CGPA: 6.66",
      type: "university"
    }
  ],
  
  techStack: [
    { name: "HTML", category: "Frontend", level: 95, icon: "Html5", color: "from-orange-500 to-amber-500", glow: "glow-cyan" },
    { name: "CSS", category: "Frontend", level: 95, icon: "Css3", color: "from-blue-500 to-indigo-500", glow: "glow-indigo" },
    { name: "JavaScript", category: "Programming Languages", level: 98, icon: "Javascript", color: "from-yellow-400 to-amber-500", glow: "glow-teal" },
    { name: "React JS", category: "Frontend", level: 98, icon: "React", color: "from-cyan-400 to-blue-500", glow: "glow-cyan" },
    { name: "Tailwind CSS", category: "Frontend", level: 95, icon: "Tailwind", color: "from-teal-400 to-cyan-500", glow: "glow-indigo" },
    { name: "MySQL", category: "Database", level: 82, icon: "Mysql", color: "from-blue-500 to-cyan-600", glow: "glow-indigo" },
    { name: "MongoDB", category: "Database", level: 85, icon: "Mongodb", color: "from-green-500 to-emerald-600", glow: "glow-teal" },
    { name: "Git", category: "Tools", level: 92, icon: "Git", color: "from-orange-600 to-red-500", glow: "glow-cyan" },
    { name: "GitHub", category: "Tools", level: 95, icon: "Github", color: "from-slate-700 to-slate-900", glow: "glow-indigo" },
    { name: "Power BI", category: "Tools", level: 75, icon: "Powerbi", color: "from-yellow-500 to-amber-600", glow: "glow-teal" },
    { name: "Python", category: "Programming Languages", level: 88, icon: "Python", color: "from-blue-500 to-yellow-500", glow: "glow-cyan" }
  ],
  
  skills: [
    {
      category: "Frontend",
      items: [
        { name: "HTML", level: 98 },
        { name: "CSS", level: 90 },
        { name: "React.Js", level: 80 },
        { name: "Tailwindcss", level: 70 }
      ]
    },
    {
      category: "Backend",
      items: [
        { name: "Java", level: 88 },
        { name: "SpringBoot", level: 85 },
        { name: "Python", level: 60 }
      ]
    },
    {
      category: "Database",
      items: [
        { name: "MongoDB (Mongoose ODM)", level: 85 },
        { name: "PostgreSQL & MySQL", level: 82 }
      ]
    },
    {
      category: "Tools",
      items: [
        { name: "POWER Bi", level: 92 },
        { name: "Figma (UI/UX Engineering Handoff)", level: 90 }
      ]
    },
    {
      category: "Programming Languages",
      items: [
        { name: "JavaScript", level: 90 },
        { name: "JAVA", level: 85 },
        { name: "Python", level: 75 }
      ]
    }
  ],
  
  projects: [
    {
      id: "aether-ui",
      title: "Aether UI Framework",
      shortDescription: "A WebGL-powered, physics-based, highly interactive component library for React.",
      description: "Aether UI is a highly interactive, accessible, and WebGL-integrated React component library that makes building premium, Apple-like websites incredibly simple. With fluid-simulation backdrops, canvas-based spring grids, and full WCAG AA accessibility, it bridges the gap between creative visual design and enterprise developer ergonomics.",
      image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=800&auto=format&fit=crop", // placeholder
      technologies: ["React", "Three.js", "Tailwind CSS", "Framer Motion", "Vite"],
      features: [
        "Physics-based spring elements utilizing custom WebGL fluid-simulations.",
        "Fully accessible components with built-in screen reader support and keyboard tab controls.",
        "Automatic light/dark mode glassmorphism theme generator.",
        "Supports incremental adoption and zero-bundle bloating through tree-shaking."
      ],
      githubUrl: "https://github.com",
      liveUrl: "https://github.com",
      challenges: "Getting WebGL canvases to sit behind DOM elements without breaking interactive pointer events or incurring severe rendering lag on low-power mobile devices. Managing state sync between React render cycles and WebGL animation loop frames.",
      learnings: "Deepened knowledge in render loop synchronization, web workers for heavy geometric calculations, and fine-tuning passive wheel event listeners for smooth scroll experiences."
    },
    {
      id: "nova-analytics",
      title: "Nova Analytics Dashboard",
      shortDescription: "A real-time SaaS analytics platform with multi-tenant dashboards and custom charts.",
      description: "Nova is a full-featured B2B SaaS dashboard tailored for product analysts. It leverages real-time WebSocket pipelines to aggregate client events and displays them in interactive SVG/Canvas-based charts. It comes complete with multi-tenant team workspaces, sub-100ms analytical queries, and automated PDF reporting pipelines.",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=800&auto=format&fit=crop", // placeholder
      technologies: ["React", "NodeJS", "MongoDB", "Express", "D3.js", "Tailwind CSS"],
      features: [
        "Real-time analytics streams with high-frequency WebSocket messaging.",
        "Custom D3-based charting components featuring fluid resizing and interactive tooltips.",
        "Dynamic SQL/NoSQL query constructor for non-technical operations teams.",
        "Robust enterprise RBAC (Role-Based Access Control) authentication system."
      ],
      githubUrl: "https://github.com",
      liveUrl: "https://github.com",
      challenges: "Aggregating millions of tracking data events in MongoDB without throttling the primary database or lagging the client dashboard. Handling intermittent network drops in long-lived socket connections.",
      learnings: "Mastered MongoDB time-series collection formats, database indexing configurations, and client-side retry-with-exponential-backoff strategies."
    },
    {
      id: "synapse-ide",
      title: "Synapse Collaborative IDE",
      shortDescription: "A cloud-based real-time collaborative workspace and coding editor.",
      description: "Synapse is a browser-based collaborative IDE supporting real-time multiplayer code editing. Built with operational transformation mechanisms similar to Google Docs, Synapse features code compilation in sandbox containers, instant chat, shared terminal sessions, and AI code generation helper integrations.",
      image: "https://images.unsplash.com/photo-1607799279861-4dd421887fb3?q=80&w=800&auto=format&fit=crop", // placeholder
      technologies: ["React", "Monaco Editor", "WebSockets", "NodeJS", "Docker", "Tailwind"],
      features: [
        "Multi-cursor real-time text editing utilizing Yjs CRDT conflict resolution frameworks.",
        "Dockerized sandbox compilation environment supporting Python, JS, and C++.",
        "Synchronized workspace file trees and interactive virtual terminals.",
        "Built-in AI assistant offering semantic code suggestions and explainers."
      ],
      githubUrl: "https://github.com",
      liveUrl: "https://github.com",
      challenges: "Preventing conflicting cursor states and race conditions during high-speed typing. Ensuring the sandboxed execution environment cannot run malicious infinite loops that crash our central Node servers.",
      learnings: "Gained massive insight into Conflict-free Replicated Data Types (CRDTs), system process limits, Docker API integration, and resource quotas (cgroups) for execution sandboxes."
    },
    {
      id: "veloce-commerce",
      title: "Veloce Headless Commerce",
      shortDescription: "An ultra-fast headless e-commerce store with serverless static generation.",
      description: "Veloce Commerce is a proof-of-concept headless store built to showcase optimal web vitals. Achieving a perfect 100/100 Mobile Lighthouse score, it supports real-time inventory counts, serverless dynamic cart validation, multi-currency checkout via Stripe API, and visual customization editor.",
      image: "https://images.unsplash.com/photo-1472851294608-062f824d29cc?q=80&w=800&auto=format&fit=crop", // placeholder
      technologies: ["React", "Tailwind CSS", "GraphQL", "Shopify API", "Stripe"],
      features: [
        "Headless integrations with Shopify Storefront API and serverless catalog builds.",
        "Predictive prefetching of product detail pages based on mouse hover vector paths.",
        "Global edge-network cart synchronization with localized currency structures.",
        "Interactive product customizer using modular component layout engines."
      ],
      githubUrl: "https://github.com",
      liveUrl: "https://github.com",
      challenges: "Synchronizing client-side cart states with shop backend inventory counts in real time, especially during flash sales where items sell out instantly. Achieving sub-100ms global transition durations.",
      learnings: "Mastered static regeneration patterns, GraphQL client fragment caching, and performance prefetching techniques."
    }
  ],
  
  certificates: [
    {
      id: 1,
      title: "Java FullStack Development",
      issuer: "Credo Systemz",
      date: "Feb 2026 - May 2026",
      image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=800&auto=format&fit=crop",
      credentialUrl: "https://linkedin.com/in/ramkumar2506"
    },
    {
      id: 2,
      title: "Data Analytics with Power BI",
      issuer: "Greens Technologies",
      date: "Mar 2025 - May 2025",
      image: "https://images.unsplash.com/photo-1541462608143-67571c6738dd?q=80&w=800&auto=format&fit=crop",
      credentialUrl: "https://linkedin.com/in/ramkumar2506"
    }
  ]
};
