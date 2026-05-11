'use client';

import { useState, useEffect, useRef } from 'react';
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    Legend,
} from 'recharts';
import { Task } from '@/types/task';
import { getLastNDays } from '@/lib/utils/date';

interface WeeklyChartProps {
    tasks: Task[];
}

export function WeeklyChart({ tasks }: WeeklyChartProps) {
    const containerRef = useRef<HTMLDivElement>(null);
    const [dimensions, setDimensions] = useState({ width: 0, height: 0 });

    useEffect(() => {
        const updateDimensions = () => {
            if (containerRef.current) {
                const { width, height } = containerRef.current.getBoundingClientRect();
                if (width > 0 && height > 0) {
                    setDimensions({ width, height });
                }
            }
        };

        updateDimensions();
        const resizeObserver = new ResizeObserver(updateDimensions);

        if (containerRef.current) {
            resizeObserver.observe(containerRef.current);
        }

        return () => resizeObserver.disconnect();
    }, []);

    const last7Days = getLastNDays(7);

    const data = last7Days.map(date => {
        const completed = tasks.filter(t => t.completedDates.includes(date)).length;
        const skipped = tasks.filter(t => t.skippedDates.includes(date)).length;
        const pending = tasks.length - completed - skipped;

        return {
            date: new Date(date).toLocaleDateString('en-US', { weekday: 'short' }),
            Completed: completed,
            Skipped: skipped,
            Pending: pending,
        };
    });

    if (dimensions.width === 0 || dimensions.height === 0) {
        return (
            <div ref={containerRef} className="h-64 w-full animate-pulse bg-muted rounded-xl" />
        );
    }

    return (
        <div ref={containerRef} className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data} margin={{ top: 5, right: 10, left: 0, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                    <XAxis
                        dataKey="date"
                        tick={{ fontSize: 12, fill: 'var(--muted-foreground)' }}
                        tickLine={false}
                    />
                    <YAxis
                        tick={{ fontSize: 12, fill: 'var(--muted-foreground)' }}
                        tickLine={false}
                    />
                    <Tooltip
                        contentStyle={{
                            backgroundColor: 'var(--card)',
                            border: '1px solid var(--border)',
                            borderRadius: '12px',
                            color: 'var(--card-foreground)'
                        }}
                        itemStyle={{
                            color: 'var(--foreground)'
                        }}
                    />
                    <Legend wrapperStyle={{ paddingTop: '10px' }} />
                    <Bar dataKey="Completed" fill="var(--success)" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="Skipped" fill="var(--destructive)" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="Pending" fill="var(--muted-foreground)" radius={[4, 4, 0, 0]} />
                </BarChart>
            </ResponsiveContainer>
        </div>
    );
}