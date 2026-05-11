'use client';

import { motion } from 'framer-motion';
import { Task } from '@/types/task';
import { cn } from '@/lib/utils/cn';

interface TaskProgressProps {
    tasks: Task[];
    selectedDate: string;
}

export function TaskProgress({ tasks, selectedDate }: TaskProgressProps) {
    const totalTasks = tasks.length;
    const completedTasks = tasks.filter(t => t.completedDates.includes(selectedDate)).length;
    const skippedTasks = tasks.filter(t => t.skippedDates.includes(selectedDate)).length;
    const pendingTasks = totalTasks - completedTasks - skippedTasks;

    const completionRate = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-card rounded-2xl border border-border p-6"
        >
            <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-foreground">
                    Daily Progress
                </h3>
                <span className="text-2xl font-bold text-primary">{completionRate}%</span>
            </div>

            {/* Progress bar */}
            <div className="relative h-3 bg-muted rounded-full overflow-hidden mb-4">
                <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${completionRate}%` }}
                    transition={{ duration: 0.5, ease: "easeOut" }}
                    className="absolute inset-y-0 left-0 bg-success rounded-full"
                />
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4">
                <div className="text-center">
                    <div className="text-2xl font-bold text-success">
                        {completedTasks}
                    </div>
                    <div className="text-xs text-muted-foreground mt-1">
                        Completed
                    </div>
                </div>
                <div className="text-center">
                    <div className="text-2xl font-bold text-destructive">
                        {skippedTasks}
                    </div>
                    <div className="text-xs text-muted-foreground mt-1">
                        Skipped
                    </div>
                </div>
                <div className="text-center">
                    <div className="text-2xl font-bold text-muted-foreground">
                        {pendingTasks}
                    </div>
                    <div className="text-xs text-muted-foreground mt-1">
                        Pending
                    </div>
                </div>
            </div>
        </motion.div>
    );
}