import { create } from 'zustand';
import { Task, TaskFormData, TaskView } from '@/types/task';

interface TaskState {
    tasks: Task[];
    isLoading: boolean;
    error: string | null;
    currentView: TaskView;
    selectedDate: string;
    searchQuery: string;
    filterCategory: string;
    filterPriority: string;
    setTasks: (tasks: Task[]) => void;
    addTask: (task: Task) => void;
    updateTask: (taskId: string, updates: Partial<Task>) => void;
    removeTask: (taskId: string) => void;
    setLoading: (loading: boolean) => void;
    setError: (error: string | null) => void;
    setCurrentView: (view: TaskView) => void;
    setSelectedDate: (date: string) => void;
    setSearchQuery: (query: string) => void;
    setFilterCategory: (category: string) => void;
    setFilterPriority: (priority: string) => void;
}

export const useTaskStore = create<TaskState>((set) => ({
    tasks: [],
    isLoading: false,
    error: null,
    currentView: 'day',
    selectedDate: new Date().toISOString().split('T')[0],
    searchQuery: '',
    filterCategory: 'all',
    filterPriority: 'all',
    setTasks: (tasks) => set({ tasks }),
    addTask: (task) => set((state) => ({ tasks: [...state.tasks, task] })),
    updateTask: (taskId, updates) => set((state) => ({
        tasks: state.tasks.map(task =>
            task.id === taskId ? { ...task, ...updates } : task
        ),
    })),
    removeTask: (taskId) => set((state) => ({
        tasks: state.tasks.filter(task => task.id !== taskId),
    })),
    setLoading: (loading) => set({ isLoading: loading }),
    setError: (error) => set({ error }),
    setCurrentView: (view) => set({ currentView: view }),
    setSelectedDate: (date) => set({ selectedDate: date }),
    setSearchQuery: (query) => set({ searchQuery: query }),
    setFilterCategory: (category) => set({ filterCategory: category }),
    setFilterPriority: (priority) => set({ filterPriority: priority }),
}));