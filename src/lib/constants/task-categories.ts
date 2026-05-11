import { TaskCategory } from '@/types/task';

export const TASK_CATEGORIES: {
    value: TaskCategory;
    label: string;
    color: string;
    icon: string;
}[] = [
        { value: 'Health', label: 'Health', color: '#22c55e', icon: 'Heart' },
        { value: 'Study', label: 'Study', color: '#3b82f6', icon: 'BookOpen' },
        { value: 'Work', label: 'Work', color: '#8b5cf6', icon: 'Briefcase' },
        { value: 'Personal', label: 'Personal', color: '#f59e0b', icon: 'User' },
        { value: 'Fitness', label: 'Fitness', color: '#ef4444', icon: 'Dumbbell' },
        { value: 'Productivity', label: 'Productivity', color: '#6366f1', icon: 'Zap' },
    ];