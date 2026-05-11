export const PRESET_THEMES = [
    {
        name: 'Default Indigo',
        primary: '#6366f1',
        secondary: '#f1f5f9',
        gradient: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
        darkMode: false,
    },
    {
        name: 'Ocean Blue',
        primary: '#0ea5e9',
        secondary: '#f0f9ff',
        gradient: 'linear-gradient(135deg, #0ea5e9, #06b6d4)',
        darkMode: false,
    },
    {
        name: 'Forest Green',
        primary: '#22c55e',
        secondary: '#f0fdf4',
        gradient: 'linear-gradient(135deg, #22c55e, #10b981)',
        darkMode: false,
    },
    {
        name: 'Sunset Orange',
        primary: '#f97316',
        secondary: '#fff7ed',
        gradient: 'linear-gradient(135deg, #f97316, #ef4444)',
        darkMode: false,
    },
    {
        name: 'Royal Purple',
        primary: '#a855f7',
        secondary: '#faf5ff',
        gradient: 'linear-gradient(135deg, #a855f7, #d946ef)',
        darkMode: false,
    },
    {
        name: 'Midnight Dark',
        primary: '#818cf8',
        secondary: '#1e293b',
        gradient: 'linear-gradient(135deg, #818cf8, #6366f1)',
        darkMode: true,
    },
    {
        name: 'Rose Gold',
        primary: '#f43f5e',
        secondary: '#fff1f2',
        gradient: 'linear-gradient(135deg, #f43f5e, #ec4899)',
        darkMode: false,
    },
    {
        name: 'Emerald Dark',
        primary: '#34d399',
        secondary: '#064e3b',
        gradient: 'linear-gradient(135deg, #34d399, #10b981)',
        darkMode: true,
    },
] as const;

export const FONT_SIZES = {
    small: '14px',
    medium: '16px',
    large: '18px',
} as const;