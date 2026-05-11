'use client';

import { useEffect } from 'react';
import { useThemeStore } from '@/store/theme-store';

export function ThemeProvider({ children }: { children: React.ReactNode }) {
    const theme = useThemeStore((state) => state.theme);

    useEffect(() => {
        const root = document.documentElement;

        // Apply dark mode class
        if (theme.darkMode) {
            root.classList.add('dark');
        } else {
            root.classList.remove('dark');
        }

        // Apply primary color
        root.style.setProperty('--primary', theme.primary);
        root.style.setProperty('--ring', theme.primary);

        // Apply gradient
        if (theme.gradient) {
            root.style.setProperty('--gradient-primary', theme.gradient);
        }

        // Apply font size
        const fontSizeMap = {
            small: '14px',
            medium: '16px',
            large: '18px',
        };
        root.style.fontSize = fontSizeMap[theme.fontSize || 'medium'];

    }, [theme]);

    // Listen for system theme changes
    useEffect(() => {
        const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');

        const handleChange = (e: MediaQueryListEvent) => {
            if (!theme.darkMode) {
                if (e.matches) {
                    document.documentElement.classList.add('dark');
                } else {
                    document.documentElement.classList.remove('dark');
                }
            }
        };

        mediaQuery.addEventListener('change', handleChange);
        return () => mediaQuery.removeEventListener('change', handleChange);
    }, [theme.darkMode]);

    return <>{children}</>;
}