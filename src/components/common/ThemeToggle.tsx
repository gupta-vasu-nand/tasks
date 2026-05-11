'use client';

import { Sun, Moon } from 'lucide-react';

interface ThemeToggleProps {
    isDarkMode: boolean;
    onToggle: () => void;
}

export function ThemeToggle({ isDarkMode, onToggle }: ThemeToggleProps) {
    return (
        <button
            onClick={onToggle}
            className={`relative p-2 rounded-lg transition-colors duration-300 ${isDarkMode
                    ? 'bg-amber-500/10 hover:bg-amber-500/20'
                    : 'bg-amber-500/10 hover:bg-amber-500/20'
                }`}
            aria-label={isDarkMode ? 'Switch to light mode' : 'Switch to dark mode'}
        >
            <div className="relative w-5 h-5">
                <Sun className={`w-5 h-5 absolute inset-0 transition-all duration-300 ${isDarkMode
                        ? 'opacity-0 rotate-90 scale-0'
                        : 'opacity-100 rotate-0 scale-100 text-amber-600'
                    }`} />
                <Moon className={`w-5 h-5 absolute inset-0 transition-all duration-300 ${isDarkMode
                        ? 'opacity-100 rotate-0 scale-100 text-amber-400'
                        : 'opacity-0 -rotate-90 scale-0'
                    }`} />
            </div>
        </button>
    );
}