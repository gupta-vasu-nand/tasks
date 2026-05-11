'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Sparkles, Shield, Zap, ArrowRight } from 'lucide-react';
import { useAuthStore } from '@/store/auth-store';
import { LoginButton } from '@/components/auth/login-button';

export default function LoginPage() {
    const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
    const isLoading = useAuthStore((state) => state.isLoading);
    const router = useRouter();

    useEffect(() => {
        if (!isLoading && isAuthenticated) {
            router.push('/tasks');
        }
    }, [isAuthenticated, isLoading, router]);

    if (isLoading) {
        return (
            <div className="flex items-center justify-center min-h-[60vh]">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary" />
            </div>
        );
    }

    if (isAuthenticated) {
        return null;
    }

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="space-y-8"
        >
            {/* Logo and Title */}
            <div className="text-center">
                <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                    className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary/10 mb-4"
                >
                    <Sparkles className="w-8 h-8 text-primary" />
                </motion.div>
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                    Welcome Back
                </h1>
                <p className="mt-2 text-gray-500 dark:text-gray-400">
                    Sign in to continue your journey
                </p>
            </div>

            {/* Login Card */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-8 shadow-xl shadow-gray-200/50 dark:shadow-gray-900/50"
            >
                <div className="space-y-6">
                    <LoginButton />

                    <div className="relative">
                        <div className="absolute inset-0 flex items-center">
                            <div className="w-full border-t border-gray-200 dark:border-gray-800" />
                        </div>
                        <div className="relative flex justify-center text-sm">
                            <span className="px-4 bg-white dark:bg-gray-900 text-gray-500">
                                Secure Authentication
                            </span>
                        </div>
                    </div>

                    {/* Features */}
                    <div className="grid grid-cols-3 gap-4">
                        <div className="text-center">
                            <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center mx-auto mb-2">
                                <Shield className="w-5 h-5 text-blue-500" />
                            </div>
                            <p className="text-xs text-gray-500 dark:text-gray-400">
                                Secure
                            </p>
                        </div>
                        <div className="text-center">
                            <div className="w-10 h-10 rounded-xl bg-green-500/10 flex items-center justify-center mx-auto mb-2">
                                <Zap className="w-5 h-5 text-green-500" />
                            </div>
                            <p className="text-xs text-gray-500 dark:text-gray-400">
                                Fast
                            </p>
                        </div>
                        <div className="text-center">
                            <div className="w-10 h-10 rounded-xl bg-purple-500/10 flex items-center justify-center mx-auto mb-2">
                                <ArrowRight className="w-5 h-5 text-purple-500" />
                            </div>
                            <p className="text-xs text-gray-500 dark:text-gray-400">
                                Simple
                            </p>
                        </div>
                    </div>
                </div>
            </motion.div>

            {/* Footer */}
            <p className="text-center text-sm text-gray-400 dark:text-gray-500">
                By signing in, you agree to our Terms of Service and Privacy Policy
            </p>
        </motion.div>
    );
}