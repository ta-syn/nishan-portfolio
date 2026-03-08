export const PERSONAL = {
  name: "Nishan",
  fullName: process.env.NEXT_PUBLIC_YOUR_FULL_NAME,
  shortName: "NS",
  title: "Next.js & React Developer",
  subtitle: "I build fast, beautiful websites that clients love",
  location: "Dhaka, Bangladesh",
  locationFlag: "🇧🇩",
  email: process.env.NEXT_PUBLIC_EMAIL,
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER,
  fiverrUrl: process.env.NEXT_PUBLIC_FIVERR_URL,
  githubUrl: process.env.NEXT_PUBLIC_GITHUB_URL,
  linkedinUrl: process.env.NEXT_PUBLIC_LINKEDIN_URL,
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL,
  bio1: "I'm Nishan, a passionate frontend developer from Dhaka, Bangladesh. I specialize in building exceptional digital experiences using Next.js, React, and Tailwind CSS. Every pixel matters to me.",
  bio2: "Available for freelance worldwide on Fiverr. Whether it's a landing page, web app, or dashboard — I deliver clean code, stunning design, and 5-star quality every time.",
  yearsExp: 2,
  projectsDone: 20,
  happyClients: 15,
  fiverrRating: 5.0,
};

export const EMAILJS = {
  serviceId: process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID,
  templateId: process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID,
  publicKey: process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY,
};

export const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Services", href: "#services" },
  { label: "Contact", href: "#contact" },
];

export const ROLES = [
  "Next.js Developer",
  "React Developer",
  "Frontend Engineer",
  "Fiverr Top Seller",
  "UI Craftsman",
];

export const PROJECTS = [
  {
    title: "NexStore — E-Commerce Platform",
    desc: "Full-featured storefront with cart, product filters, and seamless checkout experience",
    tags: ["Next.js", "Tailwind", "JavaScript"],
    image: "/images/p1.png",
    live: "#",
    github: "#",
    featured: true,
  },
  {
    title: "Analytix — SaaS Dashboard",
    desc: "Dark analytics dashboard with real-time charts, user metrics, and data visualization",
    tags: ["React", "Tailwind", "Recharts"],
    image: "/images/p2.png",
    live: "#",
    github: "#",
    featured: false,
  },
  {
    title: "FinTrack — Budget Manager",
    desc: "Personal finance tracker with expense categories, income tracking, and monthly reports",
    tags: ["React", "Tailwind", "JavaScript"],
    image: "/images/p3.png",
    live: "#",
    github: "#",
    featured: false,
  },
  {
    title: "Savoria — Restaurant Website",
    desc: "Modern restaurant site with menu showcase, table reservations, and animated hero sections",
    tags: ["Next.js", "Tailwind", "JavaScript"],
    image: "/images/p4.png",
    live: "#",
    github: "#",
    featured: false,
  },
  {
    title: "DevFolio — Portfolio Template",
    desc: "Clean developer portfolio with dark mode, smooth scroll animations, and working contact form",
    tags: ["Next.js", "Tailwind", "JavaScript"],
    image: "/images/p5.png",
    live: "#",
    github: "#",
    featured: false,
  },
  {
    title: "Aura — Creative Agency Site",
    desc: "Bold agency website with animated sections, team showcase, and service presentation",
    tags: ["React", "Tailwind", "JavaScript"],
    image: "/images/p6.png",
    live: "#",
    github: "#",
    featured: false,
  },
];

export const SERVICES = [
  {
    icon: "FiMonitor",
    title: "Landing Page",
    shortDesc: "Stunning, fast-loading pages",
    fullDesc: "Pixel-perfect landing pages using Next.js and Tailwind. Mobile-first, SEO-ready, deployed on Vercel.",
    features: ["Fully responsive", "SEO optimized", "Fast loading", "Contact form"],
    price: "$30",
    delivery: "3",
    color: "#00FFCC",
  },
  {
    icon: "FiCode",
    title: "React Components",
    shortDesc: "Custom reusable UI components",
    fullDesc: "Clean, reusable React components with Framer Motion animations and Tailwind styling.",
    features: ["Reusable code", "Animated", "Well commented", "Props documented"],
    price: "$20",
    delivery: "2",
    color: "#61DAFB",
  },
  {
    icon: "FiZap",
    title: "Full Next.js Website",
    shortDesc: "Complete multi-page web app",
    fullDesc: "Full Next.js sites with routing, API integration, SEO metadata, and Vercel deployment.",
    features: ["Multi-page routing", "SEO & OG tags", "Vercel deploy", "Performance optimized"],
    price: "$80",
    delivery: "7",
    color: "#7B61FF",
  },
  {
    icon: "FiTool",
    title: "Bug Fix & Optimization",
    shortDesc: "Fast React/Next.js bug fixes",
    fullDesc: "Quick diagnosis and fixing of React or Next.js bugs — broken layouts, API errors, performance issues.",
    features: ["Fast turnaround", "Root cause fix", "Performance audit", "Code review"],
    price: "$15",
    delivery: "1",
    color: "#1DBF73",
  },
];

export const SKILLS_DATA = {
  skillBars: [
    { name: "Next.js", value: 95, color: "#00FFCC" },
    { name: "React.js", value: 92, color: "#61DAFB" },
    { name: "Tailwind CSS", value: 96, color: "#38BDF8" },
    { name: "JavaScript", value: 88, color: "#F7DF1E" },
    { name: "Responsive Design", value: 97, color: "#00FFCC" },
    { name: "Git & GitHub", value: 85, color: "#F05032" },
  ],
  techCards: [
    { name: "Next.js", iconName: "SiNextdotjs", color: "#00FFCC" },
    { name: "React", iconName: "SiReact", color: "#61DAFB" },
    { name: "JavaScript", iconName: "SiJavascript", color: "#F7DF1E" },
    { name: "Tailwind CSS", iconName: "SiTailwindcss", color: "#38BDF8" },
    { name: "HTML5", iconName: "SiHtml5", color: "#E34F26" },
    { name: "CSS3", iconName: "SiCss", color: "#1572B6" },
    { name: "Git", iconName: "SiGit", color: "#F05032" },
    { name: "GitHub", iconName: "SiGithub", color: "#FFFFFF" },
    { name: "Vercel", iconName: "SiVercel", color: "#FFFFFF" },
    { name: "Figma", iconName: "SiFigma", color: "#F24E1E" },
    { name: "VS Code", iconName: "SiVscodium", color: "#007ACC" },
    { name: "npm", iconName: "SiNpm", color: "#CB3837" },
  ],
};

export const TESTIMONIALS = [
  {
    name: "James Carter",
    country: "United States",
    flag: "🇺🇸",
    avatar: "JC",
    avatarColor: "#7B61FF",
    rating: 5,
    text: "Nishan is an outstanding developer. He built my Next.js website perfectly, delivered ahead of schedule, and even added animations I never asked for. Truly 5-star work!",
  },
  {
    name: "Emily Rhodes",
    country: "United Kingdom",
    flag: "🇬🇧",
    avatar: "ER",
    avatarColor: "#00FFCC",
    rating: 5,
    text: "Incredible frontend skills! My SaaS dashboard looks absolutely stunning. Nishan understood my vision instantly and delivered something even better than I imagined.",
  },
  {
    name: "Khalid Al-Rashid",
    country: "UAE",
    flag: "🇦🇪",
    avatar: "KR",
    avatarColor: "#1DBF73",
    rating: 5,
    text: "Best freelancer I've hired on Fiverr. Nishan built my restaurant website in 2 days — clean code, beautiful design, perfect mobile experience. Highly recommend!",
  },
];

export const STATS = [
  { label: "Projects", value: 20, suffix: "+", icon: "FiBriefcase", color: "#00FFCC" },
  { label: "Clients", value: 15, suffix: "+", icon: "FiSmile", color: "#7B61FF" },
  { label: "Rating", value: 5.0, suffix: "", icon: "FiStar", color: "#F7DF1E" },
  { label: "Experience", value: 2, suffix: "+", icon: "FiCalendar", color: "#1DBF73" },
];
