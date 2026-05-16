export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Education", href: "#education" },
];

export const projects = [
  {
    title: "BiteReels",
    desc: "Video-based food discovery platform with infinite scrolling, JWT auth, and ImageKit CDN integration.",
    stack: ["React.js", "Node.js", "MongoDB", "JWT", "ImageKit"],
    iconName: "Layers" as const,
    github: "https://github.com",
  },
  {
    title: "CloudVault",
    desc: "Secure file storage service with authenticated uploads, Cloudinary optimization, and protected routes.",
    stack: ["Node.js", "Express.js", "MongoDB", "JWT", "Cloudinary"],
    iconName: "Cloud" as const,
    github: "https://github.com",
  },
  {
    title: "CodeSage",
    desc: "AI-powered code review platform using Google Gemini API with syntax highlighting and markdown responses.",
    stack: ["React.js", "Node.js", "Express.js", "Gemini API"],
    iconName: "Code2" as const,
    github: "https://github.com",
  },
];

export const skills = {
  Frontend: ["HTML", "CSS", "JavaScript", "TypeScript", "React.js", "Next.js", "Tailwind CSS"],
  Backend: ["Node.js", "Express.js", "REST APIs"],
  Database: ["MongoDB", "Cloudinary", "ImageKit"],
  Auth: ["JWT", "Sessions", "Clerk"],
  Tools: ["Git", "GitHub", "VS Code", "Postman"],
};

export const experience = [
  "Built and shipped full-stack features using React.js, Node.js, Express.js, and MongoDB in a startup environment",
  "Developed responsive, mobile-first interfaces with Tailwind CSS for real-world users",
  "Implemented authentication, API integrations, and async data handling for smoother user workflows",
  "Improved code maintainability using reusable components, modular logic, and clean architecture practices",
  "Worked closely with founders and senior developers using Agile practices, Git, and code reviews",
];

export const education = [
  {
    degree: "Bachelor of Technology (B.Tech)",
    field: "Electronics and Communication Engineering",
    school: "Rajiv Gandhi Prodyogiki Vishwavidyalaya, Bhopal",
    period: "May 2021 – Aug 2024",
  },
  {
    degree: "Diploma in Engineering",
    field: "",
    school: "Maulana Azad National Urdu University (MANUU), Hyderabad",
    period: "July 2017 – June 2020",
  },
];