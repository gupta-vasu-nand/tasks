'use client';

import { useState, ReactNode, isValidElement, cloneElement } from 'react';
import { signInWithGoogle } from '@/lib/firebase/auth';
import { useRouter } from 'next/navigation';
import { Loader2, LogIn } from 'lucide-react';
import { motion } from 'framer-motion';

interface LoginButtonProps {
    children?: ReactNode;
}

export function LoginButton({ children }: LoginButtonProps) {
    const [isLoading, setIsLoading] = useState(false);
    const router = useRouter();

    const handleLogin = async () => {
        setIsLoading(true);
        try {
            await signInWithGoogle();
            router.push('/tasks');
        } catch (error) {
            console.error('Login failed:', error);
        } finally {
            setIsLoading(false);
        }
    };

    if (children && isValidElement(children)) {
        const child = children as React.ReactElement<any>;
        return cloneElement(child, {
            onClick: handleLogin,
            disabled: isLoading || child.props.disabled,
        });
    }

    return (
        <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleLogin}
            disabled={isLoading}
            className="inline-flex items-center justify-center space-x-2 px-8 py-4 rounded-xl bg-primary text-primary-foreground font-medium shadow-lg hover:shadow-xl transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
        >
            {isLoading ? (
                <Loader2 className="w-5 h-5 animate-spin" />
            ) : (
                <LogIn className="w-5 h-5" />
            )}
            <span>{isLoading ? 'Signing in...' : 'Sign in with Google'}</span>
        </motion.button>
    );
}