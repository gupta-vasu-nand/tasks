'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Plus, Trash2 } from 'lucide-react';
import { cn } from '@/lib/utils/cn';

interface GradientPickerProps {
    value: string;
    onChange: (gradient: string) => void;
}

const presetGradients = [
    'linear-gradient(135deg, #6366f1, #8b5cf6)',
    'linear-gradient(135deg, #f43f5e, #ec4899)',
    'linear-gradient(135deg, #06b6d4, #3b82f6)',
    'linear-gradient(135deg, #10b981, #14b8a6)',
    'linear-gradient(135deg, #f59e0b, #f97316)',
    'linear-gradient(135deg, #8b5cf6, #d946ef)',
    'linear-gradient(135deg, #ec4899, #6366f1)',
    'linear-gradient(135deg, #3b82f6, #06b6d4)',
    'linear-gradient(135deg, #ef4444, #f59e0b)',
    'linear-gradient(135deg, #22c55e, #10b981)',
    'linear-gradient(135deg, #6366f1, #ec4899)',
    'linear-gradient(135deg, #14b8a6, #06b6d4)',
];

export function GradientPicker({ value, onChange }: GradientPickerProps) {
    const [customGradient, setCustomGradient] = useState(false);
    const [gradientStr, setGradientStr] = useState(value);
    const [gradientAngle, setGradientAngle] = useState('135');
    const [color1, setColor1] = useState('#6366f1');
    const [color2, setColor2] = useState('#8b5cf6');

    const handleCustomGradient = () => {
        const gradient = `linear-gradient(${gradientAngle}deg, ${color1}, ${color2})`;
        setGradientStr(gradient);
        onChange(gradient);
    };

    return (
        <div className="space-y-4">
            {/* Preset Gradients */}
            <div className="grid grid-cols-4 gap-3">
                {presetGradients.map((gradient) => (
                    <motion.button
                        key={gradient}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => {
                            onChange(gradient);
                            setGradientStr(gradient);
                        }}
                        className={cn(
                            "h-16 rounded-xl relative overflow-hidden transition-all duration-200",
                            "hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary",
                            value === gradient && "ring-2 ring-offset-2 ring-primary"
                        )}
                        style={{ background: gradient }}
                    >
                        {value === gradient && (
                            <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                                <Check className="w-6 h-6 text-white" />
                            </div>
                        )}
                    </motion.button>
                ))}

                {/* Custom Gradient Button */}
                <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setCustomGradient(!customGradient)}
                    className={cn(
                        "h-16 rounded-xl border-2 border-dashed border-border flex items-center justify-center transition-all",
                        customGradient && "border-primary bg-primary/5"
                    )}
                >
                    <Plus className={cn(
                        "w-6 h-6",
                        customGradient ? "text-primary" : "text-muted-foreground"
                    )} />
                </motion.button>
            </div>

            {/* Custom Gradient Creator */}
            {customGradient && (
                <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="bg-muted rounded-xl p-4 space-y-4 border border-border"
                >
                    <div className="grid grid-cols-3 gap-4">
                        <div>
                            <label className="block text-xs font-medium text-muted-foreground mb-2">
                                Angle (deg)
                            </label>
                            <input
                                type="number"
                                value={gradientAngle}
                                onChange={(e) => {
                                    setGradientAngle(e.target.value);
                                    handleCustomGradient();
                                }}
                                className="w-full px-3 py-2 rounded-lg border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                            />
                        </div>
                        <div>
                            <label className="block text-xs font-medium text-muted-foreground mb-2">
                                Color 1
                            </label>
                            <input
                                type="color"
                                value={color1}
                                onChange={(e) => {
                                    setColor1(e.target.value);
                                    handleCustomGradient();
                                }}
                                className="w-full h-9 rounded-lg border border-input bg-background cursor-pointer"
                            />
                        </div>
                        <div>
                            <label className="block text-xs font-medium text-muted-foreground mb-2">
                                Color 2
                            </label>
                            <input
                                type="color"
                                value={color2}
                                onChange={(e) => {
                                    setColor2(e.target.value);
                                    handleCustomGradient();
                                }}
                                className="w-full h-9 rounded-lg border border-input bg-background cursor-pointer"
                            />
                        </div>
                    </div>

                    {/* Preview */}
                    <div
                        className="h-20 rounded-xl border border-border"
                        style={{ background: gradientStr }}
                    />

                    {/* Text Input for Custom Gradient */}
                    <div className="flex items-center space-x-2">
                        <input
                            type="text"
                            value={gradientStr}
                            onChange={(e) => {
                                setGradientStr(e.target.value);
                                onChange(e.target.value);
                            }}
                            placeholder="linear-gradient(135deg, #6366f1, #8b5cf6)"
                            className="flex-1 px-4 py-2.5 rounded-xl border border-input bg-transparent text-sm font-mono focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent placeholder:text-muted-foreground"
                        />
                    </div>
                </motion.div>
            )}

            {/* Current Gradient Display */}
            <div className="flex items-center space-x-3">
                <div
                    className="w-12 h-12 rounded-xl border-2 border-border"
                    style={{ background: value }}
                />
                <code className="text-xs text-muted-foreground font-mono flex-1 truncate">
                    {value}
                </code>
            </div>
        </div>
    );
}