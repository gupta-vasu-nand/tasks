'use client';

import { useEffect } from 'react';
import { UserTheme } from '@/types/user';
import {
    CheckCircle2,
    Clock,
    BarChart3,
    ListTodo,
} from 'lucide-react';

interface ThemePickerProps {
    theme: UserTheme;
}

export function ThemePicker({ theme }: ThemePickerProps) {
    // Apply preview theme changes in real-time
    useEffect(() => {
        const root = document.documentElement;
        root.style.setProperty('--primary', theme.primary);

        if (theme.darkMode) {
            root.classList.add('dark');
        } else {
            root.classList.remove('dark');
        }
    }, [theme]);

    return (
        <div className="space-y-4">
            {/* UI Preview */}
            <div className="rounded-2xl overflow-hidden border border-border bg-background transition-colors duration-300">
                {/* Mock Header */}
                <div
                    className="p-4 flex items-center justify-between"
                    style={{ background: theme.gradient || theme.primary }}
                >
                    <div className="flex items-center space-x-2">
                        <div className="w-3 h-3 rounded-full bg-white/30" />
                        <div className="w-20 h-3 rounded-full bg-white/30" />
                    </div>
                    <div className="w-8 h-8 rounded-full bg-white/30" />
                </div>

                {/* Mock Content */}
                <div className="p-4 space-y-3">
                    {/* Task Card Mock */}
                    <div
                        className="p-3 rounded-xl border bg-card transition-colors duration-300"
                        style={{
                            borderColor: theme.primary + '30',
                        }}
                    >
                        <div className="flex items-center space-x-3">
                            <div
                                className="w-4 h-4 rounded"
                                style={{ backgroundColor: theme.primary }}
                            />
                            <div className="flex-1">
                                <div
                                    className="h-3 rounded-full w-3/4 mb-2"
                                    style={{ backgroundColor: theme.primary + '40' }}
                                />
                                <div className="flex items-center space-x-2">
                                    <Clock className="w-3 h-3" style={{ color: theme.primary }} />
                                    <div
                                        className="h-2 rounded-full w-16"
                                        style={{ backgroundColor: theme.primary + '20' }}
                                    />
                                </div>
                            </div>
                            <div
                                className="w-8 h-8 rounded-lg"
                                style={{ backgroundColor: theme.primary + '20' }}
                            />
                        </div>
                    </div>

                    {/* Stats Mock */}
                    <div className="grid grid-cols-3 gap-2">
                        {[1, 2, 3].map((i) => (
                            <div
                                key={i}
                                className="p-2 rounded-lg"
                                style={{ backgroundColor: theme.primary + '10' }}
                            >
                                <div
                                    className="h-3 rounded-full w-8 mb-1"
                                    style={{ backgroundColor: theme.primary + '30' }}
                                />
                                <div
                                    className="h-2 rounded-full w-12"
                                    style={{ backgroundColor: theme.primary + '20' }}
                                />
                            </div>
                        ))}
                    </div>

                    {/* Buttons Mock */}
                    <div className="flex space-x-2">
                        <div
                            className="flex-1 h-8 rounded-lg"
                            style={{ background: theme.gradient || theme.primary }}
                        />
                        <div
                            className="flex-1 h-8 rounded-lg"
                            style={{
                                border: `1px solid ${theme.primary}30`,
                                backgroundColor: theme.primary + '10',
                            }}
                        />
                    </div>
                </div>
            </div>

            {/* Theme Info */}
            <div className="grid grid-cols-2 gap-3">
                <div className="p-3 bg-muted rounded-xl">
                    <div className="text-xs text-muted-foreground mb-1">
                        Primary Color
                    </div>
                    <div className="flex items-center space-x-2">
                        <div
                            className="w-4 h-4 rounded"
                            style={{ backgroundColor: theme.primary }}
                        />
                        <code className="text-xs font-mono text-foreground">{theme.primary}</code>
                    </div>
                </div>
                <div className="p-3 bg-muted rounded-xl">
                    <div className="text-xs text-muted-foreground mb-1">
                        Mode
                    </div>
                    <div className="text-sm font-medium text-foreground">
                        {theme.darkMode ? 'Dark' : 'Light'}
                    </div>
                </div>
            </div>
        </div>
    );
}