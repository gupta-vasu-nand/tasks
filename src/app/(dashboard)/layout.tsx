'use client';

import { useEffect } from 'react';
import { ProtectedRoute } from '@/components/auth/protected-route';
import { Sidebar } from '@/components/layout/sidebar';
import { MobileNav } from '@/components/layout/mobile-nav';
import { useAuthStore } from '@/store/auth-store';
import { useThemeStore } from '@/store/theme-store';

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const userProfile = useAuthStore((state) => state.userProfile);
    const setTheme = useThemeStore((state) => state.setTheme);

    useEffect(() => {
        // Apply user's saved theme when profile loads
        if (userProfile?.theme) {
            setTheme(userProfile.theme);

            // Force apply dark mode class
            if (userProfile.theme.darkMode) {
                document.documentElement.classList.add('dark');
            } else {
                document.documentElement.classList.remove('dark');
            }

            // Apply primary color
            document.documentElement.style.setProperty('--primary', userProfile.theme.primary);
        }
    }, [userProfile, setTheme]);

    return (
        <ProtectedRoute>
            <div className="min-h-screen bg-background">
                <div className="flex">
                    <Sidebar />
                    <main className="flex-1 ml-0 lg:ml-64 mb-16 lg:mb-0">
                        <div className="p-4 lg:p-8">
                            {children}
                        </div>
                    </main>
                </div>
                <MobileNav />
            </div>
        </ProtectedRoute>
    );
}