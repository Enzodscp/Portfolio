"use client";

import { useMenu } from '@/context/MenuContext';
import { useState } from 'react';

export default function MainMenu() {
    const { setActiveMenu } = useMenu();
    // On stocke l'index de l'élément survolé pour appliquer des effets dynamiques
    const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

    // Définition de tes choix de menu typés "NFSU"
    const menuItems = [
        { label: 'GO UNDERGROUND', action: () => setActiveMenu('PROJECTS') },
        { label: 'CUSTOMIZE RIDE', action: () => setActiveMenu('SKILLS') },
        { label: 'STATISTICS', action: () => setActiveMenu('SKILLS') }, // Tu pourras créer un onglet Expérience plus tard
        { label: 'PLAY ONLINE', action: () => setActiveMenu('CONTACT') },
    ];

    return (
        <div className="flex flex-col items-end gap-2 select-none">

            {/* Petit entête de section discret style HUD de jeu */}
            <div className="text-xs font-mono tracking-widest text-cyan-500/60 mb-4 font-bold">
                [ SELECT MODE ] ------------------
            </div>

            <div className="flex flex-col gap-4 w-full">
                {menuItems.map((item, index) => {
                    const isHovered = hoveredIndex === index;

                    return (
                        <button
                            key={index}
                            onClick={item.action}
                            onMouseEnter={() => setHoveredIndex(index)}
                            onMouseLeave={() => setHoveredIndex(null)}
                            className="relative text-right w-full focus:outline-none group"
                        >
                            {/* Le texte du bouton */}
                            <span
                                className={`block text-4xl font-black tracking-tighter uppercase transition-all duration-150 ease-out origin-right italic
                  ${isHovered
                                        ? 'text-white scale-105 translate-x-[-16px] drop-shadow-[0_0_12px_rgba(34,211,238,0.8)]'
                                        : 'text-cyan-200/40'
                                    }`}
                                style={{
                                    // Un léger effet penché supplémentaire typique des menus de course
                                    transform: isHovered ? 'skewX(-10deg) scale(1.05)' : 'skewX(-10deg)',
                                }}
                            >
                                {item.label}
                            </span>

                            {/* Petite barre de sélection "Néon" qui s'allume à gauche du texte quand on survole */}
                            <div
                                className={`absolute right-0 top-1/2 -translate-y-1/2 h-1 bg-cyan-400 shadow-[0_0_15px_#22d3ee] transition-all duration-150 ease-out rounded-full
                  ${isHovered ? 'w-8 opacity-100' : 'w-0 opacity-0'}`}
                            />
                        </button>
                    );
                })}
            </div>

            {/* Description dynamique en bas du menu (Style NFSU) */}
            <div className="mt-8 text-xs font-mono text-neutral-500 text-right max-w-xs h-8 transition-all duration-200">
                {hoveredIndex === 0 && "Accéder à la liste de mes projets web, de mes applications et de mes codes sources."}
                {hoveredIndex === 1 && "Explorer mon arbre de compétences, mes technos favorites et mes outils de dev."}
                {hoveredIndex === 2 && "Consulter mes statistiques de parcours, mes diplômes et mes expériences pro."}
                {hoveredIndex === 3 && "Rejoindre le salon multijoueur pour me contacter ou télécharger mon CV."}
                {hoveredIndex === null && "Utiliser la souris pour naviguer dans le garage..."}
            </div>

        </div>
    );
}