import { createContext, useContext, useId, type ReactNode } from 'react';

/**
 * Hand-drawn architecture diagrams, one per project. They are plain SVG that
 * uses theme tokens (fill-white, stroke-slate-*, text-blue-*), so they follow
 * the light/dark theme automatically.
 */

const ArrowCtx = createContext('arch-arrow');

const Frame = ({ viewBox, label, children }: { viewBox: string; label: string; children: ReactNode }) => {
    const id = useId().replace(/:/g, '');
    return (
        <ArrowCtx.Provider value={id}>
            <svg viewBox={viewBox} role="img" aria-label={label} className="w-full h-auto min-w-[620px] select-none">
                <title>{label}</title>
                <defs>
                    <marker id={id} viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
                        <path d="M0,0 L8,4 L0,8 z" className="fill-slate-400" />
                    </marker>
                </defs>
                {children}
            </svg>
        </ArrowCtx.Provider>
    );
};

type NodeProps = { x: number; y: number; w: number; h: number; title: string; lines?: string[]; accent?: boolean };

const Node = ({ x, y, w, h, title, lines = [], accent }: NodeProps) => (
    <g>
        <rect x={x} y={y} width={w} height={h} rx={9} strokeWidth={accent ? 1.6 : 1.2} className={`fill-white ${accent ? 'stroke-blue-600' : 'stroke-slate-300'}`} />
        <text x={x + 12} y={y + 21} fontSize={12.5} fontWeight={600} className="fill-slate-900 font-sans">{title}</text>
        {lines.map((l, i) => (
            <text key={l} x={x + 12} y={y + 37 + i * 13} fontSize={9.5} className="fill-slate-500 font-mono">{l}</text>
        ))}
    </g>
);

const Edge = ({ d, dashed, label, lx, ly }: { d: string; dashed?: boolean; label?: string; lx?: number; ly?: number }) => {
    const id = useContext(ArrowCtx);
    return (
        <g>
            <path d={d} fill="none" strokeWidth={1.3} strokeDasharray={dashed ? '4 4' : undefined} markerEnd={`url(#${id})`} className="stroke-slate-400" />
            {label && <text x={lx} y={ly} fontSize={8.5} className="fill-slate-500 font-mono">{label}</text>}
        </g>
    );
};

const Group = ({ x, y, w, h, label }: { x: number; y: number; w: number; h: number; label: string }) => (
    <g>
        <rect x={x} y={y} width={w} height={h} rx={12} strokeWidth={1} strokeDasharray="5 5" className="fill-transparent stroke-slate-300" />
        <text x={x + 12} y={y + 15} fontSize={8.5} letterSpacing="0.16em" className="fill-slate-500 font-mono">{label}</text>
    </g>
);

const Pill = ({ x, y, w, text, best }: { x: number; y: number; w: number; text: string; best?: boolean }) => (
    <g>
        <rect x={x} y={y} width={w} height={26} rx={7} strokeWidth={best ? 1.4 : 1} className={`fill-white ${best ? 'stroke-blue-600' : 'stroke-slate-300'}`} />
        <text x={x + 12} y={y + 17} fontSize={10.5} className={`font-mono ${best ? 'fill-blue-600' : 'fill-slate-700'}`}>{text}</text>
        {best && <text x={x + w - 12} y={y + 17} fontSize={9} textAnchor="end" className="fill-blue-600 font-mono">best</text>}
    </g>
);

/* ---------- 1. Multi-agent ticket routing ---------- */
const TicketRouting = () => (
    <Frame viewBox="0 0 700 318" label="Ticket routing: a ticket flows through an orchestrator and four agents to a validated JSON decision">
        <Node x={10} y={14} w={130} h={52} title="Support ticket" lines={['raw text in']} />
        <Edge d="M140 40 H190" />
        <Node x={190} y={14} w={300} h={52} title="Orchestrator" lines={['coordinates the four agents', 'validated JSON out']} accent />
        <Edge d="M490 40 H540" />
        <Node x={540} y={14} w={150} h={52} title="Decision (JSON)" lines={['category · priority', 'team · sentiment']} />

        <Group x={0} y={100} w={700} h={96} label="AGENT PIPELINE" />
        <Edge d="M340 66 V100" />
        <Node x={10} y={122} w={150} h={60} title="Retrieval" lines={['OpenAI embeddings', 'cosine similarity']} />
        <Node x={185} y={122} w={150} h={60} title="Triage" lines={['category · priority', 'team · sentiment']} />
        <Node x={360} y={122} w={150} h={60} title="Validation" lines={['self-repairing JSON', 'retry + backoff']} />
        <Node x={535} y={122} w={150} h={60} title="Review" lines={['rule-based human', 'escalation']} />
        <Edge d="M160 152 H185" />
        <Edge d="M335 152 H360" />
        <Edge d="M510 152 H535" />
        <Edge d="M650 122 V66" />

        <Edge d="M85 182 V246" label="query" lx={93} ly={222} />
        <Edge d="M260 182 V246" />
        <Edge d="M435 182 V246" />
        <Edge d="M610 182 V246" label="escalate" lx={618} ly={222} />
        <Node x={10} y={246} w={210} h={56} title="Knowledge base" lines={['past tickets · self-growing', 'SQLite + SQLAlchemy']} />
        <Node x={245} y={246} w={210} h={56} title="OpenAI" lines={['embeddings + LLM calls', 'degrades gracefully']} />
        <Node x={480} y={246} w={210} h={56} title="Admin console" lines={['Kanban · 15 departments', 'audited overrides']} />
    </Frame>
);

/* ---------- 2. OneLink ---------- */
const OneLink = () => (
    <Frame viewBox="0 0 700 300" label="OneLink: source systems feed a canonical REST API, then Boomi workflows, then downstream apps">
        <Node x={200} y={10} w={180} h={44} title="OpenAPI contract" lines={['Swagger docs · validation']} />
        <Edge d="M290 54 V90" dashed label="contract" lx={300} ly={76} />

        <Node x={10} y={110} w={140} h={70} title="Source systems" lines={['enterprise data', 'in varied formats']} />
        <Edge d="M150 145 H200" />
        <Node x={200} y={90} w={180} h={110} title="Canonical REST API" lines={['FastAPI + Pydantic', 'one standard shape', 'for every system']} accent />
        <Edge d="M380 145 H420" />
        <Node x={420} y={110} w={130} h={70} title="Boomi workflows" lines={['Dell Boomi', 'integration flows']} />
        <Edge d="M550 145 H585" />
        <Node x={585} y={110} w={105} h={70} title="Downstream" lines={['enterprise', 'apps']} />

        <Node x={200} y={238} w={180} h={50} title="Apache JMeter" lines={['load + performance tests']} />
        <Edge d="M290 238 V200" dashed label="response time · reliability" lx={300} ly={224} />
    </Frame>
);

/* ---------- 3. Athlete health-risk ML ---------- */
const AthleteML = () => (
    <Frame viewBox="0 0 700 310" label="Athlete risk model: data, three benchmarked models, conformal prediction sets, SHAP explanations, risk class">
        <Node x={10} y={112} w={130} h={70} title="Athlete data" lines={['3,000 synthetic', 'profiles']} />
        <Edge d="M140 147 H175" />

        <rect x={175} y={70} width={200} height={152} rx={9} strokeWidth={1.2} className="fill-white stroke-slate-300" />
        <text x={187} y={91} fontSize={12.5} fontWeight={600} className="fill-slate-900 font-sans">Model benchmark</text>
        <text x={187} y={105} fontSize={9.5} className="fill-slate-500 font-mono">one evaluation protocol</text>
        <Pill x={187} y={116} w={176} text="CatBoost" best />
        <Pill x={187} y={150} w={176} text="XGBoost" />
        <Pill x={187} y={184} w={176} text="LightGBM" />
        <Edge d="M375 147 H410" />

        <Node x={410} y={112} w={130} h={70} title="Conformal sets" lines={['95% coverage', 'calibrated']} accent />
        <Edge d="M540 147 H575" />
        <Node x={575} y={112} w={115} h={70} title="Risk class" lines={['multi-class', 'risk output']} />

        <Edge d="M475 112 V41 H575" dashed label="uncertain" lx={486} ly={36} />
        <Node x={575} y={14} w={115} h={54} title="Expert review" lines={['uncertain cases']} />

        <Edge d="M275 222 V246" />
        <Node x={250} y={246} w={240} h={52} title="SHAP + counterfactuals" lines={['global & per-athlete drivers']} />
        <Edge d="M490 272 H632 V182" label="explanations" lx={520} ly={266} />
    </Frame>
);

/* ---------- 4. AIORI network diagnostics ---------- */
const Aiori = () => (
    <Frame viewBox="0 0 700 290" label="AIORI: Django API queues tasks through Redis to Celery workers that run network diagnostics">
        <Node x={10} y={108} w={130} h={70} title="Django API" lines={['REST endpoints', 'task requests']} />
        <Edge d="M140 143 H170" />
        <Node x={170} y={108} w={110} h={70} title="Redis" lines={['task queue', 'broker']} />
        <Edge d="M280 143 H310" />
        <Node x={310} y={108} w={120} h={70} title="Workers" lines={['Celery', 'async processing']} accent />
        <Edge d="M430 143 H462" />

        <Group x={462} y={14} w={228} h={246} label="DIAGNOSTICS" />
        <Node x={476} y={42} w={200} h={56} title="RTT latency" lines={['anchor-based ping tests']} />
        <Node x={476} y={110} w={200} h={56} title="DNS resolution" lines={['resolver + lookup checks']} />
        <Node x={476} y={178} w={200} h={56} title="Endpoint health" lines={['external API monitoring']} />

        <Edge d="M370 178 V230" />
        <Node x={170} y={230} w={260} h={50} title="RTT analytics" lines={['results store · trends']} />
        <Edge d="M170 255 H75 V178" label="results" lx={92} ly={248} />
    </Frame>
);

/* ---------- 5. Aegis ---------- */
const Aegis = () => (
    <Frame viewBox="0 0 700 280" label="Aegis: a decision query goes through a sequential Pro/Con debate with bias audit to a calibrated verdict">
        <Node x={10} y={110} w={120} h={70} title="Query" lines={['general · career', 'business · tech']} />
        <Edge d="M130 145 H160" />
        <Node x={160} y={100} w={140} h={90} title="Orchestrator" lines={['FastAPI', 'picks agents by', 'query complexity']} accent />
        <Edge d="M300 145 H335" />

        <Group x={335} y={14} w={200} h={170} label="SEQUENTIAL DEBATE" />
        <Node x={345} y={44} w={88} h={50} title="Pro" lines={['argues for']} />
        <Node x={437} y={44} w={88} h={50} title="Con" lines={['pushes back']} />
        <Node x={345} y={108} w={180} h={50} title="Bias audit" lines={['critic agent']} />
        <text x={345} y={176} fontSize={8.5} className="fill-slate-500 font-mono">multi-round · see each other</text>
        <Edge d="M535 100 H565" />
        <Node x={565} y={60} w={125} h={80} title="Verdict" lines={['5-dimension score', '+ consensus']} accent />

        <Node x={335} y={214} w={96} h={50} title="Web search" lines={['live context']} />
        <Node x={439} y={214} w={96} h={50} title="Groq LLaMA" lines={['3.1 + 3.3']} />
        <Edge d="M383 214 V184" />
        <Edge d="M487 214 V184" />
    </Frame>
);

const diagrams: Record<string, () => ReactNode> = {
    'ticket-routing': TicketRouting,
    onelink: OneLink,
    'health-ai': AthleteML,
    'aiori-diag': Aiori,
    'aegis-ai': Aegis,
};

export const hasDiagram = (id: string) => id in diagrams;

const ArchDiagram = ({ id }: { id: string }) => {
    const D = diagrams[id];
    return D ? <>{D()}</> : null;
};

export default ArchDiagram;
