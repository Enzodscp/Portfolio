"use client";

import { portfolioData } from '@/data/portfolio';
import { useState } from 'react';
import { SectionHeader, Accordion, ActionButton, Label, Tags } from './ui';

// Tableau de synthèse officiel (PDF statique dans public/synthese).
// Pour le mettre à jour : remplacer le fichier, même nom.
const SYNTHESE_PATH = '/synthese/Tableau_de_synthese_BTS_SIO_2026.pdf';

export default function SkillsComponent() {
    const [expandedSkill, setExpandedSkill] = useState<number | null>(0);

    return (
        <div>
            <SectionHeader title="Compétences" subtitle="Tableau de synthèse des compétences majeures." />

            <div className="mb-5 flex flex-wrap gap-3">
                <ActionButton href={SYNTHESE_PATH}>Ouvrir le tableau</ActionButton>
                <a
                    href={SYNTHESE_PATH}
                    download="Tableau_de_synthese_BTS_SIO_2026_Enzo_Colombet_Descorps.pdf"
                    className="inline-flex items-center gap-2 rounded border border-cyan-400/50 bg-cyan-900/50 px-4 py-2 text-sm font-bold uppercase tracking-wide text-cyan-100 transition-all hover:border-cyan-300 hover:bg-cyan-700/60 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-300"
                >
                    Télécharger (PDF)
                </a>
            </div>

            {/* Aperçu intégré (masqué sur petit écran, où le PDF s'ouvre mal en iframe) */}
            <div className="mb-5 hidden overflow-hidden rounded-md border border-cyan-500/25 sm:block">
                <iframe src={`${SYNTHESE_PATH}#view=FitH`} title="Tableau de synthèse BTS SIO 2026" className="h-[520px] w-full bg-white" />
            </div>

            <div className="space-y-2">
                {portfolioData.skills.map((skill, idx) => (
                    <Accordion
                        key={skill.name}
                        title={skill.name}
                        subtitle={skill.category}
                        open={expandedSkill === idx}
                        onToggle={() => setExpandedSkill(expandedSkill === idx ? null : idx)}
                    >
                        <p className="text-sm text-neutral-200">{skill.description}</p>
                        <Tags items={skill.technologies} />
                        <div>
                            <Label>Mise en œuvre</Label>
                            <p className="text-sm text-neutral-200">{skill.impact}</p>
                        </div>
                    </Accordion>
                ))}
            </div>
        </div>
    );
}
