'use client';

import { useEffect } from 'react';
import { useThemeStore } from '@/store/theme-store';
import { useAuthStore } from '@/store/auth-store';
import { updateUserTheme } from '@/lib/firebase/firestore';
import { applyTheme } from '@/lib/utils/theme';

export function useTheme() {
    const { theme, setTheme, resetTheme } = useThemeStore();
    const userProfile = useAuthStore((state) => state.userProfile);

    useEffect(() => {
        applyTheme(theme);
    }, [theme]);

    const handleSetTheme = async (updates: Partial<typeof theme>) => {
        setTheme(updates);

        if (userProfile) {
            const newTheme = { ...theme, ...updates };
            try {
                await updateUserTheme(userProfile.uid, newTheme);
            } catch (error) {
                console.error('Error saving theme:', error);
            }
        }
    };

    const handleResetTheme = async () => {
        resetTheme();

        if (userProfile) {
            try {
                await updateUserTheme(userProfile.uid, {
                    primary: '#6366f1',
                    secondary: '#f1f5f9',
                    gradient: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
                    darkMode: false,
                    fontSize: 'medium',
                });
            } catch (error) {
                console.error('Error resetting theme:', error);
            }
        }
    };

    return {
        theme,
        setTheme: handleSetTheme,
        resetTheme: handleResetTheme,
    };
}