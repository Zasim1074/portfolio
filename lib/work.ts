export const work = [
  {
    title: "TrackHire", category: "FULL-STACK PRODUCT", number: "01",
    description: "A job search and recruiting platform connecting candidate applications with recruiter workflows.",
    details: "Role-based access, private resume handling, interviews and application tracking, backed by a FastAPI and PostgreSQL API.",
    stack: ["React", "FastAPI", "PostgreSQL", "JWT"],
    repo: "https://github.com/Zasim1074/track-hire", live: "https://track-hire-jq.vercel.app/", image: "/projects/trackhire-jobs.png",
  },
  {
    title: "Build IT", category: "DIGITAL STUDIO", number: "02",
    description: "A two-founder technology studio creating websites, digital products and software for businesses.",
    details: "Explore our approach, services and selected work, or get in touch to discuss what you want to build.",
    stack: ["Next.js", "TypeScript", "Three.js", "Motion"],
    repo: "https://github.com/Zasim1074/buildIT", live: "https://build-it-ruddy-eight.vercel.app/", image: "/projects/buildit.png",
  },
  {
    title: "Blue Ribbon Bakery", category: "STOREFRONT / DEMO", number: "03",
    description: "A responsive bakery storefront showcasing cakes, collections and custom cake enquiries.",
    details: "A visual catalogue and mobile-friendly shopping experience for exploring bakery products and custom orders.",
    stack: ["Next.js", "React", "JavaScript"],
    repo: "https://github.com/Zasim1074/blue-ribbon-bakery", live: "https://blue-ribbon-bakery.vercel.app/", image: "/projects/blue-ribbon.png",
  },
  {
    title: "Hotel Sanwariya", category: "CLIENT WEBSITE", number: "04",
    description: "A responsive hotel website that helps guests explore rooms and contact the property.",
    details: "Room information, photographs, guest reviews and direct phone and WhatsApp enquiry paths.",
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    repo: "https://github.com/Zasim1074/hotel_sanwariya", live: "https://sanwariyahotel.com/", image: "/projects/hotel.png",
  },
  {
    title: "StockBridge", category: "BUSINESS APPLICATION / MVP", number: "05",
    description: "A shared workspace for distribution teams to follow orders, inventory, deliveries and payments.",
    details: "Connects sales, warehouse, delivery and finance workflows with stock visibility, role-based actions and approvals. An evolving MVP.",
    stack: ["React", "FastAPI", "PostgreSQL", "Supabase"],
    repo: "https://github.com/Zasim1074/stockbridge", live: "", image: "/projects/stockbridge-dashboard-art.png",
  },
  {
    title: "LLM Reliability Lab", category: "AI ENGINEERING / MVP", number: "06",
    description: "A local-first workspace for investigating how LLM applications behave, perform, and respond to adversarial inputs.",
    details: "Semantic-cache benchmarks, model evaluation, bias diagnostics and a pattern-based prompt-injection test harness. Demo scores are clearly labeled.",
    stack: ["Next.js", "FastAPI", "Python", "PostgreSQL"],
    repo: "https://github.com/Zasim1074/llm-reliability-lab", live: "", image: "/projects/llm-lab.png",
  },
  {
    title: "ServicePulse", category: "DATA / DASHBOARD", number: "07",
    description: "An operations dashboard for exploring service demand, reliability and spend across a 30-day dataset.",
    details: "Includes service and date filters, explicit data-quality handling, and a transparent heuristic for surfacing error-rate regressions.",
    stack: ["Next.js", "JavaScript", "Data visualization"],
    repo: "https://github.com/Zasim1074/safeai-ops-dashboard", live: "", image: "/projects/servicepulse.png",
  },
];

export const featuredWork = work.filter(
  (project) => project.title !== "ServicePulse" && project.title !== "Hotel Sanwariya",
);
