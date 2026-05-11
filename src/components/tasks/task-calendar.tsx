'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import {
    format,
    startOfMonth,
    endOfMonth,
    eachDayOfInterval,
    isSameMonth,
    isSameDay,
    isToday,
    addMonths,
    subMonths,
    startOfWeek,
    endOfWeek,
} from 'date-fns';
import { ChevronLeft, ChevronRight, Calendar as CalendarIcon } from 'lucide-react';
import { cn } from '@/lib/utils/cn';
import { Task } from '@/types/task';
import { formatDate } from '@/lib/utils/date';

interface TaskCalendarProps {
    tasks: Task[];
    selectedDate: string;
    onDateSelect: (date: string) => void;
}

export function TaskCalendar({ tasks, selectedDate, onDateSelect }: TaskCalendarProps) {
    const [currentMonth, setCurrentMonth] = useState(new Date());

    const monthStart = startOfMonth(currentMonth);
    const monthEnd = endOfMonth(currentMonth);
    const calendarStart = startOfWeek(monthStart, { weekStartsOn: 1 });
    const calendarEnd = endOfWeek(monthEnd, { weekStartsOn: 1 });

    const days = eachDayOfInterval({ start: calendarStart, end: calendarEnd });

    const getTaskStatus = (date: Date) => {
        const dateStr = formatDate(date);
        const dayTasks = tasks.filter(t =>
            t.completedDates.includes(dateStr) || t.skippedDates.includes(dateStr)
        );

        if (dayTasks.length === 0) return 'none';
        const allCompleted = dayTasks.every(t => t.completedDates.includes(dateStr));
        const allSkipped = dayTasks.every(t => t.skippedDates.includes(dateStr));

        if (allCompleted) return 'completed';
        if (allSkipped) return 'skipped';
        return 'partial';
    };

    return (
        <div className="bg-card rounded-2xl border border-border p-6">
            {/* Header */}
            <div className="flex items-center justify-between mb-6">
                <div className="flex items-center space-x-2">
                    <CalendarIcon className="w-5 h-5 text-primary" />
                    <h3 className="text-lg font-semibold text-foreground">
                        {format(currentMonth, 'MMMM yyyy')}
                    </h3>
                </div>
                <div className="flex items-center space-x-2">
                    <button
                        onClick={() => setCurrentMonth(subMonths(currentMonth, 1))}
                        className="p-2 rounded-lg hover:bg-muted transition-colors"
                    >
                        <ChevronLeft className="w-5 h-5" />
                    </button>
                    <button
                        onClick={() => setCurrentMonth(new Date())}
                        className="px-3 py-1.5 text-sm font-medium rounded-lg bg-primary/10 text-primary hover:bg-primary/20 transition-colors"
                    >
                        Today
                    </button>
                    <button
                        onClick={() => setCurrentMonth(addMonths(currentMonth, 1))}
                        className="p-2 rounded-lg hover:bg-muted transition-colors"
                    >
                        <ChevronRight className="w-5 h-5" />
                    </button>
                </div>
            </div>

            {/* Day Headers */}
            <div className="grid grid-cols-7 gap-1 mb-2">
                {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day) => (
                    <div
                        key={day}
                        className="text-center text-xs font-medium text-muted-foreground py-2"
                    >
                        {day}
                    </div>
                ))}
            </div>

            {/* Calendar Grid */}
            <div className="grid grid-cols-7 gap-1">
                {days.map((day, index) => {
                    const dateStr = formatDate(day);
                    const isSelected = isSameDay(day, new Date(selectedDate));
                    const isCurrentMonth = isSameMonth(day, currentMonth);
                    const isDayToday = isToday(day);
                    const status = getTaskStatus(day);

                    return (
                        <motion.button
                            key={index}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => onDateSelect(dateStr)}
                            className={cn(
                                "relative aspect-square rounded-xl flex flex-col items-center justify-center text-sm transition-all duration-200",
                                isSelected && "bg-primary text-primary-foreground shadow-lg",
                                !isSelected && isDayToday && "bg-primary/10 text-primary font-bold",
                                !isSelected && !isDayToday && "hover:bg-muted",
                                !isCurrentMonth && "opacity-30"
                            )}
                        >
                            <span>{format(day, 'd')}</span>
                            {status !== 'none' && (
                                <div className="flex space-x-0.5 mt-1">
                                    <div className={cn(
                                        "w-1 h-1 rounded-full",
                                        status === 'completed' && "bg-success",
                                        status === 'skipped' && "bg-destructive",
                                        status === 'partial' && "bg-warning",
                                        isSelected && "bg-primary-foreground"
                                    )} />
                                </div>
                            )}
                        </motion.button>
                    );
                })}
            </div>

            {/* Legend */}
            <div className="flex items-center justify-center space-x-6 mt-6 pt-4 border-t border-border">
                <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 rounded-full bg-success" />
                    <span className="text-xs text-muted-foreground">Completed</span>
                </div>
                <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 rounded-full bg-destructive" />
                    <span className="text-xs text-muted-foreground">Skipped</span>
                </div>
                <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 rounded-full bg-warning" />
                    <span className="text-xs text-muted-foreground">Partial</span>
                </div>
            </div>
        </div>
    );
}