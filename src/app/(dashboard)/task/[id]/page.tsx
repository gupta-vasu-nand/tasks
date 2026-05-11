'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { Loader2 } from 'lucide-react';
import { TaskForm } from '@/components/tasks/task-form';
import { useTaskStore } from '@/store/task-store';

export default function EditTaskPage() {
    const params = useParams();
    const taskId = params.id as string;
    const tasks = useTaskStore((state) => state.tasks);
    const [isLoading, setIsLoading] = useState(true);

    const task = tasks.find(t => t.id === taskId);

    useEffect(() => {
        // Simulate loading to check store
        const timer = setTimeout(() => {
            setIsLoading(false);
        }, 300);
        return () => clearTimeout(timer);
    }, []);

    if (isLoading) {
        return (
            <div className="flex items-center justify-center min-h-[60vh]">
                <div className="flex flex-col items-center space-y-4">
                    <Loader2 className="w-8 h-8 animate-spin text-primary" />
                    <p className="text-sm text-muted-foreground">Loading task...</p>
                </div>
            </div>
        );
    }

    if (!task) {
        return (
            <div className="max-w-3xl mx-auto space-y-6">
                <div>
                    <h1 className="text-3xl font-bold text-foreground">
                        Task Not Found
                    </h1>
                    <p className="mt-1 text-muted-foreground">
                        The task you are looking for does not exist or has been deleted.
                    </p>
                </div>
            </div>
        );
    }

    return (
        <div className="max-w-3xl mx-auto space-y-6">
            <div>
                <h1 className="text-3xl font-bold text-foreground">
                    Edit Task
                </h1>
                <p className="mt-1 text-muted-foreground">
                    Update your task details
                </p>
            </div>
            <TaskForm task={task} />
        </div>
    );
}