export interface DailyAnalytics {
    date: string;
    total: number;
    completed: number;
    missed: number;
    completionRate: number;
}

export interface WeeklyAnalytics {
    weekStart: string;
    weekEnd: string;
    total: number;
    completed: number;
    missed: number;
    completionRate: number;
    dailyBreakdown: DailyAnalytics[];
}

export interface MonthlyAnalytics {
    month: string;
    total: number;
    completed: number;
    missed: number;
    completionRate: number;
    weeklyBreakdown: WeeklyAnalytics[];
}

export interface ProductivityScore {
    overall: number;
    trend: 'up' | 'down' | 'stable';
    bestDay: string;
    worstDay: string;
    streakDays: number;
}