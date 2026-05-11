'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { Task } from '@/types/task';
import { TaskCard } from './task-card';

interface TaskListProps {
    tasks: Task[];
    onComplete: (taskId: string) => void;
    onSkip: (taskId: string) => void;
    selectedDate: string;
}

export function TaskList({ tasks, onComplete, onSkip, selectedDate }: TaskListProps) {
    return (
        <div className="space-y-3">
            <AnimatePresence mode="popLayout">
                {tasks.map((task, index) => (
                    <motion.div
                        key={task.id}
                        layout
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.3, delay: index * 0.05 }}
                    >
                        <TaskCard
                            task={task}
                            onComplete={() => onComplete(task.id)}
                            onSkip={() => onSkip(task.id)}
                            selectedDate={selectedDate}
                        />
                    </motion.div>
                ))}
            </AnimatePresence>
        </div>
    );
}