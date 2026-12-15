import type { IconType } from 'react-icons';
import {
    SiPython, SiC, SiMongodb, SiSqlite, SiSqlalchemy, SiFastapi, SiPydantic, SiSwagger, SiOpenai,
    SiScikitlearn, SiPandas, SiNumpy, SiDocker, SiLinux, SiGit, SiGithubactions, SiPostman, SiReact,
    SiTypescript, SiTailwindcss, SiJavascript, SiHtml5, SiCss3, SiPytest, SiApachejmeter, SiIntellijidea,
    SiPostgresql, SiGithub,
} from 'react-icons/si';
import { FaJava } from 'react-icons/fa';
import { VscVscode } from 'react-icons/vsc';
import { Sparkles, Network, Search, Boxes, Workflow, MessageSquareText, TrendingUp, BarChart3, RefreshCw, Webhook, Cable, Gauge } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

// Skill name -> icon. Anything not listed falls back to the sparkle mark.
const icons: Record<string, IconType> = {
    Python: SiPython, Java: FaJava, C: SiC, SQL: SiPostgresql, MongoDB: SiMongodb, SQLite: SiSqlite,
    SQLAlchemy: SiSqlalchemy, FastAPI: SiFastapi, Pydantic: SiPydantic, 'Swagger/OpenAPI': SiSwagger,
    OpenAI: SiOpenai, 'Scikit-learn': SiScikitlearn, Pandas: SiPandas, NumPy: SiNumpy, Docker: SiDocker,
    Linux: SiLinux, Git: SiGit, 'GitHub Actions': SiGithubactions, Postman: SiPostman, React: SiReact,
    TypeScript: SiTypescript, 'Tailwind CSS': SiTailwindcss, JavaScript: SiJavascript, HTML5: SiHtml5,
    CSS3: SiCss3, Pytest: SiPytest, 'Apache JMeter': SiApachejmeter, 'IntelliJ IDEA': SiIntellijidea,
    'VS Code': VscVscode, GitHub: SiGithub,
};

// Concepts without a brand logo get a meaningful glyph instead of a generic mark
const glyphs: Record<string, LucideIcon> = {
    'Multi-Agent Orchestration': Network, RAG: Search, Embeddings: Boxes, 'LLM Workflows': Workflow,
    'Prompt Engineering': MessageSquareText, CatBoost: TrendingUp, XGBoost: Gauge, LightGBM: TrendingUp,
    SHAP: BarChart3, asyncio: RefreshCw, 'REST APIs': Webhook, 'Boomi (Dell Boomi)': Cable,
};

export const hasIcon = (name: string) => name in icons;

const TechIcon = ({ name, size = 16 }: { name: string; size?: number }) => {
    const Icon = icons[name];
    if (Icon) return <Icon size={size} />;
    const Glyph = glyphs[name] ?? Sparkles;
    return <Glyph size={size} strokeWidth={1.6} />;
};

export default TechIcon;
