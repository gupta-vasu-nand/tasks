'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Sun, Moon, Monitor, Type, Contrast } from 'lucide-react';
import { cn } from '@/lib/utils/cn';
import { useThemeStore } from '@/store/theme-store';

export function AppearanceSettings() {
    const { theme, setTheme } = useThemeStore();
    const [activePreview, setActivePreview] = useState<'light' | 'dark'>(
        theme.darkMode ? 'dark' : 'light'
    );

    return (
        <div className="space-y-4">
            {/* Mode Selection */}
            <div className="grid grid-cols-2 gap-3">
                <button
                    onClick={() => {
                        setTheme({ darkMode: false });
                        setActivePreview('light');
                    }}
                    className={cn(
                        "p-4 rounded-xl border-2 transition-all text-left bg-card",
                        !theme.darkMode
                            ? "border-primary bg-primary/5"
                            : "border-border hover:border-primary/50"
                    )}
                >
                    <Sun className="w-6 h-6 mb-2 text-yellow-500" />
                    <div className="font-medium text-sm text-foreground">Light Mode</div>
                    <div className="text-xs text-muted-foreground mt-1">Bright and clean</div>
                </button>

                <button
                    onClick={() => {
                        setTheme({ darkMode: true });
                        setActivePreview('dark');
                    }}
                    className={cn(
                        "p-4 rounded-xl border-2 transition-all text-left bg-card",
                        theme.darkMode
                            ? "border-primary bg-primary/5"
                            : "border-border hover:border-primary/50"
                    )}
                >
                    <Moon className="w-6 h-6 mb-2 text-blue-500" />
                    <div className="font-medium text-sm text-foreground">Dark Mode</div>
                    <div className="text-xs text-muted-foreground mt-1">Easy on the eyes</div>
                </button>
            </div>

            {/* Font Size Slider */}
            <div className="p-4 bg-muted/50 rounded-xl border border-border">
                <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center space-x-2">
                        <Type className="w-4 h-4 text-muted-foreground" />
                        <span className="text-sm font-medium text-foreground">Font Size</span>
                    </div>
                    <span className="text-sm text-muted-foreground capitalize">{theme.fontSize || 'medium'}</span>
                </div>
                <div className="flex items-center space-x-2">
                    <span className="text-xs text-muted-foreground/70">A</span>
                    <input
                        type="range"
                        min="0"
                        max="2"
                        value={theme.fontSize === 'small' ? 0 : theme.fontSize === 'large' ? 2 : 1}
                        onChange={(e) => {
                            const value = parseInt(e.target.value);
                            setTheme({
                                fontSize: value === 0 ? 'small' : value === 2 ? 'large' : 'medium',
                            });
                        }}
                        className="flex-1 h-2 bg-input rounded-full appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-primary [&::-webkit-slider-thumb]:cursor-pointer"
                    />
                    <span className="text-lg text-muted-foreground/70">A</span>
                </div>
            </div>

            {/* Preview */}
            <div className={cn(
                "rounded-2xl transition-all overflow-hidden",
                // Dynamically apply dark class to trigger CSS variables in the preview scope
                activePreview === 'dark' ? "dark" : ""
            )}>
                <div className="p-6 bg-background border border-border rounded-2xl transition-colors duration-300">
                    <div className="space-y-4">
                        <div className="h-2 rounded-full w-3/4 bg-muted transition-colors duration-300" />
                        <div className="space-y-2">
                            <div className="h-2 rounded-full w-1/2 bg-muted transition-colors duration-300" />
                            <div className="h-2 rounded-full w-2/3 bg-muted transition-colors duration-300" />
                        </div>
                        <div
                            className="h-10 rounded-xl opacity-90"
                            style={{ background: theme.gradient || 'var(--primary)' }}
                        />
                    </div>
                </div>
            </div>
        </div>
    );
}