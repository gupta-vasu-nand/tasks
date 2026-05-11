'use client';

import { useMemo } from 'react';
import { useTaskStore } from '@/store/task-store';
import {
    calculateDailyStats,
    calculateWeeklyStats,
    calculateTaskAnalytics,
    calculateProductivityScore,
} from '@/lib/utils/analytics';
import { getToday, getLastNDays } from '@/lib/utils/date';

export function useDashboard() {
    const tasks = useTaskStore((state) => state.tasks);

    const todayStats = useMemo(
        () => calculateDailyStats(tasks, getToday()),
        [tasks]
    );

    const weeklyStats = useMemo(
        () => calculateWeeklyStats(tasks),
        [tasks]
    );

    const taskAnalytics = useMemo(
        () => calculateTaskAnalytics(tasks),
        [tasks]
    );

    const productivity = useMemo(
        () => calculateProductivityScore(tasks),
        [tasks]
    );

    const last7Days = useMemo(
        () => getLastNDays(7).map(date => calculateDailyStats(tasks, date)),
        [tasks]
    );

    const completionTrend = useMemo(() => {
        const recentAvg = last7Days.slice(0, 3).reduce((sum, d) => sum + d.completionRate, 0) / 3;
        const previousAvg = last7Days.slice(3).reduce((sum, d) => sum + d.completionRate, 0) / 3;
        return recentAvg - previousAvg;
    }, [last7Days]);

    const mostSkippedTasks = useMemo(
        () => taskAnalytics
            .filter(t => t.totalSkips > 0)
            .sort((a, b) => b.totalSkips - a.totalSkips)
            .slice(0, 3),
        [taskAnalytics]
    );

    const bestPerformingTasks = useMemo(
        () => taskAnalytics
            .sort((a, b) => b.completionRate - a.completionRate)
            .slice(0, 3),
        [taskAnalytics]
    );

    return {
        todayStats,
        weeklyStats,
        taskAnalytics,
        productivity,
        completionTrend,
        mostSkippedTasks,
        bestPerformingTasks,
        dailyData: last7Days,
    };
}