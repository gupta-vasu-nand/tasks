'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Sparkles,
    Menu,
    X,
    LayoutDashboard,
    ListTodo,
    Settings,
    LogOut,
    PlusCircle,
} from 'lucide-react';
import { cn } from '@/lib/utils/cn';
import { useAuthStore } from '@/store/auth-store';
import { logoutUser } from '@/lib/firebase/auth';
import { useRouter } from 'next/navigation';
import { LoginButton } from '@/components/auth/login-button';

export function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const pathname = usePathname();
    const { isAuthenticated, userProfile } = useAuthStore();
    const router = useRouter();

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 10);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        setIsOpen(false);
    }, [pathname]);

    const handleLogout = async () => {
        await logoutUser();
        router.push('/');
        setIsOpen(false);
    };

    const navLinks = isAuthenticated
        ? [
            { href: '/tasks', label: 'Tasks', icon: ListTodo },
            { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
            { href: '/task/new', label: 'Add Task', icon: PlusCircle },
            { href: '/settings', label: 'Settings', icon: Settings },
        ]
        : [
            { href: '#features', label: 'Features', icon: null },
            { href: '#analytics', label: 'Analytics', icon: null },
        ];

    return (
        <>
            <nav
                className={cn(
                    "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
                    isScrolled
                        ? "bg-background/80 backdrop-blur-lg border-b border-border shadow-sm"
                        : "bg-transparent"
                )}
            >
                <div className="container mx-auto px-4">
                    <div className="flex items-center justify-between h-16">
                        {/* Logo */}
                        <Link href={isAuthenticated ? '/tasks' : '/'} className="flex items-center space-x-2">
                            <Sparkles className="w-8 h-8 text-primary" />
                            <span className="text-xl font-bold bg-gradient-to-r from-primary to-purple-600 bg-clip-text text-transparent">
                                LifeTracker
                            </span>
                        </Link>

                        {/* Desktop Navigation */}
                        <div className="hidden md:flex items-center space-x-1">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    className={cn(
                                        "px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200",
                                        pathname === link.href
                                            ? "bg-primary/10 text-primary"
                                            : "text-muted-foreground hover:text-foreground hover:bg-muted"
                                    )}
                                >
                                    {link.label}
                                </Link>
                            ))}
                        </div>

                        {/* Desktop Auth */}
                        <div className="hidden md:flex items-center space-x-3">
                            {isAuthenticated ? (
                                <div className="flex items-center space-x-3">
                                    {userProfile?.photoURL && (
                                        <img
                                            src={userProfile.photoURL}
                                            alt={userProfile.name}
                                            className="w-8 h-8 rounded-full"
                                        />
                                    )}
                                    <button
                                        onClick={handleLogout}
                                        className="inline-flex items-center space-x-2 px-4 py-2 rounded-xl text-sm font-medium text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-colors"
                                    >
                                        <LogOut className="w-4 h-4" />
                                        <span>Sign Out</span>
                                    </button>
                                </div>
                            ) : (
                                <LoginButton />
                            )}
                        </div>

                        {/* Mobile Menu Button */}
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="md:hidden p-2 rounded-xl text-muted-foreground hover:bg-muted hover:text-foreground transition-colors"
                        >
                            {isOpen ? (
                                <X className="w-6 h-6" />
                            ) : (
                                <Menu className="w-6 h-6" />
                            )}
                        </button>
                    </div>
                </div>
            </nav>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.2 }}
                        className="fixed inset-x-0 top-16 z-40 md:hidden"
                    >
                        <div className="bg-background border-b border-border shadow-lg">
                            <div className="container mx-auto px-4 py-4 space-y-2">
                                {navLinks.map((link) => (
                                    <Link
                                        key={link.href}
                                        href={link.href}
                                        className={cn(
                                            "flex items-center space-x-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200",
                                            pathname === link.href
                                                ? "bg-primary/10 text-primary"
                                                : "text-muted-foreground hover:text-foreground hover:bg-muted"
                                        )}
                                    >
                                        {link.icon && <link.icon className="w-5 h-5" />}
                                        <span>{link.label}</span>
                                    </Link>
                                ))}

                                <div className="pt-2 border-t border-border">
                                    {isAuthenticated ? (
                                        <div className="space-y-2">
                                            {userProfile && (
                                                <div className="flex items-center space-x-3 px-4 py-2">
                                                    {userProfile.photoURL ? (
                                                        <img
                                                            src={userProfile.photoURL}
                                                            alt={userProfile.name}
                                                            className="w-10 h-10 rounded-full"
                                                        />
                                                    ) : (
                                                        <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                                                            <span className="text-sm font-medium text-primary">
                                                                {userProfile.name?.charAt(0) || 'U'}
                                                            </span>
                                                        </div>
                                                    )}
                                                    <div>
                                                        <p className="text-sm font-medium text-foreground">
                                                            {userProfile.name}
                                                        </p>
                                                        <p className="text-xs text-muted-foreground">
                                                            {userProfile.email}
                                                        </p>
                                                    </div>
                                                </div>
                                            )}
                                            <button
                                                onClick={handleLogout}
                                                className="flex items-center space-x-3 w-full px-4 py-3 rounded-xl text-sm font-medium text-destructive hover:bg-destructive/10 transition-colors"
                                            >
                                                <LogOut className="w-5 h-5" />
                                                <span>Sign Out</span>
                                            </button>
                                        </div>
                                    ) : (
                                        <div className="px-4">
                                            <LoginButton />
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}