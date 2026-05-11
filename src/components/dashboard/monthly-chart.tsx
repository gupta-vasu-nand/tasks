'use client';

import { useState, useEffect, useRef } from 'react';
import {
    AreaChart,
    Area,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
} from 'recharts';
import { Task } from '@/types/task';
import { formatDate } from '@/lib/utils/date';

interface MonthlyChartProps {
    tasks: Task[];
}

export function MonthlyChart({ tasks }: MonthlyChartProps) {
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

    const last30Days = [];
    for (let i = 29; i >= 0; i--) {
        const date = new Date();
        date.setDate(date.getDate() - i);
        const dateStr = formatDate(date);

        const completed = tasks.filter(t => t.completedDates.includes(dateStr)).length;
        const total = tasks.length;
        const rate = total > 0 ? Math.round((completed / total) * 100) : 0;

        last30Days.push({
            date: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
            completionRate: rate,
            completed,
        });
    }

    if (dimensions.width === 0 || dimensions.height === 0) {
        return (
            <div ref={containerRef} className="h-80 w-full animate-pulse bg-muted rounded-xl" />
        );
    }

    return (
        <div ref={containerRef} className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={last30Days} margin={{ top: 5, right: 10, left: 0, bottom: 5 }}>
                    <defs>
                        <linearGradient id="completionGradient" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="var(--primary)" stopOpacity={0.3} />
                            <stop offset="95%" stopColor="var(--primary)" stopOpacity={0} />
                        </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                    <XAxis
                        dataKey="date"
                        tick={{ fontSize: 11, fill: 'var(--muted-foreground)' }}
                        tickLine={false}
                        interval={6}
                    />
                    <YAxis
                        tick={{ fontSize: 11, fill: 'var(--muted-foreground)' }}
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
                    <Area
                        type="monotone"
                        dataKey="completionRate"
                        stroke="var(--primary)"
                        strokeWidth={2}
                        fill="url(#completionGradient)"
                    />
                </AreaChart>
            </ResponsiveContainer>
        </div>
    );
}