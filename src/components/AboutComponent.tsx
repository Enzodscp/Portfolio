"use client";

import { portfolioData } from '@/data/portfolio';
import { useState } from 'react';
import { SectionHeader, Card, BulletList, Tabs } from './ui';

type Tab = 'education' | 'experience';

export default function AboutComponent() {
    const [activeTab, setActiveTab] = useState<Tab>('education');

    return (
        <div>
            <SectionHeader title="Mon parcours" subtitle="Formation et expériences professionnelles." />

            <Tabs<Tab>
                tabs={[
                    { id: 'education', label: 'Formation' },
                    { id: 'experience', label: 'Expérience pro' },
                ]}
                active={activeTab}
                onChange={setActiveTab}
            />

            <div className="space-y-3">
                {activeTab === 'education' &&
                    portfolioData.education.map((edu) => (
                        <Card key={edu.institution}>
                            <div className="flex items-start justify-between gap-3">
                                <h3 className="text-base font-bold text-white">{edu.institution}</h3>
                                <span className="shrink-0 font-mono text-xs text-cyan-300">{edu.period}</span>
                            </div>
                            <p className="mt-0.5 text-sm font-medium text-cyan-200">{edu.field}</p>
                            <p className="mt-2 text-sm text-neutral-200">{edu.description}</p>
                        </Card>
                    ))}

                {activeTab === 'experience' &&
                    portfolioData.experiences.map((exp) => (
                        <Card key={exp.company}>
                            <div className="flex items-start justify-between gap-3">
                                <div>
                                    <h3 className="text-base font-bold text-white">{exp.position}</h3>
                                    <p className="text-sm font-medium text-cyan-200">{exp.company}</p>
                                </div>
                                <span className="shrink-0 font-mono text-xs text-cyan-300">{exp.duration}</span>
                            </div>
                            <p className="my-3 text-sm text-neutral-200">{exp.description}</p>
                            <BulletList items={exp.responsibilities} />
                        </Card>
                    ))}
            </div>
        </div>
    );
}
