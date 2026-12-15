"use client";

import { useMenu, MENU_ITEMS } from '@/context/MenuContext';
import { portfolioData } from '@/data/portfolio';
import MainMenu from '@/components/MainMenu';
import AboutComponent from '@/components/AboutComponent';
import SkillsComponent from '@/components/SkillsComponent';
import ProjectsComponent from '@/components/ProjectsComponent';
import VeilleComponent from '@/components/VeilleComponent';
import CVComponent from '@/components/CVComponent';
import ContactComponent from '@/components/ContactComponent';

const SECTIONS = {
    ABOUT: AboutComponent,
    SKILLS: SkillsComponent,
    PROJECTS: ProjectsComponent,
    VEILLE: VeilleComponent,
    CV: CVComponent,
    CONTACT: ContactComponent,
};

function Key({ children }: { children: React.ReactNode }) {
    return (
        <kbd className="rounded border border-cyan-400/60 bg-cyan-950 px-1.5 py-0.5 text-[10px] font-bold text-white shadow-[0_0_6px_rgba(34,211,238,0.2)]">
            {children}
        </kbd>
    );
}

export default function GaragePortfolio() {
    const { activeMenu, setActiveMenu } = useMenu();
    const isHome = activeMenu === 'HOME';
    const Section = isHome ? null : SECTIONS[activeMenu];

    return (
        <div className="relative h-[100dvh] w-full overflow-hidden bg-black font-sans text-white">

            {/* 📺 Vidéo d'arrière-plan (pas de key : elle ne redémarre plus à chaque changement de menu) */}
            <video
                autoPlay
                muted
                loop
                playsInline
                preload="auto"
                poster="/video/fond_tunnel_2.webp?v=20261215"
                className="pointer-events-none absolute inset-0 z-0 h-full w-full object-cover"
            >
                <source src="/video/fond_tunnel_2.mp4?v=20261215" type="video/mp4" />
                <source src="/video/fond_tunnel_2.webm?v=20261215" type="video/webm" />
            </video>

            {/* Teinte bleutée globale ; plus sombre à droite quand on lit du contenu */}
            <div
                className={`pointer-events-none absolute inset-0 z-10 transition-opacity duration-300 bg-gradient-to-br from-cyan-950/40 via-transparent to-neutral-950/80`}
            />
            <div
                className={`pointer-events-none absolute inset-0 z-10 bg-gradient-to-l from-black/85 via-black/50 to-transparent transition-opacity duration-300 ${isHome ? 'opacity-0' : 'opacity-100'}`}
            />

            <div className="relative z-20 flex h-full flex-col">

                {/* ── BANDEAU SUPÉRIEUR : logo + navigation permanente ── */}
                <header className="flex h-16 shrink-0 items-stretch border-b border-cyan-500/30 bg-gradient-to-r from-cyan-950/90 via-cyan-950/60 to-black/40 backdrop-blur-sm">
                    <button
                        onClick={() => setActiveMenu('HOME')}
                        className="relative flex -translate-x-3 skew-x-[-12deg] items-center border-r border-cyan-400/40 bg-cyan-950/90 px-8 sm:px-12"
                        aria-label="Retour à l'accueil"
                    >
                        <span className="skew-x-[12deg] text-left font-black italic leading-none tracking-tighter">
                            <span className="text-lg text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">DEV://</span>
                            <span className="block font-mono text-[10px] not-italic tracking-[0.3em] text-cyan-400">UNDERGROUND</span>
                        </span>
                    </button>

                    <nav className="flex flex-1 items-stretch overflow-x-auto" aria-label="Rubriques">
                        {MENU_ITEMS.map((item) => {
                            const active = activeMenu === item.id;
                            return (
                                <button
                                    key={item.id}
                                    onClick={() => setActiveMenu(item.id)}
                                    aria-current={active ? 'page' : undefined}
                                    className={`relative shrink-0 px-4 font-mono text-xs font-bold uppercase tracking-widest transition-colors sm:px-5 ${active ? 'text-white' : 'text-cyan-200/60 hover:text-white'}`}
                                >
                                    {item.short}
                                    <span className={`absolute inset-x-3 bottom-0 h-[3px] bg-cyan-400 shadow-[0_0_8px_#22d3ee] transition-transform ${active ? 'scale-x-100' : 'scale-x-0'}`} />
                                </button>
                            );
                        })}
                    </nav>
                </header>

                {/* ── ZONE CENTRALE ── */}
                <main className="flex min-h-0 flex-1 justify-end">
                    {isHome ? (
                        <div className="flex w-full items-center justify-end px-6 sm:pr-16 lg:pr-24">
                            <div>
                                <p className="mb-8 text-right font-mono text-sm text-cyan-100/80">
                                    <span className="block text-2xl font-black not-italic text-white">{portfolioData.profile.title}</span>
                                    {portfolioData.profile.tagline}
                                </p>
                                <MainMenu />
                            </div>
                        </div>
                    ) : (
                        <div id="panel-scroll" className="h-full w-full overflow-y-auto border-l border-cyan-500/30 bg-black/60 backdrop-blur-md sm:w-[600px] lg:mr-16">
                            <div key={activeMenu} className="animate-[panelIn_200ms_ease-out] px-6 py-8 sm:px-8">
                                {Section && <Section />}
                            </div>
                        </div>
                    )}
                </main>

                {/* ── BARRE INFÉRIEURE (HUD) ── */}
                <footer className="shrink-0 font-mono text-xs text-cyan-400/90">
                    <div className="h-[2px] w-full bg-gradient-to-r from-cyan-500 via-cyan-500/40 to-transparent shadow-[0_0_8px_#06b6d4]" />
                    <div className="flex items-center justify-between gap-4 border-t border-cyan-950 bg-black/80 px-6 py-3 backdrop-blur-sm sm:px-12">
                        <div className="hidden items-center gap-6 sm:flex">
                            {isHome ? (
                                <>
                                    <span className="flex items-center gap-2"><Key>↑↓</Key><span className="font-bold uppercase tracking-wider text-neutral-300">Naviguer</span></span>
                                    <span className="flex items-center gap-2"><Key>↵</Key><span className="font-bold uppercase tracking-wider text-neutral-300">Sélectionner</span></span>
                                </>
                            ) : (
                                <button onClick={() => setActiveMenu('HOME')} className="group flex items-center gap-2">
                                    <Key>Esc</Key>
                                    <span className="font-bold uppercase tracking-wider text-neutral-300 transition-colors group-hover:text-white">Retour</span>
                                </button>
                            )}
                        </div>

                        <div className="flex items-center gap-6 sm:gap-8">
                            <a href={portfolioData.profile.github} target="_blank" rel="noopener noreferrer" className="font-bold uppercase tracking-widest transition-all hover:text-white hover:drop-shadow-[0_0_6px_#22d3ee]">
                                [ GitHub ]
                            </a>
                            <a href={portfolioData.profile.linkedin} target="_blank" rel="noopener noreferrer" className="font-bold uppercase tracking-widest transition-all hover:text-white hover:drop-shadow-[0_0_6px_#22d3ee]">
                                [ LinkedIn ]
                            </a>
                        </div>
                    </div>
                </footer>
            </div>
        </div>
    );
}
