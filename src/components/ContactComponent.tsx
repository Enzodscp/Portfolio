"use client";

import { portfolioData } from '@/data/portfolio';
import { useMenu } from '@/context/MenuContext';
import { SectionHeader, Card, ActionButton } from './ui';

export default function ContactComponent() {
    const { setActiveMenu } = useMenu();
    const { profile } = portfolioData;

    const links = [
        { label: 'E-mail', value: profile.email, href: `mailto:${profile.email}` },
        { label: 'GitHub', value: profile.github.replace('https://', ''), href: profile.github },
        { label: 'LinkedIn', value: profile.linkedin.replace('https://', ''), href: profile.linkedin },
    ];

    return (
        <div>
            <SectionHeader title="Me contacter" subtitle="Une opportunité de stage, d'alternance ou un projet ? Écris-moi." />

            <div className="space-y-3">
                {links.map((l) => (
                    <a
                        key={l.label}
                        href={l.href}
                        target={l.href.startsWith('http') ? '_blank' : undefined}
                        rel="noopener noreferrer"
                        className="group flex items-center justify-between rounded-md border border-cyan-500/25 bg-cyan-950/40 p-4 transition-colors hover:border-cyan-300 hover:bg-cyan-900/50"
                    >
                        <div>
                            <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-cyan-400">{l.label}</p>
                            <p className="text-base font-semibold text-white">{l.value}</p>
                        </div>
                        <span className="text-cyan-400 transition-transform group-hover:translate-x-1" aria-hidden>→</span>
                    </a>
                ))}
            </div>

            <Card className="mt-6">
                <p className="mb-3 text-sm text-neutral-200">Besoin d'un résumé de mon profil ?</p>
                <ActionButton onClick={() => setActiveMenu('CV')}>Voir mon CV</ActionButton>
            </Card>
        </div>
    );
}
