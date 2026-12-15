import { motion } from 'framer-motion';
import { ArrowUpRight, Github, Activity, Network, Layers } from 'lucide-react';
import { Link } from 'react-router-dom';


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
      { label: "Models benchmarked", value: "3" },
      { label: "Uncertainty", value: "Conformal" },
      { label: "Explainability", value: "SHAP" }
    ],
    stack: ["Python", "CatBoost", "XGBoost", "LightGBM", "SHAP", "Conformal Prediction", "Scikit-learn", "Pandas"],
    architecture: "Biomarker Data -> Preprocessing -> CatBoost Classifier -> Conformal Prediction Sets -> SHAP Explanations -> Risk Level",
    icon: <Activity size={24} strokeWidth={1.5} />,
    links: {
      github: "https://github.com/vishalbunn",
      live: "https://enhanced-athlete-risk-predictor.onrender.com/",
      caseStudy: "/projects/health-ai"
    },
    deployed: true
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
    deployed: false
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

/** Cover: the project's architecture string rendered as a flow diagram. */
const FlowCover = ({ architecture, featured }: { architecture: string; featured?: boolean }) => {
  const nodes = architecture.split(/\s*(?:->|\|)\s*/).filter(Boolean);
  return (
    <div
      className={`relative border-b border-black/[0.07] bg-paper-2 overflow-hidden ${featured ? 'px-8 py-10' : 'px-5 py-6'}`}
      style={{ backgroundImage: 'radial-gradient(rgba(37,99,235,0.18) 1px, transparent 1px)', backgroundSize: '16px 16px' }}
    >
      <span className="absolute top-3 left-4 font-mono text-[9px] tracking-[0.2em] uppercase text-slate-500">System flow</span>
      <div className={`flex flex-wrap items-center ${featured ? 'gap-2 pt-3' : 'gap-1.5 pt-4'}`}>
        {nodes.map((n, i) => (
          <span
            key={i}
            className={`font-mono rounded-md border bg-white shadow-sm whitespace-nowrap ${featured ? 'text-[11px] px-3 py-2' : 'text-[10px] px-2 py-1.5'} ${
              i === 0 ? 'border-blue-600/40 text-blue-700' : i === nodes.length - 1 ? 'border-[#22c55e]/40 text-[#15803d]' : 'border-black/[0.12] text-slate-700'
            }`}
          >
            {i > 0 && <span className="text-blue-500/80 mr-1.5">→</span>}
            {n}
          </span>
        ))}
      </div>
    </div>
  );
};

export const ProjectCard = ({ project, featured, index = 0 }: { project: Project; featured?: boolean; index?: number }) => {
  const status = statusFor(project.id);
  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: (index % 2) * 0.05 }}
      className={`ai-panel p-0 overflow-hidden flex flex-col ${featured ? 'md:col-span-2' : ''}`}
    >
      <FlowCover architecture={project.architecture} featured={featured} />

      <div className={`flex flex-col flex-1 ${featured ? 'p-8' : 'p-6'}`}>
        <div className="flex items-start justify-between gap-3">
          <h3 className={`font-semibold text-black leading-snug ${featured ? 'text-2xl' : 'text-lg'}`}>{project.title}</h3>
          <span className="shrink-0 inline-flex items-center gap-1.5 font-mono text-[10px] tracking-widest uppercase px-2.5 py-1 rounded-full border border-black/[0.1] bg-white text-slate-700">
            <span className={`w-1.5 h-1.5 rounded-full ${status.dot}`}></span>{status.label}
          </span>
        </div>
        <p className="text-xs text-slate-500 mt-1 font-mono tracking-wide">{originFor(project.id)}</p>
        <p className={`text-slate-600 mt-3 leading-relaxed ${featured ? 'text-[15px]' : 'text-sm line-clamp-4'}`}>{project.description}</p>

        <div className="flex flex-wrap gap-1.5 mt-4">
          {project.stack.slice(0, featured ? 8 : 5).map((tech) => (
            <span key={tech} className="chip">{tech}</span>
          ))}
        </div>

        <div className="flex items-center gap-5 mt-auto pt-5">
          <div className="w-full flex items-center gap-5 pt-4 border-t border-black/[0.07] text-sm font-medium">
            {project.links.caseStudy && (
              <Link to={project.links.caseStudy} className="inline-flex items-center gap-1 text-blue-600 hover:underline">
                How it works <ArrowUpRight size={13} />
              </Link>
            )}
            {project.links.live && (
              <a href={project.links.live} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-blue-600 hover:underline">
                Live <ArrowUpRight size={13} />
              </a>
            )}
            {project.links.github && (
              <a href={project.links.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-slate-600 hover:text-blue-600 ml-auto">
                <Github size={14} /> Code
              </a>
            )}
          </div>
        </div>
      </div>
    </motion.article>
  );
};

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
