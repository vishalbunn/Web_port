import { Activity, Network, Layers } from 'lucide-react';

export interface Project {
  id: string;
  title: string;
  description: string;
  capabilities: string[];
  metrics: { label: string; value: string }[];
  stack: string[];
  architecture: string;
  icon: React.ReactNode;
  links: {
    github?: string;
    live?: string;
    caseStudy?: string;
  };
  deployed?: boolean;
  screenshot?: string;
}

export const projectsData: Project[] = [
  {
    id: "ticket-routing",
    title: "Multi-Agent AI Ticket Routing with RAG",
    description: "Four-agent pipeline (Retrieval, Triage, Validation, Review) coordinated by an orchestrator that turns raw support tickets into validated JSON decisions: category, priority, team, sentiment, and confidence. Built at Calfus Inc.",
    capabilities: [
      "RAG with OpenAI embeddings and cosine-similarity retrieval over past tickets",
      "Self-repairing JSON validation and retry with exponential backoff",
      "Graceful degradation on LLM outages and rule-based human escalation",
      "Admin console with Kanban lifecycle and load-balanced assignment across 15 departments"
    ],
    metrics: [
      { label: "Agents", value: "4" },
      { label: "Departments", value: "15" },
      { label: "Pytest Tests", value: "21" }
    ],
    stack: ["Python", "FastAPI", "OpenAI", "Pydantic", "SQLAlchemy", "SQLite", "NumPy", "Pytest"],
    architecture: "Raw Ticket -> Orchestrator -> Retrieval (RAG) -> Triage -> Validation -> Review -> Validated JSON Decision",
    icon: <Network size={24} strokeWidth={1.5} />,
    links: {
      caseStudy: "/projects/ticket-routing"
    },
    deployed: false
  },
  {
    id: "onelink",
    title: "OneLink - Enterprise Integration Platform",
    description: "Canonical REST APIs standardizing data exchange across enterprise systems, connected to downstream apps through Boomi workflows. Built at Calfus Inc. (Jul 2026 - Present).",
    capabilities: [
      "Canonical REST APIs with FastAPI and Pydantic",
      "Boomi (Dell Boomi) integration workflows to downstream enterprise apps",
      "Swagger/OpenAPI contracts documented and validated",
      "Load and performance testing with Apache JMeter before release"
    ],
    metrics: [
      { label: "API Style", value: "Canonical" },
      { label: "Integration", value: "Boomi" },
      { label: "Load Tested", value: "JMeter" }
    ],
    stack: ["Python", "FastAPI", "Pydantic", "Boomi", "Apache JMeter", "Swagger/OpenAPI"],
    architecture: "Enterprise Systems -> Canonical REST API (FastAPI) -> Boomi Workflows -> Downstream Apps | JMeter Load Validation",
    icon: <Layers size={24} strokeWidth={1.5} />,
    links: {
      caseStudy: "/projects/onelink"
    },
    deployed: false
  },
  {
    id: "health-ai",
    title: "Explainable ML for Athlete Health-Risk Classification",
    description: "End-to-end multi-class health-risk classification pipeline for athletes, benchmarking CatBoost, XGBoost, and LightGBM, with conformal prediction for uncertainty-aware outputs and SHAP for explanations.",
    capabilities: [
      "Synthetic physiological dataset (3000+ profiles)",
      "Multi-class risk prediction",
      "Biomarker-driven modeling",
      "Conformal prediction flags uncertain cases for expert review",
      "SHAP global and per-athlete explanations"
    ],
    metrics: [
      { label: "CV accuracy", value: "94.84%" },
      { label: "Conformal coverage", value: "95.78%" },
      { label: "AUC-ROC", value: "0.987" }
    ],
    stack: ["Python", "CatBoost", "XGBoost", "LightGBM", "SHAP", "Conformal Prediction", "Scikit-learn", "Pandas"],
    architecture: "Biomarker Data -> Preprocessing -> CatBoost Classifier -> Conformal Prediction Sets -> SHAP Explanations -> Risk Level",
    icon: <Activity size={24} strokeWidth={1.5} />,
    links: {
      github: "https://github.com/vishalbunn",
      live: "https://enhanced-athlete-risk-predictor.onrender.com/",
      caseStudy: "/projects/health-ai"
    },
    deployed: true,
    screenshot: "/screens/athlete.jpg"
  },
  {
    id: "aiori-diag",
    title: "AIORI Network Diagnostic Intelligence",
    description: "Distributed network monitoring platform that analyzes RTT latency, DNS resolution, and endpoint health using anchor-based diagnostics and asynchronous task processing.",
    capabilities: [
      "Real-time RTT latency monitoring",
      "Distributed anchor-based ping testing",
      "DNS resolution diagnostics",
      "External API monitoring",
      "Background task orchestration"
    ],
    metrics: [
      { label: "Latency Monitoring", value: "Real-time" },
      { label: "Distributed Anchors", value: "Verified" },
      { label: "Async Processing", value: "Scalable" }
    ],
    stack: ["Django", "Django REST Framework", "Celery", "Redis", "Python", "Networking"],
    architecture: "Django API -> Celery Queue -> Redis Broker -> Background Workers -> Anchor Network Tests -> RTT Analytics",
    icon: <Network size={24} strokeWidth={1.5} />,
    links: {
      github: "https://github.com/vishalbunn/Rtt_ping",
      caseStudy: "/projects/aiori-diag"
    },
    deployed: false
  },
  {
    id: "aegis-ai",
    title: "Aegis Multi-Agent Decision Intelligence",
    description: "Advanced multi-agent AI system that performs structured decision analysis using debate, bias detection, and consensus-driven reasoning.",
    capabilities: [
      "Multi-agent debate system (Pro vs Con reasoning)",
      "Bias detection and cognitive analysis",
      "Consensus-based decision synthesis",
      "Real-time web search integration",
      "Structured scoring across 5 decision dimensions",
      "Dynamic agent orchestration based on query complexity"
    ],
    metrics: [
      { label: "Agents", value: "9+" },
      { label: "Reasoning Depth", value: "Multi-round" },
      { label: "Decision Output", value: "Structured" }
    ],
    stack: ["FastAPI", "Python", "Groq LLaMA 3.1", "Multi-Agent Systems", "Async APIs"],
    architecture: "User Query -> Orchestrator -> Multi-Agent Debate -> Bias & Critic -> Consensus -> Final Decision + Scoring",
    icon: <Layers size={24} strokeWidth={1.5} />,
    links: {
      github: "https://github.com/vishalbunn/Aegis-AI-",
      live: "https://aegis-ai-gamma-silk.vercel.app/"
    },
    deployed: false,
    screenshot: "/screens/aegis.jpg"
  }
];

export const statusFor = (id: string) =>
  id === 'onelink'
    ? { label: 'In dev', dot: 'bg-blue-500' }
    : id === 'ticket-routing' || id === 'health-ai'
      ? { label: 'Built', dot: 'bg-[#22c55e]' }
      : { label: 'Live', dot: 'bg-[#22c55e]' };

export const originFor = (id: string) =>
  id === 'ticket-routing' || id === 'onelink' ? 'Calfus Inc.' : id === 'aiori-diag' ? 'IIFON' : id === 'health-ai' ? 'Research' : 'Personal';

export interface StackGroup { title: string; skills: string[] }

export const stackGroups: StackGroup[] = [
    { title: 'Languages & Data', skills: ['Python', 'Java', 'C', 'SQL', 'MongoDB', 'SQLite', 'SQLAlchemy', 'Pandas', 'NumPy'] },
    { title: 'AI & Machine Learning', skills: ['Multi-Agent Orchestration', 'RAG', 'Embeddings', 'LLM Workflows', 'Prompt Engineering', 'OpenAI', 'Scikit-learn', 'CatBoost', 'XGBoost', 'LightGBM', 'SHAP'] },
    { title: 'Backend & APIs', skills: ['FastAPI', 'Pydantic', 'asyncio', 'REST APIs', 'Swagger/OpenAPI', 'Boomi (Dell Boomi)'] },
    { title: 'Frontend', skills: ['React', 'TypeScript', 'JavaScript', 'Tailwind CSS', 'HTML5', 'CSS3'] },
    { title: 'DevOps & Tooling', skills: ['Docker', 'Linux', 'Git', 'GitHub Actions', 'VS Code', 'IntelliJ IDEA'] },
    { title: 'Testing', skills: ['Pytest', 'Apache JMeter', 'Postman', 'Unit Testing', 'Load Testing'] },
];

// 24 tiles = two full rows in the 12-column icon grid
export const stackHighlights = ['Python', 'Java', 'C', 'SQL', 'JavaScript', 'TypeScript', 'FastAPI', 'Pydantic', 'OpenAI', 'Scikit-learn', 'Pandas', 'NumPy', 'React', 'Tailwind CSS', 'HTML5', 'CSS3', 'MongoDB', 'SQLite', 'Docker', 'Linux', 'Git', 'GitHub Actions', 'Pytest', 'Postman'];
