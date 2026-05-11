'use client';

import { useTaskStore } from '@/store/task-store';
import { TaskCategory, Priority } from '@/types/task';
import { X } from 'lucide-react';
import { cn } from '@/lib/utils/cn';
import { motion } from 'framer-motion';

const categories: { value: string; label: string; color: string }[] = [
    { value: 'all', label: 'All Categories', color: 'bg-gray-500' },
    { value: 'Health', label: 'Health', color: 'bg-green-500' },
    { value: 'Study', label: 'Study', color: 'bg-blue-500' },
    { value: 'Work', label: 'Work', color: 'bg-purple-500' },
    { value: 'Personal', label: 'Personal', color: 'bg-orange-500' },
    { value: 'Fitness', label: 'Fitness', color: 'bg-red-500' },
    { value: 'Productivity', label: 'Productivity', color: 'bg-indigo-500' },
];

const priorities: { value: string; label: string; color: string }[] = [
    { value: 'all', label: 'All Priorities', color: 'bg-gray-500' },
    { value: 'high', label: 'High', color: 'bg-red-500' },
    { value: 'medium', label: 'Medium', color: 'bg-yellow-500' },
    { value: 'low', label: 'Low', color: 'bg-green-500' },
];

export function TaskFilters() {
    const {
        filterCategory,
        setFilterCategory,
        filterPriority,
        setFilterPriority,
        searchQuery,
        setSearchQuery,
    } = useTaskStore();

    const hasActiveFilters = filterCategory !== 'all' || filterPriority !== 'all' || searchQuery;

    const clearFilters = () => {
        setFilterCategory('all');
        setFilterPriority('all');
        setSearchQuery('');
    };

    return (
        <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="bg-card rounded-2xl border border-border p-6 space-y-6"
        >
            {/* Categories */}
            <div>
                <label className="block text-sm font-medium text-foreground mb-3">
                    Category
                </label>
                <div className="flex flex-wrap gap-2">
                    {categories.map((category) => (
                        <button
                            key={category.value}
                            onClick={() => setFilterCategory(category.value)}
                            className={cn(
                                "inline-flex items-center space-x-2 px-3 py-1.5 rounded-lg text-sm font-medium transition-all",
                                filterCategory === category.value
                                    ? cn(category.color, "text-white shadow-sm")
                                    : "bg-muted text-muted-foreground hover:bg-secondary"
                            )}
                        >
                            <span
                                className={cn(
                                    "w-2 h-2 rounded-full",
                                    // Make the dot white if the button is active and filled with color
                                    filterCategory === category.value ? "bg-white" : category.color
                                )}
                            />
                            <span>{category.label}</span>
                        </button>
                    ))}
                </div>
            </div>

            {/* Priorities */}
            <div>
                <label className="block text-sm font-medium text-foreground mb-3">
                    Priority
                </label>
                <div className="flex flex-wrap gap-2">
                    {priorities.map((priority) => (
                        <button
                            key={priority.value}
                            onClick={() => setFilterPriority(priority.value)}
                            className={cn(
                                "inline-flex items-center space-x-2 px-3 py-1.5 rounded-lg text-sm font-medium transition-all",
                                filterPriority === priority.value
                                    ? cn(priority.color, "text-white shadow-sm")
                                    : "bg-muted text-muted-foreground hover:bg-secondary"
                            )}
                        >
                            <span
                                className={cn(
                                    "w-2 h-2 rounded-full",
                                    filterPriority === priority.value ? "bg-white" : priority.color
                                )}
                            />
                            <span>{priority.label}</span>
                        </button>
                    ))}
                </div>
            </div>

            {/* Clear Filters */}
            {hasActiveFilters && (
                <button
                    onClick={clearFilters}
                    className="inline-flex items-center space-x-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                    <X className="w-4 h-4" />
                    <span>Clear all filters</span>
                </button>
            )}
        </motion.div>
    );
}