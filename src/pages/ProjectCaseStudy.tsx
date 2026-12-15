import type { ReactNode } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, Github } from 'lucide-react';
import { projectsData, statusFor, originFor } from '../portfolioData';
import type { Project } from '../portfolioData';
import { caseStudies } from '../caseStudies';
import ArchDiagram from '../components/ArchDiagrams';

const Block = ({ label, children }: { label: string; children: ReactNode }) => (
    <section className="w-full mb-14">
        <h2 className="font-mono text-[11px] tracking-[0.22em] uppercase text-blue-600 mb-5">{label}</h2>
        {children}
    </section>
);

const Points = ({ items, className = '' }: { items: string[]; className?: string }) => (
    <ul className={`space-y-3 ${className}`}>
        {items.map((t) => (
            <li key={t} className="flex gap-3 text-[15px] text-slate-600 leading-[1.7]">
                <span className="mt-[11px] w-1.5 h-1.5 rounded-full bg-blue-600 shrink-0"></span>
                <span>{t}</span>
            </li>
        ))}
    </ul>
);

const ProjectCaseStudy = () => {
    const { id } = useParams();
    const project = (projectsData as Project[]).find((p) => p.id === id);
    const story = id ? caseStudies[id] : undefined;

    if (!project) {
        return (
            <div className="w-full min-h-[60vh] flex flex-col items-center justify-center">
                <h2 className="font-display text-4xl text-slate-900">Project Not Found</h2>
                <Link to="/" className="mt-6 text-blue-600 hover:underline">Back to portfolio</Link>
            </div>
        );
    }

    const status = statusFor(project.id);

    return (
        <section className="w-full flex-grow py-24 px-6 flex flex-col items-center relative z-10 max-w-4xl mx-auto">
            {/* Top navigation */}
            <div className="w-full flex mb-14">
                <Link to="/#projects" className="group flex items-center gap-2 text-slate-500 hover:text-slate-900 transition-colors font-sans text-sm font-medium">
                    <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
                    Back to Projects
                </Link>
            </div>

            {/* Header */}
            <header className="w-full flex flex-col mb-14 border-b border-slate-900/10 pb-12">
                <div className="flex flex-wrap items-center gap-3 mb-6">
                    <div className="w-11 h-11 bg-white rounded-lg border border-slate-900/10 flex items-center justify-center text-blue-600">
                        {project.icon}
                    </div>
                    <span className="font-mono text-[11px] tracking-[0.2em] text-slate-500 uppercase">Case study · {originFor(project.id)}</span>
                    <span className="inline-flex items-center gap-1.5 font-mono text-[10px] tracking-widest uppercase px-2.5 py-1 rounded-full border border-slate-900/10 bg-white text-slate-700">
                        <span className={`w-1.5 h-1.5 rounded-full ${status.dot}`}></span>{status.label}
                    </span>
                </div>

                <h1 className="font-display text-4xl md:text-6xl text-slate-900 font-bold tracking-tight">{project.title}</h1>
                {story && <p className="mt-4 text-xl md:text-2xl text-blue-600 font-medium tracking-tight">{story.tagline}</p>}
                <p className="mt-5 text-lg text-slate-600 leading-relaxed max-w-3xl">{project.description}</p>

                <div className="flex flex-wrap gap-3 mt-8">
                    {project.links.live && (
                        <a href={project.links.live} target="_blank" rel="noopener noreferrer" className="btn-micro inline-flex items-center gap-2 px-6 py-3 rounded-full bg-blue-600 text-white text-sm font-medium hover:bg-blue-700">
                            Live demo <ArrowUpRight size={15} />
                        </a>
                    )}
                    {project.links.github && (
                        <a href={project.links.github} target="_blank" rel="noopener noreferrer" className="btn-micro inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white border border-slate-900/15 text-slate-900 text-sm font-medium hover:bg-slate-50">
                            <Github size={15} /> Source code
                        </a>
                    )}
                </div>
            </header>

            {/* Architecture */}
            <Block label="System at a glance">
                <div className="rounded-2xl border border-slate-900/10 bg-white/80 p-4 md:p-8 overflow-x-auto">
                    <div className="min-w-[620px]"><ArchDiagram id={project.id} /></div>
                </div>
            </Block>

            {/* Numbers */}
            <Block label="Key numbers">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {project.metrics.map((m) => (
                        <div key={m.label} className="bg-white border border-slate-900/10 rounded-xl p-6 text-center">
                            <div className="font-display text-4xl md:text-5xl font-bold text-slate-900">{m.value}</div>
                            <div className="mt-2 font-mono text-[11px] tracking-widest uppercase text-slate-500">{m.label}</div>
                        </div>
                    ))}
                </div>
            </Block>

            {story && (
                <>
                    {/* Problem / Solution */}
                    <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-6 mb-14">
                        <div className="rounded-2xl border border-slate-900/10 bg-white/80 p-6 md:p-7">
                            <h2 className="font-mono text-[11px] tracking-[0.22em] uppercase text-slate-500 mb-5">The problem</h2>
                            <Points items={story.problem} />
                        </div>
                        <div className="rounded-2xl border border-blue-600/30 bg-white/80 p-6 md:p-7">
                            <h2 className="font-mono text-[11px] tracking-[0.22em] uppercase text-blue-600 mb-5">What I built</h2>
                            <Points items={story.solution} />
                        </div>
                    </div>

                    {/* Flow */}
                    <Block label="How it flows">
                        <ol className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                            {story.flow.map(([title, detail], i) => (
                                <li key={title} className="rounded-xl border border-slate-900/10 bg-white/80 p-5">
                                    <span className="font-mono text-xs text-blue-600">{String(i + 1).padStart(2, '0')}</span>
                                    <h3 className="mt-2 text-base font-semibold text-slate-900">{title}</h3>
                                    <p className="mt-1 text-sm text-slate-600 leading-relaxed">{detail}</p>
                                </li>
                            ))}
                        </ol>
                    </Block>

                    {/* Features */}
                    <Block label="Key features">
                        <Points items={story.features} className="md:space-y-0 md:grid md:grid-cols-2 md:gap-x-10 md:gap-y-3" />
                    </Block>

                    {/* Architecture highlights */}
                    <Block label="Design decisions">
                        <Points items={story.highlights} />
                    </Block>
                </>
            )}

            {/* Tech stack */}
            <Block label="Tech stack">
                <div className="flex flex-wrap gap-2">
                    {project.stack.map((t) => (<span key={t} className="chip">{t}</span>))}
                </div>
            </Block>

            {/* Status */}
            {story && (
                <Block label="Status">
                    <p className="text-[15px] text-slate-700 leading-[1.7] rounded-xl border border-slate-900/10 bg-white/80 p-5">{story.status}</p>
                </Block>
            )}

            <div className="w-full pt-6 border-t border-slate-900/10">
                <Link to="/#projects" className="inline-flex items-center gap-2 text-sm font-medium text-blue-600 hover:underline">
                    <ArrowLeft size={15} /> All projects
                </Link>
            </div>
        </section>
    );
};

export default ProjectCaseStudy;
