export const profile = {
  name: "Jaseem Quraishi",
  role: "Full Stack Software Engineer",
  location: "Delhi, India",
  relocation: "Open to relocate",
  email: "jaseem1quraishi@gmail.com",
  currentRole: "Frontend Developer",
  currentCompany: "FloorWalk Consultants Pvt. Ltd.",
  experience: "1+ year of professional experience",
  preferredRoles: [
    "Full Stack Software Engineer",
    "Full Stack Developer",
    "Product Engineer",
    "Software Engineer (React / Next.js / Python)",
  ],
  preferredLocations: ["India", "Remote"],
  availability: "Open to opportunities",
  github: "github.com/Zasim1074",
  githubUrl: "https://github.com/Zasim1074",
  linkedin: "linkedin.com/in/jaseem-quraishi",
  linkedinUrl: "https://www.linkedin.com/in/jaseem-quraishi",
  portfolioUrl: "https://jaseem-codes.vercel.app/",
  profileImageUrl: "/jaseem-video-portrait-retouched.png",
  resumeUrl: "https://github.com/Zasim1074/Zasim1074/raw/refs/heads/main/Jaseem_Quraishi_Full_Stack_Engineer.pdf",
};

export const about = {
  paragraphs: [
    "I'm a full stack software engineer with over a year of professional experience as a Frontend Developer at FloorWalk Consultants. I work on production business applications, from user interfaces and real-time dashboards to backend APIs.",
    "I enjoy turning operational problems into useful software. Outside my day-to-day work, I build projects that explore full-stack development, testing, and AI reliability.",
  ],
};

export const skills = [
  {
    group: "Frontend",
    color: "blue",
    focus: "Interfaces, state architecture & responsive systems",
    items: [ "React.js", "Next.js", "TypeScript", "JavaScript", "Redux", "TanStack Query", "Tailwind CSS", "shadcn/ui", "HTML", "CSS"]
  },
  {
    group: "Backend",
    color: "cyan",
    focus: "REST services, auth flows & real-time pipelines",
    items: [ "Python", "FastAPI", "SQLAlchemy", "Pydantic", "REST APIs", "JWT Authentication", "WebSockets"]
  },
  {
    group: "Database",
    color: "purple",
    focus: "Relational modeling, querying & schema migrations",
    items: [ "PostgreSQL", "SQLite", "Relational Database Design", "Alembic", "Database Migrations"]
  },
  {
    group: "Testing",
    color: "green",
    focus: "Automated frontend, backend & API verification",
    items: [ "Pytest", "React Testing Library", "API Testing", "Postman" ]
  },
  {
    group: "Tools & Deployment",
    color: "orange",
    focus: "Version control, containers & production delivery",
    items: [ "Git", "GitHub", "Docker", "Vercel", "Railway", "cPanel", "WHM" ]
  }
];

export const featuredStack = [ "React", "Next.js", "TypeScript", "Python", "FastAPI", "PostgreSQL"];

export const experience = [{
  role: "Frontend Developer", company: "FloorWalk Consultants Pvt. Ltd.", period: "August 2025 – Present", location: "Indore, India",
  points: [
    { title: "Automated audit support system", detail: "Designed to let auditors raise support requests from their portal, route them to the responsible manager or support team, and track conversations, status updates and resolutions in one place." },
    { title: "AI-assisted audit reporting", detail: "Implemented backend APIs for a weekly workflow that batches approved reports through the Claude API, stores structured insights, and makes them available in the client portal. Request batching contributed to approximately 25% lower server costs." },
    { title: "Performance and application reliability", detail: "Reduced production build size from approximately 70 MB to 13 MB through dependency cleanup, asset optimization, and lazy loading. In manual testing, page loads improved from roughly 6–8 seconds to 3–4 seconds. Built reusable API handling with caching, retries, and centralized errors." },
  ],
}];

export const engineeringHighlights = [
  { value: "~81%", label: "Smaller production build", detail: "Reduced build size from 70 MB to 13 MB through dependency and asset optimization." },
  { value: "~30%", label: "Fewer duplicate API calls", detail: "Built a shared API layer with caching, retries and centralized error handling." },
  { value: "~25%", label: "Lower server costs", detail: "Contributed to cost savings by batching LLM report-analysis requests." },
  { value: "~3h → 30m", label: "Faster deployments", detail: "Integrated automated deployment for eight frontend portals and two mobile apps." },
  { value: "~10–15", label: "Daily CRM users", detail: "Built role-based CRM interfaces for internal sales and property workflows." },
  { value: "2 · 4 · 2 · 1", label: "Web, mobile and CRM delivery", detail: "Worked on 2 static websites, 4 dynamic portals and 2 mobile apps; built 1 CRM web application." },
];

export const projects = [
  { title: "TrackHire", type: "Full stack project", icon: "briefcase", featured: true,
    summary: "A hiring platform that helps candidates find and track applications while recruiters manage jobs, applicants, and interviews.",
    image: "/projects/trackhire-jobs.png",
    stack: ["React", "FastAPI", "Python", "PostgreSQL", "SQLAlchemy", "Alembic", "Pydantic", "JWT", "Pytest", "React Testing Library"],
    highlights: ["Separate candidate and recruiter workflows, with role-based access and JWT authentication.", "FastAPI and PostgreSQL backend with database migrations and private resume access.", "Automated frontend and backend tests cover application workflows."],
    liveUrl: "https://track-hire-jq.vercel.app/", repoUrl: "https://github.com/Zasim1074/track-hire" },
  { title: "LLM Reliability Lab", type: "Engineering evaluation MVP", icon: "sparkles", featured: true,
    summary: "A local-first workspace for investigating LLM reliability, from cache behavior and evaluation to bias signals and prompt-injection tests.",
    image: "/projects/llm-lab.png",
    stack: ["Python", "FastAPI", "Next.js", "TypeScript", "SQLite", "PostgreSQL", "SQLAlchemy", "Alembic", "Pytest", "Vitest"],
    highlights: [
      "Benchmarks cache behavior with TTL and invalidation controls.",
      "Compares provider-based evaluation with clearly labeled demo scoring; demo scores are not production evaluations.",
      "Tests RAG prompt-injection patterns and reports false positives/negatives; pattern-based checks are not security guarantees.",
      "Stores experiment history and reports for benchmark, evaluation, bias, and security runs.",
    ],
    liveUrl: "", repoUrl: "https://github.com/Zasim1074/llm-reliability-lab" },
  { title: "Hotel Sanwariya", type: "Freelance client project", icon: "sparkles", featured: false,
    summary: "A freelance hotel website that helps guests explore rooms and send booking inquiries through WhatsApp.",
    image: "/projects/hotel.png",
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    highlights: ["Responsive Next.js interface with mobile-friendly layouts.", "Room information and booking inquiries through WhatsApp.", "Production deployment at sanwariyahotel.com."],
    liveUrl: "https://sanwariyahotel.com/", repoUrl: "https://github.com/Zasim1074/hotel_sanwariya" },
];

export const capabilities = [
  {
    title: "Frontend Engineering",
    description:
      "Building production interfaces with React, Next.js, TypeScript, reusable components, state management, and performance optimization.",
  },
  {
    title: "Backend Development",
    description:
      "Developing REST APIs with Python, FastAPI, SQLAlchemy, Pydantic, authentication, and relational databases.",
  },
  {
    title: "AI Integration",
    description:
      "Integrating LLM APIs into production workflows with scheduled processing, structured outputs, and database-backed reporting.",
  },
  {
    title: "Engineering Quality",
    description:
      "Writing automated tests, managing database migrations, handling errors, and maintaining reliable application workflows.",
  },
];

export const education = [
  {
    degree: "B.Sc. Information Technology",
    school: "Guru Nanak Dev University",
    location: "Amritsar, India",
    period: "Sep 2022 – Jul 2025",
  },
];

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  // { label: "Capabilities", href: "#capabilities" },
  { label: "Projects", href: "#projects" },
  { label: "Expertise", href: "#skills" },
  { label: "Contact", href: "#contact" },
];
