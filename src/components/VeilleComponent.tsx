"use client";

import { portfolioData } from '@/data/portfolio';
import { useState } from 'react';
import { SectionHeader, Accordion, Label, BulletList } from './ui';

export default function VeilleComponent() {
    const [expanded, setExpanded] = useState<number | null>(0);

    return (
        <div>
            <SectionHeader title="Veille techno" subtitle="Sujets suivis dans le cadre du BTS SIO." />

            <div className="space-y-2">
                {portfolioData.veilles.map((v, idx) => {
                    const done = v.status === 'Terminée';
                    return (
                        <Accordion
                            key={v.title}
                            title={v.title}
                            subtitle={v.status}
                            open={expanded === idx}
                            onToggle={() => setExpanded(expanded === idx ? null : idx)}
                        >
                            {!done && v.axes.length === 0 ? (
                                <p className="text-sm text-neutral-300">
                                    Sujet en cours de définition — bientôt disponible.
                                </p>
                            ) : (
                                <>
                                    {v.problematique && (
                                        <div>
                                            <Label>Problématique</Label>
                                            <p className="text-sm italic text-neutral-100">{v.problematique}</p>
                                        </div>
                                    )}
                                    {v.axes.length > 0 && (
                                        <div>
                                            <Label>Axes</Label>
                                            <BulletList items={v.axes} />
                                        </div>
                                    )}
                                    {v.conclusion && (
                                        <div className="rounded border border-cyan-400/30 bg-cyan-400/10 p-3">
                                            <Label>Conclusion</Label>
                                            <p className="text-sm text-white">{v.conclusion}</p>
                                        </div>
                                    )}
                                </>
                            )}
                        </Accordion>
                    );
                })}
            </div>
        </div>
    );
}
