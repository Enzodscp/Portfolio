"use client";

import { portfolioData, generateSkillsCSV } from '@/data/portfolio';
import { useState } from 'react';
import { SectionHeader, Accordion, ActionButton, Label, Tags } from './ui';

export default function SkillsComponent() {
    const [expandedSkill, setExpandedSkill] = useState<number | null>(0);

    const downloadSkillsAsCSV = () => {
        // BOM UTF-8 pour qu'Excel affiche correctement les accents
        const blob = new Blob(['﻿' + generateSkillsCSV()], { type: 'text/csv;charset=utf-8;' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = 'Tableau_Synthese_Competences.csv';
        link.click();
        URL.revokeObjectURL(url);
    };

    const openSkillsViewer = () => {
        const newWindow = window.open('', '_blank');
        if (!newWindow) return;
        newWindow.document.write(`<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <title>Tableau de Synthèse - Compétences</title>
    <style>
        body { font-family: Arial, sans-serif; margin: 20px; background: #0f172a; color: #e0f2fe; }
        h1 { color: #06b6d4; }
        table { width: 100%; border-collapse: collapse; margin-top: 20px; }
        th, td { padding: 12px; text-align: left; border: 1px solid #164e63; }
        th { background: #0c4a6e; color: #06b6d4; }
        tr:nth-child(even) { background: #082f49; }
        button { padding: 10px 20px; background: #06b6d4; color: #000; border: none; border-radius: 5px; cursor: pointer; font-weight: bold; }
        @media print { button { display: none; } }
    </style>
</head>
<body>
    <h1>Tableau de Synthèse - Compétences Majeures</h1>
    <button onclick="window.print()">Imprimer</button>
    <table>
        <thead><tr><th>Compétence</th><th>Catégorie</th><th>Description</th><th>Technologies</th><th>Mise en œuvre</th></tr></thead>
        <tbody>
            ${portfolioData.skills.map(skill => `
            <tr>
                <td><strong>${skill.name}</strong></td>
                <td>${skill.category}</td>
                <td>${skill.description}</td>
                <td>${skill.technologies.join(', ')}</td>
                <td>${skill.impact}</td>
            </tr>`).join('')}
        </tbody>
    </table>
</body>
</html>`);
        newWindow.document.close();
    };

    return (
        <div>
            <SectionHeader title="Compétences" subtitle="Tableau de synthèse des compétences majeures." />

            <div className="mb-5 flex flex-wrap gap-3">
                <ActionButton onClick={openSkillsViewer}>Ouvrir le tableau</ActionButton>
                <ActionButton onClick={downloadSkillsAsCSV}>Télécharger (CSV)</ActionButton>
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
