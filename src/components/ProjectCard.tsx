import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Github } from 'lucide-react';
import ArchDiagram from './ArchDiagrams';
import { statusFor, originFor, type Project } from '../portfolioData';

const dots = { backgroundImage: 'radial-gradient(var(--dot) 1px, transparent 1px)', backgroundSize: '16px 16px' };

const ProjectCard = ({ project, index = 0 }: { project: Project; index?: number }) => {
    const hasShot = !!project.screenshot;
    const [view, setView] = useState<'preview' | 'arch'>(hasShot ? 'preview' : 'arch');
    const status = statusFor(project.id);

    return (
        <motion.article
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.45, delay: Math.min(index, 2) * 0.05 }}
            className="ai-panel p-0 overflow-hidden flex flex-col"
        >
            {/* Cover: real screenshot and/or architecture diagram */}
            <div className="relative border-b border-slate-900/10 bg-paper-2" style={view === 'arch' ? dots : undefined}>
                {hasShot && (
                    <div className="absolute top-3 right-3 z-10 flex rounded-full border border-slate-900/10 bg-white/90 backdrop-blur p-0.5 text-[11px] font-mono shadow-sm">
                        {(['preview', 'arch'] as const).map((v) => (
                            <button
                                key={v}
                                onClick={() => setView(v)}
                                className={`px-3 py-1 rounded-full transition-colors ${view === v ? 'bg-blue-600 text-white' : 'text-slate-600 hover:text-blue-600'}`}
                            >
                                {v === 'preview' ? 'Preview' : 'Architecture'}
                            </button>
                        ))}
                    </div>
                )}

                {view === 'preview' && project.screenshot ? (
                    <img
                        src={project.screenshot}
                        alt={`${project.title} home screen`}
                        loading="lazy"
                        className="w-full aspect-[16/9] object-cover object-top"
                    />
                ) : (
                    <div className="overflow-x-auto p-4 md:p-6">
                        <p className="font-mono text-[9px] tracking-[0.2em] uppercase text-slate-500 mb-3">How it works</p>
                        <ArchDiagram id={project.id} />
                    </div>
                )}
            </div>

            <div className="p-6 md:p-7 flex flex-col flex-1">
                <div className="flex items-start justify-between gap-3">
                    <h3 className="text-xl font-semibold text-slate-900 leading-snug">{project.title}</h3>
                    <span className="shrink-0 inline-flex items-center gap-1.5 font-mono text-[10px] tracking-widest uppercase px-2.5 py-1 rounded-full border border-slate-900/10 bg-white text-slate-700">
                        <span className={`w-1.5 h-1.5 rounded-full ${status.dot}`}></span>{status.label}
                    </span>
                </div>
                <p className="mt-1 font-mono text-xs text-slate-500">{originFor(project.id)}</p>
                <p className="mt-3 text-[15px] text-slate-600 leading-relaxed">{project.description}</p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.stack.map((t) => (<span key={t} className="chip">{t}</span>))}
                </div>

                <div className="mt-5 pt-4 border-t border-slate-900/10 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm font-medium">
                    {project.links.caseStudy && (
                        <Link to={project.links.caseStudy} className="inline-flex items-center gap-1 text-blue-600 hover:underline">
                            Case study <ArrowUpRight size={14} />
                        </Link>
                    )}
                    {project.links.live && (
                        <a href={project.links.live} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-blue-600 hover:underline">
                            Live demo <ArrowUpRight size={14} />
                        </a>
                    )}
                    {project.links.github && (
                        <a href={project.links.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-slate-600 hover:text-blue-600 ml-auto">
                            <Github size={15} /> Code
                        </a>
                    )}
                </div>
            </div>
        </motion.article>
    );
};

export default ProjectCard;
