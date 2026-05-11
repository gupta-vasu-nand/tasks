export type Priority = 'low' | 'medium' | 'high';
export type RepeatType = 'daily' | 'weekly' | 'monthly';
export type TaskCategory = 'Health' | 'Study' | 'Work' | 'Personal' | 'Fitness' | 'Productivity';

export interface Task {
    id: string;
    userId: string;
    title: string;
    description: string;
    category: TaskCategory;
    repeatType: RepeatType;
    startTime: string;
    endTime: string;
    priority: Priority;
    color: string;
    gradient?: string;
    completedDates: string[];
    skippedDates: string[];
    createdAt: Date;
    updatedAt: Date;
    order?: number;
}

export interface TaskFormData {
    title: string;
    description: string;
    category: TaskCategory;
    repeatType: RepeatType;
    startTime: string;
    endTime: string;
    priority: Priority;
    color: string;
    gradient?: string;
}

export type TaskView = 'day' | 'week' | 'month';