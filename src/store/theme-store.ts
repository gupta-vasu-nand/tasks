import { create } from 'zustand';
import { UserTheme } from '@/types/user';

interface ThemeState {
    theme: UserTheme;
    setTheme: (theme: Partial<UserTheme>) => void;
    resetTheme: () => void;
}

const defaultTheme: UserTheme = {
    primary: '#6366f1',
    secondary: '#f1f5f9',
    gradient: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
    darkMode: false,
    fontSize: 'medium',
};

export const useThemeStore = create<ThemeState>((set) => ({
    theme: defaultTheme,
    setTheme: (updates) => set((state) => ({
        theme: { ...state.theme, ...updates },
    })),
    resetTheme: () => set({ theme: defaultTheme }),
}));