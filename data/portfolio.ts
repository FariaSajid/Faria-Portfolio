// ============================================================================
// PORTFOLIO CONTENT FILE
// ============================================================================
// Ye is poori website ka "control panel" hai. Yahan text/data change karne se
// website automatically update ho jaati hai — CSS ya component files ko
// chhoone ki koi zaroorat nahi.
// ============================================================================

export const personalInfo = {
  name: "Faria Sajid",
  role: "Frontend Developer & IT Student",
  tagline: "I build interfaces with the same care I put into a crochet stitch, one deliberate loop at a time.",
  location: "Pakistan (Remote friendly)",
  email: "fariasajid2007@gmail.com",
  whatsappNumber: "923219526786", // country code ke saath, bina + ya spaces ke
  profileImage: "/profile-sticker.png",
  resumeUrl: "/resume.pdf", // apna resume PDF public/ folder mein daal kar yahan link update karo
  bio: [
    "I'm an Information Technology student with a deep interest in programming, problem-solving, and building things that actually work well, not just look good.",
    "My foundation is in C++ and Data Structures & Algorithms, and I've since expanded into modern web development: React, TypeScript, and Next.js. I care equally about clean logic under the hood and a polished experience on screen.",
    "When I'm not debugging something at 2am, I'm probably crocheting which turns out both hobbies reward patience and an eye for detail.",
  ],
  funFacts: [
    { icon: "Code2", label: "10+ projects built" },
    { icon: "GraduationCap", label: "5th semester, BS IT" },
    { icon: "Heart", label: "Crochet enthusiast" },
  ],
  // Ye poore site mein (Hero + Footer) ek jaisa dikhega. Naya platform add
  // karna ho to bas neeche ek naya entry daal do — components/SocialLinks.tsx
  // mein us `key` ke liye icon already mapped hai (github, linkedin, leetcode,
  // instagram, pinterest, tiktok, email).
  socials: {
    github: "https://github.com/FariaSajid",
    linkedin: "https://www.linkedin.com/in/faria-sajid",
    leetcode: "https://leetcode.com/u/Faria_Sajid",
    instagram: "https://instagram.com/faria_sajid786",
    pinterest: "https://pinterest.com/fariasajid786",
    tiktok: "https://tiktok.com/@fariasajid4",
  },
};

// icon names map to lucide-react icons — see components/icon-map.tsx
export const skillCategories = [
  {
    category: "Languages & CS Foundations",
    icon: "Terminal",
    skills: [
      { name: "C++", level: 90 },
      { name: "Python", level: 40 },
      { name: "Data Structures & Algorithms", level: 85 },
      { name: "Object-Oriented Programming", level: 88 },
    ],
  },
  {
    category: "Frontend",
    icon: "Code2",
    skills: [
      { name: "HTML & CSS", level: 92 },
      { name: "JavaScript", level: 80 },
      { name: "TypeScript", level: 70 },
      { name: "React", level: 78 },
      { name: "Next.js", level: 65 },
      { name: "Tailwind CSS", level: 80 },
    ],
  },
  {
    category: "Tools & Workflow",
    icon: "Wrench",
    skills: [
      { name: "Git & GitHub", level: 85 },
      { name: "VS Code", level: 90 },
      { name: "n8n (Automation)", level: 75 },
    ],
  },
];

export const softSkills = ["Communication", "Teamwork", "Problem Solving", "Time Management"];

// TODO: ye list data/portfolio.ts ke README-note ke mutabiq hai — kuch
// badges (Docker, Kubernetes, TensorFlow, PyTorch, OpenCV, wagera) generic
// GitHub-profile-readme templates mein default aate hain. Agar in mein se
// koi tumhare actual demonstrated skills nahi hain, is array se hata dena —
// bas jo line match kare wo delete kar do.
export const techStack: { name: string; badge: string }[] = [
  { name: "C++", badge: "https://img.shields.io/badge/c++-%2300599C.svg?style=for-the-badge&logo=c%2B%2B&logoColor=white" },
  { name: "C", badge: "https://img.shields.io/badge/c-%2300599C.svg?style=for-the-badge&logo=c&logoColor=white" },
  { name: "Python", badge: "https://img.shields.io/badge/python-3670A0?style=for-the-badge&logo=python&logoColor=ffdd54" },
  { name: "JavaScript", badge: "https://img.shields.io/badge/javascript-%23323330.svg?style=for-the-badge&logo=javascript&logoColor=%23F7DF1E" },
  { name: "TypeScript", badge: "https://img.shields.io/badge/typescript-%23007ACC.svg?style=for-the-badge&logo=typescript&logoColor=white" },
  { name: "HTML5", badge: "https://img.shields.io/badge/html5-%23E34F26.svg?style=for-the-badge&logo=html5&logoColor=white" },
  { name: "CSS3", badge: "https://img.shields.io/badge/css3-%231572B6.svg?style=for-the-badge&logo=css3&logoColor=white" },
  { name: "React", badge: "https://img.shields.io/badge/react-%2320232a.svg?style=for-the-badge&logo=react&logoColor=%2361DAFB" },
  { name: "React Router", badge: "https://img.shields.io/badge/React_Router-CA4245?style=for-the-badge&logo=react-router&logoColor=white" },
  { name: "React Hook Form", badge: "https://img.shields.io/badge/React%20Hook%20Form-%23EC5990.svg?style=for-the-badge&logo=reacthookform&logoColor=white" },
  { name: "React Native", badge: "https://img.shields.io/badge/react_native-%2320232a.svg?style=for-the-badge&logo=react&logoColor=%2361DAFB" },
  { name: "Next.js", badge: "https://img.shields.io/badge/Next-black?style=for-the-badge&logo=next.js&logoColor=white" },
  { name: "Node.js", badge: "https://img.shields.io/badge/node.js-6DA55F?style=for-the-badge&logo=node.js&logoColor=white" },
  { name: "Tailwind CSS", badge: "https://img.shields.io/badge/tailwindcss-%2338B2AC.svg?style=for-the-badge&logo=tailwind-css&logoColor=white" },
  { name: "Bootstrap", badge: "https://img.shields.io/badge/bootstrap-%238511FA.svg?style=for-the-badge&logo=bootstrap&logoColor=white" },
  { name: "SASS", badge: "https://img.shields.io/badge/SASS-hotpink.svg?style=for-the-badge&logo=SASS&logoColor=white" },
  { name: "Styled Components", badge: "https://img.shields.io/badge/styled--components-DB7093?style=for-the-badge&logo=styled-components&logoColor=white" },
  { name: "Vite", badge: "https://img.shields.io/badge/vite-%23646CFF.svg?style=for-the-badge&logo=vite&logoColor=white" },
  { name: "Esbuild", badge: "https://img.shields.io/badge/esbuild-%23FFCF00.svg?style=for-the-badge&logo=esbuild&logoColor=black" },
  { name: "NPM", badge: "https://img.shields.io/badge/NPM-%23CB3837.svg?style=for-the-badge&logo=npm&logoColor=white" },
  { name: "Git", badge: "https://img.shields.io/badge/git-%23F05033.svg?style=for-the-badge&logo=git&logoColor=white" },
  { name: "GitHub", badge: "https://img.shields.io/badge/github-%23121011.svg?style=for-the-badge&logo=github&logoColor=white" },
  { name: "GitLab", badge: "https://img.shields.io/badge/gitlab-%23181717.svg?style=for-the-badge&logo=gitlab&logoColor=white" },
  { name: "ESLint", badge: "https://img.shields.io/badge/ESLint-4B3263?style=for-the-badge&logo=eslint&logoColor=white" },
  { name: "Vercel", badge: "https://img.shields.io/badge/vercel-%23000000.svg?style=for-the-badge&logo=vercel&logoColor=white" },
  { name: "Netlify", badge: "https://img.shields.io/badge/netlify-%23000000.svg?style=for-the-badge&logo=netlify&logoColor=%2300C7B7" },
  { name: "Google Cloud", badge: "https://img.shields.io/badge/GoogleCloud-%234285F4.svg?style=for-the-badge&logo=google-cloud&logoColor=white" },
  { name: "Docker", badge: "https://img.shields.io/badge/docker-%230db7ed.svg?style=for-the-badge&logo=docker&logoColor=white" },
  { name: "Kubernetes", badge: "https://img.shields.io/badge/kubernetes-%23326ce5.svg?style=for-the-badge&logo=kubernetes&logoColor=white" },
  { name: "NumPy", badge: "https://img.shields.io/badge/numpy-%23013243.svg?style=for-the-badge&logo=numpy&logoColor=white" },
  { name: "PyTorch", badge: "https://img.shields.io/badge/PyTorch-%23EE4C2C.svg?style=for-the-badge&logo=PyTorch&logoColor=white" },
  { name: "TensorFlow", badge: "https://img.shields.io/badge/TensorFlow-%23FF6F00.svg?style=for-the-badge&logo=TensorFlow&logoColor=white" },
  { name: "SciPy", badge: "https://img.shields.io/badge/SciPy-%230C55A5.svg?style=for-the-badge&logo=scipy&logoColor=white" },
  { name: "OpenCV", badge: "https://img.shields.io/badge/opencv-%23white.svg?style=for-the-badge&logo=opencv&logoColor=black" },
  { name: "Anaconda", badge: "https://img.shields.io/badge/Anaconda-%2344A833.svg?style=for-the-badge&logo=anaconda&logoColor=white" },
  { name: "AssemblyScript", badge: "https://img.shields.io/badge/assembly%20script-%23000000.svg?style=for-the-badge&logo=assemblyscript&logoColor=white" },
  { name: "Figma", badge: "https://img.shields.io/badge/figma-%23F24E1E.svg?style=for-the-badge&logo=figma&logoColor=white" },
  { name: "Canva", badge: "https://img.shields.io/badge/Canva-%2300C4CC.svg?style=for-the-badge&logo=Canva&logoColor=white" },
];

// ============================================================================
// PROJECTS
// ============================================================================
// category decide karti hai click karne pe kya khulta hai:
//   "cpp" → codeUrl khulta hai (GitHub file)
//   "web" → liveUrl khulta hai (agar na ho to codeUrl khul jaata hai)
//   "ai"  → videoUrl khulta hai (agar na ho to codeUrl khul jaata hai)
// ============================================================================

export const projectFilters = [
  { key: "all", label: "All", icon: "Sprout" },
  { key: "web", label: "Web Development", icon: "Globe" },
  { key: "cpp", label: "C++", icon: "Code2" },
  { key: "ai", label: "AI & Automation", icon: "Bot" },
] as const;

export type ProjectCategory = (typeof projectFilters)[number]["key"];

export interface Project {
  title: string;
  description: string;
  image: string; // path inside /public
  category: Exclude<ProjectCategory, "all">;
  tech: string[];
  liveUrl?: string;
  videoUrl?: string;
  codeUrl: string;
  featured?: boolean;
}

export const projects: Project[] = [
  // ---------------- WEB DEVELOPMENT (8) ----------------
  {
    title: "Previous Portfolio",
    description:
      "My earlier personal portfolio: built with vanilla HTML, CSS, and JavaScript before moving on to React and TypeScript.",
    image: "/projects/previous-portfolio.png",
    category: "web",
    tech: ["HTML", "CSS", "JavaScript"],
    liveUrl: "https://fariasajid.github.io/",
    codeUrl: "https://github.com/FariaSajid/fariasajid.github.io",
  },
  {
    title: "Auto Car Service Website",
    description:
      "A fully responsive service-center website for a Dubai-based auto shop, with instant call and WhatsApp booking built in.",
    image: "/projects/auto-car.png",
    category: "web",
    tech: ["HTML", "CSS", "JavaScript"],
    liveUrl: "https://fariasajid.github.io/autocarservicecenter.github.io/",
    codeUrl: "https://github.com/FariaSajid/autocarservicecenter.github.io",
    featured: true,
  },
  {
    title: "Shan Sweets & Bakers",
    description:
      "A rich, elegant website for Shan Sweets & Bakers, Google Maps embeded and WhatsApp deep links",
    image: "/projects/shan-sweets-bakers.jpg",
    category: "web",
    tech: ["React", "Typescript", "TailwindCSS", "Next.js"],
    liveUrl: "https://shan-sweets-bakers.vercel.app/",
    codeUrl: "https://github.com/FariaSajid/Shan-Sweets-Bakers",
  },
  {
    title: "Bijli Track",
    description:
      "A free, private electricity-usage tracker. See your estimated bill, and get warned before you cross into a costlier tariff slab.",
    image: "/projects/bijlitrack.jpg",
    category: "web",
    tech: ["React", "Typescript", "TailwindCSS", "Next.js"],
    liveUrl: "https://bijli-track.vercel.app/",
    codeUrl: "https://github.com/FariaSajid/bijli-track",
  },
  {
    title: "Happy Birthday Website",
    description: "An interactive birthday-celebration page with animations and a personalized message reveal.",
    image: "/projects/happybirthday.png",
    category: "web",
    tech: ["HTML", "CSS", "JavaScript"],
    liveUrl: "https://fariasajid.github.io/happybirthday.github.io/",
    codeUrl: "https://github.com/FariaSajid/happybirthday.github.io",
  },
  {
    title: "Smart Traffic Signal Simulation",
    description: "A browser-based simulation of an intelligent traffic-signal system that adapts timing to traffic flow.",
    image: "/projects/smarttrafficsignal.png",
    category: "web",
    tech: ["HTML", "CSS", "JavaScript"],
    liveUrl: "https://fariasajid.github.io/smarttrafficsignal.github.io/",
    codeUrl: "https://github.com/FariaSajid/smarttrafficsignal.github.io",
  },
  {
    title: "Dental Clinic Website",
    description: "A clean, appointment-focused website for a dental clinic, with service listings and contact information.",
    image: "/projects/dental-clinic.png",
    category: "web",
    tech: ["HTML", "CSS", "JavaScript"],
    liveUrl: "https://fariasajid.github.io/dental-clinic/",
    codeUrl: "https://github.com/FariaSajid/dental-clinic",
  },
  {
    title: "Birthday Wishes Website",
    description: "A festive, animated birthday-wishes page built to send someone a personalized surprise link.",
    image: "/projects/birthday.png",
    category: "web",
    tech: ["HTML", "CSS", "JavaScript"],
    liveUrl: "https://fariasajid.github.io/birthday.github.io/",
    codeUrl: "https://github.com/FariaSajid/birthday.github.io",
  },

  // ---------------- AI & AUTOMATION (1) ----------------
  {
    title: "AI Chatbot Assistant",
    description:
      "A personal AI assistant powered by the OpenAI API with WhatsApp integration, orchestrated through n8n automation workflows.",
    image: "/projects/ai-assistant.png",
    category: "ai",
    tech: ["n8n", "OpenAI API", "WhatsApp API"],
    // TODO: apni demo video ka link (YouTube/Loom/Drive) yahan daalo —
    // abhi ke liye clicking is card pe GitHub repo khulega (codeUrl).
    videoUrl: "",
    codeUrl: "https://github.com/FariaSajid/Personal-AI-Assistant",
    featured: true,
  },

  // ---------------- C++ (8) ----------------
  {
    title: "University Course Registration System",
    description:
      "A console-based registration system with automatic schedule-conflict detection using an interval-overlap algorithm, built with clean OOP design.",
    image: "/projects/course-registration.png",
    category: "cpp",
    tech: ["C++", "OOP", "File Handling"],
    codeUrl: "https://github.com/FariaSajid/Course-Registration-System",
    featured: true,
  },
  {
    title: "Online Quiz Application",
    description: "A quiz system with score calculation and dynamic question management, built with OOP principles.",
    image: "/projects/quiz-app.png",
    category: "cpp",
    tech: ["C++", "OOP"],
    codeUrl: "https://github.com/FariaSajid/CPP_Projects/blob/main/Quiz_Application.cpp",
  },
  {
    title: "Online Shopping System",
    description: "A console-based shopping platform handling product browsing, cart logic, and order management.",
    image: "/projects/shopping-system.png",
    category: "cpp",
    tech: ["C++"],
    codeUrl: "https://github.com/FariaSajid/CPP_Projects/blob/main/Online_Shopping_System.cpp",
  },
  {
    title: "Resume Builder",
    description: "A resume generator that formats structured user input into a clean, exportable resume using file handling.",
    image: "/projects/resume-builder.png",
    category: "cpp",
    tech: ["C++", "DSA", "File Handling"],
    codeUrl: "https://github.com/FariaSajid/CPP_Projects/blob/main/Resume_Builder.cpp",
  },
  {
    title: "Attendance Management System",
    description: "A system to record, update, and track attendance records with persistent file storage.",
    image: "/projects/attendance.png",
    category: "cpp",
    tech: ["C++", "OOP"],
    codeUrl: "https://github.com/FariaSajid/CPP_Projects/blob/main/Attendance.cpp",
  },
  {
    title: "Voting System",
    description: "A voting application that records ballots and tallies results with basic integrity checks.",
    image: "/projects/voting-system.png",
    category: "cpp",
    tech: ["C++", "OOP"],
    codeUrl: "https://github.com/FariaSajid/CPP_Projects/blob/main/Voting_System.cpp",
  },
  {
    title: "Memory Card Game",
    description: "A card-matching memory game built around array manipulation and game-state logic.",
    image: "/projects/memory-game.png",
    category: "cpp",
    tech: ["C++", "DSA"],
    codeUrl: "https://github.com/FariaSajid/CPP_Projects/blob/main/Memory_Card_Game.cpp",
  },
  {
    title: "Rock Paper Scissor Game",
    description: "Created a simple game with player turns and win condition logic.",
    image: "/projects/rock-paper-scissors.png",
    category: "cpp",
    tech: ["C++", "OOP", "DSA"],
    codeUrl: "https://github.com/FariaSajid/CPP_Projects/blob/main/Rock_Paper_Scissors.cpp",
  },
];
