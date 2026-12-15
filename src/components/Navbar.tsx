import { useEffect, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Moon, Sun } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';

const items = [
    { name: 'Home', id: 'top' },
    { name: 'Projects', id: 'projects' },
    { name: 'Systems', id: 'systems' },
    { name: 'Stack', id: 'stack' },
    { name: 'Contact', id: 'contact' },
];

const Navbar = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const onHome = location.pathname === '/';
    const [active, setActive] = useState('top');
    const [dark, setDark] = useState(() => document.documentElement.classList.contains('dark'));
    const toggleTheme = () => {
        const next = !dark;
        setDark(next);
        document.documentElement.classList.toggle('dark', next);
        try { localStorage.setItem('theme', next ? 'dark' : 'light'); } catch { /* storage unavailable */ }
    };
    const { scrollYProgress } = useScroll();
    const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.3 });

    // Scroll-spy: highlight the section currently in view
    useEffect(() => {
        if (!onHome) return;
        const onScroll = () => {
            const y = window.scrollY + 140;
            let current = 'top';
            for (const it of items) {
                if (it.id === 'top') continue;
                const el = document.getElementById(it.id);
                if (el && el.offsetTop <= y) current = it.id;
            }
            // Experience sits between Stack and Contact; keep Stack highlighted until Contact
            setActive(current);
        };
        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, [onHome]);

    const go = (id: string) => (e: React.MouseEvent) => {
        e.preventDefault();
        if (!onHome) {
            navigate(id === 'top' ? '/' : `/#${id}`);
            return;
        }
        if (id === 'top') window.scrollTo({ top: 0, behavior: 'smooth' });
        else document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
        history.replaceState(null, '', id === 'top' ? '/' : `/#${id}`);
    };

    return (
        <nav className="fixed top-0 left-0 w-full z-50 bg-paper/75 backdrop-blur-xl border-b border-blue-500/10">
            <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
                <Link to="/" onClick={go('top')} className="flex items-center gap-2 font-display font-bold text-lg text-slate-900 tracking-tight">
                    <span className="w-2.5 h-2.5 rounded-full bg-gradient-to-br from-blue-500 to-sky-500"></span>
                    HOTA
                </Link>

                <div className="flex gap-5 md:gap-8 items-center overflow-x-auto">
                    {items.map((item) => {
                        const isActive = onHome && active === item.id;
                        return (
                            <a
                                key={item.id}
                                href={item.id === 'top' ? '/' : `/#${item.id}`}
                                onClick={go(item.id)}
                                className={`relative group font-sans text-sm tracking-wide transition-colors duration-300 py-1.5 ${
                                    isActive ? 'text-blue-600 font-semibold' : 'text-slate-600 hover:text-blue-600'
                                }`}
                            >
                                {item.name}
                                <span
                                    className={`absolute left-0 bottom-0 w-full h-[2px] rounded bg-gradient-to-r from-blue-500 to-sky-500 transform origin-left transition-transform duration-300 ease-out ${
                                        isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                                    }`}
                                ></span>
                            </a>
                        );
                    })}
                    <button
                        onClick={toggleTheme}
                        aria-label={dark ? 'Switch to light theme' : 'Switch to dark theme'}
                        title={dark ? 'Light theme' : 'Dark theme'}
                        className="shrink-0 w-9 h-9 rounded-full border border-slate-900/15 text-slate-700 hover:text-blue-600 hover:border-blue-500/50 transition-colors flex items-center justify-center"
                    >
                        {dark ? <Sun size={16} /> : <Moon size={16} />}
                    </button>
                </div>
            </div>
            {/* Reading-progress hairline */}
            <motion.div style={{ scaleX: progress }} className="absolute left-0 bottom-0 h-[2px] w-full origin-left bg-gradient-to-r from-blue-500 to-sky-500" />
        </nav>
    );
};

export default Navbar;
