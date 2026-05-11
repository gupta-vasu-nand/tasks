'use client';

import { TaskForm } from '@/components/tasks/task-form';

export default function NewTaskPage() {
    return (
        <div className="max-w-3xl mx-auto space-y-6">
            <div>
                <h1 className="text-3xl font-bold text-foreground">
                    Create New Task
                </h1>
                <p className="mt-1 text-muted-foreground">
                    Add a new task to your daily routine
                </p>
            </div>

            <TaskForm />
        </div>
    );
}