'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import {
    format,
    eachDayOfInterval,
    subDays,
    getDay,
} from 'date-fns';
import { cn } from '@/lib/utils/cn';
import { Task } from '@/types/task';
import { formatDate } from '@/lib/utils/date';

interface HeatmapProps {
    tasks: Task[];
}

export function Heatmap({ tasks }: HeatmapProps) {
    const [hoveredDay, setHoveredDay] = useState<string | null>(null);

    // Generate last 12 weeks
    const today = new Date();
    const startDate = subDays(today, 84); // 12 weeks
    const days = eachDayOfInterval({ start: startDate, end: today });

    const getIntensity = (date: Date) => {
        const dateStr = formatDate(date);
        const completed = tasks.filter(t => t.completedDates.includes(dateStr)).length;
        const total = tasks.length;

        if (total === 0) return 0;
        const rate = completed / total;

        if (rate === 0) return 0;
        if (rate <= 0.25) return 1;
        if (rate <= 0.5) return 2;
        if (rate <= 0.75) return 3;
        return 4;
    };

    // Refactored to use semantic theme colors with varying opacities
    const intensityColors = [
        'bg-muted',
        'bg-success/30',
        'bg-success/50',
        'bg-success/70',
        'bg-success',
    ];

    // Group by weeks
    const weeks: Date[][] = [];
    let currentWeek: Date[] = [];

    days.forEach((day, index) => {
        if (index > 0 && getDay(day) === 1) {
            weeks.push(currentWeek);
            currentWeek = [];
        }
        currentWeek.push(day);
    });
    if (currentWeek.length > 0) {
        weeks.push(currentWeek);
    }

    const dayLabels = ['Mon', '', 'Wed', '', 'Fri', '', ''];

    return (
        <div className="bg-card rounded-2xl border border-border p-6">
            <h3 className="text-lg font-semibold text-foreground mb-4">
                Activity Heatmap
            </h3>

            <div className="flex space-x-1">
                {/* Day Labels */}
                <div className="flex flex-col space-y-1 mr-2">
                    {dayLabels.map((label, i) => (
                        <div key={i} className="h-3.5 flex items-center">
                            <span className="text-[10px] text-muted-foreground">{label}</span>
                        </div>
                    ))}
                </div>

                {/* Heatmap Grid */}
                <div className="flex space-x-1">
                    {weeks.map((week, weekIndex) => (
                        <div key={weekIndex} className="flex flex-col space-y-1">
                            {Array.from({ length: 7 }).map((_, dayIndex) => {
                                const day = week[dayIndex];
                                if (!day) {
                                    return <div key={dayIndex} className="w-3.5 h-3.5" />;
                                }

                                const intensity = getIntensity(day);
                                const dateStr = formatDate(day);
                                const isHovered = hoveredDay === dateStr;

                                return (
                                    <motion.div
                                        key={dayIndex}
                                        whileHover={{ scale: 1.3 }}
                                        onMouseEnter={() => setHoveredDay(dateStr)}
                                        onMouseLeave={() => setHoveredDay(null)}
                                        className={cn(
                                            "w-3.5 h-3.5 rounded-sm cursor-pointer transition-colors relative",
                                            intensityColors[intensity]
                                        )}
                                    >
                                        {isHovered && (
                                            <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-1 px-2 py-1 bg-foreground text-background text-[10px] rounded whitespace-nowrap z-10">
                                                {format(day, 'MMM d')}: {tasks.filter(t => t.completedDates.includes(dateStr)).length} completed
                                            </div>
                                        )}
                                    </motion.div>
                                );
                            })}
                        </div>
                    ))}
                </div>
            </div>

            {/* Legend */}
            <div className="flex items-center justify-end space-x-2 mt-4">
                <span className="text-xs text-muted-foreground">Less</span>
                {intensityColors.map((color, i) => (
                    <div key={i} className={cn("w-3 h-3 rounded-sm", color)} />
                ))}
                <span className="text-xs text-muted-foreground">More</span>
            </div>
        </div>
    );
}