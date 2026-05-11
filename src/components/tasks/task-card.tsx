'use client';

import { motion } from 'framer-motion';
import { format } from 'date-fns';
import {
    CheckCircle2,
    XCircle,
    Clock,
    MoreVertical,
    Edit3,
    Trash2,
    GripVertical,
} from 'lucide-react';
import { Task } from '@/types/task';
import { cn } from '@/lib/utils/cn';
import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { deleteTask } from '@/lib/firebase/firestore';
import { useTaskStore } from '@/store/task-store';

interface TaskCardProps {
    task: Task;
    onComplete: () => void;
    onSkip: () => void;
    selectedDate: string;
}

const categoryColors: Record<string, string> = {
    Health: 'bg-green-500',
    Study: 'bg-blue-500',
    Work: 'bg-purple-500',
    Personal: 'bg-orange-500',
    Fitness: 'bg-red-500',
    Productivity: 'bg-indigo-500',
};

export function TaskCard({ task, onComplete, onSkip, selectedDate }: TaskCardProps) {
    const [showMenu, setShowMenu] = useState(false);
    const menuRef = useRef<HTMLDivElement>(null);
    const removeTask = useTaskStore((state) => state.removeTask);

    const isCompleted = task.completedDates.includes(selectedDate);
    const isSkipped = task.skippedDates.includes(selectedDate);
    const isPending = !isCompleted && !isSkipped;

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
                setShowMenu(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const handleDelete = async () => {
        try {
            await deleteTask(task.id);
            removeTask(task.id);
        } catch (error) {
            console.error('Error deleting task:', error);
        }
    };

    return (
        <motion.div
            layout
            whileHover={{ scale: 1.01 }}
            className={cn(
                "relative group bg-card rounded-2xl border transition-all duration-200",
                isCompleted
                    ? "border-success/30 bg-success/10"
                    : isSkipped
                        ? "border-destructive/30 bg-destructive/10"
                        : "border-border hover:shadow-lg"
            )}
        >
            {/* Color indicator */}
            <div
                className="absolute left-0 top-0 bottom-0 w-1 rounded-l-2xl"
                style={{ backgroundColor: task.color }}
            />

            <div className="pl-5 pr-4 py-5">
                <div className="flex items-start justify-between">
                    <div className="flex-1 min-w-0">
                        <div className="flex items-center space-x-3">
                            <h3 className={cn(
                                "text-lg font-semibold",
                                isCompleted ? "line-through text-muted-foreground" : "text-foreground"
                            )}>
                                {task.title}
                            </h3>
                            <span className={cn(
                                "px-2.5 py-0.5 rounded-full text-xs font-medium",
                                task.priority === 'high'
                                    ? "bg-destructive/20 text-destructive"
                                    : task.priority === 'medium'
                                        ? "bg-warning/20 text-warning"
                                        : "bg-success/20 text-success"
                            )}>
                                {task.priority}
                            </span>
                            <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-muted text-muted-foreground">
                                {task.category}
                            </span>
                        </div>

                        {task.description && (
                            <p className="mt-1 text-sm text-muted-foreground">
                                {task.description}
                            </p>
                        )}

                        <div className="flex items-center space-x-4 mt-3 text-sm text-muted-foreground">
                            <div className="flex items-center space-x-1">
                                <Clock className="w-4 h-4" />
                                <span>{task.startTime} - {task.endTime}</span>
                            </div>
                            <div className="flex items-center space-x-1">
                                <GripVertical className="w-4 h-4" />
                                <span className="capitalize">{task.repeatType}</span>
                            </div>
                        </div>

                        {/* Progress indicator */}
                        <div className="mt-3">
                            <div className="flex items-center justify-between text-xs text-muted-foreground mb-1">
                                <span>Completion rate</span>
                                <span>
                                    {task.completedDates.length > 0
                                        ? Math.round((task.completedDates.length /
                                            (task.completedDates.length + task.skippedDates.length)) * 100)
                                        : 0}%
                                </span>
                            </div>
                            <div className="h-1.5 bg-muted rounded-full overflow-hidden">
                                <div
                                    className="h-full bg-primary rounded-full transition-all duration-300"
                                    style={{
                                        width: `${task.completedDates.length > 0
                                            ? Math.round((task.completedDates.length /
                                                (task.completedDates.length + task.skippedDates.length)) * 100)
                                            : 0
                                            }%`
                                    }}
                                />
                            </div>
                        </div>
                    </div>

                    {/* Action buttons */}
                    <div className="flex items-center space-x-2 ml-4">
                        {isPending && (
                            <>
                                <motion.button
                                    whileHover={{ scale: 1.1 }}
                                    whileTap={{ scale: 0.9 }}
                                    onClick={onComplete}
                                    className="p-2 rounded-xl bg-success/20 text-success hover:bg-success/30 transition-colors"
                                    title="Complete"
                                >
                                    <CheckCircle2 className="w-5 h-5" />
                                </motion.button>
                                <motion.button
                                    whileHover={{ scale: 1.1 }}
                                    whileTap={{ scale: 0.9 }}
                                    onClick={onSkip}
                                    className="p-2 rounded-xl bg-destructive/20 text-destructive hover:bg-destructive/30 transition-colors"
                                    title="Skip"
                                >
                                    <XCircle className="w-5 h-5" />
                                </motion.button>
                            </>
                        )}
                        {isCompleted && (
                            <motion.button
                                whileHover={{ scale: 1.1 }}
                                whileTap={{ scale: 0.9 }}
                                onClick={onSkip}
                                className="p-2 rounded-xl bg-muted text-muted-foreground hover:bg-secondary transition-colors"
                                title="Undo"
                            >
                                <CheckCircle2 className="w-5 h-5 text-success" />
                            </motion.button>
                        )}
                        {isSkipped && (
                            <motion.button
                                whileHover={{ scale: 1.1 }}
                                whileTap={{ scale: 0.9 }}
                                onClick={onComplete}
                                className="p-2 rounded-xl bg-muted text-muted-foreground hover:bg-secondary transition-colors"
                                title="Undo"
                            >
                                <XCircle className="w-5 h-5 text-destructive" />
                            </motion.button>
                        )}

                        {/* More menu */}
                        <div className="relative" ref={menuRef}>
                            <button
                                onClick={() => setShowMenu(!showMenu)}
                                className="p-2 rounded-xl hover:bg-muted transition-colors"
                            >
                                <MoreVertical className="w-5 h-5 text-muted-foreground" />
                            </button>
                            {showMenu && (
                                <div className="absolute right-0 top-full mt-2 w-48 bg-card rounded-xl shadow-xl border border-border py-2 z-50">
                                    <Link
                                        href={`/task/${task.id}`}
                                        className="flex items-center space-x-2 px-4 py-2 text-sm text-foreground hover:bg-muted"
                                    >
                                        <Edit3 className="w-4 h-4" />
                                        <span>Edit</span>
                                    </Link>
                                    <button
                                        onClick={handleDelete}
                                        className="flex items-center space-x-2 px-4 py-2 text-sm text-destructive hover:bg-destructive/10 w-full"
                                    >
                                        <Trash2 className="w-4 h-4" />
                                        <span>Delete</span>
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </motion.div>
    );
}