'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
    LayoutDashboard,
    ListTodo,
    PlusCircle,
    Settings,
} from 'lucide-react';
import { cn } from '@/lib/utils/cn';

const navigation = [
    { name: 'Tasks', href: '/tasks', icon: ListTodo },
    { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
    { name: 'Add Task', href: '/task/new', icon: PlusCircle },
    { name: 'Settings', href: '/settings', icon: Settings },
];

export function MobileNav() {
    const pathname = usePathname();

    return (
        <div className="lg:hidden fixed bottom-0 left-0 right-0 z-50 bg-background border-t border-border">
            <nav className="flex items-center justify-around h-16">
                {navigation.map((item) => {
                    const isActive = pathname === item.href;
                    return (
                        <Link
                            key={item.name}
                            href={item.href}
                            className={cn(
                                "flex flex-col items-center justify-center space-y-1 px-3 py-2 text-xs font-medium transition-colors",
                                isActive
                                    ? "text-primary"
                                    : "text-muted-foreground hover:text-foreground"
                            )}
                        >
                            <item.icon className="w-5 h-5" />
                            <span>{item.name}</span>
                        </Link>
                    );
                })}
            </nav>
        </div>
    );
}