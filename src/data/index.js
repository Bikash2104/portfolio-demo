export const stats = [
  { value: 2.5, suffix: "+", label: "Years Experience" },
  { value: 4,   suffix: "+", label: "Major Projects" },
  { value: 20,  suffix: "+", label: "Technologies" },
  { value: 3,   suffix: "",  label: "Domains" },
];

export const services = [
  { icon: "mdi:monitor-dashboard",  color: "#00d8ff", title: "Frontend Development",  desc: "Pixel-perfect, responsive UIs with React.js, TypeScript, MUI & Tailwind CSS — built for performance and scalability." },
  { icon: "mdi:state-machine",       color: "#8b5cf6", title: "State Management",      desc: "Scalable client-side state with Redux Toolkit, Context API, and async thunks for data-heavy dashboards." },
  { icon: "mdi:api",                 color: "#10b981", title: "API Integration",       desc: "Seamless REST API integration using Axios, including Razorpay payments, Google Maps, and third-party services." },
  { icon: "mdi:translate",           color: "#f59e0b", title: "i18n & Localization",   desc: "Multi-language support using i18next — localized AGGREKART across 6 Indian languages for a diverse user base." },
  { icon: "mdi:shield-account",      color: "#f43f5e", title: "Auth & RBAC",           desc: "JWT-based authentication, OTP login, and role-based access control with dynamic menus and route guards." },
  { icon: "mdi:responsive",          color: "#0ea5e9", title: "Responsive UI/UX",      desc: "Mobile-first designs with fluid layouts, smooth animations, and accessible components across all screen sizes." },
];

export const projects = [
  {
    title: "AGGREKART – B2B Construction Marketplace",
    url: "aggrekart.com",
    description: "B2B e-commerce platform with location-aware supplier discovery, real-time delivery tracking, and integrated payments.",
    highlights: [
      "Product discovery with category browsing, search & price/distance filters",
      "Shopping cart, wishlist & Razorpay checkout integration",
      "Google Maps & Places API for live location picking and delivery tracking",
      "OTP-based auth reducing login-related tickets by 14%",
      "Localized into 6 Indian languages with i18next",
      "PDF receipts via html2canvas & jsPDF",
    ],
    tech: ["React.js", "Redux Toolkit", "TypeScript", "Tailwind CSS", "MUI", "Razorpay", "Google Maps API", "i18next"],
    accent: "#00d8ff",
  },
  {
    title: "LocalSupplier – Healthcare & Pharma Distribution",
    url: "localsupplier.co.in",
    description: "Medicine distribution ecosystem with Supplier Dashboard, SuperAdmin Panel, and Retailer App — from manufacturer to retailer.",
    highlights: [
      "Cheque handling module (add, bounce, return, resubmit) with bank account linking",
      "Pickup location module with Google Maps & Places Autocomplete",
      "MIS report module with Excel export via ExcelJS",
      "Invoice management with CSV download & multi-role login",
      "SuperAdmin Panel revamp with live homepage & complaint management",
      "AbortController API optimization improving load speed by 20%",
    ],
    tech: ["React.js", "Redux", "TypeScript", "MUI", "Google Maps API", "ExcelJS", "Axios"],
    accent: "#8b5cf6",
  },
  {
    title: "HRM Dashboard Suite",
    url: "hrm.acintyotech.ai",
    description: "Admin Dashboard and Employee Self-Service Portal built from scratch and deployed across dev, QA, UAT, and production.",
    highlights: [
      "Role-based access control with dynamic sidebar across payroll & HR modules",
      "Multi-step onboarding flow with IFSC/account validation and Aadhaar upload",
      "Leave and offboarding workflows (apply, approve, reject, withdraw)",
      "Reporting Manager dashboard for team attendance, leave & approvals",
    ],
    tech: ["React.js", "Redux Toolkit", "TypeScript", "React Hook Form", "Yup", "MUI", "Axios"],
    accent: "#10b981",
  },
  {
    title: "Smart Task & Team Collaboration Platform",
    url: null,
    description: "Full-stack task and team collaboration app built during internship at Naresh i Technologies (Jul–Dec 2024).",
    highlights: [
      "Responsive UI with React.js, JavaScript, and Tailwind CSS",
      "RESTful APIs and schemas with Node.js, Express.js, and MongoDB",
      "JWT-based authentication with role-based authorization",
      "State management with Context API and React Hooks",
    ],
    tech: ["React.js", "Node.js", "Express.js", "MongoDB", "Tailwind CSS", "JWT", "Axios"],
    accent: "#f59e0b",
  },
];

export const skillGroups = [
  {
    label: "Languages & Frameworks",
    icon: "mdi:code-braces",
    accent: "#00d8ff",
    skills: [
      { icon: "skill-icons:javascript", label: "JavaScript" },
      { icon: "skill-icons:typescript", label: "TypeScript" },
      { icon: "vscode-icons:file-type-reactjs", label: "React.js" },
      { icon: "devicon:nextjs", label: "Next.js" },
      { icon: "logos:redux", label: "Redux Toolkit" },
      { icon: "devicon:jquery", label: "jQuery" },
    ],
  },
  {
    label: "UI & Styling",
    icon: "mdi:palette-outline",
    accent: "#8b5cf6",
    skills: [
      { icon: "devicon:materialui", label: "MUI" },
      { icon: "logos:tailwindcss-icon", label: "Tailwind" },
      { icon: "logos:sass", label: "Sass" },
      { icon: "devicon:bootstrap", label: "Bootstrap" },
      { icon: "logos:html-5", label: "HTML5" },
      { icon: "logos:css-3", label: "CSS3" },
    ],
  },
  {
    label: "Backend & Tools",
    icon: "mdi:server",
    accent: "#10b981",
    skills: [
      { icon: "devicon:nodejs-wordmark", label: "Node.js" },
      { icon: "skill-icons:expressjs-dark", label: "Express.js" },
      { icon: "logos:mongodb-icon", label: "MongoDB" },
      { icon: "logos:git-icon", label: "Git" },
      { icon: "devicon:postman", label: "Postman" },
      { icon: "mdi:github", label: "GitHub" },
    ],
  },
];

export const experience = [
  {
    role: "Frontend Developer",
    company: "Acintyo Tech Innovations Pvt. Ltd.",
    period: "Jan 2025 – Present",
    type: "work",
    points: [
      "Built 3 production apps: AGGREKART, LocalSupplier & HRM Suite",
      "Architected state with Redux Toolkit; integrated Razorpay & Google Maps APIs",
      "Localized AGGREKART into 6 Indian languages using i18next",
      "Improved API load speed by 20% using AbortController",
    ],
  },
  {
    role: "Full Stack Developer Intern",
    company: "Naresh i Technologies",
    period: "Jul 2024 – Dec 2024",
    type: "work",
    points: [
      "Developed Smart Task & Team Collaboration Platform",
      "Built RESTful APIs with Node.js, Express.js, and MongoDB",
      "Secured routes with JWT authentication and role-based access",
    ],
  },
  {
    role: "MCA – Master of Computer Applications",
    company: "Biju Patnaik University of Technology (BPUT), Odisha",
    period: "2022 – 2024",
    type: "edu",
    points: [],
  },
  {
    role: "B.Sc. – Bachelor of Science",
    company: "Utkal University, Odisha",
    period: "2019 – 2022",
    type: "edu",
    points: [],
  },
];
