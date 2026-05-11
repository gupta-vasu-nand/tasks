'use client';

import { useState, useEffect, useRef } from 'react';
import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
} from 'recharts';
import { Task } from '@/types/task';
import { getLastNDays, formatDate } from '@/lib/utils/date';

interface ProductivityChartProps {
    tasks: Task[];
}

export function ProductivityChart({ tasks }: ProductivityChartProps) {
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
        const total = tasks.length;
        const rate = total > 0 ? Math.round((completed / total) * 100) : 0;

        return {
            date: new Date(date).toLocaleDateString('en-US', { weekday: 'short' }),
            rate,
            completed,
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
                <LineChart data={data} margin={{ top: 5, right: 10, left: 0, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                    <XAxis
                        dataKey="date"
                        tick={{ fontSize: 12, fill: 'var(--muted-foreground)' }}
                        tickLine={false}
                    />
                    <YAxis
                        tick={{ fontSize: 12, fill: 'var(--muted-foreground)' }}
                        tickLine={false}
                        domain={[0, 100]}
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
                    <Line
                        type="monotone"
                        dataKey="rate"
                        stroke="var(--primary)"
                        strokeWidth={2}
                        dot={{ fill: 'var(--primary)', r: 4 }}
                        activeDot={{ r: 6, fill: 'var(--primary)' }}
                    />
                </LineChart>
            </ResponsiveContainer>
        </div>
    );
}