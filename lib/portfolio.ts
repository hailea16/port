export type PortfolioProfile = {
  name: string;
  title: string;
  location: string;
  email: string;
  githubUrl?: string;
  linkedinUrl?: string;
  resumeUrl?: string;
  summary: string;
};

export type PortfolioProject = {
  title: string;
  description: string;
  tags: string[];
  repoUrl?: string;
  liveUrl?: string;
  featured?: boolean;
};

export type EducationItem = {
  school: string;
  program: string;
  start: string;
  end: string;
  highlights: string[];
};

export type ExperienceItem = {
  company: string;
  role: string;
  start: string;
  end: string;
  highlights: string[];
};

export const profile: PortfolioProfile = {
  name: "Hailemichael Adisu Wondie",
  title: "Software Engineering Graduate",
  location: "Addis Ababa, ET",
  email: "haileadisu16@gmail.com",
  githubUrl: "https://github.com/hailea16",
  linkedinUrl: "https://www.linkedin.com/in/hailemichael-adisu-487892395/",
  resumeUrl: "https://example.com/resume.pdf",
  summary:
    "I’m a software engineering graduate focused on building clean, fast web apps. I enjoy React, Node.js, and Postgres, and I care about good UX and maintainable code.",
};

export const skills: Record<string, string[]> = {
  Frontend: ["React","next.js", "TypeScript", "Tailwind CSS", "Accessibility"],
  Backend: ["Node.js","next.js", "Express", "REST APIs", "Auth basics"],
  Database: ["Postgres", "SQL design", "Indexes","mongodb", "mysql", "Migrations"],
  Tools: ["Git","github", "Docker", "Linux basics", "CI/CD basics"],
};

export const projects: PortfolioProject[] = [
  {
    title: "Graduate Portfolio",
    description:
      "A responsive portfolio with multiple pages, clean UI, and sections for projects, education, and contact.",
    tags: ["Next.js", "React", "Tailwind"],
    repoUrl: "https://github.com/your-handle/portfolio",
    featured: true,
  },
  {
    title: "Task Tracker (CRUD)",
    description:
      "A CRUD app with filters, validation, and a relational schema designed for growth.",
    tags: ["React", "Node.js", "Postgres"],
  },
  {
    title: "E-commerce Platform",
    description:
      "A full-stack e-commerce solution with product management, shopping cart, and payment integration.",
    tags: ["React", "Node.js","Express", "mongodb"],
  },
  {
    title: "API Starter",
    description:
      "An Express API template with structured routes, validation, and production-ready defaults.",
    tags: ["Express", "REST APIs", "Postgres"],
  },
];

export const education: EducationItem[] = [
  {
    school: "Debre Berhan University",
    program: "BSc in Software Engineering",
    start: "2019",
    end: "2024",
    highlights: [
      "Relevant coursework: Data Structures, Databases, Web Development, OS",
      "Capstone: built a full-stack application with a small team",
      "Graduation project: API + UI with focus on UX and performance",
    ],
  },
];

export const experience: ExperienceItem[] = [
  {
    company: "Internship / Freelance",
    role: "Software Developer",
    start: "2024",
    end: "2025",
    highlights: [
      "Built UI components and integrated APIs",
      "Improved query performance with indexing and better SQL",
      "Worked with Git, issues, and code reviews",
    ],
  },
];
