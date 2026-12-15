import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Github, Maximize2, X } from 'lucide-react';
import ArchDiagram from './ArchDiagrams';
import { statusFor, originFor, type Project } from '../portfolioData';

const dots = { backgroundImage: 'radial-gradient(var(--dot) 1px, transparent 1px)', backgroundSize: '16px 16px' };
const MAX_CHIPS = 6;

/** Full-size diagram in an overlay, so the small card cover never has to be squinted at. */
const DiagramModal = ({ project, onClose }: { project: Project; onClose: () => void }) => {
    useEffect(() => {
        const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
        document.addEventListener('keydown', onKey);
        const prev = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        return () => {
            document.removeEventListener('keydown', onKey);
            document.body.style.overflow = prev;
        };
    }, [onClose]);

    return createPortal(
        <div className="fixed inset-0 z-[70] bg-black/60 backdrop-blur-sm flex items-center justify-center p-4" onClick={onClose} role="dialog" aria-modal="true" aria-label={`${project.title} architecture`}>
            <div className="relative w-full max-w-4xl max-h-[90vh] overflow-auto rounded-2xl border border-slate-900/10 bg-paper p-6 md:p-10 shadow-2xl" onClick={(e) => e.stopPropagation()}>
                <button onClick={onClose} aria-label="Close" className="absolute top-4 right-4 w-9 h-9 rounded-full border border-slate-900/15 bg-white text-slate-700 flex items-center justify-center hover:text-blue-600 hover:border-blue-500/50 transition-colors">
                    <X size={16} />
                </button>
                <p className="font-mono text-[11px] tracking-[0.2em] uppercase text-blue-600">How it works</p>
                <h3 className="mt-1 mb-6 pr-10 text-xl md:text-2xl font-semibold text-slate-900">{project.title}</h3>
                <div className="overflow-x-auto">
                    <div className="min-w-[620px]"><ArchDiagram id={project.id} /></div>
                </div>
            </div>
        </div>,
        document.body,
    );
};

const ProjectCard = ({ project, index = 0 }: { project: Project; index?: number }) => {
    const hasShot = !!project.screenshot;
    const [view, setView] = useState<'preview' | 'arch'>(hasShot ? 'preview' : 'arch');
    const [open, setOpen] = useState(false);
    const status = statusFor(project.id);
    const extra = project.stack.length - MAX_CHIPS;

    return (
        <motion.article
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.45, delay: (index % 2) * 0.06 }}
            className="ai-panel p-0 overflow-hidden flex flex-col h-full"
        >
            {/* Cover: same height for every card; real screenshot and/or architecture diagram */}
            <div className="relative aspect-[16/10] border-b border-slate-900/10 bg-paper-2 overflow-hidden" style={view === 'arch' ? dots : undefined}>
                {hasShot && (
                    <div className="absolute top-2.5 right-2.5 z-10 flex rounded-full border border-slate-900/10 bg-white/90 backdrop-blur p-0.5 text-[10px] font-mono shadow-sm">
                        {(['preview', 'arch'] as const).map((v) => (
                            <button
                                key={v}
                                onClick={() => setView(v)}
                                className={`px-2.5 py-1 rounded-full transition-colors ${view === v ? 'bg-blue-600 text-white' : 'text-slate-600 hover:text-blue-600'}`}
                            >
                                {v === 'preview' ? 'Preview' : 'Architecture'}
                            </button>
                        ))}
                    </div>
                )}

                {view === 'preview' && project.screenshot ? (
                    <img src={project.screenshot} alt={`${project.title} home screen`} loading="lazy" className="absolute inset-0 w-full h-full object-cover object-top" />
                ) : (
                    <button
                        onClick={() => setOpen(true)}
                        aria-label={`Enlarge ${project.title} architecture diagram`}
                        className="group absolute inset-0 w-full h-full flex items-center justify-center px-3 cursor-zoom-in"
                    >
                        <div className="w-full">
                            <ArchDiagram id={project.id} />
                        </div>
                        <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1.5 rounded-full border border-slate-900/10 bg-white/90 backdrop-blur px-2.5 py-1 font-mono text-[10px] text-slate-600 opacity-80 group-hover:opacity-100 group-hover:text-blue-600 transition">
                            <Maximize2 size={11} /> Enlarge
                        </span>
                    </button>
                )}
            </div>

            <div className="p-5 md:p-6 flex flex-col flex-1">
                <div className="flex items-start justify-between gap-3">
                    <h3 className="text-lg font-semibold text-slate-900 leading-snug">{project.title}</h3>
                    <span className="shrink-0 inline-flex items-center gap-1.5 font-mono text-[10px] tracking-widest uppercase px-2.5 py-1 rounded-full border border-slate-900/10 bg-white text-slate-700">
                        <span className={`w-1.5 h-1.5 rounded-full ${status.dot}`}></span>{status.label}
                    </span>
                </div>
                <p className="mt-1 font-mono text-xs text-slate-500">{originFor(project.id)}</p>
                <p className="mt-3 text-sm text-slate-600 leading-relaxed line-clamp-3">{project.description}</p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.stack.slice(0, MAX_CHIPS).map((t) => (<span key={t} className="chip">{t}</span>))}
                    {extra > 0 && <span className="chip">+{extra}</span>}
                </div>

                <div className="mt-auto pt-5">
                    <div className="pt-4 border-t border-slate-900/10 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm font-medium">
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
            </div>

            {open && <DiagramModal project={project} onClose={() => setOpen(false)} />}
        </motion.article>
    );
};

export default ProjectCard;
