"use client";

// Petits composants partagés pour garder un style cohérent entre toutes les rubriques.

import { useMenu } from '@/context/MenuContext';

export function SectionHeader({ title, subtitle }: { title: string; subtitle?: string }) {
    const { setActiveMenu } = useMenu();

    return (
        <header className="mb-6">
            <button
                onClick={() => setActiveMenu('HOME')}
                className="mb-3 inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-widest text-cyan-400/80 transition-colors hover:text-white focus-visible:text-white focus-visible:outline-none"
            >
                <span aria-hidden>←</span> Retour au garage
                <kbd className="ml-1 rounded border border-cyan-400/40 px-1 text-[10px] text-cyan-200/70">Esc</kbd>
            </button>
            <h1 className="text-3xl font-black uppercase italic tracking-tight text-white drop-shadow-[0_0_10px_rgba(34,211,238,0.45)] sm:text-4xl">
                {title}
            </h1>
            {subtitle && <p className="mt-1 text-sm text-cyan-100/70">{subtitle}</p>}
            <div className="mt-3 h-[2px] w-24 bg-cyan-400 shadow-[0_0_8px_#22d3ee]" />
        </header>
    );
}

export function Card({ children, className = '' }: { children: React.ReactNode; className?: string }) {
    return (
        <div className={`rounded-md border border-cyan-500/25 bg-cyan-950/40 p-4 ${className}`}>
            {children}
        </div>
    );
}

export function Label({ children }: { children: React.ReactNode }) {
    return (
        <p className="mb-1.5 font-mono text-[11px] font-bold uppercase tracking-widest text-cyan-400">
            {children}
        </p>
    );
}

export function Tags({ items }: { items: string[] }) {
    return (
        <div className="flex flex-wrap gap-1.5">
            {items.map((tech) => (
                <span key={tech} className="rounded bg-cyan-500/15 px-2 py-0.5 text-xs font-medium text-cyan-100 ring-1 ring-cyan-400/30">
                    {tech}
                </span>
            ))}
        </div>
    );
}

export function BulletList({ items }: { items: string[] }) {
    return (
        <ul className="space-y-1 text-sm text-neutral-200">
            {items.map((item) => (
                <li key={item} className="flex items-start gap-2">
                    <span className="mt-0.5 text-cyan-400" aria-hidden>▸</span>
                    <span>{item}</span>
                </li>
            ))}
        </ul>
    );
}

export function ActionButton({ children, onClick, href }: { children: React.ReactNode; onClick?: () => void; href?: string }) {
    const cls =
        'inline-flex items-center gap-2 rounded border border-cyan-400/50 bg-cyan-900/50 px-4 py-2 text-sm font-bold uppercase tracking-wide text-cyan-100 transition-all hover:border-cyan-300 hover:bg-cyan-700/60 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-300';
    if (href) {
        return (
            <a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer" className={cls}>
                {children}
            </a>
        );
    }
    return (
        <button onClick={onClick} className={cls}>
            {children}
        </button>
    );
}

// Carte dépliable (compétences, projets)
export function Accordion({
    title,
    subtitle,
    open,
    onToggle,
    children,
}: {
    title: string;
    subtitle?: string;
    open: boolean;
    onToggle: () => void;
    children: React.ReactNode;
}) {
    return (
        <div className={`rounded-md border transition-colors ${open ? 'border-cyan-400/60 bg-cyan-950/60' : 'border-cyan-500/25 bg-cyan-950/30 hover:border-cyan-400/50'}`}>
            <button
                onClick={onToggle}
                aria-expanded={open}
                className="flex w-full items-start justify-between gap-3 p-4 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-300"
            >
                <div>
                    <h3 className="text-base font-bold text-white">{title}</h3>
                    {subtitle && <p className="mt-0.5 text-sm text-cyan-200/80">{subtitle}</p>}
                </div>
                <span className={`mt-1 text-cyan-400 transition-transform ${open ? 'rotate-90' : ''}`} aria-hidden>▶</span>
            </button>
            {open && <div className="space-y-4 border-t border-cyan-500/20 px-4 pb-4 pt-3">{children}</div>}
        </div>
    );
}

export function Tabs<T extends string>({ tabs, active, onChange }: { tabs: { id: T; label: string }[]; active: T; onChange: (id: T) => void }) {
    return (
        <div className="mb-5 flex gap-1 border-b border-cyan-500/30" role="tablist">
            {tabs.map((t) => (
                <button
                    key={t.id}
                    role="tab"
                    aria-selected={active === t.id}
                    onClick={() => onChange(t.id)}
                    className={`-mb-px border-b-2 px-4 pb-2 font-mono text-sm font-bold uppercase tracking-wide transition-colors ${active === t.id ? 'border-cyan-400 text-white' : 'border-transparent text-cyan-200/60 hover:text-cyan-100'}`}
                >
                    {t.label}
                </button>
            ))}
        </div>
    );
}
