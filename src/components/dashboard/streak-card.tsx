'use client';

import { Award, Flame, Trophy, Star } from 'lucide-react';
import { Task } from '@/types/task';
import { cn } from '@/lib/utils/cn';

interface StreakCardProps {
    tasks: Task[];
}

export function StreakCard({ tasks }: StreakCardProps) {
    // Calculate current streak
    let currentStreak = 0;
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
                currentStreak++;
                currentDate = date;
            } else {
                break;
            }
        }
    }

    // Calculate longest streak
    let longestStreak = 0;
    let tempStreak = 1;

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

    // Total completed tasks
    const totalCompleted = tasks.reduce((sum, task) => sum + task.completedDates.length, 0);
    const totalSkipped = tasks.reduce((sum, task) => sum + task.skippedDates.length, 0);
    const completionRate = totalCompleted + totalSkipped > 0
        ? Math.round((totalCompleted / (totalCompleted + totalSkipped)) * 100)
        : 0;

    return (
        <div className="bg-card rounded-2xl border border-border p-6">
            <h3 className="text-lg font-semibold text-foreground mb-6">
                Streak & Achievements
            </h3>

            <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-gradient-to-r from-orange-500/10 to-red-500/10 rounded-xl">
                    <div className="flex items-center space-x-3">
                        <Flame className="w-8 h-8 text-orange-500" />
                        <div>
                            <div className="text-2xl font-bold text-foreground">
                                {currentStreak}
                            </div>
                            <div className="text-sm text-muted-foreground">
                                Day Streak
                            </div>
                        </div>
                    </div>
                </div>

                <div className="flex items-center justify-between p-4 bg-gradient-to-r from-yellow-500/10 to-amber-500/10 rounded-xl">
                    <div className="flex items-center space-x-3">
                        <Trophy className="w-8 h-8 text-yellow-500" />
                        <div>
                            <div className="text-2xl font-bold text-foreground">
                                {longestStreak}
                            </div>
                            <div className="text-sm text-muted-foreground">
                                Longest Streak
                            </div>
                        </div>
                    </div>
                </div>

                <div className="flex items-center justify-between p-4 bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-xl">
                    <div className="flex items-center space-x-3">
                        <Award className="w-8 h-8 text-blue-500" />
                        <div>
                            <div className="text-2xl font-bold text-foreground">
                                {totalCompleted}
                            </div>
                            <div className="text-sm text-muted-foreground">
                                Total Completed
                            </div>
                        </div>
                    </div>
                </div>

                <div className="flex items-center justify-between p-4 bg-gradient-to-r from-green-500/10 to-emerald-500/10 rounded-xl">
                    <div className="flex items-center space-x-3">
                        <Star className="w-8 h-8 text-green-500" />
                        <div>
                            <div className="text-2xl font-bold text-foreground">
                                {completionRate}%
                            </div>
                            <div className="text-sm text-muted-foreground">
                                Overall Rate
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}