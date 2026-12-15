export interface CaseStudy {
  tagline: string;
  problem: string[];
  solution: string[];
  flow: [string, string][];
  features: string[];
  highlights: string[];
  status: string;
}

/** Point-based write-ups shown on each project's page. */
export const caseStudies: Record<string, CaseStudy> = {
  'ticket-routing': {
    tagline: 'Raw support tickets in, validated routing decisions out.',
    problem: [
      'Support tickets arrive as free text, so category, priority and owning team are decided by hand and vary from person to person.',
      'LLM output is not dependable on its own: malformed JSON, timeouts and provider outages break a pipeline that has to run unattended.',
      'Risky or low-confidence cases still need a human, and they need to be found automatically rather than by luck.',
      'Past resolutions are useful context, but they sit in old tickets that nobody searches.',
    ],
    solution: [
      'A four-agent pipeline (Retrieval, Triage, Validation, Review), coordinated by an orchestrator, turns each ticket into validated JSON: category, priority, team, sentiment and confidence.',
      'RAG over past tickets (OpenAI embeddings, cosine-similarity retrieval) gives every decision grounded context, and the knowledge base grows by itself.',
      'Reliability is built in: self-repairing JSON validation, retries with exponential backoff and graceful degradation when the LLM is down.',
      'Rule-based escalation sends uncertain cases to a person, and an admin console manages the rest.',
    ],
    flow: [
      ['Ticket arrives', 'Raw text enters the orchestrator'],
      ['Retrieve context', 'Similar past tickets found by embedding similarity'],
      ['Triage', 'Category, priority, team, sentiment and confidence'],
      ['Validate', 'Output is checked, and repaired if the JSON is malformed'],
      ['Review', 'Rules decide: auto-route, or escalate to a human'],
      ['Track', 'Kanban lifecycle across 15 departments, with audited overrides'],
    ],
    features: [
      'Self-growing knowledge base built from past tickets',
      'Self-repairing JSON validation',
      'Retry with exponential backoff, proven through fault injection',
      'Graceful degradation during LLM outages',
      'Rule-based human escalation for uncertain cases',
      'Admin console with a Kanban ticket lifecycle',
      'Load-balanced assignment across 15 departments',
      'Audited overrides and analytics',
      'Covered by 21 Pytest tests',
    ],
    highlights: [
      'Each agent has one job and the orchestrator owns the order, so one stage can change without touching the others.',
      'Validation is its own agent, not an afterthought, so bad output is caught before it reaches a person or a database.',
      'Backoff and degradation paths were tested with fault injection instead of being assumed to work.',
      'Every manual override is audited, so changes stay traceable.',
    ],
    status: 'Built at Calfus Inc. Working end to end with an admin console, covered by 21 Pytest tests.',
  },

  onelink: {
    tagline: 'One standard API shape between enterprise systems.',
    problem: [
      'Each enterprise system describes the same data differently, so every connection turns into custom work.',
      'Point-to-point integrations are brittle: a change in one system can break the others.',
      'Integration contracts that live in people\'s heads are hard to test and hard to hand over.',
      'APIs have to be proven fast and reliable before clients depend on them.',
    ],
    solution: [
      'Canonical REST APIs (Python, FastAPI, Pydantic) standardise how data is exchanged across enterprise systems.',
      'Boomi (Dell Boomi) workflows connect the canonical APIs to downstream enterprise apps.',
      'Contracts are designed, documented and validated with Swagger/OpenAPI.',
      'Apache JMeter load and performance tests validate response times and reliability before release.',
    ],
    flow: [
      ['Source system', 'Sends data in its own format'],
      ['Canonical API', 'FastAPI endpoint receives the request'],
      ['Validate', 'Pydantic models enforce the standard shape'],
      ['Boomi workflow', 'Routes the data onward'],
      ['Downstream app', 'Receives it in the format it expects'],
      ['Verify', 'JMeter checks response time and reliability'],
    ],
    features: [
      'Canonical data model shared across systems',
      'Request and response validation with Pydantic',
      'Swagger/OpenAPI contract and documentation',
      'Boomi integration workflows to downstream apps',
      'Front-end UI flows integrated with the backend APIs',
      'Load and performance testing with Apache JMeter',
    ],
    highlights: [
      'The contract comes first: Swagger/OpenAPI is the source of truth for what systems send and receive.',
      'Boomi handles routing while the API owns the shape of the data, so each concern changes on its own.',
      'Performance is tested before release, not after complaints.',
    ],
    status: 'In development at Calfus Inc. (Jul 2026 to present).',
  },

  'health-ai': {
    tagline: 'Athlete health-risk prediction that says how sure it is, and why.',
    problem: [
      'A single risk label hides how uncertain the model is, which matters when the output informs a health decision.',
      'Black-box scores are hard to trust or act on without knowing which factors drove them.',
      'Models are often compared unfairly, with different splits and different metrics.',
      'Physiological and training-load data needs careful cleaning before it is usable.',
    ],
    solution: [
      'An end-to-end pipeline, from data cleaning to model training, for multi-class athlete health-risk classification.',
      'CatBoost, XGBoost and LightGBM are benchmarked under one evaluation protocol; CatBoost performed best.',
      'Conformal prediction produces calibrated prediction sets and flags uncertain cases for expert review.',
      'SHAP gives global and per-athlete explanations, and counterfactuals suggest what would change a result.',
    ],
    flow: [
      ['Clean data', 'Prepare physiological and training-load features'],
      ['Benchmark', 'Three models, one evaluation protocol'],
      ['Calibrate', 'Conformal prediction on the best model'],
      ['Predict a set', 'A calibrated set of possible risk classes'],
      ['Explain', 'SHAP drivers and counterfactual guidance'],
      ['Flag', 'Uncertain cases go to expert review'],
    ],
    features: [
      'Three models compared fairly, with CatBoost chosen',
      'Prediction sets with a 95% coverage target (95.78% observed)',
      'Well calibrated: expected calibration error of 0.025',
      'Global and per-athlete SHAP explanations',
      'Counterfactual explanations for actionable guidance',
      '19-parameter athlete profile input in the live app',
      'One-click demo profiles from low risk to extreme',
    ],
    highlights: [
      'Conformal prediction gives a statistical coverage guarantee instead of a bare confidence number.',
      'Explanations work at two levels: what drives the model overall, and what drove this one prediction.',
      'Cross-validated results: 94.84% accuracy and 0.987 AUC-ROC.',
      'Built and demonstrated on 3,000 synthetic profiles, so no real athlete data is involved.',
    ],
    status: 'Built and live as an interactive app. The free-tier host can take a minute to wake on the first visit.',
  },

  'aiori-diag': {
    tagline: 'Network diagnostics that run in the background, not inside the request.',
    problem: [
      'Latency, DNS and endpoint checks are slow, so running them inside an API request blocks the caller.',
      'A single measurement point is not enough: useful latency data needs several vantage points.',
      'Raw measurements are noisy until they are collected and analysed over time.',
    ],
    solution: [
      'A Django REST API accepts diagnostic jobs and returns immediately.',
      'Redis queues the tasks and Celery workers run them asynchronously in the background.',
      'Anchor-based ping tests measure RTT, alongside DNS resolution diagnostics and external API monitoring.',
      'Results feed RTT analytics so trends are visible instead of single readings.',
    ],
    flow: [
      ['Request', 'A diagnostic job is submitted to the API'],
      ['Queue', 'The task is placed in Redis'],
      ['Pick up', 'A Celery worker takes the task'],
      ['Measure', 'RTT via anchors, DNS lookups, endpoint health'],
      ['Store', 'Results are saved'],
      ['Analyse', 'RTT trends are computed'],
    ],
    features: [
      'Real-time RTT latency monitoring',
      'Distributed, anchor-based ping testing',
      'DNS resolution diagnostics',
      'External API monitoring',
      'Background task orchestration',
    ],
    highlights: [
      'Asynchronous by design: the API answers immediately while workers do the slow measuring.',
      'Redis decouples request handling from measurement, so workers can scale independently.',
      'Anchors give measurements from several points of the network, not just one.',
    ],
    status: 'Live. Built in the context of my research internship at the Indian Internet Foundation (IIFON).',
  },

  'aegis-ai': {
    tagline: 'Does a sequential debate give better decisions than parallel monologues?',
    problem: [
      'A single LLM answer on a real decision tends to sound confident and one-sided.',
      'Parallel "for and against" lists never react to each other, so weak arguments go unchallenged.',
      'Bias in the reasoning is rarely checked, and verdicts rarely say how sure they are.',
    ],
    solution: [
      'A multi-agent debate system: Pro and Con agents argue over several rounds, seeing each other\'s points in sequential mode.',
      'A bias audit reviews the reasoning before a verdict is produced.',
      'Consensus synthesis gives a calibrated verdict, scored across five decision dimensions.',
      'A 30-query benchmark compares sequential debate against parallel monologue.',
    ],
    flow: [
      ['State the decision', 'Pick a domain and describe the choice'],
      ['Size the debate', 'The orchestrator picks agents by query complexity'],
      ['Debate', 'Pro and Con argue, sequentially or in parallel'],
      ['Audit bias', 'A critic agent reviews the reasoning'],
      ['Consensus', 'Arguments are merged and scored'],
      ['Verdict', 'A structured result, saved to history'],
    ],
    features: [
      'Five domains: general, business, career, tech and healthcare',
      'Sequential and parallel modes, switchable per query',
      'Dedicated bias audit and critic agent',
      'Calibrated verdicts with structured scoring',
      'Real-time web search for current context',
      'History of past analyses',
      'Runs on Groq LLaMA 3.1 and 3.3',
    ],
    highlights: [
      'Parallel mode is the control, which makes the question "does debate help?" testable.',
      'A separate critic audits bias instead of trusting the debaters to police themselves.',
      'Groq inference keeps multi-round debates fast enough to feel interactive.',
    ],
    status: 'Live research system (v5).',
  },
};
