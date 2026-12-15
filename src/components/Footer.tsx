import { Github, Linkedin, Mail, ArrowUp } from 'lucide-react';

const social = [
    { label: 'GitHub', href: 'https://github.com/vishalbunn', icon: Github },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/vishal-hota-9a3858204/', icon: Linkedin },
    { label: 'Email', href: 'mailto:vishalhota9@gmail.com', icon: Mail },
];

const nav = [
    { label: 'Projects', href: '/#projects' },
    { label: 'Systems', href: '/#systems' },
    { label: 'Stack', href: '/#stack' },
    { label: 'Experience', href: '/#experience' },
    { label: 'Contact', href: '/#contact' },
];

const Footer = () => {
    return (
        <footer className="theme-fixed w-full relative overflow-hidden bg-[#0b1020] text-slate-300">
            <div className="absolute -bottom-40 left-1/2 -translate-x-1/2 w-[700px] h-[300px] rounded-full bg-[#3b82f6]/20 blur-[120px] pointer-events-none"></div>

            <div className="relative z-10 max-w-5xl mx-auto px-6 pt-20 pb-10">
                <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-slate-50 leading-[1.1] max-w-2xl">
                    Backends that hold up. <span className="text-[#7aa2ff]">AI that ships.</span>
                </h2>

                <div className="mt-12 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
                    <nav className="flex flex-wrap gap-x-6 gap-y-2 font-mono text-[11px] tracking-[0.18em] uppercase text-slate-400">
                        {nav.map((l) => (
                            <a key={l.label} href={l.href} className="hover:text-white transition-colors">{l.label}</a>
                        ))}
                    </nav>
                    <div className="flex items-center gap-3">
                        {social.map(({ label, href, icon: Icon }) => (
                            <a
                                key={label}
                                href={href}
                                target={href.startsWith('http') ? '_blank' : undefined}
                                rel="noopener noreferrer"
                                aria-label={label}
                                className="w-10 h-10 rounded-full border border-white/15 text-slate-300 hover:text-white hover:border-[#3b82f6] hover:bg-[#3b82f6]/15 transition-all duration-300 flex items-center justify-center"
                            >
                                <Icon size={17} />
                            </a>
                        ))}
                    </div>
                </div>

                <div className="mt-10 pt-6 border-t border-white/10 flex items-center justify-between font-mono text-[11px] tracking-[0.18em] uppercase text-slate-500">
                    <span>© 2026 Vishal Hota · Bangalore</span>
                    <a href="#" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="inline-flex items-center gap-1.5 hover:text-white transition-colors">
                        Back to top <ArrowUp size={12} />
                    </a>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
