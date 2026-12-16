"use client";

import React, { createContext, useState, useContext, useEffect } from 'react';

export type MenuType = 'HOME' | 'ABOUT' | 'SKILLS' | 'PROJECTS' | 'VEILLE' | 'CV' | 'CONTACT';

// Source unique des rubriques : utilisée par le menu principal ET la barre de navigation.
export const MENU_ITEMS: { id: Exclude<MenuType, 'HOME'>; label: string; short: string; description: string }[] = [
    { id: 'ABOUT', label: 'Mon parcours', short: 'Parcours', description: "Formation BTS SIO SLAM et expériences professionnelles." },
    { id: 'SKILLS', label: 'Compétences', short: 'Compétences', description: "Tableau de synthèse de mes compétences." },
    { id: 'PROJECTS', label: 'Mes projets', short: 'Projets', description: "Projets menés chez SOREA et projets personnels." },
    { id: 'VEILLE', label: 'Veille techno', short: 'Veille', description: "Ma veille technologique : l'IA dans le jeu vidéo et l'anti-triche au niveau du noyau." },
    { id: 'CV', label: 'Mon CV', short: 'CV', description: "Mon CV à jour, à consulter ou télécharger en PDF." },
    { id: 'CONTACT', label: 'Me contacter', short: 'Contact', description: "E-mail, GitHub et LinkedIn pour discuter d'opportunités." },
];

interface MenuContextProps {
    activeMenu: MenuType;
    setActiveMenu: (menu: MenuType) => void;
}

const MenuContext = createContext<MenuContextProps | undefined>(undefined);

export function MenuProvider({ children }: { children: React.ReactNode }) {
    const [activeMenu, setActiveMenu] = useState<MenuType>('HOME');

    // Échap ramène toujours au menu principal (comme le "Back" d'un menu de jeu)
    useEffect(() => {
        const onKey = (e: KeyboardEvent) => {
            if (e.key === 'Escape') setActiveMenu('HOME');
        };
        window.addEventListener('keydown', onKey);
        return () => window.removeEventListener('keydown', onKey);
    }, []);

    // Remonte en haut de page à chaque changement de rubrique
    useEffect(() => {
        document.getElementById('panel-scroll')?.scrollTo({ top: 0 });
    }, [activeMenu]);

    return (
        <MenuContext.Provider value={{ activeMenu, setActiveMenu }}>
            {children}
        </MenuContext.Provider>
    );
}

export const useMenu = () => {
    const context = useContext(MenuContext);
    if (!context) {
        throw new Error("useMenu doit être utilisé à l'intérieur de MenuProvider");
    }
    return context;
};
