import { Task } from '@/types/task';
import { formatDate, getLastNDays } from './date';

export interface DailyStats {
    date: string;
    total: number;
    completed: number;
    skipped: number;
    pending: number;
    completionRate: number;
}

export interface WeeklyStats {
    weekStart: string;
    weekEnd: string;
    dailyStats: DailyStats[];
    averageRate: number;
    bestDay: string;
    worstDay: string;
}

export interface TaskAnalytics {
    taskId: string;
    taskTitle: string;
    totalCompletions: number;
    totalSkips: number;
    completionRate: number;
    currentStreak: number;
    longestStreak: number;
}

export function calculateDailyStats(tasks: Task[], date: string): DailyStats {
    const total = tasks.length;
    const completed = tasks.filter(t => t.completedDates.includes(date)).length;
    const skipped = tasks.filter(t => t.skippedDates.includes(date)).length;
    const pending = total - completed - skipped;
    const completionRate = total > 0 ? Math.round((completed / total) * 100) : 0;

    return {
        date,
        total,
        completed,
        skipped,
        pending,
        completionRate,
    };
}

export function calculateWeeklyStats(tasks: Task[]): WeeklyStats {
    const last7Days = getLastNDays(7);
    const dailyStats = last7Days.map(date => calculateDailyStats(tasks, date));

    const averageRate = dailyStats.length > 0
        ? Math.round(dailyStats.reduce((sum, day) => sum + day.completionRate, 0) / dailyStats.length)
        : 0;

    const bestDay = dailyStats.reduce((best, current) =>
        current.completionRate > best.completionRate ? current : best
        , dailyStats[0]);

    const worstDay = dailyStats.reduce((worst, current) =>
        current.completionRate < worst.completionRate ? current : worst
        , dailyStats[0]);

    return {
        weekStart: last7Days[0],
        weekEnd: last7Days[last7Days.length - 1],
        dailyStats,
        averageRate,
        bestDay: bestDay?.date || '',
        worstDay: worstDay?.date || '',
    };
}

export function calculateTaskAnalytics(tasks: Task[]): TaskAnalytics[] {
    return tasks.map(task => {
        const totalCompletions = task.completedDates.length;
        const totalSkips = task.skippedDates.length;
        const total = totalCompletions + totalSkips;
        const completionRate = total > 0 ? Math.round((totalCompletions / total) * 100) : 0;

        // Calculate streaks
        let currentStreak = 0;
        let longestStreak = 0;
        let tempStreak = 0;

        const sortedDates = [...task.completedDates].sort().reverse();

        if (sortedDates.length > 0) {
            let checkDate = new Date();
            checkDate.setHours(0, 0, 0, 0);

            for (const dateStr of sortedDates) {
                const date = new Date(dateStr);
                date.setHours(0, 0, 0, 0);

                const diffTime = checkDate.getTime() - date.getTime();
                const diffDays = Math.round(diffTime / (1000 * 60 * 60 * 24));

                if (diffDays <= 1) {
                    currentStreak++;
                    checkDate = date;
                } else {
                    break;
                }
            }

            tempStreak = 1;
            for (let i = 1; i < sortedDates.length; i++) {
                const current = new Date(sortedDates[i]);
                const previous = new Date(sortedDates[i - 1]);
                const diffTime = previous.getTime() - current.getTime();
                const diffDays = Math.round(diffTime / (1000 * 60 * 60 * 24));

                if (diffDays === 1) {
                    tempStreak++;
                } else {
                    longestStreak = Math.max(longestStreak, tempStreak);
                    tempStreak = 1;
                }
            }
            longestStreak = Math.max(longestStreak, tempStreak);
        }

        return {
            taskId: task.id,
            taskTitle: task.title,
            totalCompletions,
            totalSkips,
            completionRate,
            currentStreak,
            longestStreak,
        };
    });
}

export function calculateProductivityScore(tasks: Task[]): {
    score: number;
    trend: 'up' | 'down' | 'stable';
    insights: string[];
} {
    const dailyStats = getLastNDays(30).map(date => calculateDailyStats(tasks, date));

    const recentAvg = dailyStats.slice(-7).reduce((sum, d) => sum + d.completionRate, 0) / 7;
    const previousAvg = dailyStats.slice(-14, -7).reduce((sum, d) => sum + d.completionRate, 0) / 7;

    const trend: 'up' | 'down' | 'stable' =
        recentAvg > previousAvg + 5 ? 'up' :
            recentAvg < previousAvg - 5 ? 'down' :
                'stable';

    const insights: string[] = [];

    if (trend === 'up') {
        insights.push('Your productivity is improving. Keep up the momentum.');
    } else if (trend === 'down') {
        insights.push('Your productivity has declined. Try setting smaller goals.');
    } else {
        insights.push('Your productivity is stable. Consider adding new challenges.');
    }

    const skippedTasks = tasks.filter(t => t.skippedDates.length > t.completedDates.length);
    if (skippedTasks.length > 0) {
        insights.push(`Consider reviewing: ${skippedTasks[0].title}`);
    }

    return {
        score: Math.round(recentAvg),
        trend,
        insights,
    };
}