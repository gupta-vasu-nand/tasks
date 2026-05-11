'use client';

import { useEffect, useCallback } from 'react';
import { useTaskStore } from '@/store/task-store';
import { useAuthStore } from '@/store/auth-store';
import {
    getUserTasks,
    createTask,
    updateTask,
    deleteTask,
    completeTask,
    skipTask,
} from '@/lib/firebase/firestore';
import { TaskFormData } from '@/types/task';
import { getToday } from '@/lib/utils/date';

export function useTasks() {
    const {
        tasks,
        isLoading,
        error,
        setTasks,
        addTask,
        updateTask: updateTaskInStore,
        removeTask,
        setLoading,
        setError,
    } = useTaskStore();

    const userProfile = useAuthStore((state) => state.userProfile);

    const loadTasks = useCallback(async () => {
        if (!userProfile) return;

        setLoading(true);
        try {
            const userTasks = await getUserTasks(userProfile.uid);
            setTasks(userTasks);
        } catch (err) {
            setError('Failed to load tasks');
            console.error('Error loading tasks:', err);
        } finally {
            setLoading(false);
        }
    }, [userProfile, setTasks, setLoading, setError]);

    useEffect(() => {
        loadTasks();
    }, [loadTasks]);

    const handleCreateTask = async (data: TaskFormData) => {
        if (!userProfile) return;

        try {
            const taskId = await createTask(userProfile.uid, data);
            addTask({
                id: taskId,
                userId: userProfile.uid,
                ...data,
                completedDates: [],
                skippedDates: [],
                createdAt: new Date(),
                updatedAt: new Date(),
            });
            return taskId;
        } catch (err) {
            setError('Failed to create task');
            console.error('Error creating task:', err);
            throw err;
        }
    };

    const handleUpdateTask = async (taskId: string, data: Partial<TaskFormData>) => {
        try {
            await updateTask(taskId, data);
            updateTaskInStore(taskId, data);
        } catch (err) {
            setError('Failed to update task');
            console.error('Error updating task:', err);
            throw err;
        }
    };

    const handleDeleteTask = async (taskId: string) => {
        try {
            await deleteTask(taskId);
            removeTask(taskId);
        } catch (err) {
            setError('Failed to delete task');
            console.error('Error deleting task:', err);
            throw err;
        }
    };

    const handleCompleteTask = async (taskId: string) => {
        const today = getToday();
        try {
            await completeTask(taskId, today);
            const task = tasks.find(t => t.id === taskId);
            if (task) {
                updateTaskInStore(taskId, {
                    completedDates: [...task.completedDates, today],
                    skippedDates: task.skippedDates.filter(d => d !== today),
                });
            }
        } catch (err) {
            setError('Failed to complete task');
            console.error('Error completing task:', err);
        }
    };

    const handleSkipTask = async (taskId: string) => {
        const today = getToday();
        try {
            await skipTask(taskId, today);
            const task = tasks.find(t => t.id === taskId);
            if (task) {
                updateTaskInStore(taskId, {
                    skippedDates: [...task.skippedDates, today],
                    completedDates: task.completedDates.filter(d => d !== today),
                });
            }
        } catch (err) {
            setError('Failed to skip task');
            console.error('Error skipping task:', err);
        }
    };

    return {
        tasks,
        isLoading,
        error,
        loadTasks,
        createTask: handleCreateTask,
        updateTask: handleUpdateTask,
        deleteTask: handleDeleteTask,
        completeTask: handleCompleteTask,
        skipTask: handleSkipTask,
    };
}