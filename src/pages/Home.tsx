import { useEffect, useState, type ReactNode } from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, MapPin, ArrowRight, ArrowUpRight, Download, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { projectsData, stackGroups, stackHighlights, statusFor, originFor, type Project } from '../portfolioData';
import TechIcon from '../components/TechIcon';

const EMAIL = 'vishalhota9@gmail.com';
const GITHUB = 'https://github.com/vishalbunn';
const LINKEDIN = 'https://www.linkedin.com/in/vishal-hota-9a3858204/';

const experience = [
    {
        role: 'Software Engineer Intern (Python & AI)',
        org: 'Calfus Inc.',
        meta: 'Jul 2026 - Present · Bangalore, India',
        points: [
            ['Agentic AI & backend', 'Build agentic AI systems and Python services with FastAPI, Pydantic and async programming for enterprise automation.'],
            ['Client integration', 'Deliver canonical REST APIs, Boomi workflows and JMeter load testing.'],
            ['API contracts', 'Design, document and validate contracts with Swagger/OpenAPI; integrate front-end flows with backend APIs.'],
        ],
        tools: 'Python · FastAPI · Pydantic · Boomi · JMeter · Swagger/OpenAPI',
    },
    {
        role: 'Research Intern',
        org: 'Indian Internet Foundation (IIFON)',
        meta: 'Feb 2025 - Jul 2025 · India',
        points: [
            ['Telemetry pipelines', 'Built scalable ingestion and normalization for real-time network telemetry across Android and web.'],
            ['Diagnostics', 'Integrated IP, DNS and latency measurement APIs to improve data reliability.'],
            ['Monitoring', 'Built alerting pipelines for SLA evaluation and anomaly detection.'],
        ],
        tools: 'Python · Networking · APIs · Anomaly detection',
    },
];

/** Editorial section: sticky number + title in a left rail, content on the right. */
const Section = ({ id, num, title, children }: { id: string; num: string; title: string; children: ReactNode }) => (
    <section id={id} className="w-full border-t border-slate-900/10 scroll-mt-16">
        <div className="max-w-5xl mx-auto px-6 py-16 md:py-20 grid grid-cols-1 md:grid-cols-[170px_1fr] gap-8 md:gap-12">
            <div className="md:sticky md:top-28 self-start">
                <span className="font-mono text-xs text-blue-600 tracking-widest">{num}</span>
                <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-slate-900 mt-2 leading-none">{title}</h2>
            </div>
            <motion.div
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, ease: 'easeOut' }}
            >
                {children}
            </motion.div>
        </div>
    </section>
);

/** Portrait slot: drop a photo at public/portrait.jpg and it appears here; falls back to a monogram. */
const Portrait = () => {
    const [failed, setFailed] = useState(false);
    return (
        <div className="relative w-56 sm:w-64 lg:w-full max-w-[19rem] mx-auto lg:mx-0 lg:ml-auto">
            <div className="absolute inset-0 translate-x-3 translate-y-3 rounded-3xl border border-blue-600/30"></div>
            <div className="relative aspect-[4/5] rounded-3xl overflow-hidden border border-slate-900/10 bg-white shadow-xl shadow-blue-500/10">
                {failed ? (
                    <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-blue-600 to-blue-400">
                        <div className="absolute inset-0 opacity-30" style={{ backgroundImage: 'radial-gradient(rgba(255,255,255,0.8) 1px, transparent 1px)', backgroundSize: '10px 10px' }}></div>
                        <span className="relative font-display text-7xl font-bold text-white tracking-tighter">VH</span>
                    </div>
                ) : (
                    <img src="/portrait.jpg" alt="Vishal Hota" onError={() => setFailed(true)} className="w-full h-full object-cover" />
                )}
            </div>
        </div>
    );
};

const marqueeItems = ['Multi-agent AI', 'RAG pipelines', 'FastAPI', 'Canonical REST APIs', 'Boomi integrations', 'Swagger / OpenAPI', 'JMeter load testing', 'Explainable ML', 'Network telemetry', 'Async Python', 'CI/CD'];

/** Slow ticker of what I work on, spanning the whole background. */
const Marquee = () => (
    <div className="w-full border-y border-slate-900/10 bg-white/50 backdrop-blur-sm overflow-hidden marquee-mask">
        <div className="marquee-track flex w-max items-center py-4 font-mono text-[11px] tracking-[0.2em] uppercase text-slate-500">
            {[0, 1].map((k) => (
                <div key={k} className="flex items-center shrink-0" aria-hidden={k === 1}>
                    {marqueeItems.map((m) => (
                        <span key={m + k} className="flex items-center">
                            <span className="px-6">{m}</span>
                            <span className="w-1 h-1 rounded-full bg-blue-600"></span>
                        </span>
                    ))}
                </div>
            ))}
        </div>
    </div>
);

/** Numbered index row: the row opens the case study; Live / Code are separate links on top. */
const ProjectRow = ({ project, index }: { project: Project; index: number }) => {
    const main = project.links.caseStudy ?? project.links.live ?? project.links.github;
    const status = statusFor(project.id);
    const stretch = "after:absolute after:inset-0 after:content-['']";
    const mainLabel = `Open ${project.title}`;
    const title = <h3 className="text-lg md:text-xl font-semibold text-slate-900 leading-snug">{project.title}</h3>;
    return (
        <div className="group relative grid grid-cols-[2rem_1fr_2rem] md:grid-cols-[3rem_1fr_9rem_2rem] gap-x-4 items-start py-6 px-3 -mx-3 rounded-xl hover:bg-white/70 transition-colors">
            <span className="font-mono text-xs text-slate-400 group-hover:text-blue-600 transition-colors pt-1.5">{String(index + 1).padStart(2, '0')}</span>
            <div>
                {main && project.links.caseStudy ? (
                    <Link to={main} aria-label={mainLabel} className={stretch}>{title}</Link>
                ) : main ? (
                    <a href={main} target="_blank" rel="noopener noreferrer" aria-label={mainLabel} className={stretch}>{title}</a>
                ) : title}
                <p className="text-sm text-slate-600 mt-1.5 leading-relaxed max-w-xl">{project.description.split('. ')[0].replace(/\.$/, '')}.</p>
                <p className="font-mono text-[11px] text-slate-500 mt-3 flex flex-wrap gap-x-2">
                    {project.stack.slice(0, 5).map((t, i) => (<span key={t}>{i > 0 && <span className="text-slate-300 mr-2">/</span>}{t}</span>))}
                </p>
                {project.links.github && (
                    <div className="relative z-10 mt-3 flex items-center gap-4 text-[13px] font-medium">
                        {project.links.github && (
                            <a href={project.links.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-slate-600 hover:text-blue-600">
                                <Github size={13} /> Code
                            </a>
                        )}
                    </div>
                )}
            </div>
            <div className="hidden md:flex flex-col items-end text-right font-mono text-[11px] uppercase tracking-wider text-slate-500 pt-1.5 gap-1">
                <span>{originFor(project.id)}</span>
                <span className="inline-flex items-center gap-1.5"><span className={`w-1.5 h-1.5 rounded-full ${status.dot}`}></span>{status.label}</span>
            </div>
            {project.links.live ? (
                <a
                    href={project.links.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open live demo of ${project.title}`}
                    title="Open live demo"
                    className="relative z-10 w-8 h-8 rounded-full border border-slate-900/15 text-slate-500 flex items-center justify-center hover:bg-blue-600 hover:border-blue-600 hover:text-white transition-all"
                >
                    <ArrowUpRight size={16} />
                </a>
            ) : (
                <ArrowUpRight size={18} className="mt-1.5 ml-auto text-slate-400 group-hover:text-blue-600 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
            )}
        </div>
    );
};

const pillars = [
    ['#01 · AI', 'Agent pipelines', 'Orchestrated multi-agent flows with RAG retrieval, structured JSON output and human escalation paths.'],
    ['#02 · APIS', 'Contract first', 'Canonical REST APIs with Pydantic models, documented and validated in Swagger/OpenAPI before integration begins.'],
    ['#03 · RELIABILITY', 'Built to fail well', 'Self-repairing validation, exponential backoff proven by fault injection, graceful degradation on LLM outages.'],
    ['#04 · DELIVERY', 'Test, then ship', 'Pytest suites, JMeter load tests and GitHub Actions CI/CD to validate response times before release.'],
];

const fadeUp = (delay: number) => ({
    initial: { opacity: 0, y: 14 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.55, delay, ease: 'easeOut' as const },
});

const MetaStrip = () => {
    const [now, setNow] = useState(() => new Date());
    useEffect(() => {
        const id = setInterval(() => setNow(new Date()), 1000);
        return () => clearInterval(id);
    }, []);
    const time = now.toLocaleTimeString('en-GB', { timeZone: 'Asia/Kolkata', hour12: false });
    return (
        <div className="w-full max-w-5xl mx-auto px-6">
            <div className="flex items-center justify-between py-3 border-b border-slate-900/10 font-mono text-[11px] tracking-[0.16em] uppercase text-slate-500">
                <span>Portfolio ©2026</span>
                <span className="hidden sm:inline">Bangalore · 12.97°N 77.59°E</span>
                <span>Local time <span className="text-slate-800 tabular-nums">{time}</span> IST</span>
            </div>
        </div>
    );
};

const Home = () => {
    // Land on the right section when arriving from another route with a hash
    useEffect(() => {
        const id = window.location.hash.slice(1);
        if (id) setTimeout(() => document.getElementById(id)?.scrollIntoView(), 150);
    }, []);

    return (
        <div className="w-full">
            {/* HERO */}
            <MetaStrip />
            <section className="relative w-full max-w-5xl mx-auto px-6 pt-16 pb-24 md:pt-24 md:pb-32 grid grid-cols-1 lg:grid-cols-[1.2fr_0.8fr] gap-12 items-center">

                <div className="relative">
                    <motion.p {...fadeUp(0)} className="font-mono text-xs tracking-[0.22em] uppercase text-slate-500">
                        Software Engineer · Python &amp; AI
                    </motion.p>
                    <motion.h1 {...fadeUp(0.08)} className="text-6xl sm:text-7xl lg:text-[5.25rem] font-bold tracking-tighter text-slate-900 mt-5 leading-[0.95] whitespace-nowrap">
                        Vishal Hota
                    </motion.h1>
                    <motion.h2 {...fadeUp(0.16)} className="text-2xl md:text-[1.75rem] font-medium tracking-tight text-slate-800 mt-7 leading-[1.3] max-w-xl">
                        I build <span className="text-blue-600">multi-agent AI</span> and the APIs that connect enterprise software.
                    </motion.h2>

                    <motion.p {...fadeUp(0.24)} className="mt-6 text-base leading-7 text-slate-600 max-w-lg">
                        Python backends, RAG-powered agent pipelines and canonical REST APIs, built to hold up in production. Final-year CS student at KL University, graduating with a 9.7 CGPA.
                    </motion.p>

                    <motion.div {...fadeUp(0.32)} className="flex flex-wrap items-center gap-2 mt-8 text-[13px] text-slate-600">
                        <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-slate-900/10 bg-white/70">
                            <span className="relative flex h-2 w-2">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#4ade80] opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#22c55e]"></span>
                            </span>
                            Open to work
                        </span>
                        <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-slate-900/10 bg-white/70">
                            <MapPin size={13} className="text-blue-600" /> Bangalore, Karnataka
                        </span>
                    </motion.div>

                    <motion.div {...fadeUp(0.4)} className="flex flex-wrap items-center gap-3 mt-9">
                        <a href="/#contact" className="btn-micro btn-accent group inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-medium">
                            Get in touch <ArrowRight size={14} className="transition-transform group-hover:translate-x-0.5" />
                        </a>
                        <a href="/Vishal_Hota_Resume.pdf" download className="btn-micro inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/80 border border-slate-900/15 text-slate-900 text-sm font-medium hover:bg-white">
                            <Download size={14} /> Résumé
                        </a>
                        <span className="hidden sm:block w-px h-6 bg-slate-900/15 mx-1"></span>
                        <div className="flex gap-4 text-slate-600">
                            <a href={GITHUB} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="hover:text-blue-600 transition-colors"><Github size={19} /></a>
                            <a href={LINKEDIN} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="hover:text-blue-600 transition-colors"><Linkedin size={19} /></a>
                            <a href={`mailto:${EMAIL}`} aria-label="Email" className="hover:text-blue-600 transition-colors"><Mail size={19} /></a>
                        </div>
                    </motion.div>
                </div>

                <motion.div {...fadeUp(0.3)} className="relative">
                    <Portrait />
                </motion.div>
            </section>

            <Marquee />

            {/* PROJECTS */}
            <Section id="projects" num="01" title="Projects">
                <p className="font-mono text-[11px] tracking-[0.16em] uppercase text-slate-500 pb-4">Index · {projectsData.length} entries</p>
                <div className="border-t border-slate-900/10">
                    {projectsData.map((p, i) => (
                        <div key={p.id} className="border-b border-slate-900/10">
                            <ProjectRow project={p} index={i} />
                        </div>
                    ))}
                </div>
            </Section>

            {/* SYSTEMS */}
            <Section id="systems" num="02" title="Systems">
                <p className="text-base text-slate-600 leading-7 max-w-xl mb-8">
                    How I approach building: contracts first, reliability designed in, and everything tested before it ships.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-px bg-slate-900/10 border border-slate-900/10 rounded-2xl overflow-hidden">
                    {pillars.map(([tag, t, d]) => (
                        <div key={tag} className="bg-paper p-6 hover:bg-white/80 transition-colors">
                            <span className="font-mono text-[11px] tracking-[0.18em] text-blue-600">{tag}</span>
                            <h3 className="text-lg font-semibold text-slate-900 mt-3">{t}</h3>
                            <p className="text-sm text-slate-600 mt-2 leading-relaxed">{d}</p>
                        </div>
                    ))}
                </div>
            </Section>

            {/* STACK */}
            <Section id="stack" num="03" title="Stack">
                <div className="flex flex-col gap-5">
                    <div className="ai-panel p-5 md:p-6">
                        <div className="grid grid-cols-6 sm:grid-cols-12 gap-2.5">
                            {stackHighlights.map((n) => (
                                <span
                                    key={n}
                                    tabIndex={0}
                                    aria-label={n}
                                    className="group/tip relative aspect-square rounded-xl border border-slate-900/10 bg-white flex items-center justify-center text-slate-600 hover:-translate-y-0.5 hover:border-blue-500/40 hover:text-blue-600 focus:outline-none focus:border-blue-500/60 transition-all duration-200"
                                >
                                    <TechIcon name={n} size={22} />
                                    <span className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md bg-slate-900 px-2.5 py-1 text-[11px] font-medium text-white opacity-0 translate-y-1 group-hover/tip:opacity-100 group-hover/tip:translate-y-0 group-focus/tip:opacity-100 group-focus/tip:translate-y-0 transition-all duration-150 z-30 shadow-lg">
                                        {n}
                                        <span className="absolute left-1/2 -bottom-1 -translate-x-1/2 w-2 h-2 rotate-45 bg-slate-900"></span>
                                    </span>
                                </span>
                            ))}
                        </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        {stackGroups.map((g) => (
                            <div key={g.title} className="ai-panel p-5 md:p-6 flex flex-col">
                                <div className="flex items-center justify-between mb-4">
                                    <h3 className="font-mono text-[11px] tracking-[0.2em] uppercase text-slate-600">{g.title}</h3>
                                    <span className="font-mono text-[10px] text-blue-600">{String(g.skills.length).padStart(2, '0')}</span>
                                </div>
                                <div className="flex flex-wrap gap-2">
                                    {g.skills.map((s) => (
                                        <span key={s} className="inline-flex items-center gap-2 rounded-lg border border-slate-900/10 bg-white/90 px-2.5 py-1.5 text-[13px] text-slate-700">
                                            <span className="text-blue-600/80"><TechIcon name={s} size={14} /></span>
                                            {s}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </Section>

            {/* EXPERIENCE */}
            <Section id="experience" num="04" title="Experience">
                <div className="flex flex-col gap-12">
                    {experience.map((e) => (
                        <div key={e.org} className="relative pl-7 border-l-2 border-blue-600/20">
                            <span className="absolute -left-[7px] top-1.5 w-3 h-3 rounded-full bg-blue-600 ring-4 ring-blue-600/15"></span>
                            <p className="font-mono text-[11px] tracking-[0.18em] uppercase text-slate-500">{e.meta}</p>
                            <h3 className="text-xl font-semibold tracking-tight text-slate-900 mt-1.5">{e.role}</h3>
                            <p className="text-[15px] text-blue-700 font-medium mt-0.5">{e.org}</p>
                            <ul className="mt-5 space-y-3">
                                {e.points.map(([lead, text]) => (
                                    <li key={lead} className="text-[15px] text-slate-600 leading-[1.7]">
                                        <strong className="text-slate-900 font-semibold">{lead}.</strong> {text}
                                    </li>
                                ))}
                            </ul>
                            <div className="mt-5 flex flex-wrap gap-1.5">
                                {e.tools.split(' · ').map((tool) => (
                                    <span key={tool} className="font-mono text-[11px] px-2.5 py-1 rounded-md bg-white/80 border border-slate-900/10 text-slate-600">{tool}</span>
                                ))}
                            </div>
                        </div>
                    ))}

                    <div className="relative pl-7 border-l-2 border-blue-600/20">
                        <span className="absolute -left-[7px] top-1.5 w-3 h-3 rounded-full bg-paper border-2 border-blue-600"></span>
                        <p className="font-mono text-[11px] tracking-[0.18em] uppercase text-slate-500">Expected May 2027</p>
                        <h3 className="text-xl font-semibold tracking-tight text-slate-900 mt-1.5">B.Tech, Computer Science and Engineering</h3>
                        <p className="text-[15px] text-blue-700 font-medium mt-0.5">KL University, Hyderabad · CGPA 9.7 / 10</p>
                        <p className="mt-4 text-[15px] text-slate-600 leading-[1.7]">
                            Microsoft Azure AI Fundamentals (AI-900) · Advanced Automation by Aviatrix · Member, ACM Student Chapter (led hackathons and technical programs).
                        </p>
                    </div>
                </div>
            </Section>

            {/* CONTACT */}
            <Section id="contact" num="05" title="Contact">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-12">
                    <div>
                        <h3 className="text-xl font-semibold text-slate-900">Get in touch</h3>
                        <p className="text-[15px] text-slate-500 mt-2 leading-relaxed">Choose whichever's easiest. I usually reply within a day.</p>
                        <div className="mt-6 rounded-2xl border border-slate-900/10 bg-white/80 overflow-hidden divide-y divide-slate-900/10">
                            {[
                                { icon: Mail, label: 'Email', value: EMAIL, href: `mailto:${EMAIL}` },
                                { icon: Phone, label: 'Phone', value: '+91-8125062999', href: 'tel:+918125062999' },
                                { icon: Github, label: 'GitHub', value: 'View profile', href: GITHUB },
                                { icon: Linkedin, label: 'LinkedIn', value: 'Connect', href: LINKEDIN },
                            ].map(({ icon: Icon, label, value, href }) => (
                                <a key={label} href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer" className="group flex items-center gap-4 px-5 py-4 hover:bg-blue-50/60 transition-colors">
                                    <span className="w-11 h-11 rounded-xl border border-slate-900/10 bg-paper-2 flex items-center justify-center text-slate-700 group-hover:text-blue-600 transition-colors"><Icon size={18} /></span>
                                    <span>
                                        <span className="block text-[15px] font-medium text-slate-900">{label}</span>
                                        <span className="block text-sm text-slate-500">{value}</span>
                                    </span>
                                </a>
                            ))}
                        </div>
                    </div>

                    <div>
                        <h3 className="text-xl font-semibold text-slate-900">Send a message</h3>
                        <p className="text-[15px] text-slate-500 mt-2 leading-relaxed">Open to Python, backend and AI engineering roles.</p>
                        <form
                            className="mt-6 flex flex-col gap-3"
                            onSubmit={(e) => {
                                e.preventDefault();
                                const f = new FormData(e.currentTarget);
                                const subject = encodeURIComponent(`Portfolio message from ${f.get('name')}`);
                                const body = encodeURIComponent(`${f.get('message')}\n\n${f.get('name')} (${f.get('email')})`);
                                window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
                            }}
                        >
                            <input name="name" required placeholder="Full name" className="w-full rounded-xl border border-slate-900/10 bg-white/80 px-4 py-3 text-sm focus:outline-none focus:border-blue-500 transition-colors" />
                            <input name="email" type="email" required placeholder="Email address" className="w-full rounded-xl border border-slate-900/10 bg-white/80 px-4 py-3 text-sm focus:outline-none focus:border-blue-500 transition-colors" />
                            <textarea name="message" required rows={5} placeholder="Your message" className="w-full rounded-xl border border-slate-900/10 bg-white/80 px-4 py-3 text-sm resize-none focus:outline-none focus:border-blue-500 transition-colors" />
                            <button type="submit" className="btn-micro group mt-1 self-start inline-flex items-center gap-2 px-6 py-3 rounded-full bg-slate-900 text-white text-sm font-medium hover:bg-blue-600">
                                Send message <ArrowRight size={14} className="transition-transform group-hover:translate-x-0.5" />
                            </button>
                        </form>
                    </div>
                </div>
            </Section>
        </div>
    );
};

export default Home;
