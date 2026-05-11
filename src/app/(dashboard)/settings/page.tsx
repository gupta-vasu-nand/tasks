'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import {
    Sun,
    Moon,
    Palette,
    User,
    LogOut,
    Save,
    RotateCcw,
    Type,
} from 'lucide-react';
import { useThemeStore } from '@/store/theme-store';
import { useAuthStore } from '@/store/auth-store';
import { updateUserTheme } from '@/lib/firebase/firestore';
import { logoutUser } from '@/lib/firebase/auth';
import { useRouter } from 'next/navigation';
import { ThemePicker } from '@/components/settings/theme-picker';
import { GradientPicker } from '@/components/settings/gradient-picker';
import { ColorSelector } from '@/components/settings/color-selector';
import { cn } from '@/lib/utils/cn';

export default function SettingsPage() {
    const { theme, setTheme, resetTheme } = useThemeStore();
    const userProfile = useAuthStore((state) => state.userProfile);
    const router = useRouter();
    const [isSaving, setIsSaving] = useState(false);
    const [activeTab, setActiveTab] = useState<'appearance' | 'profile'>('appearance');

    const handleSaveTheme = async () => {
        if (!userProfile) return;

        setIsSaving(true);
        try {
            await updateUserTheme(userProfile.uid, theme);
            // Show success toast here
        } catch (error) {
            console.error('Error saving theme:', error);
            // Show error toast here
        } finally {
            setIsSaving(false);
        }
    };

    const handleLogout = async () => {
        await logoutUser();
        router.push('/');
    };

    const tabs = [
        { id: 'appearance' as const, label: 'Appearance', icon: Palette },
        { id: 'profile' as const, label: 'Profile', icon: User },
    ];

    return (
        <div className="max-w-4xl mx-auto space-y-6">
            {/* Header */}
            <div>
                <h1 className="text-3xl font-bold text-foreground">
                    Settings
                </h1>
                <p className="mt-1 text-muted-foreground">
                    Customize your experience
                </p>
            </div>

            {/* Tabs */}
            <div className="flex items-center space-x-2 bg-card rounded-2xl border border-border p-1.5">
                {tabs.map((tab) => (
                    <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        className={cn(
                            "flex items-center space-x-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all flex-1",
                            activeTab === tab.id
                                ? "bg-primary text-primary-foreground shadow-sm"
                                : "text-muted-foreground hover:text-foreground"
                        )}
                    >
                        <tab.icon className="w-4 h-4" />
                        <span>{tab.label}</span>
                    </button>
                ))}
            </div>

            {/* Appearance Settings */}
            {activeTab === 'appearance' && (
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="space-y-6"
                >
                    {/* Dark Mode Toggle */}
                    <div className="bg-card rounded-2xl border border-border p-6">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-4">
                                <div className={cn(
                                    "w-12 h-12 rounded-xl flex items-center justify-center",
                                    theme.darkMode ? "bg-blue-500/10" : "bg-yellow-500/10"
                                )}>
                                    {theme.darkMode ? (
                                        <Moon className="w-6 h-6 text-blue-500" />
                                    ) : (
                                        <Sun className="w-6 h-6 text-yellow-500" />
                                    )}
                                </div>
                                <div>
                                    <h3 className="text-lg font-semibold text-foreground">
                                        Dark Mode
                                    </h3>
                                    <p className="text-sm text-muted-foreground">
                                        Switch between light and dark themes
                                    </p>
                                </div>
                            </div>
                            <button
                                onClick={() => setTheme({ darkMode: !theme.darkMode })}
                                className={cn(
                                    "relative w-14 h-7 rounded-full transition-colors duration-200",
                                    theme.darkMode ? "bg-primary" : "bg-muted"
                                )}
                            >
                                <div
                                    className={cn(
                                        "absolute top-0.5 w-6 h-6 rounded-full bg-white shadow-md transition-transform duration-200",
                                        theme.darkMode ? "translate-x-7" : "translate-x-0.5"
                                    )}
                                />
                            </button>
                        </div>
                    </div>

                    {/* Primary Color */}
                    <div className="bg-card rounded-2xl border border-border p-6">
                        <h3 className="text-lg font-semibold text-foreground mb-4">
                            Primary Color
                        </h3>
                        <ColorSelector
                            value={theme.primary}
                            onChange={(color) => setTheme({ primary: color })}
                        />
                    </div>

                    {/* Gradient */}
                    <div className="bg-card rounded-2xl border border-border p-6">
                        <h3 className="text-lg font-semibold text-foreground mb-4">
                            Theme Gradient
                        </h3>
                        <GradientPicker
                            value={theme.gradient}
                            onChange={(gradient) => setTheme({ gradient })}
                        />
                    </div>

                    {/* Font Size */}
                    <div className="bg-card rounded-2xl border border-border p-6">
                        <div className="flex items-center space-x-4 mb-4">
                            <div className="w-12 h-12 rounded-xl bg-purple-500/10 flex items-center justify-center">
                                <Type className="w-6 h-6 text-purple-500" />
                            </div>
                            <div>
                                <h3 className="text-lg font-semibold text-foreground">
                                    Font Size
                                </h3>
                                <p className="text-sm text-muted-foreground">
                                    Adjust text size for better readability
                                </p>
                            </div>
                        </div>
                        <div className="flex items-center space-x-2">
                            {(['small', 'medium', 'large'] as const).map((size) => (
                                <button
                                    key={size}
                                    onClick={() => setTheme({ fontSize: size })}
                                    className={cn(
                                        "flex-1 px-4 py-2.5 rounded-xl text-sm font-medium transition-all",
                                        theme.fontSize === size
                                            ? "bg-primary text-primary-foreground shadow-sm"
                                            : "bg-muted text-muted-foreground hover:opacity-80"
                                    )}
                                >
                                    <div className={cn(
                                        "mb-1",
                                        size === 'small' && "text-xs",
                                        size === 'medium' && "text-sm",
                                        size === 'large' && "text-lg",
                                    )}>
                                        Aa
                                    </div>
                                    <div className="capitalize">{size}</div>
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Theme Preview */}
                    <div className="bg-card rounded-2xl border border-border p-6">
                        <h3 className="text-lg font-semibold text-foreground mb-4">
                            Preview
                        </h3>
                        <ThemePicker theme={theme} />
                    </div>

                    {/* Actions */}
                    <div className="flex items-center justify-between pt-4">
                        <button
                            onClick={resetTheme}
                            className="inline-flex items-center space-x-2 px-4 py-2.5 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
                        >
                            <RotateCcw className="w-4 h-4" />
                            <span>Reset to Default</span>
                        </button>
                        <button
                            onClick={handleSaveTheme}
                            disabled={isSaving}
                            className="inline-flex items-center space-x-2 px-6 py-2.5 bg-primary text-primary-foreground rounded-xl text-sm font-medium hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            <Save className="w-4 h-4" />
                            <span>{isSaving ? 'Saving...' : 'Save Changes'}</span>
                        </button>
                    </div>
                </motion.div>
            )}

            {/* Profile Settings */}
            {activeTab === 'profile' && (
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="space-y-6"
                >
                    {/* Profile Info */}
                    <div className="bg-card rounded-2xl border border-border p-6">
                        <div className="flex items-center space-x-4 mb-6">
                            {userProfile?.photoURL ? (
                                <img
                                    src={userProfile.photoURL}
                                    alt={userProfile.name}
                                    className="w-20 h-20 rounded-full ring-4 ring-primary/20"
                                />
                            ) : (
                                <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center ring-4 ring-primary/20">
                                    <User className="w-10 h-10 text-primary" />
                                </div>
                            )}
                            <div>
                                <h3 className="text-xl font-semibold text-foreground">
                                    {userProfile?.name || 'User'}
                                </h3>
                                <p className="text-muted-foreground">
                                    {userProfile?.email || ''}
                                </p>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="p-4 bg-muted rounded-xl">
                                <div className="text-sm text-muted-foreground mb-1">
                                    Member Since
                                </div>
                                <div className="text-sm font-medium text-foreground">
                                    {userProfile?.createdAt
                                        ? new Date(userProfile.createdAt).toLocaleDateString('en-US', {
                                            year: 'numeric',
                                            month: 'long',
                                            day: 'numeric',
                                        })
                                        : 'N/A'}
                                </div>
                            </div>
                            <div className="p-4 bg-muted rounded-xl">
                                <div className="text-sm text-muted-foreground mb-1">
                                    User ID
                                </div>
                                <div className="text-sm font-medium text-foreground font-mono">
                                    {userProfile?.uid?.slice(0, 16)}...
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Danger Zone */}
                    <div className="bg-card rounded-2xl border border-destructive/20 p-6">
                        <div className="flex items-center justify-between">
                            <div>
                                <h3 className="text-lg font-semibold text-destructive">
                                    Sign Out
                                </h3>
                                <p className="mt-1 text-sm text-muted-foreground">
                                    Sign out of your account on this device
                                </p>
                            </div>
                            <button
                                onClick={handleLogout}
                                className="inline-flex items-center space-x-2 px-4 py-2.5 bg-destructive hover:opacity-90 text-destructive-foreground rounded-xl text-sm font-medium transition-colors"
                            >
                                <LogOut className="w-4 h-4" />
                                <span>Sign Out</span>
                            </button>
                        </div>
                    </div>
                </motion.div>
            )}
        </div>
    );
}