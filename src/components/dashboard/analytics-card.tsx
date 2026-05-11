'use client';

import { motion } from 'framer-motion';
import { cn } from '@/lib/utils/cn';

interface AnalyticsCardProps {
    title: string;
    value: string | number;
    description?: string;
    icon: React.ReactNode;
    trend?: 'up' | 'down' | 'stable';
    trendValue?: string;
    color?: string;
    className?: string;
}

export function AnalyticsCard({
    title,
    value,
    description,
    icon,
    trend,
    trendValue,
    color = 'bg-primary',
    className,
}: AnalyticsCardProps) {
    return (
        <motion.div
            whileHover={{ y: -2 }}
            className={cn(
                "bg-card rounded-2xl border border-border p-6 transition-shadow hover:shadow-lg",
                className
            )}
        >
            <div className="flex items-start justify-between mb-4">
                <div className={cn(
                    "w-12 h-12 rounded-xl flex items-center justify-center",
                    color,
                    "bg-opacity-10" // Note: If you pass semantic variables like bg-primary, this still works, but you can also pass arbitrary classes like bg-primary/10
                )}>
                    <div className={cn(color.replace('bg-', 'text-'))}>
                        {icon}
                    </div>
                </div>
                {trend && (
                    <div className={cn(
                        "flex items-center space-x-1 text-sm font-medium",
                        trend === 'up' && "text-success",
                        trend === 'down' && "text-destructive",
                        trend === 'stable' && "text-muted-foreground"
                    )}>
                        <span>{trendValue}</span>
                        {trend === 'up' && (
                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                            </svg>
                        )}
                        {trend === 'down' && (
                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 17h8m0 0V9m0 8l-8-8-4 4-6-6" />
                            </svg>
                        )}
                    </div>
                )}
            </div>

            <div className="space-y-1">
                <div className="text-3xl font-bold text-foreground">
                    {value}
                </div>
                <div className="text-sm font-medium text-muted-foreground">
                    {title}
                </div>
                {description && (
                    <div className="text-xs text-muted-foreground/80">
                        {description}
                    </div>
                )}
            </div>
        </motion.div>
    );
}