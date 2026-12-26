/* =========================================================================
 * Vivek Vyas Portfolio — Single Source of Truth (Data & Configuration)
 * Edit projects, journey stops, interactive labs, showcase screens, or notes here.
 * ========================================================================= */
(() => {
  'use strict';

  const EMAIL = 'vyasvivek361@gmail.com';

  const LI = 'https://www.linkedin.com/in/vivek-vyas-8777752b0';

  const GH = 'https://github.com/vivek1735';

  const PLACES = {
    parul: { c: '#C4553A', side: 'right', tag: 'Chapter 01 · 2023 – 2027 · Vadodara', t: 'Parul University', r: 'B.Tech CSE · CGPA 8.59 · IEEE Core Member',
      h: 'Where CS fundamentals met real-world building.',
      st: ['Pursuing <b>B.Tech in Computer Science &amp; Engineering</b> at Parul University (2023–2027) with an <b>8.59 CGPA</b>, grounded in C, C++, Python, JavaScript, Databases and Computer Networks.', 'As a <b>Core Member at IEEE Parul University (2024–2025)</b>, I coordinated core team activities, event planning &amp; execution, and supported the team that ran a <b>MATLAB learning workshop</b>.'],
      n: [['8.59', 'B.Tech CSE CGPA'], ['2024–25', 'IEEE Core Member'], ['6×', 'Microsoft Certified']], j: 0 },
    devconnect: { c: '#EE5A2B', side: 'left', tag: 'Flagship MERN Build · Live on Vercel', t: 'DevConnect', r: 'Full-Stack Developer · React, Node.js, Express, MongoDB',
      h: 'A developer social network engineered for scale & security.',
      st: ['Architected cursor-based pagination on compound <b>(createdAt, _id)</b> MongoDB indexes for <b>O(1) query latency</b> and zero page drift, paired with dual-token JWT rotation + <b>BroadcastChannel</b> multi-tab sync.', 'Built direct signed Cloudinary WebP uploads (<b>&lt;1MB</b>, HMAC-SHA1), an ETag GitHub REST cache saving <b>95% API quota</b>, and <b>100% Zod validation</b> verified by <b>26 automated integration tests</b>.'],
      n: [['O(1)', 'cursor query latency'], ['-95%', 'GitHub API quota'], ['26', 'integration tests']], j: 4, cs: 'devconnect', csL: 'Explore architecture' },
    skillfirst: { c: '#1667A8', side: 'left', tag: 'Full-Stack MERN · RBAC Architecture', t: 'SkillFirst', r: 'Full-Stack Developer · MongoDB, Express, React, Node.js',
      h: 'One platform, three role-specific dashboards.',
      st: ['Engineered a MERN assessment and hiring platform with secure authentication and strict <b>role-based access control (RBAC)</b>.', 'Built dedicated workflows for <b>Students</b> (tests, scores, hiring opportunities), <b>Recruiters</b> (candidate evaluation &amp; hiring updates), and <b>Admins</b> (activity monitoring &amp; platform data management).'],
      n: [['3', 'RBAC dashboards'], ['MERN', 'full-stack build'], ['100%', 'role-gated routes']], j: 3, cs: 'skillfirst', csL: 'Inspect RBAC design' },
    jarvis: { c: '#7B5CD6', side: 'left', tag: 'Code Fusion Hackathon · Aug 2026 · Faridabad', t: 'J.A.R.V.I.S', r: 'System Architect · Multi-Agent AI Assistant (Team of 4)',
      h: 'Multi-agent AI meets a 3D Three.js interface.',
      st: ['Designed the system architecture for <b>J.A.R.V.I.S</b> at <b>Code Fusion Hackathon (CodeVerse, Faridabad)</b> — a crew-based AI assistant built with <b>Python, FastAPI, Socket.IO, LangChain &amp; LLaMA 3.3 70B (Groq API)</b>.', 'Integrated a <b>React / Three.js 3D interface</b>, real-time voice interaction, and <b>OpenCV face recognition</b>, secured by <b>Fernet encryption</b> and rate limiting.'],
      n: [['70B', 'LLaMA 3.3 via Groq'], ['3D', 'React + Three.js UI'], ['Fernet', 'encrypted & rate-limited']], j: 5, cs: 'jarvis', csL: 'View system architecture' },
    me: { c: '#F2B705', side: 'left', tag: 'About me · Vadodara, India', t: 'Hey, I’m Vivek', r: 'Full Stack Developer · B.Tech CSE ’27 · 6× Microsoft Certified',
      h: 'I build full-stack systems that stay fast and secure.',
      st: [],
      fun: [
        ['Education', '#D2553A', [['B.Tech CSE · Parul University', '2023 – 2027 · CGPA 8.59. Strong CS & networking fundamentals.'], ['IEEE Parul University', 'Core Member (2024–2025). Led event execution & MATLAB workshop support.'], ['NPTEL Certified', 'Computer Networks and Internet Protocols.']]],
        ['Engineering', '#2F7FD8', [['DevConnect (Live on Vercel)', 'O(1) cursor pagination, rotated JWTs, Cloudinary HMAC-SHA1, 26 Vitest tests.'], ['SkillFirst (MERN RBAC)', '3 role-specific dashboards for students, recruiters and admins.'], ['J.A.R.V.I.S · Code Fusion', 'FastAPI, Socket.IO, LangChain, LLaMA 3.3 70B, React/Three.js 3D & OpenCV.']]],
        ['Cloud & Certs', '#4F9E4A', [['Azure Administrator (AZ-104)', 'Microsoft Certified Associate · Dec 2025 · ID AD5EAD13187F99AD.'], ['Azure AI Developer (AI-200)', 'Microsoft Certified Associate · Sep 2026 · ID 22F369CECFFD847C.'], ['4× Microsoft Fundamentals', 'AI-900, DP-900, PL-900 & SC-900 (Certiport verified).']]]
      ],
      n: [['8.59', 'B.Tech CSE CGPA'], ['6×', 'Microsoft Certified'], ['5', 'featured builds']], j: 6,
      photos: [['vivek-photo.jpg', 'Vivek Vyas · Vadodara'], ['photo-codefusion-solo.jpg', 'CodeFusion 2K26 · 36h'], ['photo-coding-lab.jpg', 'Hackathon build mode']],
      links: true, about: true }
  };

  const ICONS = {
    cap: '<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c0 1.5 3 3 6 3s6-1.5 6-3v-5"/><path d="M22 9v6"/>',
    fork: '<path d="M7 3v8"/><path d="M5 3v5a2 2 0 0 0 4 0V3"/><path d="M7 11v10"/><path d="M17 21V3c-2 1-3 4-3 7h3"/>',
    plane: '<path d="M22 2L11 13"/><path d="M22 2l-7 20-4-9-9-4z"/>',
    bed: '<path d="M3 18V6"/><path d="M3 14h18v4"/><path d="M21 14v-3a3 3 0 0 0-3-3h-7v6"/><circle cx="7" cy="11" r="1.6"/>',
    pin: '<path d="M12 22s7-6.5 7-12a7 7 0 0 0-14 0c0 5.5 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/>',
    ticket: '<path d="M3 7a2 2 0 0 0 2-2h14a2 2 0 0 0 2 2v3a2 2 0 0 0 0 4v3a2 2 0 0 0-2 2H5a2 2 0 0 0-2-2v-3a2 2 0 0 0 0-4z"/><path d="M14 5v14" stroke-dasharray="2 2"/>',
    bell: '<path d="M6 16v-5a6 6 0 0 1 12 0v5l2 2H4z"/><path d="M10 21a2 2 0 0 0 4 0"/>',
    heart: '<path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.5-7 10-7 10z"/>',
    book: '<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 19V5"/>',
    gear: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M2 12h3M19 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1"/>',
    card: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 10h18"/>',
    key: '<circle cx="8" cy="15" r="4"/><path d="M11 12l9-9M17 6l3 3"/>',
    head: '<path d="M4 15v-3a8 8 0 0 1 16 0v3"/><rect x="3" y="14" width="4" height="6" rx="1.5"/><rect x="17" y="14" width="4" height="6" rx="1.5"/>',
    check: '<path d="M5 12.5l4 4L19 7"/>',
    phone: '<rect x="7" y="2" width="10" height="20" rx="2"/><path d="M11 18h2"/>',
    bulb: '<path d="M9 18h6M10 22h4"/><path d="M12 2a7 7 0 0 0-4 12.7V17h8v-2.3A7 7 0 0 0 12 2z"/>',
    news: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 8h10M7 12h10M7 16h6"/>',
    moon: '<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/>',
    rocket: '<path d="M5 15c-1.5 1.5-2 5-2 5s3.5-.5 5-2"/><path d="M9 15l-3-3c1-4 5-9 12-9 0 7-5 11-9 12z"/><circle cx="15" cy="9" r="1.5"/>',
    pen: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',
    in: '<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 10v7M8 7v.01M12 17v-4a2 2 0 0 1 4 0v4M12 10v7"/>',
    gh: '<path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21"/>',
    code: '<path d="M8 9l-4 3 4 3M16 9l4 3-4 3M13.5 6l-3 12"/>',
    shield: '<path d="M12 3l7 3v5c0 5-3.2 8.5-7 10-3.8-1.5-7-5-7-10V6z"/><path d="M9 12l2 2 4-4"/>',
    cpu: '<rect x="7" y="7" width="10" height="10" rx="2"/><path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 15h3M1 9h3M1 15h3"/>',
    cloud: '<path d="M18 18H7a4 4 0 0 1-.5-7.97A5.5 5.5 0 0 1 17.4 8.6 4.2 4.2 0 0 1 18 18z"/>',
    bench: '<path d="M4 10h16M5 14h14M7 14v5M17 14v5M6 10V6h12v4"/>',
    camera: '<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>',
    arrowR: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    arrowL: '<path d="M19 12H5M11 6l-6 6 6 6"/>',
    map: '<path d="M9 4L3 6v14l6-2 6 2 6-2V4l-6 2z"/><path d="M9 4v14"/><path d="M15 6v14"/>'
  };

  const STOPS = [
    { id: 'parul', when: '2023 – 2027', place: 'Vadodara', icon: 'cap', logo: 'logo-parul', c: '#C4553A', at: [400, 1420], lift: 175, name: 'Parul University',
      title: 'Where CS fundamentals clicked.',
      txt: 'Started my <b>B.Tech in Computer Science &amp; Engineering</b> at Parul University in Vadodara (<b>8.59 CGPA</b>). Built a strong foundation in C, C++, Python, JavaScript, MySQL, MongoDB, and Computer Networks via NPTEL.',
      stats: [['8.59', 'current CGPA'], ['2027', 'graduating class']],
      photos: [['photo-campus-sunset.jpg', 'Campus golden hour'], ['photo-evening-plaza.jpg', 'Evening campus courtyard']],
      pois: [[-170, -110, 'book', 'NPTEL: Computer Networks & Internet Protocols.']] },
    { id: 'ieee', when: '2024 – 2025', place: 'Vadodara', icon: 'gear', logo: 'logo-ieee', c: '#00629B', at: [1060, 960], lift: 155, name: 'IEEE Parul University',
      title: 'Leading workshops & campus tech.',
      txt: 'Served as a <b>Core Member at IEEE Parul University</b>. Coordinated core team activities, event planning and execution, and supported the team that delivered a hands-on <b>MATLAB learning workshop</b>.',
      stats: [['Core', 'team member'], ['MATLAB', 'workshop execution']],
      photos: [['photo-coding-lab.jpg', 'Hands-on tech labs'], ['card-ieee', 'IEEE Parul · MATLAB workshop']],
      pois: [[160, 90, 'bulb', 'Event planning, core ops & technical workshops.']] },
    { id: 'azure', when: '2025 – 2026', place: 'Microsoft Cloud', icon: 'cloud', logo: 'logo-azure', c: '#0078D4', at: [1760, 1340], lift: 180, name: 'Microsoft Certified',
      title: 'Six Azure cloud & AI credentials.',
      txt: 'Went deep on cloud infrastructure, AI services and security — earning <b>Azure Administrator Associate (AZ-104)</b>, <b>Azure AI Cloud Developer Associate (AI-200)</b>, and all four Fundamentals (<b>AI-900, DP-900, PL-900, SC-900</b>). Every PDF certificate is verifiable online.',
      stats: [['2×', 'Azure Associate'], ['4×', 'Fundamentals']],
      work: 'https://drive.google.com/drive/folders/1KPY4rw58iuarGn0lOLMOHPSSSiNMTLbW',
      workLabel: 'View all 6 certificates',
      photos: [['card-azure', 'AZ-104, AI-200 & 4× Fundamentals']],
      pois: [[165, 95, 'shield', 'AZ-104 + AI-200 + AI/DP/PL/SC-900.']] },
    { id: 'skillfirst', when: '2025', place: 'MERN · RBAC', icon: 'shield', logo: 'logo-skillfirst', c: '#1667A8', at: [2460, 900], lift: 210, name: 'SkillFirst',
      title: 'Role-based engineering, three ways.',
      txt: 'Engineered <b>SkillFirst</b> with MongoDB, Express, React and Node.js — featuring secure authentication and <b>3 role-specific dashboards</b> tailored for Students, Recruiters and Platform Admins.',
      stats: [['3', 'RBAC dashboards'], ['MERN', 'full-stack']],
      work: 'skillfirst',
      photos: [['app-skillfirst-student.jpg', 'Student Dashboard · 88%'], ['app-skillfirst-recruiter-analytics.jpg', 'Recruiter Talent Analytics'], ['app-skillfirst-admin.jpg', 'System Admin Panel']],
      pois: [[155, 100, 'key', 'Student, Recruiter & Admin RBAC flows.']] },
    { id: 'devconnect', when: '2025 – 2026', place: 'Live on Vercel', icon: 'code', logo: 'logo-devconnect', c: '#EE5A2B', at: [3240, 1320], lift: 175, name: 'DevConnect',
      title: 'Shipping a hardened social platform.',
      txt: 'Architected <b>DevConnect</b> end-to-end: compound <b>(createdAt, _id)</b> O(1) cursor pagination, rotated JWTs synced via <b>BroadcastChannel</b>, direct Cloudinary HMAC-SHA1 uploads, <b>-95% GitHub ETag caching</b>, and <b>26 automated tests</b>.',
      stats: [['O(1)', 'cursor pagination'], ['-95%', 'API quota saved'], ['26', 'Vitest tests']],
      work: 'devconnect',
      photos: [['app-devconnect-feed.jpg', 'DevConnect · Live Feed'], ['app-devconnect-profile.jpg', 'Developer Profile & Stack'], ['app-devconnect-cursor.jpg', 'O(1) Cursor-Paginated Feed']],
      pois: [[160, 100, 'check', '100% Zod validation + 26 automated tests.'], [-165, 105, 'rocket', 'Live Demo', 'https://devconnect-five-phi.vercel.app', '#EE5A2B']] },
    { id: 'jarvis', when: 'Aug 2026', place: 'Faridabad, Haryana', icon: 'cpu', logo: 'logo-jarvis', c: '#7B5CD6', at: [3960, 960], lift: 210, name: 'Code Fusion · J.A.R.V.I.S',
      title: 'Multi-agent AI in 3D at CodeVerse.',
      txt: 'At <b>Code Fusion 2K26</b> (36-hour National Level Hackathon, Faridabad), I designed the system architecture for <b>J.A.R.V.I.S</b> with <b>Team Alpha Intelligence</b> (4 devs) — combining <b>FastAPI, Socket.IO, LangChain, LLaMA 3.3 70B (Groq)</b>, a <b>React/Three.js 3D UI</b>, voice, OpenCV face auth and Fernet encryption.',
      stats: [['36 Hrs', 'CodeFusion 2K26'], ['70B', 'LLaMA 3.3 Groq']],
      work: 'jarvis',
      photos: [['photo-codefusion-frame.jpg', 'Team Alpha Intelligence'], ['photo-codefusion-banner.jpg', 'CodeVerse · CodeFusion 2K26'], ['photo-badges-team.jpg', 'Team badges · UID ECF4-090']],
      pois: [[160, 100, 'cpu', 'OpenCV Face Auth + Fernet encryption.']] },
    { id: 'connect', when: 'Always shipping', place: 'GitHub & LinkedIn', icon: 'rocket', c: '#2E9E6B', at: [4520, 1340], lift: 165, name: 'Open to Full-Stack Roles',
      title: 'Ready to ship with your team.',
      txt: 'Actively seeking an <b>entry-level Full Stack Developer role</b>. Explore all my repositories — including <b>DevConnect, SkillFirst, GridLock AI &amp; Hiver Support Agent</b> — on GitHub or say hi on LinkedIn.',
      share: true,
      photos: [['vivek-photo.jpg', 'Vivek Vyas · Full Stack Dev'], ['photo-codefusion-solo.jpg', 'CodeFusion 2K26 · Hackathon']],
      pois: [[-95, 110, 'in', 'LinkedIn', LI, '#0A66C2'], [95, 110, 'gh', 'GitHub', GH, '#24292F']] }
  ];

  const CS_SOON = [];

  const WORK = [
    { id: 'devconnect', bg: 'radial-gradient(120% 80% at 15% 0%, #FFC9A8 0%, transparent 55%), radial-gradient(90% 70% at 100% 100%, #D9381E 0%, transparent 60%), linear-gradient(165deg, #FF8E5B, #EE5A2B)', glow: '#FF7A4F', logo: 'logo-devconnect', face: ['big', 'O(1)', 'cursor query latency'], name: 'DevConnect', co: 'MERN · Live on Vercel', t: '#FFE7DC', c: '#EE5A2B', icon: 'code', live: 'https://devconnect-five-phi.vercel.app', repo: 'https://github.com/vivek1735/devconnect', status: 'Live on Vercel',
      pitch: 'A production-hardened developer social & portfolio platform with drift-free O(1) feeds, dual-token JWT rotation, signed Cloudinary WebP uploads and ETag GitHub caching.',
      meta: [['Role', 'Full-Stack Developer'], ['Stack', 'React, Node.js, Express, MongoDB, Tailwind'], ['QA & Security', '100% Zod · 26 Vitest/Supertest tests'], ['Hosting', 'Vercel + Render + MongoDB Atlas']],
      problem: 'Offset-based pagination drifts under live inserts and degrades to O(n) scans, server-buffered image uploads exhaust Node.js memory, naive JWT storage leaks sessions across tabs, and uncached GitHub API calls quickly exhaust rate limits.',
      did: [
        'Architected cursor-based pagination on compound (createdAt, _id) MongoDB indexes, eliminating page drift and maintaining O(1) query latency during infinite scrolling',
        'Implemented dual-token auth with 15m in-memory access JWTs and SHA-256 hashed, rotated 7-day HttpOnly refresh cookies with automatic token-family reuse detection and BroadcastChannel multi-tab sync',
        'Engineered direct signed uploads to Cloudinary with client-side WebP compression (<1MB) and backend cryptographic HMAC-SHA1 signature verification, bypassing Node.js server disk/memory overhead',
        'Built an ETag-based conditional caching layer (If-None-Match) for the GitHub REST API with stale-cache graceful degradation, reducing upstream API quota consumption by up to 95%',
        'Hardened production security using Helmet, IP/user rate-limiting, SameSite cookies, reverse-proxy trust config, and 100% Zod input validation covered by 26 automated integration tests (Vitest + Supertest + mongodb-memory-server)'
      ],
      res: [['O(1)', 'cursor feed latency, zero drift'], ['-95%', 'GitHub API quota via ETag'], ['<1MB', 'client WebP + HMAC-SHA1 upload'], ['26', 'Vitest & Supertest integration tests']],
      tech: ['React 18', 'TanStack Query 5', 'Tailwind CSS', 'Node.js', 'Express 4', 'MongoDB + Mongoose', 'Zod 3', 'Cloudinary HMAC-SHA1', 'Vitest', 'Supertest', 'Helmet'] },
    { id: 'skillfirst', bg: 'radial-gradient(90% 60% at 0% 0%, #8FD3FF 0%, transparent 55%), radial-gradient(90% 70% at 100% 100%, #0E3F73 0%, transparent 60%), linear-gradient(165deg, #3298E0, #1667A8)', glow: '#3298E0', logo: 'logo-skillfirst', face: ['big', '3 RBAC', 'role-based dashboards'], name: 'SkillFirst', co: 'MERN · Assessment Platform', t: '#E4F1FC', c: '#1667A8', icon: 'shield', live: '', repo: 'https://github.com/vivek1735/skillfirst-new', status: 'Full-Stack MERN',
      pitch: 'A unified MERN hiring & skill-assessment platform with secure authentication and three isolated role-based dashboards for students, recruiters and platform admins.',
      meta: [['Role', 'Full-Stack Developer'], ['Stack', 'MongoDB, Express.js, React.js, Node.js'], ['Architecture', 'JWT Auth + 3-Tier RBAC'], ['Dashboards', 'Student · Recruiter · Admin']],
      problem: 'Campus assessment and hiring portals often mix student, recruiter and admin permissions into brittle views — leading to authorization gaps, scattered score tracking and slow hiring feedback loops.',
      did: [
        'Engineered a MERN (MongoDB, Express.js, React.js, Node.js) application with secure token-based authentication and role-based access control middleware',
        'Created 3 distinct role-specific dashboards — Students, Recruiters and Admins — with protected client routes and server-side role guards',
        'Delivered student access to timed skill tests, instant performance scores and live hiring opportunities',
        'Built recruiter tools for candidate evaluation, score filtering and real-time hiring status updates',
        'Designed admin tools for platform-wide activity monitoring, user governance and structured data management'
      ],
      res: [['3', 'isolated RBAC dashboards'], ['E2E', 'test → score → hiring loop'], ['100%', 'role-guarded API endpoints'], ['MERN', 'MongoDB · Express · React · Node']],
      tech: ['React', 'Vite', 'Tailwind CSS', 'Node.js', 'Express.js', 'MongoDB', 'Mongoose', 'JWT Auth', 'RBAC Middleware'] },
    { id: 'jarvis', bg: 'radial-gradient(110% 80% at 0% 0%, #C4A6FF 0%, transparent 55%), radial-gradient(100% 80% at 100% 100%, #24146B 0%, transparent 60%), linear-gradient(150deg, #9C7BFF, #6C47E0 55%, #3B259E)', glow: '#9A6BFF', logo: 'logo-jarvis', face: ['mid', 'Multi-agent AI in 3D.', 'Code Fusion Hackathon'], name: 'J.A.R.V.I.S', co: 'CodeVerse · Faridabad', t: '#EFEAFF', c: '#6C47E0', icon: 'cpu', live: '', repo: 'https://github.com/vivek1735', status: 'Hackathon · Aug 2026',
      pitch: 'A crew-based multi-agent AI assistant with a React/Three.js 3D interactive interface, voice control, OpenCV face recognition and Fernet-encrypted realtime pipelines.',
      meta: [['Role', 'System Architect (Team of 4)'], ['Event', 'Code Fusion Hackathon · CodeVerse'], ['Location', 'Faridabad, Haryana · Aug 2026'], ['AI Engine', 'LangChain + LLaMA 3.3 70B (Groq)']],
      problem: 'Single-prompt chat wrappers stall on multi-step tasks and feel flat. We wanted a secure, multimodal AI assistant that coordinates specialized agents in real time behind a responsive 3D interface.',
      did: [
        'Designed the end-to-end system architecture for J.A.R.V.I.S across a 4-member engineering team at Code Fusion Hackathon',
        'Built the crew-based multi-agent backend with Python, FastAPI, Socket.IO, LangChain and LLaMA 3.3 70B via the ultra-low-latency Groq API',
        'Integrated a React and Three.js 3D interactive visual core synchronized with real-time voice interaction states over WebSockets',
        'Added OpenCV face recognition for biometric session unlock, secured end-to-end with Fernet symmetric encryption and API rate limiting'
      ],
      res: [['4 Devs', 'system architecture lead'], ['70B', 'LLaMA 3.3 on Groq API'], ['3D + Voice', 'React/Three.js + Socket.IO'], ['Fernet', 'OpenCV auth + encryption']],
      tech: ['Python', 'FastAPI', 'Socket.IO', 'LangChain', 'LLaMA 3.3 70B', 'Groq API', 'React', 'Three.js', 'OpenCV', 'Fernet Encryption'] },
    { id: 'gridlock', bg: 'radial-gradient(110% 70% at 15% 0%, #86EFAC 0%, transparent 55%), radial-gradient(90% 70% at 100% 100%, #0A4A33 0%, transparent 60%), linear-gradient(165deg, #22A874, #0E6B49)', glow: '#22A874', logo: 'logo-gridlock', face: ['mid', 'Parking & traffic intelligence.', 'Flipkart GridLock · Live'], name: 'GridLock AI', co: 'Flipkart GridLock · Streamlit', t: '#E3F7EE', c: '#16825A', icon: 'pin', live: 'https://gridlockai.streamlit.app/', repo: 'https://github.com/vivek1735/gridlock_ai_1', status: 'Live on Streamlit',
      pitch: 'An AI-powered urban parking intelligence and congestion analytics command center that pinpoints illegal parking hotspots and prioritizes proactive enforcement.',
      meta: [['Event', 'Flipkart GridLock Hackathon'], ['Status', 'Live on Streamlit'], ['Focus', 'Hotspot Analytics & Enforcement AI'], ['Stack', 'Python, Streamlit, Data Analytics']],
      problem: 'Urban commercial hubs and metro corridors face severe bottlenecks from illegal spillover parking, while enforcement teams rely on reactive manual patrols with zero real-time prioritization.',
      did: [
        'Transformed raw urban parking violation datasets into an interactive command-center analytics dashboard deployed live on Streamlit',
        'Built high-risk illegal parking hotspot detection and zone-level congestion impact scoring across intersections',
        'Added temporal trend analysis to help civic teams shift from reactive patrols to data-driven enforcement allocation'
      ],
      res: [['Live', 'deployed on Streamlit'], ['Hotspots', 'zone congestion scoring'], ['Proactive', 'enforcement prioritization'], ['Flipkart', 'GridLock Hackathon build']],
      tech: ['Python', 'Streamlit', 'Data Analytics', 'Geospatial Visualization', 'Congestion Scoring'] },
    { id: 'hiver', bg: 'radial-gradient(110% 70% at 10% 0%, #FF9A8C 0%, transparent 55%), radial-gradient(90% 80% at 100% 100%, #8E0D14 0%, transparent 60%), linear-gradient(165deg, #F2453D, #C8161E)', glow: '#EF3B35', logo: 'logo-hiver', face: ['mid', 'Intent, RAG & escalation.', 'Hiver SDE AI Agent'], name: 'Twitter Support AI', co: 'Hiver SDE Assignment · Python', t: '#FFE4E1', c: '#D7262B', icon: 'bell', live: '', repo: 'https://github.com/vivek1735/hiver-twitter-support-agent', status: 'Open Source on GitHub',
      pitch: 'An AI customer support agent for brand Twitter threads performing intent classification, retrieval-grounded response generation and confidence-gated human escalation.',
      meta: [['Context', 'Hiver SDE Intern Take-Home'], ['Dataset', 'Kaggle Twitter Customer Support'], ['Pipeline', 'Intent → Retrieval → Escalation'], ['Stack', 'Python, NLP, Retrieval Reasoning']],
      problem: 'Automated customer support bots either hallucinate off-brand answers or fail to recognize angry, sensitive, or ambiguous tickets that require immediate human intervention.',
      did: [
        'Engineered a 3-stage AI support pipeline: predefined intent classification, retrieval-based response generation grounded in historical Twitter threads, and escalation decision logic',
        'Processed brand conversation graphs (inbound/outbound tweet chains) from the Kaggle Customer Support on Twitter dataset',
        'Implemented explicit escalation guardrails so sensitive, uncertain, or high-risk customer queries route cleanly to human agents'
      ],
      res: [['3-Stage', 'classify · retrieve · escalate'], ['RAG', 'grounded in real support threads'], ['Safe', 'human-in-the-loop escalation'], ['GitHub', 'clean modular Python repo']],
      tech: ['Python', 'Intent Classification', 'Retrieval-Based Reasoning', 'NLP Pipeline', 'Escalation Guardrails'] }
  ];

  const PROC = [
    ['Design the indexes', 'Compound (createdAt, _id) keys for O(1) feeds.', '#FFD23F'],
    ['Lock down auth', 'In-memory JWT + rotated refresh + BroadcastChannel.', '#9FD3FF'],
    ['Offload media', 'Client WebP <1MB + signed Cloudinary HMAC-SHA1.', '#FFB4A0'],
    ['Cache upstream', 'GitHub ETag layer cutting API quota by 95%.', '#D9CCFF'],
    ['Validate inputs', '100% Zod schemas, Helmet & IP/user rate-limits.', '#BDEBC0'],
    ['Write test suites', '26 Vitest & Supertest integration tests.', '#FFD23F'],
    ['Ship to prod', 'Live on Vercel & Render with proxy hardening.', '#9FD3FF']
  ];

  const VV_LABS = {
    devconnect: {
      kicker: 'Interactive Architecture Lab',
      title: 'Inspect the 4 backend bottlenecks I solved.',
      sub: 'Switch tabs and run live simulations to see how DevConnect keeps feeds drift-free, sessions rotation-safe, uploads off Node RAM and GitHub API calls within quota.',
      tabs: [
        { id: 'cursor', label: 'O(1) Cursor Pagination' },
        { id: 'auth', label: 'Dual-Token Auth & Sync' },
        { id: 'upload', label: 'Signed WebP Uploads' },
        { id: 'etag', label: 'GitHub ETag Cache' }
      ],
      routes: [
        ['GET', '/api/posts?cursor=…&limit=10', 'Compound (createdAt, _id) O(1) cursor feed — zero page drift'],
        ['POST', '/api/auth/refresh', 'SHA-256 hashed 7d HttpOnly cookie rotation + family reuse revocation'],
        ['POST', '/api/auth/google', 'Google OAuth sign-in bridged into dual-token rotation'],
        ['POST', '/api/uploads/sign', 'Backend HMAC-SHA1 signature for direct client WebP (<1MB) uploads'],
        ['GET', '/api/github/:username', 'If-None-Match ETag conditional caching with stale fallback (-95% quota)'],
        ['POST', '/api/posts', '100% Zod schema validated, Helmet-hardened & IP/user rate-limited']
      ]
    },
    skillfirst: {
      kicker: 'Interactive RBAC Explorer',
      title: 'Three isolated dashboards, one guarded API.',
      sub: 'Toggle a role below to inspect what routes the Express RBAC middleware permits, what gets blocked with 403 Forbidden, and each persona’s live workflow.',
      roles: [
        {
          id: 'student', label: 'Student Dashboard', badge: 'ROLE_STUDENT',
          title: 'Take timed tests, track scores & apply to hiring drives.',
          desc: 'Students authenticate via JWT and land on a focused portal displaying active skill assessments, instant evaluation results and open hiring opportunities.',
          caps: ['Browse and launch role-aligned skill assessments', 'View structured test score history & performance breakdowns', 'Discover and apply directly to recruiter hiring opportunities'],
          routes: [
            ['GET /api/tests/available', true],
            ['POST /api/tests/:id/submit', true],
            ['GET /api/student/scores', true],
            ['POST /api/recruiter/shortlist', false],
            ['GET /api/admin/audit-logs', false]
          ],
          code: `<span class="vv-">// Express RBAC middleware check</span>
<span class="vv-">router</span>.get(<span class="vv-">'/student/scores'</span>, authJWT, requireRole([<span class="vv-">'student'</span>]), getScores);

<span class="vv-">// Decoded JWT payload</span>
{
  <span class="vv-">"sub"</span>: <span class="vv-">"stu_68a2f1"</span>,
  <span class="vv-">"role"</span>: <span class="vv-">"student"</span>,
  <span class="vv-">"scope"</span>: [<span class="vv-">"tests:take"</span>, <span class="vv-">"scores:read"</span>, <span class="vv-">"jobs:apply"</span>]
}`
        },
        {
          id: 'recruiter', label: 'Recruiter Dashboard', badge: 'ROLE_RECRUITER',
          title: 'Evaluate candidates by verified skill scores & push hiring updates.',
          desc: 'Recruiters get dedicated pipelines to inspect candidate test metrics, shortlist top performers and broadcast hiring status updates without touching admin data.',
          caps: ['Review verified student assessment scores & skill tags', 'Evaluate candidates and publish real-time hiring updates', 'Manage active job drives and candidate shortlists'],
          routes: [
            ['GET /api/recruiter/candidates', true],
            ['PATCH /api/recruiter/hiring-status', true],
            ['POST /api/recruiter/opportunities', true],
            ['POST /api/tests/:id/submit', false],
            ['DELETE /api/admin/users/:id', false]
          ],
          code: `<span class="vv-">// Recruiter evaluation endpoint</span>
<span class="vv-">router</span>.patch(<span class="vv-">'/recruiter/hiring-status'</span>, authJWT, requireRole([<span class="vv-">'recruiter'</span>]), updateStatus);

<span class="vv-">// Decoded JWT payload</span>
{
  <span class="vv-">"sub"</span>: <span class="vv-">"rec_94c8e0"</span>,
  <span class="vv-">"role"</span>: <span class="vv-">"recruiter"</span>,
  <span class="vv-">"scope"</span>: [<span class="vv-">"candidates:read"</span>, <span class="vv-">"hiring:update"</span>]
}`
        },
        {
          id: 'admin', label: 'Admin Dashboard', badge: 'ROLE_ADMIN',
          title: 'Monitor platform activity & govern structured data.',
          desc: 'Admins oversee user onboarding, assessment integrity, platform telemetry and structured data management with full role-verified audit trails.',
          caps: ['Monitor end-to-end platform activity across students & recruiters', 'Manage users, roles, assessment catalogs and structured data', 'Enforce security governance across protected MERN endpoints'],
          routes: [
            ['GET /api/admin/activity', true],
            ['PATCH /api/admin/users/:id/role', true],
            ['POST /api/admin/assessments', true],
            ['GET /api/recruiter/candidates', true],
            ['GET /api/student/scores', true]
          ],
          code: `<span class="vv-">// Admin governance guard</span>
<span class="vv-">router</span>.get(<span class="vv-">'/admin/activity'</span>, authJWT, requireRole([<span class="vv-">'admin'</span>]), getTelemetry);

<span class="vv-">// Decoded JWT payload</span>
{
  <span class="vv-">"sub"</span>: <span class="vv-">"adm_01f9a2"</span>,
  <span class="vv-">"role"</span>: <span class="vv-">"admin"</span>,
  <span class="vv-">"scope"</span>: [<span class="vv-">"platform:monitor"</span>, <span class="vv-">"data:manage"</span>, <span class="vv-">"rbac:*"</span>]
}`
        }
      ]
    },
    jarvis: {
      kicker: 'System Architecture Explorer · Code Fusion Hackathon',
      title: 'How 4 developers wired biometric auth, multi-agent LLMs & 3D voice UI.',
      sub: 'Pick a live execution flow to trace how J.A.R.V.I.S routes requests across OpenCV, Fernet encryption, FastAPI, Socket.IO, LangChain + LLaMA 3.3 70B (Groq) and React/Three.js.',
      flows: [
        {
          id: 'bio', label: 'Biometric Face Unlock',
          title: 'OpenCV face verification with Fernet-encrypted session handoff.',
          desc: 'Before any agent tool can execute, the client validates identity through OpenCV facial recognition. Approved tokens are symmetrically encrypted with Fernet and guarded by API rate-limiting.',
          nodes: ['Webcam Frame', 'OpenCV Face Match', 'Fernet Encrypt', 'Rate Limiter', 'Session Unlocked'],
          code: `<span class="vv-"># FastAPI + OpenCV + Fernet session guard</span>
<span class="vv-">if</span> verify_face_embedding(frame, stored_encoding):
    token = fernet.<span class="vv-">encrypt</span>(session_payload.encode())
    <span class="vv-">await</span> sio.emit(<span class="vv-">"auth:verified"</span>, {<span class="vv-">"token"</span>: token.decode()})
<span class="vv-"># Rate limiter blocks brute-force retries automatically</span>`
        },
        {
          id: 'crew', label: 'Multi-Agent Crew',
          title: 'Crew-based LangChain orchestration on LLaMA 3.3 70B via Groq.',
          desc: 'Complex user tasks are decomposed across specialized agents inside LangChain. Running LLaMA 3.3 70B over the Groq API delivers near-instant token streaming back over Socket.IO.',
          nodes: ['Voice / Text Prompt', 'FastAPI + Socket.IO', 'LangChain Router', 'Specialized Agent Crew', 'LLaMA 3.3 70B (Groq)'],
          code: `<span class="vv-"># Crew-based multi-agent dispatch</span>
crew = AgentCrew(
    llm=ChatGroq(model=<span class="vv-">"llama-3.3-70b-versatile"</span>),
    agents=[planner_agent, research_agent, executor_agent]
)
<span class="vv-">async for</span> chunk <span class="vv-">in</span> crew.astream(encrypted_prompt):
    <span class="vv-">await</span> sio.emit(<span class="vv-">"jarvis:stream"</span>, {<span class="vv-">"delta"</span>: chunk})`
        },
        {
          id: 'ui3d', label: 'Voice + 3D Three.js Core',
          title: 'Real-time 3D WebGL feedback synchronized with voice states.',
          desc: 'The React + Three.js frontend renders a reactive 3D assistant orb whose geometry, shader pulse and animation speed respond dynamically to listening, thinking and speaking Socket.IO events.',
          nodes: ['Mic Audio Stream', 'Socket.IO State', 'React State Store', 'Three.js 3D Core', 'Voice Synthesis'],
          code: `<span class="vv-">// React + Three.js reactive core state</span>
socket.on(<span class="vv-">'jarvis:state'</span>, ({ phase, amplitude }) => {
  coreUniforms.uPulse.value = phase === <span class="vv-">'speaking'</span> ? amplitude : <span class="vv-">0.25</span>;
  coreUniforms.uColor.value.set(phase === <span class="vv-">'thinking'</span> ? <span class="vv-">'#9C7BFF'</span> : <span class="vv-">'#38BDF8'</span>);
});`
        }
      ]
    },
    gridlock: {
      kicker: 'Flipkart GridLock Hackathon · Live Analytics',
      title: 'Turning illegal parking data into proactive enforcement.',
      sub: 'Explore the 3 analytical stages inside GridLock AI — deployed live on Streamlit for urban traffic command centers.',
      stages: [
        {
          id: 'hotspot', label: '1. Hotspot Detection',
          title: 'Pinpoint chronic illegal parking clusters across corridors.',
          desc: 'Aggregates spatial violation logs and recurring peak windows to isolate high-frequency spillover zones around commercial hubs and metro feeders.',
          nodes: ['Violation Logs', 'Spatial Clustering', 'Peak Time Windows', 'High-Risk Hotspots'],
          code: `<span class="vv-"># Hotspot severity scoring</span>
zone_df[<span class="vv-">"risk_score"</span>] = (
    0.5 * zone_df[<span class="vv-">"violation_density"</span>] +
    0.3 * zone_df[<span class="vv-">"peak_repeat_rate"</span>] +
    0.2 * zone_df[<span class="vv-">"lane_blockage_factor"</span>]
)`
        },
        {
          id: 'impact', label: '2. Congestion Scoring',
          title: 'Quantify bottleneck impact before gridlock spreads.',
          desc: 'Correlates zone parking violations with corridor throughput drop so traffic planners see which street segments create cascading congestion.',
          nodes: ['Zone Density', 'Corridor Width', 'Bottleneck Index', 'Impact Heatmap'],
          code: `<span class="vv-"># Zone congestion impact calculation</span>
impact = compute_congestion_index(
    blocked_lanes=zone.blocked_lanes,
    traffic_volume=zone.hourly_flow
)
<span class="vv-"># Output: CRITICAL · Zone B-14 (88/100 congestion impact)</span>`
        },
        {
          id: 'enforce', label: '3. Enforcement Priority',
          title: 'Shift civic teams from reactive patrols to ranked dispatch.',
          desc: 'Generates an actionable ranked dispatch queue inside Streamlit showing where towing and patrol units yield the highest immediate traffic relief.',
          nodes: ['Ranked Risk Zones', 'Time-of-Day Forecast', 'Patrol Priority Queue', 'Streamlit Command UI'],
          code: `<span class="vv-"># Priority dispatch output</span>
1. <span class="vv-">[CRITICAL]</span> Commercial Ring Rd · 17:30–20:00 · <span class="vv-">Dispatch Unit A</span>
2. <span class="vv-">[HIGH]</span>     Metro Feeder Gate 3 · 09:00–11:30 · <span class="vv-">Dispatch Unit B</span>
3. <span class="vv-">[MEDIUM]</span>   Market Lane East    · 13:00–15:00 · <span class="vv-">Monitor</span>`
        }
      ]
    },
    hiver: {
      kicker: 'Hiver SDE Intern Assignment · Interactive Pipeline',
      title: 'Classify intent, ground in real threads, escalate safely.',
      sub: 'Pick a sample inbound customer tweet to trace how the 3-stage Python support agent decides whether to draft a grounded reply or escalate to a human.',
      tweets: [
        {
          id: 'order', label: 'Delayed Delivery Tweet',
          tweet: '"@BrandSupport My order #84921 has been stuck in transit for 4 days. Where is my package?"',
          intent: 'SHIPPING_DELAY', confidence: '0.94', escalate: false,
          title: 'High-confidence retrieval -> Grounded auto-reply drafted.',
          desc: 'The classifier tags SHIPPING_DELAY with 94% confidence, retrieves matching historical outbound brand replies from the Kaggle Twitter dataset, and drafts a concise tracking-link response.',
          nodes: ['Inbound Tweet', 'Intent: SHIPPING_DELAY (0.94)', 'Retrieve Past Brand Replies', 'Decision: AUTO-DRAFT'],
          code: `<span class="vv-">Intent</span>:     <span class="vv-">SHIPPING_DELAY</span> (confidence: <span class="vv-">0.94</span>)
<span class="vv-">Retrieved</span>:  3 verified support threads (cosine > 0.87)
<span class="vv-">Escalation</span>: <span class="vv-">FALSE — Safe for automated reply</span>
<span class="vv-">Draft</span>:      <span class="vv-">"Sorry for the wait on #84921! Please DM your email so we can pull the carrier scan right away."</span>`
        },
        {
          id: 'angry', label: 'Account Lockout + Billing',
          tweet: '"@BrandSupport You charged me TWICE and locked my account right before my flight. Refund me now or I am disputing!"',
          intent: 'BILLING_DISPUTE / HIGH_URGENCY', confidence: '0.91', escalate: true,
          title: 'Financial dispute + high distress -> Immediate human escalation.',
          desc: 'Even with high intent confidence, policy guardrails detect duplicate-charge dispute + account lock + high negative sentiment and immediately route the ticket to Tier-2 human support.',
          nodes: ['Inbound Tweet', 'Intent: BILLING_DISPUTE', 'Guardrail Triggered', 'Decision: ESCALATE TO HUMAN'],
          code: `<span class="vv-">Intent</span>:     <span class="vv-">BILLING_DISPUTE</span> (urgency: <span class="vv-">CRITICAL</span>)
<span class="vv-">Guardrail</span>:  <span class="vv-">duplicate_charge + account_lock + dispute_threat</span>
<span class="vv-">Escalation</span>: <span class="vv-">TRUE -> Route to Tier-2 Billing Specialist</span>
<span class="vv-">Action</span>:     <span class="vv-">Attach tweet graph + sentiment score for instant human takeover.</span>`
        },
        {
          id: 'howto', label: 'Product How-To Query',
          tweet: '"@BrandSupport How do I export my monthly invoice as a PDF from the mobile app?"',
          intent: 'ACCOUNT_HOWTO', confidence: '0.96', escalate: false,
          title: 'FAQ workflow -> Instant grounded step-by-step response.',
          desc: 'Retrieves historical step-by-step brand responses for invoice exports and formats a concise tweet-length answer without hallucinating unsupported menu items.',
          nodes: ['Inbound Tweet', 'Intent: ACCOUNT_HOWTO (0.96)', 'Top-K Thread Retrieval', 'Decision: AUTO-DRAFT'],
          code: `<span class="vv-">Intent</span>:     <span class="vv-">ACCOUNT_HOWTO</span> (confidence: <span class="vv-">0.96</span>)
<span class="vv-">Retrieved</span>:  Historical brand FAQ thread #4192
<span class="vv-">Escalation</span>: <span class="vv-">FALSE — Grounded match</span>
<span class="vv-">Draft</span>:      <span class="vv-">"Open Settings → Billing History → tap the invoice month → Download PDF. Let us know if you need a hand!"</span>`
        }
      ]
    }
  };

  const VV_SCREENS = {
    devconnect: {
      kicker: 'Product Showcase · Live UI',
      title: 'Inside the live DevConnect web app.',
      sub: 'Click any screen to zoom in — showcasing the composer & media feed, developer profile with tech stack tags, and drift-free cursor-paginated posts stream.',
      items: [
        ['app-devconnect-feed.jpg', 'Home Feed & Post Composer', 'Direct WebP uploads, likes & live post publishing'],
        ['app-devconnect-profile.jpg', 'Developer Profile & Stack', 'Follower counts, bio & verified tech skill badges'],
        ['app-devconnect-cursor.jpg', 'O(1) Cursor-Paginated Stream', 'Compound (createdAt, _id) indexed engineering feed']
      ]
    },
    skillfirst: {
      kicker: 'Product Showcase · 3 RBAC Dashboards',
      title: 'Every role portal in SkillFirst (SkillSync).',
      sub: 'Click any dashboard to inspect full-size — covering Student skill tracking, Recruiter talent analytics, Active Job Postings, and System Admin governance.',
      items: [
        ['app-skillfirst-student.jpg', 'Student Dashboard · 88% Skill Score', 'Progress ring, documents & performance trend chart'],
        ['app-skillfirst-recruiter-analytics.jpg', 'Company Dashboard · Talent Analytics', 'Top ranked candidates & skill comparison chart'],
        ['app-skillfirst-recruiter-jobs.jpg', 'Company Dashboard · Job Postings', 'Active engineering/design drives & applicant counts'],
        ['app-skillfirst-admin.jpg', 'System Admin Panel', 'Platform KPIs, user verification & role governance']
      ]
    }
  };

  const SITE = 'Vivek Vyas';

  const SITES = [
    { name: 'DevConnect', url: 'devconnect-five-phi.vercel.app', href: 'https://devconnect-five-phi.vercel.app/', kind: 'MERN · Live App', dy: 14, r: 1.2, st: '<span class="stk pill" style="left:-16px;top:-18px;transform:rotate(-6deg)">live ↗</span>',
      html: '<img src="/v2/vivek/app-devconnect-feed.jpg" alt="DevConnect live feed and post composer UI" loading="lazy">' },
    { name: 'SkillFirst', url: 'github.com/vivek1735/skillfirst-new', href: 'https://github.com/vivek1735/skillfirst-new', kind: 'MERN · 3 RBAC Dashboards', dy: -18, r: -1.4, st: '<span class="stk tape" style="right:18%;top:-14px;transform:rotate(6deg);background:rgba(159,211,255,.85)"></span>',
      html: '<img src="/v2/vivek/app-skillfirst-recruiter-analytics.jpg" alt="SkillFirst Recruiter Talent Analytics Dashboard UI" loading="lazy">' },
    { name: 'Azure Associate Certs', url: 'drive.google.com · AZ-104 & AI-200 PDFs', href: 'https://drive.google.com/drive/folders/1KPY4rw58iuarGn0lOLMOHPSSSiNMTLbW', kind: 'Microsoft · Verified PDFs', dy: 20, r: 1.3, st: '<span class="stk tape" style="left:40%;top:-14px"></span>',
      html: '<div class="vv-prev" style="background:linear-gradient(145deg,#0B1F3A,#0078D4);color:#fff"><div class="vp-top"><span>Microsoft Learn Verified</span><span class="vp-pill">2× Associate</span></div><div><h4>Azure Admin &amp; AI Cloud Developer.</h4><p>Official Microsoft Associate credentials covering Azure networking, IAM, storage, AI APIs &amp; production cloud engineering.</p></div><div class="vp-chips"><span>AZ-104 · ID AD5EAD13187F99AD</span><span>AI-200 · ID 22F369CECFFD847C</span></div></div>' },
    { name: 'Microsoft Fundamentals', url: 'drive.google.com · AI/DP/PL/SC-900 PDFs', href: 'https://drive.google.com/drive/folders/1KPY4rw58iuarGn0lOLMOHPSSSiNMTLbW', kind: 'Microsoft · Certiport Verified', dy: -10, r: -1.2, st: '<span class="stk pill" style="right:-18px;top:-18px;transform:rotate(-6deg)">4× certs</span>',
      html: '<div class="vv-prev light" style="background:linear-gradient(145deg,#EEF6FF,#D7EBFF);color:#13233A"><div class="vp-top"><span>Certiport Verified</span><span class="vp-pill">Microsoft</span></div><div><h4>Four Fundamentals across the Azure stack.</h4><p>AI workloads, relational &amp; non-relational data, Power Platform automation and security/compliance architecture.</p></div><div class="vp-chips"><span>AI-900 · Mar ’25</span><span>PL-900 · Mar ’25</span><span>SC-900 · Jan ’26</span><span>DP-900 · Jan ’26</span></div></div>' },
    { name: 'GridLock AI', url: 'gridlockai.streamlit.app', href: 'https://gridlockai.streamlit.app/', kind: 'Flipkart GridLock · Live', dy: 22, r: 1.4, st: '<span class="stk round" style="--sc:#16825A;left:-24px;top:-26px;transform:rotate(-10deg)">live<br>app ↗</span>',
      html: '<div class="vv-prev" style="background:linear-gradient(145deg,#0C2E22,#1B8A5A);color:#fff"><div class="vp-top"><span>Flipkart GridLock Hackathon</span><span class="vp-pill">Streamlit</span></div><div><h4>Urban parking &amp; congestion analytics.</h4><p>Detects illegal parking hotspots, quantifies traffic bottlenecks and prioritizes civic enforcement zones.</p></div><div class="vp-chips"><span>Python</span><span>Streamlit</span><span>Hotspot Scoring</span><span>Traffic AI</span></div></div>' },
    { name: 'NPTEL & Open Source', url: 'github.com/vivek1735', href: 'https://github.com/vivek1735', kind: 'Networking · 8+ Repos', dy: -12, r: -1.2, st: '<span class="stk pill" style="right:-18px;top:-18px;transform:rotate(6deg)">GitHub ↗</span>',
      html: '<div class="vv-prev light" style="background:linear-gradient(145deg,#FFF4DF,#FFE2B8);color:#13233A"><div class="vp-top"><span>Foundations &amp; Repos</span><span class="vp-pill">@vivek1735</span></div><div><h4>Computer Networks &amp; AI open builds.</h4><p>NPTEL Computer Networks &amp; Internet Protocols certified, plus Hiver Twitter AI Agent, Event Management App &amp; ScaleDown.</p></div><div class="vp-chips"><span>NPTEL Networks</span><span>Hiver AI Agent</span><span>Event App</span><span>ScaleDown</span></div></div>' }
  ];

  const SEED_NOTES = [
    { id: 'vv-n1', name: 'Raj Samrendra', role: 'Team Alpha Int.', company: 'CodeFusion 2K26', avatar: 'raj-alpha-9', at: Date.parse('2026-12-22T14:00:00Z'), note: 'Bro that 36-hour CodeFusion sprint building J.A.R.V.I.S with you was unreal! Seeing our team badges and photos up on this wall hits different.' },
    { id: 'vv-n2', name: 'Isha Singh', role: 'CodeFusion Squad', company: 'Vadodara', avatar: 'isha-cf-3', at: Date.parse('2026-12-21T11:30:00Z'), note: 'Vivek, this feels less like a portfolio and more like a guided tour of a curious builder. Loved the interactive heart map and the Ghibli valley at the top!' },
    { id: 'vv-n3', name: 'Aarav Mehta', avatar: 'aarav-m-7', at: Date.parse('2026-12-19T16:20:00Z'), note: 'Loveee the journey map and the 3D project box! clever af' },
    { id: 'vv-n4', name: 'Palak Sharma', role: 'Frontend Dev', company: 'Parul Univ', avatar: 'palak-pu-2', at: Date.parse('2026-12-18T09:45:00Z'), note: 'Your portfolio is just amazing, that made me stop and leave a note. Best of luck for full-stack roles!' },
    { id: 'vv-n5', name: 'Rohan Kulkarni', avatar: 'rohan-k-5', at: Date.parse('2026-12-15T18:10:00Z'), note: 'Amazing work, love it! Great effort on the DevConnect O(1) cursor simulator — rare to see real backend demos in a student portfolio.' },
    { id: 'vv-n6', name: 'Ananya Patel', role: 'UI/UX Designer', company: 'Ahmedabad', avatar: 'ananya-ux-8', at: Date.parse('2026-12-14T13:05:00Z'), note: 'Came across your profile on LinkedIn & checked out your portfolio! The dark mode circle transition and draggable corkboard are so thoughtfully crafted.' },
    { id: 'vv-n7', name: 'Siddharth Verma', role: 'Backend Engineer', avatar: 'sid-be-4', at: Date.parse('2026-12-11T10:00:00Z'), note: 'Checked out DevConnect and the ETag GitHub caching breakdown — saving 95% API quota with stale fallback is solid systems thinking.' },
    { id: 'vv-n8', name: 'Neha Joshi', avatar: 'neha-j-6', at: Date.parse('2026-12-09T15:40:00Z'), note: 'Absolutely loved your website. As a CS student your projects and 6x Azure certs are super inspiring!' },
    { id: 'vv-n9', name: 'Kabir Malhotra', role: 'Full Stack Dev', company: 'Pune', avatar: 'kabir-fs-1', at: Date.parse('2026-12-06T12:15:00Z'), note: 'The SkillFirst RBAC simulator and J.A.R.V.I.S multi-agent pipeline visualizer are next level. Keep shipping!' },
    { id: 'vv-n10', name: 'Devika Nair', role: 'AI Engineer', avatar: 'devika-ai-11', at: Date.parse('2026-12-04T19:00:00Z'), note: 'I like it !! good job on the smooth animations and interactive deep dives!' },
    { id: 'vv-n11', name: 'Pranav Desai', role: 'Core Member', company: 'IEEE Parul', avatar: 'pranav-ie-12', at: Date.parse('2026-12-02T08:30:00Z'), note: 'From organizing the MATLAB workshop together to shipping production MERN & Azure cloud builds — proud to see how far you have come!' },
    { id: 'vv-n12', name: 'Harshvardhan Rao', avatar: 'harsh-r-14', at: Date.parse('2026-12-01T17:25:00Z'), note: 'Wait the music player on the hill + interactive 404 door easter egg?! Wishing you an awesome SDE role ahead!' }
  ];

  const BK_SVC = ['Full Stack Developer Role', 'SDE / MERN Internship', 'Backend & REST APIs', 'AI / FastAPI Project', 'Hackathon / Open Source', 'Just saying hi'];

  const LOST_DOORS = [['401', 'Unauthorized', '🔐', 'Missing Bearer JWT. Rotate your refresh token first.'],
  ['402', 'Payment required', '⚡', 'API quota exceeded? Try ETag caching — saves 95%.'],
  ['403', 'Forbidden', '🛡️', 'RBAC says you need the Admin role to open this door.'],
  ['405', 'Method not allowed', '🧱', 'You sent a POST to a read-only cursor endpoint.']];

  window.VV_DATA = {
    SITE,
    EMAIL,
    LI,
    GH,
    PLACES,
    ICONS,
    STOPS,
    CS_SOON,
    WORK,
    PROC,
    VV_LABS,
    VV_SCREENS,
    SITES,
    SEED_NOTES,
    BK_SVC,
    LOST_DOORS
  };
})();
