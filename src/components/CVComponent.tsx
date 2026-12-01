"use client";

import { portfolioData } from '@/data/portfolio';
import { SectionHeader, Card, Label, ActionButton } from './ui';

// Le CV est un PDF statique (public/cv). Pour le mettre à jour : remplacer le fichier, même nom.
const CV_PATH = '/cv/CV_Enzo_Colombet_Descorps.pdf';

export default function CVComponent() {
    const groups = [
        { title: 'Front-end', items: 'React • Next.js • TypeScript • Tailwind' },
        { title: 'Back-end', items: 'Node.js • PHP • SQL' },
        { title: 'IA', items: 'Python • PyTorch (RL) • Ollama en local' },
        { title: 'Outils', items: 'Git • GitHub • Figma • VS Code' },
    ];

    return (
        <div>
            <SectionHeader title="Mon CV" subtitle={portfolioData.profile.tagline} />

            <div className="mb-5 flex flex-wrap gap-3">
                <ActionButton href={CV_PATH}>Ouvrir le CV</ActionButton>
                <a
                    href={CV_PATH}
                    download="CV_Enzo_Colombet_Descorps.pdf"
                    className="inline-flex items-center gap-2 rounded border border-cyan-400/50 bg-cyan-900/50 px-4 py-2 text-sm font-bold uppercase tracking-wide text-cyan-100 transition-all hover:border-cyan-300 hover:bg-cyan-700/60 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-300"
                >
                    Télécharger (PDF)
                </a>
            </div>

            {/* Aperçu intégré (masqué sur petit écran, où le PDF s'ouvre mal en iframe) */}
            <div className="mb-5 hidden overflow-hidden rounded-md border border-cyan-500/25 sm:block">
                <iframe src={`${CV_PATH}#view=FitH`} title="CV d'Enzo Colombet Descorps" className="h-[520px] w-full bg-white" />
            </div>

            <Card>
                <h3 className="mb-1 text-lg font-bold text-white">{portfolioData.profile.title}</h3>
                <p className="mb-4 text-sm text-neutral-200">
                    BTS SIO option SLAM, en recherche d'alternance. Développement web front-end, notions de back-end, IA en local.
                </p>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {groups.map((g) => (
                        <div key={g.title} className="rounded border border-cyan-500/20 bg-black/30 p-3">
                            <Label>{g.title}</Label>
                            <p className="text-sm text-neutral-100">{g.items}</p>
                        </div>
                    ))}
                </div>
            </Card>
        </div>
    );
}
