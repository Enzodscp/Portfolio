"use client";

import { portfolioData } from '@/data/portfolio';
import { useState } from 'react';
import { SectionHeader, Accordion, Card, Label, Tags, BulletList, Tabs } from './ui';

type Tab = 'company' | 'personal';

export default function ProjectsComponent() {
    const [activeTab, setActiveTab] = useState<Tab>('company');
    const [expandedProject, setExpandedProject] = useState<number | null>(0);
    const { company } = portfolioData;

    return (
        <div>
            <SectionHeader title="Mes projets" subtitle="Réalisations en entreprise et projets personnels." />

            <Tabs<Tab>
                tabs={[
                    { id: 'company', label: `En entreprise · ${company.name}` },
                    { id: 'personal', label: 'Personnels' },
                ]}
                active={activeTab}
                onChange={setActiveTab}
            />

            {activeTab === 'company' && (
                <>
                    {/* Présentation de l'entreprise */}
                    <Card className="mb-4 border-l-4 border-l-cyan-400">
                        <div className="mb-2 flex items-start justify-between gap-3">
                            <div>
                                <h3 className="text-lg font-bold text-white">{company.name}</h3>
                                <p className="text-sm text-cyan-200">{company.description}</p>
                            </div>
                            <span className="shrink-0 rounded bg-cyan-500/20 px-2 py-1 font-mono text-xs text-cyan-100">{company.reach}</span>
                        </div>
                        <dl className="mb-3 grid grid-cols-[auto_1fr] gap-x-3 gap-y-1 text-sm">
                            <dt className="text-cyan-300">Domaine</dt><dd className="text-neutral-200">{company.domainSize}</dd>
                            <dt className="text-cyan-300">Taille</dt><dd className="text-neutral-200">{company.sizeCategory}</dd>
                            <dt className="text-cyan-300">Focus</dt><dd className="text-neutral-200">{company.focus}</dd>
                        </dl>
                        <Label>Les trois piliers</Label>
                        <BulletList items={company.pillars} />
                    </Card>

                    <div className="space-y-2">
                        {portfolioData.projects.map((project, idx) => (
                            <Accordion
                                key={project.name}
                                title={project.name}
                                subtitle={project.objective}
                                open={expandedProject === idx}
                                onToggle={() => setExpandedProject(expandedProject === idx ? null : idx)}
                            >
                                <div>
                                    <Label>Technologies</Label>
                                    <Tags items={project.technologies} />
                                </div>
                                <div>
                                    <Label>Fonctionnalités</Label>
                                    <BulletList items={project.features} />
                                </div>
                                <div className="rounded border border-cyan-400/30 bg-cyan-400/10 p-3">
                                    <Label>Mon rôle</Label>
                                    <p className="text-sm font-semibold text-white">{project.results}</p>
                                </div>
                            </Accordion>
                        ))}
                    </div>
                </>
            )}

            {activeTab === 'personal' && (
                <div className="space-y-3">
                    {portfolioData.personalProjects.map((p) => (
                        <Card key={p.name}>
                            <h3 className="text-base font-bold text-white">{p.name}</h3>
                            <p className="mt-1 text-sm text-neutral-200">{p.description}</p>
                            {p.details && p.details.length > 0 && (
                                <div className="mt-3"><BulletList items={p.details} /></div>
                            )}
                            {p.technologies.length > 0 && (
                                <div className="mt-3"><Tags items={p.technologies} /></div>
                            )}
                            {p.link && (
                                <a href={p.link} target="_blank" rel="noopener noreferrer" className="mt-3 inline-block font-mono text-xs font-bold uppercase tracking-widest text-cyan-400 hover:text-white">
                                    [ Voir le projet → ]
                                </a>
                            )}
                        </Card>
                    ))}
                </div>
            )}
        </div>
    );
}
