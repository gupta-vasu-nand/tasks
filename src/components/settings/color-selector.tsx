'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Pipette } from 'lucide-react';
import { cn } from '@/lib/utils/cn';

interface ColorSelectorProps {
    value: string;
    onChange: (color: string) => void;
}

const presetColors = [
    '#6366f1', '#8b5cf6', '#a855f7', '#d946ef',
    '#ec4899', '#f43f5e', '#ef4444', '#f97316',
    '#f59e0b', '#eab308', '#84cc16', '#22c55e',
    '#10b981', '#14b8a6', '#06b6d4', '#0ea5e9',
    '#3b82f6', '#2563eb', '#1d4ed8', '#1e40af',
    '#7c3aed', '#6d28d9', '#5b21b6', '#4c1d95',
    '#be123c', '#9d174d', '#831843', '#701a75',
    '#4a044e', '#3b0764', '#1e1b4b', '#172554',
];

export function ColorSelector({ value, onChange }: ColorSelectorProps) {
    const [customColor, setCustomColor] = useState(value);
    const [showCustomInput, setShowCustomInput] = useState(false);

    const handleCustomColorChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const color = e.target.value;
        setCustomColor(color);
        onChange(color);
    };

    return (
        <div className="space-y-4">
            {/* Preset Colors */}
            <div className="grid grid-cols-8 gap-2">
                {presetColors.map((color) => (
                    <motion.button
                        key={color}
                        whileHover={{ scale: 1.15 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={() => onChange(color)}
                        className={cn(
                            "w-8 h-8 rounded-lg relative transition-all duration-200",
                            "hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary",
                            value === color && "ring-2 ring-offset-2 ring-primary"
                        )}
                        style={{ backgroundColor: color }}
                    >
                        {value === color && (
                            <Check className="w-4 h-4 text-white absolute inset-0 m-auto" />
                        )}
                    </motion.button>
                ))}
            </div>

            {/* Custom Color Input */}
            <div className="flex items-center space-x-3">
                <button
                    onClick={() => setShowCustomInput(!showCustomInput)}
                    className={cn(
                        "inline-flex items-center space-x-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all",
                        showCustomInput
                            ? "bg-primary text-primary-foreground"
                            : "bg-muted text-muted-foreground hover:bg-secondary hover:text-foreground"
                    )}
                >
                    <Pipette className="w-4 h-4" />
                    <span>Custom Color</span>
                </button>

                <div
                    className="w-10 h-10 rounded-xl border-2 border-border"
                    style={{ backgroundColor: value }}
                />

                <code className="text-sm text-muted-foreground font-mono">
                    {value}
                </code>
            </div>

            {/* Custom Color Picker */}
            {showCustomInput && (
                <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="flex items-center space-x-4"
                >
                    <input
                        type="color"
                        value={customColor}
                        onChange={handleCustomColorChange}
                        className="w-16 h-10 rounded-lg border border-input cursor-pointer"
                    />
                    <input
                        type="text"
                        value={customColor}
                        onChange={(e) => {
                            setCustomColor(e.target.value);
                            if (/^#[0-9A-F]{6}$/i.test(e.target.value)) {
                                onChange(e.target.value);
                            }
                        }}
                        placeholder="#000000"
                        className="flex-1 px-4 py-2.5 rounded-xl border border-input bg-transparent text-sm font-mono focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent placeholder:text-muted-foreground"
                    />
                </motion.div>
            )}
        </div>
    );
}