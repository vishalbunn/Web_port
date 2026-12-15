import { Link } from 'react-router-dom';

const NotFound = () => (
    <section className="w-full max-w-3xl mx-auto px-6 py-32 min-h-[60vh] flex flex-col items-start justify-center">
        <p className="font-mono text-xs tracking-[0.2em] uppercase text-blue-600">404</p>
        <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-slate-900 mt-3">Page not found</h1>
        <p className="mt-4 text-base text-slate-600 max-w-md leading-7">That address doesn't exist on this site. The home page has everything: projects, stack, experience and contact.</p>
        <Link to="/" className="mt-8 inline-flex items-center gap-2 px-6 py-3 rounded-full bg-blue-600 text-white text-sm font-medium hover:bg-blue-700 transition-colors">
            Back to home
        </Link>
    </section>
);

export default NotFound;
