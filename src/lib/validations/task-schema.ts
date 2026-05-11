import { z } from 'zod';

export const taskSchema = z.object({
    title: z.string().min(1, 'Title is required').max(100, 'Title too long'),
    description: z.string().max(500, 'Description too long').optional(),
    category: z.enum(['Health', 'Study', 'Work', 'Personal', 'Fitness', 'Productivity']),
    repeatType: z.enum(['daily', 'weekly', 'monthly']),
    startTime: z.string().min(1, 'Start time is required'),
    endTime: z.string().min(1, 'End time is required'),
    priority: z.enum(['low', 'medium', 'high']),
    color: z.string(),
    gradient: z.string().optional(),
}).refine(data => {
    return data.endTime > data.startTime;
}, {
    message: "End time must be after start time",
    path: ["endTime"],
});

export type TaskFormValues = z.infer<typeof taskSchema>;