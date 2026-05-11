'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';
import {
    Save,
    ArrowLeft,
    Palette,
    CheckCircle2,
} from 'lucide-react';
import { taskSchema, TaskFormValues } from '@/lib/validations/task-schema';
import { createTask, updateTask } from '@/lib/firebase/firestore';
import { useAuthStore } from '@/store/auth-store';
import { useTaskStore } from '@/store/task-store';
import { cn } from '@/lib/utils/cn';
import { Task } from '@/types/task';

interface TaskFormProps {
    task?: Task;
}

const colors = [
    '#6366f1', '#8b5cf6', '#a855f7', '#d946ef',
    '#ec4899', '#f43f5e', '#ef4444', '#f97316',
    '#f59e0b', '#eab308', '#84cc16', '#22c55e',
    '#10b981', '#14b8a6', '#06b6d4', '#3b82f6',
];

export function TaskForm({ task }: TaskFormProps) {
    const router = useRouter();
    const userProfile = useAuthStore((state) => state.userProfile);
    const addTask = useTaskStore((state) => state.addTask);
    const updateTaskInStore = useTaskStore((state) => state.updateTask);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [selectedColor, setSelectedColor] = useState(task?.color || colors[0]);

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<TaskFormValues>({
        resolver: zodResolver(taskSchema),
        defaultValues: task ? {
            title: task.title,
            description: task.description,
            category: task.category,
            repeatType: task.repeatType,
            startTime: task.startTime,
            endTime: task.endTime,
            priority: task.priority,
            color: task.color,
        } : {
            repeatType: 'daily',
            priority: 'medium',
            color: colors[0],
        },
    });

    const onSubmit = async (data: TaskFormValues) => {
        if (!userProfile) return;

        setIsSubmitting(true);
        try {
            const taskData = {
                ...data,
                description: data.description || '',
                color: selectedColor
            };

            if (task) {
                await updateTask(task.id, taskData);
                updateTaskInStore(task.id, taskData);
            } else {
                const taskId = await createTask(userProfile.uid, taskData);
                addTask({
                    id: taskId,
                    userId: userProfile.uid,
                    ...taskData,
                    completedDates: [],
                    skippedDates: [],
                    createdAt: new Date(),
                    updatedAt: new Date(),
                });
            }
            router.push('/tasks');
        } catch (error) {
            console.error('Error saving task:', error);
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <motion.form
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            onSubmit={handleSubmit(onSubmit)}
            className="bg-card rounded-2xl border border-border p-6 space-y-6"
        >
            {/* Title */}
            <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                    Title *
                </label>
                <input
                    {...register('title')}
                    type="text"
                    placeholder="Enter task title"
                    className={cn(
                        "w-full px-4 py-2.5 rounded-xl border bg-transparent text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent placeholder:text-muted-foreground",
                        errors.title
                            ? "border-destructive focus:ring-destructive"
                            : "border-input"
                    )}
                />
                {errors.title && (
                    <p className="mt-1 text-sm text-destructive">{errors.title.message}</p>
                )}
            </div>

            {/* Description */}
            <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                    Description
                </label>
                <textarea
                    {...register('description')}
                    rows={3}
                    placeholder="Add a description (optional)"
                    className="w-full px-4 py-2.5 rounded-xl border border-input bg-transparent text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent resize-none placeholder:text-muted-foreground"
                />
                {errors.description && (
                    <p className="mt-1 text-sm text-destructive">{errors.description.message}</p>
                )}
            </div>

            {/* Category and Priority */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                        Category *
                    </label>
                    <select
                        {...register('category')}
                        className="w-full px-4 py-2.5 rounded-xl border border-input bg-transparent text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                    >
                        <option value="" className="bg-background text-foreground">Select category</option>
                        <option value="Health" className="bg-background text-foreground">Health</option>
                        <option value="Study" className="bg-background text-foreground">Study</option>
                        <option value="Work" className="bg-background text-foreground">Work</option>
                        <option value="Personal" className="bg-background text-foreground">Personal</option>
                        <option value="Fitness" className="bg-background text-foreground">Fitness</option>
                        <option value="Productivity" className="bg-background text-foreground">Productivity</option>
                    </select>
                    {errors.category && (
                        <p className="mt-1 text-sm text-destructive">{errors.category.message}</p>
                    )}
                </div>

                <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                        Priority *
                    </label>
                    <select
                        {...register('priority')}
                        className="w-full px-4 py-2.5 rounded-xl border border-input bg-transparent text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                    >
                        <option value="low" className="bg-background text-foreground">Low</option>
                        <option value="medium" className="bg-background text-foreground">Medium</option>
                        <option value="high" className="bg-background text-foreground">High</option>
                    </select>
                    {errors.priority && (
                        <p className="mt-1 text-sm text-destructive">{errors.priority.message}</p>
                    )}
                </div>
            </div>

            {/* Repeat Type and Timing */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                        Repeat Type *
                    </label>
                    <select
                        {...register('repeatType')}
                        className="w-full px-4 py-2.5 rounded-xl border border-input bg-transparent text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                    >
                        <option value="daily" className="bg-background text-foreground">Daily</option>
                        <option value="weekly" className="bg-background text-foreground">Weekly</option>
                        <option value="monthly" className="bg-background text-foreground">Monthly</option>
                    </select>
                    {errors.repeatType && (
                        <p className="mt-1 text-sm text-destructive">{errors.repeatType.message}</p>
                    )}
                </div>

                <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                        Start Time *
                    </label>
                    <input
                        {...register('startTime')}
                        type="time"
                        className={cn(
                            "w-full px-4 py-2.5 rounded-xl border bg-transparent text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent",
                            errors.startTime
                                ? "border-destructive focus:ring-destructive"
                                : "border-input"
                        )}
                    />
                    {errors.startTime && (
                        <p className="mt-1 text-sm text-destructive">{errors.startTime.message}</p>
                    )}
                </div>

                <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                        End Time *
                    </label>
                    <input
                        {...register('endTime')}
                        type="time"
                        className={cn(
                            "w-full px-4 py-2.5 rounded-xl border bg-transparent text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent",
                            errors.endTime
                                ? "border-destructive focus:ring-destructive"
                                : "border-input"
                        )}
                    />
                    {errors.endTime && (
                        <p className="mt-1 text-sm text-destructive">{errors.endTime.message}</p>
                    )}
                </div>
            </div>

            {/* Color Picker */}
            <div>
                <label className="block text-sm font-medium text-foreground mb-3">
                    <Palette className="w-4 h-4 inline mr-2" />
                    Color Label
                </label>
                <div className="flex flex-wrap gap-2">
                    {colors.map((color) => (
                        <button
                            key={color}
                            type="button"
                            onClick={() => setSelectedColor(color)}
                            className={cn(
                                "w-8 h-8 rounded-lg transition-all duration-200",
                                selectedColor === color
                                    ? "ring-2 ring-offset-2 ring-primary scale-110"
                                    : "hover:scale-105"
                            )}
                            style={{ backgroundColor: color }}
                        >
                            {selectedColor === color && (
                                <CheckCircle2 className="w-4 h-4 text-white mx-auto" />
                            )}
                        </button>
                    ))}
                </div>
            </div>

            {/* Submit Buttons */}
            <div className="flex items-center justify-between pt-4 border-t border-border">
                <button
                    type="button"
                    onClick={() => router.back()}
                    className="inline-flex items-center space-x-2 px-4 py-2.5 text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted rounded-xl transition-colors"
                >
                    <ArrowLeft className="w-4 h-4" />
                    <span>Back</span>
                </button>
                <button
                    type="submit"
                    disabled={isSubmitting}
                    className="inline-flex items-center space-x-2 px-6 py-2.5 bg-primary text-primary-foreground rounded-xl text-sm font-medium hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    <Save className="w-4 h-4" />
                    <span>{isSubmitting ? 'Saving...' : task ? 'Update Task' : 'Create Task'}</span>
                </button>
            </div>
        </motion.form>
    );
}