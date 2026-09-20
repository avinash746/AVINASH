export const profile = {
  name: "Avinash Kumar",
  first: "AVINASH",
  last: "KUMAR",
  initials: "AK",
  role: "Full Stack MERN Enthusiast",
  roleAlt: "MERN Stack Developer",
  // Rotates on the Home and About sections. Edit freely — as many roles as you like.
  roles: ["Software Developer", "Full Stack Developer", "Frontend Developer", "Backend Developer"],
  tagline:
    "Full Stack Developer with 2+ years of hands-on experience spanning multiple real-world projects and internships, building scalable web applications using React.js, Node.js, and MongoDB.",
  email: "anish95380@gmail.com",
  phone: "+91-9334717448",
  // Used to fetch your real GitHub contribution heatmap on the GitHub Activity section.
  githubUsername: "avinash746",
  // Used to build the WhatsApp chat links across the site — just digits with country code, no + or spaces.
  whatsapp: "919334717448",
  // Booking link opened by the "Schedule a Meeting" button (Calendly, 30 min, Google Meet).
  // Leave empty and the button will just scroll down to the Contact form instead.
  meetingLink: "https://calendly.com/anish95380/30min",
  // Google Drive links for the Resume / CV buttons in the Hero section.
  // Resume = no-photo version, CV = version with your photo.
  resumeUrl: "https://drive.google.com/file/d/1W0hRGLIRUoI_Bob1KaFu0O8UizltSnqo/view?usp=sharing",
  cvUrl: "https://drive.google.com/file/d/1wzV2MivLQ_ETFARrUuhSI4s73WdBrlzZ/view?usp=sharing",
  location: "Patna, Bihar, India",
  experienceLength: "2+ years",
  projectsCount: "50+",
  aboutShort:
    "Full Stack Developer with 2+ years of experience building scalable web applications using React.js, Node.js, and MongoDB.",
  aboutLong:
    "Full Stack Developer with 2+ years of hands-on experience spanning multiple real-world projects and internships, building scalable web applications using React.js, Node.js, and MongoDB. Proven ability to deliver measurable results across diverse projects by optimizing API performance, integrating AI/ML modules, and shipping production-ready features end-to-end. Seeking to bring technical depth, cross-project versatility, and a product-first mindset to a forward-thinking engineering team.",
  // Drop your photos in /public/images/ with these exact file names (or change the paths below).
  // If a file is missing, the site automatically falls back to the "AK" initials avatar — nothing breaks.
  photoHome: "/images/profile-home.jpg",
  photoAbout: "/images/profile-about.jpg",
};

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Education", href: "#education" },
  { label: "Training", href: "#training" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Certificates", href: "#certificates" },
  { label: "Achievements", href: "#achievements" },
  { label: "Contact", href: "#contact" },
];

export const heroTechPills = ["Javascript", "TypeScript", "React", "Next.js", "Node.js", "Python", "Django"];

// Only GitHub, LinkedIn, and Email — fill in your real profile URLs below.
export const socialLinks = [
  { icon: "github", href: "https://github.com/avinash746", label: "GitHub" },
  { icon: "linkedin", href: "https://www.linkedin.com/in/avinash-kumar-085321222/", label: "LinkedIn" },
  { icon: "mail", href: "mailto:anish95380@gmail.com", label: "Email" },
];

export const stats = [
  { label: "Job Experienced", value: "2+ years", icon: "sparkles" },
  // `live: "githubRepos"` makes Hero.jsx fetch this number live from your GitHub
  // profile's public repo count, so it updates automatically as you add projects.
  // `value` here is only the fallback shown before the live fetch completes (or if it fails).
  { label: "Complete Projects Built", value: "50+", icon: "code", live: "githubRepos" },
  { label: "Professional Certification", value: "Certified", icon: "check" },
];

export const visionItems = [
  {
    icon: "monitor",
    color: "from-blue-500 to-blue-600",
    title: "Full Stack Development",
    desc: "Building high-performance applications using Next.js, Node.js, and MongoDB. I focus on creating scalable architectures that handle growth without breaking.",
  },
  {
    icon: "gitBranch",
    color: "from-purple-500 to-purple-600",
    title: "AI-Enhanced Workflows",
    desc: "Integrating AI to build smarter features and optimize development speed. I leverage modern tools to deliver future-ready solutions faster than traditional methods.",
  },
  {
    icon: "code",
    color: "from-teal-500 to-teal-600",
    title: "Clean & Typed Code",
    desc: "I specialize in TypeScript for type-safe, maintainable codebases. My focus is on writing clean, self-documenting code that is easy for teams to scale.",
  },
  {
    icon: "monitor",
    color: "from-pink-500 to-pink-600",
    title: "Modern UI/UX with Tailwind",
    desc: "Crafting responsive, pixel-perfect interfaces using Tailwind CSS. I prioritize smooth user flows and accessible design across all device types.",
  },
  {
    icon: "settings",
    color: "from-orange-500 to-orange-600",
    title: "Professional Standards",
    desc: "As a certified developer, I follow industry best practices for security (JWT/NextAuth) and state management to ensure professional-grade deployments.",
  },
  {
    icon: "monitor",
    color: "from-blue-500 to-cyan-500",
    title: "Target-Driven Solutions",
    desc: "I don't just write code; I solve business problems. I focus on understanding project goals and delivering features that actually provide value to users.",
  },
];

export const frontendSkills = [
  "HTML5",
  "HTML",
  "CSS3",
  "CSS",
  "JavaScript",
  "TypeScript",
  "React",
  "NextJS",
  "TailwindCSS",
  "Bootstrap",
  "jQuery",
];

export const backendSkills = ["NodeJS", "Express", "REST APIs", "Python", "Go"];

export const frameworkSkills = ["Django", "Streamlit", "TMDB API", "OpenAI", "Groq AI", "Google API"];

export const cloudSkills = [
  "AWS",
  "Docker",
  "Firebase",
  "CI/CD",
  "Git",
  "Vercel",
  "Railway",
  "Render",
  "Kubernetes",
];

export const databaseSkills = ["MySQL", "MongoDB", "SQL Server"];

export const testingSkills = ["Postman", "API Testing"];

export const aiSkills = ["AI", "ML", "NLP"];

export const toolSkills = ["VS Code", "Visual Studio", "GitHub", "IDLE", "phpMyAdmin", "MS Office", "Notion"];

export const marqueeIcons = [
  "nodejs",
  "express",
  "firebase",
  "redux",
  "python",
  "django",
  "docker",
  "aws",
  "react",
  "go",
  "vscode",
  "git",
  "kubernetes",
  "vercel",
  "typescript",
  "nextjs",
  "mysql",
  "mongodb",
  "github",
  "openai",
  "notion",
  "railway",
];

export const education = [
  {
    period: "Aug 2019 - May 2023",
    status: "COMPLETED",
    statusColor: "blue",
    icon: "graduationCap",
    title: "Bachelor of Technology (B.Tech)",
    faculty: "Engineering",
    department: "Computer Science and Engineering (CSE)",
    school: "RGPV, IES College of Technology",
    location: "Bhopal, Madhya Pradesh",
    result: "8.17 CGPA",
    year: "2023",
    group: "CSE",
    board: "RGPV",
  },
  {
    period: "2019",
    status: "COMPLETED",
    statusColor: "blue",
    icon: "building",
    title: "Higher Secondary (12th)",
    faculty: "P.C.P. College, Soharai, Biharsharif",
    department: null,
    school: null,
    location: "Nalanda, Bihar",
    result: "71.6%",
    year: "2019",
    group: "Science",
    board: "Bihar School Examination Board (BSEB)",
  },
  {
    period: "2016",
    status: "COMPLETED",
    statusColor: "blue",
    icon: "building",
    title: "Secondary School (10th)",
    faculty: "Kisan High School, Dharahara",
    department: null,
    school: null,
    location: "Nalanda, Bihar",
    result: "60.6%",
    year: "2016",
    group: "PCM",
    board: "Bihar School Examination Board (BSEB)",
  },
];

export const training = [
  {
    period: "2023 - 2024",
    status: "COMPLETED",
    icon: "graduationCap",
    title: "Full Stack Web Development — Professional Training Program",
    company: "IT Vedant Education Pvt. Ltd.",
    location: "Bengaluru, India",
    description:
      "Intensive full-stack program covering JWT authentication, database design, REST API integration, Git, CI/CD, and production deployment.",
  },
];

export const experience = [
  {
    period: "Aug 2025",
    status: "RECENT",
    role: "Full Stack Developer Intern",
    company: "ModelSuite.ai",
    subtitle: "AI-Powered SaaS Platform",
    description:
      "Constructed the AI-powered ModelSuite.ai platform's frontend using React.js and Node.js, resulting in a 30% faster page load speed and improved user experience during testing with 100 users.",
    contributions: [
      {
        icon: "layout",
        title: "Frontend Development",
        desc: "Built the ModelSuite.ai platform's UI with React.js, Tailwind CSS, and Bootstrap for a fast, responsive experience.",
      },
      {
        icon: "server",
        title: "Node.js & Express APIs",
        desc: "Worked with Node.js and Express.js to connect the frontend to backend services and MongoDB.",
      },
      {
        icon: "sparkles",
        title: "Performance Optimization",
        desc: "Improved page load speed by 30% through code-splitting and render optimizations, validated during testing with 100 users.",
      },
    ],
  },
  {
    period: "May 2025 - June 2025",
    status: "COMPLETED",
    role: "Full Stack Developer Intern",
    company: "Brancosoft — Mobile App Development Company",
    subtitle: "Backend & API Development for HiHello",
    description:
      "Developed and optimized mobile app features for HiHello, designing RESTful APIs with Node.js, Express.js, and MongoDB, reducing API development time by 30% through efficient backend processes and collaboration with a team of 5.",
    contributions: [
      {
        icon: "server",
        title: "RESTful API Design",
        desc: "Designed and built REST APIs with Node.js, Express.js, and MongoDB to power features in the HiHello mobile app.",
      },
      {
        icon: "layers",
        title: "Database Management",
        desc: "Managed application data using MongoDB and MySQL, with phpMyAdmin for database administration.",
      },
      {
        icon: "gitBranch",
        title: "Team Collaboration",
        desc: "Collaborated with a 5-person team, cutting API development time by 30% through efficient backend processes.",
      },
    ],
  },
];

export const projectCategories = ["Full Stack", "Frontend", "Python/ML"];

// For every project, set `github` to the repo URL and `live` to the deployed/live URL.
// Leave either one as "" (empty string) to hide that button on the card.
// `image` is optional — drop a screenshot in /public/images/projects/ and point to it;
// if left empty the card falls back to the gradient + initials tile.
export const projects = [
  {
    title: "AttendAI",
    subtitle: "Smart Attendance Management System",
    tag: "AI / ML",
    category: "Full Stack",
    gradient: "from-orange-400 via-rose-400 to-pink-500",
    description:
      "Built a biometric attendance system with face recognition, WebAuthn fingerprint authentication, and JWT-based RBAC. Integrated 6 AI/ML modules including anomaly detection, attendance prediction, emotion tracking, liveness detection, and a multilingual NLP chatbot with 17 query intents.",
    tech: ["React.js", "Node.js", "Express.js", "MongoDB Atlas", "JWT", "WebAuthn", "AI/ML"],
    image: "/images/projects/attendai.jpg",
    github: "https://github.com/avinash746/Attend-AI-Smart-Attendance-System",
    live: "https://attend-ai-smart-attendance-system-1.onrender.com/",
  },
  {
    title: "COSMOS",
    subtitle: "Space Intelligence Chatbot",
    tag: "FULL STACK",
    category: "Full Stack",
    gradient: "from-indigo-400 via-purple-500 to-fuchsia-500",
    description:
      "Built a Next.js 14 AI chatbot powered by Groq LLaMA 3.3 with real-time token streaming and persistent cross-device chat history. Reduced response latency by 40% through optimized API handling and dynamic rendering techniques.",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "Groq LLaMA 3.3", "Gemini API"],
    image: "/images/projects/cosmos.jpg",
    github: "https://github.com/avinash746/cosmos-chatbot-",
    live: "https://cosmos-chatbot.vercel.app/",
  },
  {
    title: "Diabetes Prediction App",
    tag: "MACHINE LEARNING",
    category: "Python/ML",
    gradient: "from-emerald-400 via-teal-500 to-cyan-500",
    description:
      "Built and deployed a diabetes risk prediction web app using an SVM classifier trained on clinical diagnostic data.",
    tech: ["Python", "scikit-learn", "Streamlit", "NumPy", "Pickle"],
    image: "/images/projects/diabetes.jpg",
    github: "https://github.com/avinash746/diabetes_prediction",
    live: "",
  },
  {
    title: "GitHub User Search Application",
    tag: "FULL STACK",
    category: "Full Stack",
    gradient: "from-violet-400 via-purple-500 to-indigo-600",
    description:
      "Developed a Node.js/Express.js backend that reduced API latency by 30%. Dynamically fetches repositories, followers, following count, and GitHub profile data using REST APIs.",
    tech: ["Node.js", "Express.js", "React.js", "JavaScript", "Axios", "HTML", "CSS"],
    image: "/images/projects/github-user-search.jpg",
    github: "https://github.com/avinash746/github-user-search",
    live: "https://github-user-search-mauve-seven.vercel.app/",
  },
  {
    title: "Todo-List",
    subtitle: "Full-Stack Task Manager",
    tag: "FULL STACK",
    category: "Full Stack",
    gradient: "from-teal-400 via-cyan-500 to-sky-500",
    description:
      "TODO List is a full-stack web application built using Node.js for the backend and React.js for the frontend, letting users create accounts, log in, and add, view, and manage their daily tasks.",
    tech: ["Node.js", "React.js", "JavaScript", "HTML", "CSS"],
    image: "/images/projects/todo-list.jpg",
    github: "https://github.com/avinash746/todo-list",
    live: "",
  },
  {
    title: "PetStore-Ecommerce Website",
    subtitle: "Pet Paradise E-commerce Platform",
    tag: "FULL STACK",
    category: "Full Stack",
    gradient: "from-slate-400 via-zinc-500 to-neutral-600",
    description:
      "Developed and launched a responsive e-commerce site for Pet Paradise using Python and Django, with MySQL for data storage and HTML, CSS, and JavaScript for the storefront experience.",
    tech: ["Python", "Django", "HTML", "CSS", "JavaScript", "MySQL"],
    image: "/images/projects/petstore.jpg",
    github: "https://github.com/avinash746/PETSTORE",
    live: "",
  },
  {
    title: "Quiz-App",
    tag: "FRONTEND",
    category: "Frontend",
    gradient: "from-purple-400 via-violet-500 to-indigo-500",
    description:
      "Quiz App is a web application developed using JavaScript, HTML, and CSS that lets users select a student and a quiz, choose difficulty and category, and take interactive timed quizzes.",
    tech: ["JavaScript", "HTML", "CSS"],
    image: "/images/projects/quiz-app.jpg",
    github: "https://github.com/avinash746/Quiz-app",
    live: "https://quiz-app-xi-ruddy-48.vercel.app/",
  },
  {
    title: "Image-Enhancer",
    tag: "FRONTEND",
    category: "Frontend",
    gradient: "from-fuchsia-400 via-purple-500 to-indigo-500",
    description:
      "IMAGE Enhancer is an AI-powered tool for making photos clearer, sharper, and more vibrant, built with Next.js, React.js, and Tailwind CSS with a focus on fast, professional-quality processing.",
    tech: ["Next.js", "React.js", "Tailwind CSS", "JavaScript", "HTML", "CSS"],
    image: "/images/projects/image-enhancer.jpg",
    github: "https://github.com/avinash746/Image-Enhancer",
    live: "https://image-enhancer-orpin.vercel.app/",
  },
  {
    title: "Disney Plus-clone",
    tag: "FRONTEND",
    category: "Frontend",
    gradient: "from-blue-500 via-indigo-500 to-violet-600",
    description:
      "Developed a Disney Plus clone using HTML, CSS, and JavaScript, replicating the UI with responsive rows for Disney, Pixar, Marvel, Star Wars, and National Geographic content.",
    tech: ["JavaScript", "HTML", "CSS"],
    image: "/images/projects/disney-plus.jpg",
    github: "https://github.com/avinash746/disney-plus-clone-using-html-css-javascript",
    live: "",
  },
  {
    title: "Comments-Section",
    tag: "FRONTEND",
    category: "Frontend",
    gradient: "from-cyan-400 via-sky-500 to-blue-500",
    description:
      "Built a fully functional comments section using React.js, JavaScript, HTML, and CSS, allowing users to post, view, and manage comments.",
    tech: ["React.js", "JavaScript", "HTML", "CSS"],
    image: "/images/projects/comments-section.jpg",
    github: "https://github.com/avinash746/Comments-Section",
    live: "",
  },
  {
    title: "Pdf-Chatbot",
    tag: "AI / ML",
    category: "Python/ML",
    gradient: "from-neutral-400 via-slate-500 to-zinc-600",
    description:
      "Built a PDF chatbot using Python, Streamlit, and the OpenAI API to interactively answer user queries based on uploaded PDF documents.",
    tech: ["Python", "Streamlit", "OpenAI"],
    image: "/images/projects/pdf-chatbot.jpg",
    github: "https://github.com/avinash746/PDF-chatbot/tree/main",
    live: "",
  },
  {
    title: "Movie Recommendation System",
    tag: "MACHINE LEARNING",
    category: "Python/ML",
    gradient: "from-rose-400 via-red-500 to-orange-500",
    description:
      "A Python-based movie recommendation web app built with Streamlit and Jupyter Notebook, powered by the TMDB 5000 Movie Dataset. Users pick a genre and a movie to get tailored recommendations along with posters fetched via the TMDB API.",
    tech: ["Python", "Streamlit", "Jupyter Notebook", "TMDB API"],
    image: "/images/projects/movie-recommender.jpg",
    github: "https://github.com/avinash746/Movie-Recommender-System",
    live: "",
  },
  {
    title: "Calculator",
    tag: "PYTHON",
    category: "Python/ML",
    gradient: "from-amber-400 via-orange-500 to-red-500",
    description:
      "A calculator application built using Python and the Tkinter module, providing a simple, intuitive GUI for performing basic arithmetic operations.",
    tech: ["Python", "Tkinter"],
    image: "/images/projects/calculator.jpg",
    github: "https://github.com/avinash746/Calculator",
    live: "",
  },
];

// Each certificate card is fully clickable and opens `url` in a new tab —
// point it at the certificate image, PDF, or the verification page (e.g. Coursera/Udemy credential link).
export const certificates = [
  {
    title: "Software Engineering Job Simulation",
    issuer: "JPMorgan Chase · Forage",
    date: "2025",
    image: "/images/certificates/jpmorgan.jpg",
    url: "/images/certificates/jpmorgan.pdf",
  },
  {
    title: "Advanced Software Engineering Job Simulation",
    issuer: "Walmart USA · Forage",
    date: "2025",
    image: "/images/certificates/walmart.jpg",
    url: "/images/certificates/walmart.pdf",
  },
  {
    title: "Software Engineering Job Simulation",
    issuer: "Wells Fargo · Forage",
    date: "2025",
    image: "/images/certificates/wellsfargo.jpg",
    url: "/images/certificates/wellsfargo.pdf",
  },
  {
    title: "Software Engineering Job Simulation",
    issuer: "Electronic Arts · Forage",
    date: "2025",
    image: "/images/certificates/ea.jpg",
    url: "/images/certificates/ea.pdf",
  },
  {
    title: "Software Developer — IT Services",
    issuer: "IT Vedant · Skill India / NSDC",
    date: "2024",
    image: "/images/certificates/itvedant.jpg",
    url: "/images/certificates/itvedant.pdf",
  },
];

// Standout results and recognitions, shown in the Achievements section.
// Add a `url` to any entry (certificate image, badge/credential page, etc.) to make that card clickable.
export const achievements = [
  {
    icon: "award",
    title: "TCS NQT — IT Career Readiness Test",
    org: "Tata Consultancy Services",
    description:
      "Qualified with distinction — 90.83% in Programming, ranked among the top percentile of participants.",
    url: "https://drive.google.com/file/d/1A0_KmDNG9F4-u1sZqKFN2YI_jdbNekOs/view?usp=sharing",
  },
  {
    icon: "sparkles",
    title: "AWS Cloud Computing Badges",
    org: "Amazon Web Services",
    description:
      "Earned all required AWS certifications as the most junior team member, setting a benchmark for peers.",
    url: "https://drive.google.com/file/d/1-YsoF73FMJVJL_h-r6bdSh9ExFGvGd7_/view?usp=sharing",
  },
];

export const contactInfo = {
  location: "Patna, Bihar, India",
  email: "anish95380@gmail.com",
  phone: "+91-9334717448",
};
