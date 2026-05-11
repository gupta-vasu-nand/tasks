'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
    TrendingUp,
    TrendingDown,
    Minus,
    Award,
    Target,
    Zap,
    Calendar,
    Clock,
    Activity,
} from 'lucide-react';
import { useAuthStore } from '@/store/auth-store';
import { useTaskStore } from '@/store/task-store';
import { getUserTasks } from '@/lib/firebase/firestore';
import { ProductivityChart } from '@/components/dashboard/productivity-chart';
import { WeeklyChart } from '@/components/dashboard/weekly-chart';
import { StreakCard } from '@/components/dashboard/streak-card';
import { cn } from '@/lib/utils/cn';
import { formatDate, getWeekRange, getMonthRange } from '@/lib/utils/date';

export default function DashboardPage() {
    const userProfile = useAuthStore((state) => state.userProfile);
    const { tasks, setTasks } = useTaskStore();
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        if (userProfile) {
            loadData();
        }
    }, [userProfile]);

    const loadData = async () => {
        setIsLoading(true);
        try {
            const userTasks = await getUserTasks(userProfile!.uid);
            setTasks(userTasks);
        } catch (error) {
            console.error('Error loading dashboard data:', error);
        } finally {
            setIsLoading(false);
        }
    };

    const today = formatDate(new Date());
    const todayTasks = tasks.filter(t =>
        t.completedDates.includes(today) || t.skippedDates.includes(today)
    );
    const todayCompleted = tasks.filter(t => t.completedDates.includes(today)).length;
    const todayTotal = tasks.length;
    const todayRate = todayTotal > 0 ? Math.round((todayCompleted / todayTotal) * 100) : 0;

    // Calculate streak
    let streak = 0;
    const sortedDates = tasks
        .flatMap(t => t.completedDates)
        .filter((date, index, self) => self.indexOf(date) === index)
        .sort()
        .reverse();

    if (sortedDates.length > 0) {
        let currentDate = new Date();
        currentDate.setHours(0, 0, 0, 0);

        for (const dateStr of sortedDates) {
            const date = new Date(dateStr);
            date.setHours(0, 0, 0, 0);

            const diffTime = currentDate.getTime() - date.getTime();
            const diffDays = Math.round(diffTime / (1000 * 60 * 60 * 24));

            if (diffDays <= 1) {
                streak++;
                currentDate = date;
            } else {
                break;
            }
        }
    }

    const stats = [
        {
            icon: Target,
            label: 'Completion Rate',
            value: `${todayRate}%`,
            color: 'bg-blue-500',
            trend: todayRate > 50 ? 'up' : 'down',
        },
        {
            icon: Award,
            label: 'Current Streak',
            value: `${streak} days`,
            color: 'bg-purple-500',
            trend: streak > 0 ? 'up' : 'stable',
        },
        {
            icon: Activity,
            label: 'Tasks Today',
            value: `${todayCompleted}/${todayTotal}`,
            color: 'bg-green-500',
            trend: 'stable',
        },
        {
            icon: Zap,
            label: 'Productivity Score',
            value: calculateProductivityScore(tasks),
            color: 'bg-orange-500',
            trend: 'up',
        },
    ];

    function calculateProductivityScore(tasks: any[]): string {
        const last7Days = [];
        for (let i = 0; i < 7; i++) {
            const date = new Date();
            date.setDate(date.getDate() - i);
            last7Days.push(formatDate(date));
        }

        let totalScore = 0;
        last7Days.forEach(date => {
            const completed = tasks.filter(t => t.completedDates.includes(date)).length;
            const total = tasks.length;
            if (total > 0) {
                totalScore += (completed / total) * 100;
            }
        });

        const avgScore = tasks.length > 0 ? Math.round(totalScore / 7) : 0;
        return `${avgScore}/100`;
    }

    return (
        <div className="space-y-6">
            {/* Header */}
            <div>
                <h1 className="text-3xl font-bold text-foreground">
                    Analytics Dashboard
                </h1>
                <p className="mt-1 text-muted-foreground">
                    Track your progress and performance metrics
                </p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {stats.map((stat, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="bg-card rounded-2xl border border-border p-6"
                    >
                        <div className="flex items-center justify-between mb-3">
                            <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center", stat.color, "bg-opacity-10")}>
                                <stat.icon className={cn("w-5 h-5", stat.color.replace('bg-', 'text-'))} />
                            </div>
                            {stat.trend === 'up' && <TrendingUp className="w-4 h-4 text-green-500" />}
                            {stat.trend === 'down' && <TrendingDown className="w-4 h-4 text-red-500" />}
                            {stat.trend === 'stable' && <Minus className="w-4 h-4 text-gray-400" />}
                        </div>
                        <div className="text-2xl font-bold text-foreground">
                            {stat.value}
                        </div>
                        <div className="text-sm text-muted-foreground mt-1">
                            {stat.label}
                        </div>
                    </motion.div>
                ))}
            </div>

            {/* Charts Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 }}
                    className="bg-card rounded-2xl border border-border p-6"
                >
                    <h3 className="text-lg font-semibold text-foreground mb-4">
                        Weekly Performance
                    </h3>
                    <WeeklyChart tasks={tasks} />
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 }}
                    className="bg-card rounded-2xl border border-border p-6"
                >
                    <h3 className="text-lg font-semibold text-foreground mb-4">
                        Productivity Trend
                    </h3>
                    <ProductivityChart tasks={tasks} />
                </motion.div>
            </div>

            {/* Streak and Details */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                    className="lg:col-span-1"
                >
                    <StreakCard tasks={tasks} />
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                    className="lg:col-span-2 bg-card rounded-2xl border border-border p-6"
                >
                    <h3 className="text-lg font-semibold text-foreground mb-4">
                        Task Completion Details
                    </h3>
                    <div className="space-y-4">
                        {tasks.slice(0, 5).map((task, index) => {
                            const completionRate = task.completedDates.length + task.skippedDates.length > 0
                                ? Math.round((task.completedDates.length /
                                    (task.completedDates.length + task.skippedDates.length)) * 100)
                                : 0;

                            return (
                                <div key={task.id} className="flex items-center justify-between">
                                    <div className="flex-1">
                                        <div className="flex items-center space-x-3">
                                            <div
                                                className="w-3 h-3 rounded-full"
                                                style={{ backgroundColor: task.color }}
                                            />
                                            <span className="text-sm font-medium text-foreground">
                                                {task.title}
                                            </span>
                                        </div>
                                        <div className="mt-2 ml-6">
                                            <div className="flex items-center justify-between text-xs text-muted-foreground mb-1">
                                                <span>{completionRate}% complete</span>
                                            </div>
                                            <div className="h-1.5 bg-muted rounded-full overflow-hidden">
                                                <div
                                                    className="h-full rounded-full transition-all duration-300"
                                                    style={{
                                                        width: `${completionRate}%`,
                                                        backgroundColor: task.color,
                                                    }}
                                                />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </motion.div>
            </div>
        </div>
    );
}