export const profile = {
  name: "Avneep Singh",
  roles: ["Software Engineer", "AI/ML Engineer", "Data Analyst", "Business Analyst"],
  location: "Montreal, Canada",
  email: "avneepsinghuni@gmail.com",
  phone: "+1 (263) 778-4008",
  github: "https://github.com/AvneepSingh",
  linkedin: "https://www.linkedin.com/in/avneep10/",
  resumeUrl: "/Avneep_Singh_CV.pdf",
  tagline:
    "I build systems that learn, ship, and hold up under scrutiny — from research-grade ML models to production-ready software.",
  bio: [
    "I'm a Master's student in Applied Computer Science at Concordia University, working at the intersection of machine learning research, software engineering, and data-driven decision making.",
    "My background spans computer vision research (GANs, CNN-Transformer hybrids), hardware-software co-design, and full-stack development — plus a couple of years spent teaching Math, Physics, and CS to students prepping for GRE, SAT, and AP exams. I like problems that force me to move between rigorous research and pragmatic shipping.",
    "Outside of code, I run a mentorship program for incoming CS undergrads, coordinate community sports events, and take part in local tree-plantation drives.",
  ],
};

export const stats = [
  { label: "Research papers", value: "2" },
  { label: "Years of experience", value: "3+" },
  { label: "Projects shipped", value: "12+" },
  { label: "GATE percentile", value: "96th" },
];

export const education = [
  {
    school: "Concordia University, Montreal",
    degree: "Master's in Applied Computer Science",
    period: "Jan 2026 – Dec 2027",
    detail: "On-going",
  },
  {
    school: "Indian Institute of Information Technology Guwahati (IIITG)",
    degree: "Bachelor's in Computer Science and Engineering",
    period: "Dec 2020 – Jul 2024",
    detail: "CPI 7.57 / 10 · 3.41 / 4 WES Converted",
  },
];

export const testScores = [
  { name: "GRE General", period: "Oct 2024", detail: "318 / 340 — AWA 3.5 · Verbal 153 · Quant 165" },
  { name: "IELTS", period: "Jul 2024", detail: "Overall band 7.5 — L 8.5 · R 8.5 · W 6.5 · S 7.0" },
];

export const skillGroups = [
  {
    title: "Machine Learning & AI",
    skills: [
      "Transfer Learning",
      "Reinforcement Learning",
      "Transformers",
      "Computer Vision",
      "GANs (CycleGAN, SRGAN, cGAN, InfoGAN)",
      "CNN Ensembles & Hybrid Models",
      "RAG Systems",
    ],
  },
  {
    title: "Software Engineering",
    skills: [
      "Python",
      "Java",
      "C",
      "TypeScript",
      "AngularJS / React",
      "Django",
      "Agile Development",
      "Multithreading",
      "Hardware-Software Co-design",
    ],
  },
  {
    title: "Data & Analytics",
    skills: [
      "Data Analysis & Forecasting",
      "Statistical Modeling",
      "ANN-based Classification",
      "Process & Workflow Optimization",
      "A/B-style Experiment Thinking",
    ],
  },
  {
    title: "Cloud & Systems",
    skills: ["AWS", "Microservices Architecture", "Hadoop", "Apache Spark", "Linux", "FPGAs", "Resource Optimization"],
  },
];

export const experience = [
  {
    role: "Researcher",
    org: "Punjab University, Chandigarh",
    period: "Feb 2025 – Present",
    location: "Remote",
    points: [
      "Developed and compared ensembling strategies on a parallel ensemble of CNN models for guava leaf disease classification — paper accepted.",
      "Built a CNN-Transformer hybrid model for robust classification of citrus plant leaf diseases — paper under submission.",
    ],
  },
  {
    role: "Visiting Research Student",
    org: "Punjab Engineering College, Chandigarh",
    period: "Aug 2025 – Dec 2025",
    points: [
      "Studied core computer vision concepts and built a real-time low-light-to-natural-light image translation system using GANs.",
    ],
  },
  {
    role: "Academic Tutor",
    org: "Kigen Academy",
    period: "Jan 2025 – Dec 2025",
    points: [
      "Taught Math, Physics, and Computer Science to high school and college students preparing for competitive exams.",
      "Helped students score highly on GRE, SAT, and AP Calculus.",
    ],
  },
  {
    role: "Research Intern",
    org: "Punjab Engineering College, Chandigarh",
    period: "Oct 2024 – Feb 2025",
    points: [
      "Worked on a Memristor–FPGA hybrid hardware system for analog computing and AI applications.",
      "Applied hardware-software co-design techniques for low-power, efficient computing without sacrificing model accuracy.",
    ],
  },
  {
    role: "Research Student",
    org: "IIIT Guwahati",
    period: "Oct 2024 – Dec 2024",
    points: [
      "Worked on CycleGAN and SRGAN projects, building core intuition for GANs, cGANs, and InfoGANs.",
      "Contributed to efficient GAN variants for image-to-image translation and super-resolution.",
    ],
  },
  {
    role: "Software Engineer Intern",
    org: "Covalience India",
    period: "Dec 2023 – Jul 2024",
    points: [
      "Built interactive, responsive web applications using AngularJS.",
      "Implemented ML algorithms in Python to optimize data analysis and forecasting workflows.",
      "Developed and maintained Java-based applications for a financial services client, focused on performance and scalability.",
    ],
  },
];

export type Project = {
  title: string;
  period: string;
  tags: string[];
  description: string;
  featured?: boolean;
  status?: string;
};

export const projects: Project[] = [
  {
    title: "RAG Tool with Multi-Step Fact Verification",
    period: "2026 — In progress",
    tags: ["AI/ML", "NLP"],
    status: "In progress",
    featured: true,
    description:
      "A retrieval-augmented generation pipeline that decomposes claims into sub-questions, retrieves evidence for each, and cross-checks them across multiple verification passes before producing a final, source-grounded verdict — built to cut down on hallucinated or unsupported answers.",
  },
  {
    title: "Image-to-3D Model",
    period: "2026 — In progress",
    tags: ["AI/ML", "Computer Vision"],
    status: "In progress",
    featured: true,
    description:
      "A deep learning pipeline that reconstructs 3D geometry from 2D image input, turning a single or multi-view image into a usable mesh / point-cloud representation.",
  },
  {
    title: "Matchroom",
    period: "Jan 2025 – May 2025",
    tags: ["AI/ML", "Software"],
    featured: true,
    description:
      "A blind-matching app for meeting people in a room or club based on stated preferences. An ML matching algorithm pairs people from the group so that nearly everyone ends up with a strong match.",
  },
  {
    title: "Task Management & Ticketing System",
    period: "Apr 2025 – Jun 2025",
    tags: ["Software", "Business"],
    featured: true,
    description:
      "A locally-hosted internal tool built for EduSensei.in, a Chandigarh-based career consultancy, to streamline task assignment and support requests — with custom ticket workflows, role-based admin access, and email notifications aligned to their org structure.",
  },
  {
    title: "Real-Time Low-Light Image Translation",
    period: "Aug 2025 – Dec 2025",
    tags: ["AI/ML", "Computer Vision"],
    description: "GAN-based system that translates low-light images into natural-light equivalents in real time.",
  },
  {
    title: "Dietician",
    period: "Jan 2023 – Jun 2023",
    tags: ["AI/ML", "Software"],
    description: "AI-powered diet planning app built with Django that creates and updates user-specific diet plans based on lifestyle goals.",
  },
  {
    title: "Resume Screener",
    period: "Sep 2022 – Nov 2022",
    tags: ["AI/ML", "Data"],
    description: "ML-based resume filter using an artificial neural network to automate resume sorting for job-role alignment.",
  },
  {
    title: "Java Game Engine",
    period: "Jun 2023 – Aug 2023",
    tags: ["Systems", "Software"],
    description: "A first-person 3D game engine built from scratch in Java, using core math to project a 3D world onto a 2D screen.",
  },
  {
    title: "Basic OS from Scratch",
    period: "May 2022 – Aug 2022",
    tags: ["Systems"],
    description: "A basic operating system built from scratch in C, applying core concepts from an Operating Systems lab.",
  },
  {
    title: "Drone Programming",
    period: "Jun 2021 – Aug 2021",
    tags: ["AI/ML", "Systems"],
    description:
      "Target locking, tracking, and face recognition for a Tello drone in Python, plus an obstacle-avoidance hover feature.",
  },
  {
    title: "Win-Mac",
    period: "Jan 2022 – Mar 2022",
    tags: ["Systems"],
    description: "A socket-based application (built in C) for accessing files and folders across MacBook and Windows devices.",
  },
  {
    title: "Jump Game",
    period: "Mar 2021 – May 2021",
    tags: ["Systems"],
    description: "A multithreaded ASCII graphics game built with C and Pthreads, with increasing difficulty levels.",
  },
  {
    title: "Projectile",
    period: "Mar 2021 – Jun 2021",
    tags: ["Systems"],
    description: "A simulation of projectile motion under Earth's gravitational field, built in C.",
  },
];

export const achievements = [
  {
    title: "ByteBoost — Founder & Mentor",
    period: "Oct 2024 – Present",
    description:
      "Founded a mentorship program for prospective undergraduate CS students, teaching core computer science concepts and preparing them for university coursework ahead of time.",
  },
  {
    title: "IIRS ISRO — Global Navigation Satellite Systems",
    period: "Oct 2024",
    description: "Certification covering how satellites and ground stations track a location on Earth.",
  },
  {
    title: "GATE — Graduate Aptitude Test in Engineering",
    period: "Apr 2024",
    description: "Score 514 — 96th percentile in the Computer Science subject.",
  },
  {
    title: "Canadian Senior Mathematics Contest — University of Waterloo",
    period: "Nov 2019",
    description: "Ranked in the top 25% of contestants globally — Certificate of Distinction.",
  },
];

export const languages = [
  { name: "English", level: "Fluent" },
  { name: "Hindi", level: "Fluent" },
  { name: "Punjabi", level: "Fluent" },
  { name: "French", level: "Beginner" },
];

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];
