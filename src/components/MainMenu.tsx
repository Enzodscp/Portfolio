"use client";

import { useMenu, MENU_ITEMS } from '@/context/MenuContext';
import { useEffect, useState } from 'react';

export default function MainMenu() {
    const { setActiveMenu } = useMenu();
    // Élément sélectionné : piloté par la souris ET les flèches du clavier (comme dans le jeu)
    const [selected, setSelected] = useState(0);

    useEffect(() => {
        const onKey = (e: KeyboardEvent) => {
            if (e.key === 'ArrowDown') {
                e.preventDefault();
                setSelected((i) => (i + 1) % MENU_ITEMS.length);
            } else if (e.key === 'ArrowUp') {
                e.preventDefault();
                setSelected((i) => (i - 1 + MENU_ITEMS.length) % MENU_ITEMS.length);
            } else if (e.key === 'Enter' && !(document.activeElement instanceof HTMLButtonElement || document.activeElement instanceof HTMLAnchorElement)) {
                // Si un bouton/lien a le focus, on laisse le navigateur gérer son clic
                setActiveMenu(MENU_ITEMS[selected].id);
            }
        };
        window.addEventListener('keydown', onKey);
        return () => window.removeEventListener('keydown', onKey);
    }, [selected, setActiveMenu]);

    return (
        <nav className="flex flex-col items-end select-none" aria-label="Menu principal">
            <div className="mb-4 font-mono text-xs font-bold tracking-widest text-cyan-400/80">
                [ SELECT MODE ] ──────────
            </div>

            <ul className="flex w-full flex-col gap-2">
                {MENU_ITEMS.map((item, index) => {
                    const isSelected = selected === index;
                    return (
                        <li key={item.id}>
                            <button
                                onClick={() => setActiveMenu(item.id)}
                                onMouseEnter={() => setSelected(index)}
                                onFocus={() => setSelected(index)}
                                className="relative w-full py-1 pr-12 text-right focus:outline-none"
                            >
                                <span
                                    className={`block origin-right whitespace-nowrap text-3xl font-black uppercase italic tracking-tighter transition-all duration-150 ease-out sm:text-5xl ${isSelected
                                        ? 'text-white drop-shadow-[0_0_12px_rgba(34,211,238,0.8)]'
                                        : 'text-cyan-100/50'
                                        }`}
                                    style={{ transform: isSelected ? 'skewX(-10deg) scale(1.05)' : 'skewX(-10deg)' }}
                                >
                                    {item.label}
                                </span>
                                {/* Barre néon de sélection */}
                                <span
                                    className={`absolute right-0 top-1/2 h-1 -translate-y-1/2 rounded-full bg-cyan-400 shadow-[0_0_15px_#22d3ee] transition-all duration-150 ${isSelected ? 'w-8 opacity-100' : 'w-0 opacity-0'}`}
                                />
                            </button>
                        </li>
                    );
                })}
            </ul>

            {/* Description de l'élément sélectionné (toujours visible) */}
            <p className="mt-6 min-h-[2.5rem] max-w-xs border-r-2 border-cyan-400 pr-3 text-right text-sm text-cyan-50/90">
                {MENU_ITEMS[selected].description}
            </p>
        </nav>
    );
}
