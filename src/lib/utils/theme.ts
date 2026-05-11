import { UserTheme } from '@/types/user';

export function applyTheme(theme: UserTheme) {
    if (typeof document === 'undefined') return;

    const root = document.documentElement;

    // Apply primary color
    root.style.setProperty('--primary', theme.primary);
    root.style.setProperty('--ring', theme.primary);

    // Apply secondary color
    root.style.setProperty('--secondary', theme.secondary);

    // Apply dark mode
    if (theme.darkMode) {
        root.classList.add('dark');
    } else {
        root.classList.remove('dark');
    }

    // Apply font size
    const fontSizeMap = {
        small: '14px',
        medium: '16px',
        large: '18px',
    };
    root.style.fontSize = fontSizeMap[theme.fontSize || 'medium'];

    // Apply gradient
    if (theme.gradient) {
        root.style.setProperty('--gradient-primary', theme.gradient);
    }
}

export function generateGradient(color1: string, color2: string, angle: number = 135): string {
    return `linear-gradient(${angle}deg, ${color1}, ${color2})`;
}

export function getContrastColor(hexColor: string): string {
    const r = parseInt(hexColor.slice(1, 3), 16);
    const g = parseInt(hexColor.slice(3, 5), 16);
    const b = parseInt(hexColor.slice(5, 7), 16);

    const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;

    return luminance > 0.5 ? '#000000' : '#FFFFFF';
}

export function hexToRgb(hex: string): { r: number; g: number; b: number } {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result ? {
        r: parseInt(result[1], 16),
        g: parseInt(result[2], 16),
        b: parseInt(result[3], 16),
    } : { r: 0, g: 0, b: 0 };
}