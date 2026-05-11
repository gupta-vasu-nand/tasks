'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import {
    LayoutDashboard,
    ListTodo,
    PlusCircle,
    Settings,
    Sparkles,
    LogOut,
} from 'lucide-react';
import { cn } from '@/lib/utils/cn';
import { useAuthStore } from '@/store/auth-store';
import { logoutUser } from '@/lib/firebase/auth';
import { useRouter } from 'next/navigation';

const navigation = [
    { name: 'Tasks', href: '/tasks', icon: ListTodo },
    { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
    { name: 'Add Task', href: '/task/new', icon: PlusCircle },
    { name: 'Settings', href: '/settings', icon: Settings },
];

export function Sidebar() {
    const pathname = usePathname();
    const userProfile = useAuthStore((state) => state.userProfile);
    const router = useRouter();

    const handleLogout = async () => {
        await logoutUser();
        router.push('/');
    };

    return (
        <aside className="hidden lg:flex lg:flex-col lg:fixed lg:inset-y-0 lg:w-64 lg:border-r lg:border-border lg:bg-background">
            <div className="flex flex-col h-full">
                <div className="flex items-center h-16 px-6 border-b border-border">
                    <Link href="/tasks" className="flex items-center space-x-2">
                        <Sparkles className="w-6 h-6 text-primary" />
                        <span className="text-lg font-semibold text-foreground">LifeTracker</span>
                    </Link>
                </div>

                <nav className="flex-1 px-4 py-6 space-y-1">
                    {navigation.map((item) => {
                        const isActive = pathname === item.href;
                        return (
                            <Link
                                key={item.name}
                                href={item.href}
                                className={cn(
                                    "group flex items-center px-3 py-2.5 text-sm font-medium rounded-lg transition-all duration-200",
                                    isActive
                                        ? "bg-primary/10 text-primary"
                                        : "text-muted-foreground hover:bg-muted hover:text-foreground"
                                )}
                            >
                                <item.icon className={cn(
                                    "w-5 h-5 mr-3",
                                    isActive ? "text-primary" : "text-muted-foreground group-hover:text-foreground"
                                )} />
                                {item.name}
                            </Link>
                        );
                    })}
                </nav>

                <div className="p-4 border-t border-border">
                    <div className="flex items-center space-x-3">
                        {userProfile?.photoURL ? (
                            <img
                                src={userProfile.photoURL}
                                alt={userProfile.name}
                                className="w-10 h-10 rounded-full"
                            />
                        ) : (
                            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                                <span className="text-sm font-medium text-primary">
                                    {userProfile?.name?.charAt(0) || 'U'}
                                </span>
                            </div>
                        )}
                        <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium text-foreground truncate">
                                {userProfile?.name || 'User'}
                            </p>
                            <p className="text-xs text-muted-foreground truncate">
                                {userProfile?.email || ''}
                            </p>
                        </div>
                    </div>
                    <button
                        onClick={handleLogout}
                        className="mt-4 w-full flex items-center justify-center space-x-2 px-4 py-2 text-sm text-muted-foreground hover:text-destructive hover:bg-destructive/10 rounded-lg transition-colors"
                    >
                        <LogOut className="w-4 h-4" />
                        <span>Sign Out</span>
                    </button>
                </div>
            </div>
        </aside>
    );
}