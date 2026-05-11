'use client';

import { useState, createContext, useContext } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, XCircle, AlertCircle, X } from 'lucide-react';
import { cn } from '@/lib/utils/cn';

type ToastType = 'success' | 'error' | 'info';

interface Toast {
    id: string;
    type: ToastType;
    message: string;
    duration?: number;
}

interface ToastContextType {
    addToast: (toast: Omit<Toast, 'id'>) => void;
}

const ToastContext = createContext<ToastContextType | undefined>(undefined);

export function useToast() {
    const context = useContext(ToastContext);
    if (!context) {
        throw new Error('useToast must be used within a ToastProvider');
    }
    return context;
}

export function Toaster() {
    const [toasts, setToasts] = useState<Toast[]>([]);

    const addToast = (toast: Omit<Toast, 'id'>) => {
        const id = Math.random().toString(36).substring(2, 11);
        setToasts((prev) => [...prev, { ...toast, id }]);

        setTimeout(() => {
            setToasts((prev) => prev.filter((t) => t.id !== id));
        }, toast.duration || 3000);
    };

    const removeToast = (id: string) => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
    };

    const icons = {
        success: CheckCircle2,
        error: XCircle,
        info: AlertCircle,
    };

    // Mapped to your semantic background and border classes
    const colors = {
        success: 'bg-card border-success/30',
        error: 'bg-destructive border-destructive',
        info: 'bg-card border-border',
    };

    // Mapped to your semantic text classes
    const iconColors = {
        success: 'text-success',
        error: 'text-destructive-foreground',
        info: 'text-primary',
    };

    return (
        <ToastContext.Provider value={{ addToast }}>
            <div className="fixed top-4 right-4 z-50 space-y-2 max-w-sm w-full">
                <AnimatePresence>
                    {toasts.map((toast) => {
                        const Icon = icons[toast.type];
                        return (
                            <motion.div
                                key={toast.id}
                                initial={{ opacity: 0, y: -20, scale: 0.95 }}
                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                exit={{ opacity: 0, y: -20, scale: 0.95 }}
                                className={cn(
                                    "rounded-xl border p-4 shadow-lg backdrop-blur-sm",
                                    colors[toast.type]
                                )}
                            >
                                <div className="flex items-start space-x-3">
                                    <Icon className={cn("w-5 h-5 flex-shrink-0", iconColors[toast.type])} />

                                    {/* Replaced hardcoded text-gray with semantic foregrounds */}
                                    <p className={cn(
                                        "flex-1 text-sm",
                                        toast.type === 'error'
                                            ? 'text-destructive-foreground'
                                            : 'text-card-foreground'
                                    )}>
                                        {toast.message}
                                    </p>

                                    {/* Replaced hardcoded hover states with semantic muted-foreground transitions */}
                                    <button
                                        onClick={() => removeToast(toast.id)}
                                        className={cn(
                                            "flex-shrink-0 transition-colors",
                                            toast.type === 'error'
                                                ? 'text-destructive-foreground/80 hover:text-destructive-foreground'
                                                : 'text-muted-foreground hover:text-foreground'
                                        )}
                                    >
                                        <X className="w-4 h-4" />
                                    </button>
                                </div>
                            </motion.div>
                        );
                    })}
                </AnimatePresence>
            </div>
        </ToastContext.Provider>
    );
}