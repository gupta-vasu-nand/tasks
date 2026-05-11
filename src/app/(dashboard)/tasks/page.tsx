'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { format } from 'date-fns';
import {
    Plus,
    Search,
    Filter,
    Calendar,
    List,
    Grid3X3,
    ChevronLeft,
    ChevronRight,
} from 'lucide-react';
import { useTaskStore } from '@/store/task-store';
import { useAuthStore } from '@/store/auth-store';
import { getUserTasks, completeTask, skipTask } from '@/lib/firebase/firestore';
import { TaskCard } from '@/components/tasks/task-card';
import { TaskFilters } from '@/components/tasks/task-filters';
import { TaskProgress } from '@/components/tasks/task-progress';
import { cn } from '@/lib/utils/cn';
import { getToday } from '@/lib/utils/date';
import Link from 'next/link';
import { Task, TaskView } from '@/types/task';

export default function TasksPage() {
    const {
        tasks,
        setTasks,
        isLoading,
        setLoading,
        currentView,
        setCurrentView,
        selectedDate,
        setSelectedDate,
        searchQuery,
        filterCategory,
        filterPriority,
    } = useTaskStore();

    const userProfile = useAuthStore((state) => state.userProfile);
    const [showFilters, setShowFilters] = useState(false);

    useEffect(() => {
        if (userProfile) {
            loadTasks();
        }
    }, [userProfile]);

    const loadTasks = async () => {
        setLoading(true);
        try {
            const userTasks = await getUserTasks(userProfile!.uid);
            setTasks(userTasks);
        } catch (error) {
            console.error('Error loading tasks:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleComplete = async (taskId: string) => {
        const today = getToday();
        await completeTask(taskId, today);
        useTaskStore.getState().updateTask(taskId, {
            completedDates: [...(tasks.find(t => t.id === taskId)?.completedDates || []), today],
            skippedDates: (tasks.find(t => t.id === taskId)?.skippedDates || []).filter(d => d !== today),
        });
    };

    const handleSkip = async (taskId: string) => {
        const today = getToday();
        await skipTask(taskId, today);
        useTaskStore.getState().updateTask(taskId, {
            skippedDates: [...(tasks.find(t => t.id === taskId)?.skippedDates || []), today],
            completedDates: (tasks.find(t => t.id === taskId)?.completedDates || []).filter(d => d !== today),
        });
    };

    const filteredTasks = tasks.filter(task => {
        if (searchQuery && !task.title.toLowerCase().includes(searchQuery.toLowerCase())) {
            return false;
        }
        if (filterCategory !== 'all' && task.category !== filterCategory) {
            return false;
        }
        if (filterPriority !== 'all' && task.priority !== filterPriority) {
            return false;
        }
        return true;
    });

    const views: { value: TaskView; label: string; icon: any }[] = [
        { value: 'day', label: 'Day', icon: List },
        { value: 'week', label: 'Week', icon: Grid3X3 },
        { value: 'month', label: 'Month', icon: Calendar },
    ];

    const navigateDate = (direction: 'prev' | 'next') => {
        const date = new Date(selectedDate);
        if (currentView === 'day') {
            date.setDate(date.getDate() + (direction === 'next' ? 1 : -1));
        } else if (currentView === 'week') {
            date.setDate(date.getDate() + (direction === 'next' ? 7 : -7));
        } else {
            date.setMonth(date.getMonth() + (direction === 'next' ? 1 : -1));
        }
        setSelectedDate(format(date, 'yyyy-MM-dd'));
    };

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-foreground">
                        My Tasks
                    </h1>
                    <p className="mt-1 text-muted-foreground">
                        {format(new Date(selectedDate), 'EEEE, MMMM d, yyyy')}
                    </p>
                </div>

                <Link
                    href="/task/new"
                    className="inline-flex items-center space-x-2 px-4 py-2.5 bg-primary text-primary-foreground rounded-xl hover:opacity-90 transition-opacity"
                >
                    <Plus className="w-5 h-5" />
                    <span>Add Task</span>
                </Link>
            </div>

            {/* Controls */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
                {/* View Switcher */}
                <div className="flex items-center bg-card rounded-xl border border-border p-1">
                    {views.map((view) => (
                        <button
                            key={view.value}
                            onClick={() => setCurrentView(view.value)}
                            className={cn(
                                "flex flex-1 sm:flex-none items-center justify-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium transition-all",
                                currentView === view.value
                                    ? "bg-primary text-primary-foreground shadow-sm"
                                    : "text-muted-foreground hover:text-foreground"
                            )}
                        >
                            <view.icon className="w-4 h-4" />
                            <span className="hidden sm:inline">{view.label}</span>
                        </button>
                    ))}
                </div>

                {/* Date Navigation */}
                <div className="flex items-center justify-center sm:justify-start space-x-2">
                    <button
                        onClick={() => navigateDate('prev')}
                        className="p-2 rounded-lg hover:bg-muted transition-colors"
                    >
                        <ChevronLeft className="w-5 h-5" />
                    </button>
                    <button
                        onClick={() => setSelectedDate(getToday())}
                        className="px-4 py-2 text-sm font-medium bg-card rounded-xl border border-border hover:bg-muted transition-colors"
                    >
                        Today
                    </button>
                    <button
                        onClick={() => navigateDate('next')}
                        className="p-2 rounded-lg hover:bg-muted transition-colors"
                    >
                        <ChevronRight className="w-5 h-5" />
                    </button>
                </div>

                {/* Search and Filters */}
                <div className="flex-1 flex items-center space-x-2">
                    <div className="relative flex-1">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                        <input
                            type="text"
                            placeholder="Search tasks..."
                            value={searchQuery}
                            onChange={(e) => useTaskStore.getState().setSearchQuery(e.target.value)}
                            className="w-full pl-10 pr-4 py-2.5 bg-card rounded-xl border border-border text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                        />
                    </div>
                    <button
                        onClick={() => setShowFilters(!showFilters)}
                        className={cn(
                            "p-2.5 rounded-xl border transition-colors",
                            showFilters
                                ? "bg-primary text-primary-foreground border-primary"
                                : "bg-card border-border text-muted-foreground hover:text-foreground"
                        )}
                    >
                        <Filter className="w-5 h-5" />
                    </button>
                </div>
            </div>

            {/* Filters Panel */}
            {showFilters && <TaskFilters />}

            {/* Progress Bar */}
            <TaskProgress tasks={filteredTasks} selectedDate={selectedDate} />

            {/* Task List */}
            {isLoading ? (
                <div className="space-y-4">
                    {[1, 2, 3].map((i) => (
                        <div
                            key={i}
                            className="animate-pulse bg-card rounded-2xl p-6 h-24"
                        />
                    ))}
                </div>
            ) : filteredTasks.length === 0 ? (
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center py-12"
                >
                    <div className="w-20 h-20 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
                        <List className="w-10 h-10 text-muted-foreground" />
                    </div>
                    <h3 className="text-lg font-medium text-foreground mb-2">
                        No tasks found
                    </h3>
                    <p className="mb-4 text-muted-foreground">
                        {searchQuery || filterCategory !== 'all' || filterPriority !== 'all'
                            ? 'Try adjusting your filters'
                            : 'Start by creating your first task'}
                    </p>
                    {!searchQuery && filterCategory === 'all' && filterPriority === 'all' && (
                        <Link
                            href="/task/new"
                            className="inline-flex items-center space-x-2 px-6 py-3 bg-primary text-primary-foreground rounded-xl hover:opacity-90 transition-opacity"
                        >
                            <Plus className="w-5 h-5" />
                            <span>Create Task</span>
                        </Link>
                    )}
                </motion.div>
            ) : (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="space-y-3"
                >
                    {filteredTasks.map((task, index) => (
                        <motion.div
                            key={task.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.05 }}
                        >
                            <TaskCard
                                task={task}
                                onComplete={() => handleComplete(task.id)}
                                onSkip={() => handleSkip(task.id)}
                                selectedDate={selectedDate}
                            />
                        </motion.div>
                    ))}
                </motion.div>
            )}
        </div>
    );
}