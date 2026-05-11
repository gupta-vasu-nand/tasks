'use client';

import { motion } from 'framer-motion';
import {
    Zap,
    Bug,
    Star,
    Rocket,
    Wrench,
    GitBranch,
    Package,
    Shield,
    Sparkles,
    TrendingUp,
    Palette,
    Smartphone,
} from 'lucide-react';
import { GoogleIcon } from '@/components/common/GoogleIcon';
import { SectionHeading } from '@/components/common/SectionHeading';
import { LoginButton } from '@/components/auth/login-button';
import { useTheme } from '@/hooks/use-theme';

interface ChangelogEntry {
    version: string;
    date: string;
    type: 'feature' | 'major' | 'fix' | 'security' | 'improvement';
    icon: React.ComponentType<{ className?: string }>;
    color: string;
    bgColor: string;
    title: string;
    changes: string[];
    breaking?: boolean;
}

const changelogEntries: ChangelogEntry[] = [
    {
        version: 'v2.2.0',
        date: 'January 2026',
        type: 'feature',
        icon: Palette,
        color: 'text-amber-500',
        bgColor: 'bg-amber-500/10',
        title: 'Enhanced Theme Engine',
        changes: [
            'Added gradient creator with angle control and color stops',
            'New preset theme options with one-click apply',
            'Real-time theme preview across all components',
            'Per-user theme persistence with cloud sync',
            'Export and import custom theme configurations',
        ],
    },
    {
        version: 'v2.1.0',
        date: 'December 2025',
        type: 'feature',
        icon: Star,
        color: 'text-amber-500',
        bgColor: 'bg-amber-500/10',
        title: 'Custom Themes and Gradients',
        changes: [
            'Added gradient creator with angle control',
            'New preset theme options for quick customization',
            'Real-time theme preview while editing',
            'Per-user theme persistence across sessions',
        ],
    },
    {
        version: 'v2.0.0',
        date: 'November 2025',
        type: 'major',
        icon: Rocket,
        color: 'text-orange-500',
        bgColor: 'bg-orange-500/10',
        title: 'Major Platform Update',
        breaking: true,
        changes: [
            'Complete UI redesign with glassmorphism effects',
            'New analytics dashboard with interactive charts',
            'Heatmap view for activity tracking and patterns',
            'Mobile-responsive bottom navigation bar',
            'Improved accessibility across all components',
            'Performance optimizations reducing load time by 60%',
        ],
    },
    {
        version: 'v1.5.2',
        date: 'October 2025',
        type: 'fix',
        icon: Bug,
        color: 'text-red-500',
        bgColor: 'bg-red-500/10',
        title: 'Bug Fixes and Improvements',
        changes: [
            'Fixed chart rendering issues in dark mode',
            'Improved dark mode transition smoothness',
            'Optimized Firebase queries reducing reads by 40%',
            'Enhanced form validation with better error messages',
            'Fixed mobile navigation overlap issues',
        ],
    },
    {
        version: 'v1.5.0',
        date: 'September 2025',
        type: 'feature',
        icon: TrendingUp,
        color: 'text-amber-600',
        bgColor: 'bg-amber-500/10',
        title: 'Productivity Features',
        changes: [
            'Added productivity scoring system with trends',
            'Streak tracking and visual streak display',
            'Weekly and monthly comparison analytics',
            'Task reordering with drag and drop support',
            'Export analytics data in CSV and JSON formats',
        ],
    },
    {
        version: 'v1.2.0',
        date: 'August 2025',
        type: 'improvement',
        icon: Wrench,
        color: 'text-orange-500',
        bgColor: 'bg-orange-500/10',
        title: 'Performance Improvements',
        changes: [
            'Reduced initial bundle size by 35%',
            'Implemented lazy loading for dashboard components',
            'Added optimistic updates for task operations',
            'Improved caching strategy for Firebase data',
            'Enhanced loading states and skeleton screens',
        ],
    },
    {
        version: 'v1.1.0',
        date: 'August 2025',
        type: 'security',
        icon: Shield,
        color: 'text-red-500',
        bgColor: 'bg-red-500/10',
        title: 'Security Enhancement',
        changes: [
            'Implemented Firebase security rules for data isolation',
            'Added rate limiting for authentication attempts',
            'Enhanced session management and token refresh',
            'Security audit and vulnerability patches',
        ],
    },
    {
        version: 'v1.0.0',
        date: 'July 2025',
        type: 'major',
        icon: Rocket,
        color: 'text-orange-600',
        bgColor: 'bg-orange-500/10',
        title: 'Initial Release',
        changes: [
            'Core task management with full CRUD operations',
            'Google OAuth authentication with secure login',
            'Daily, weekly, and monthly calendar views',
            'Firebase Firestore real-time database integration',
            'Search and filter functionality for tasks',
            'Basic analytics dashboard with completion charts',
        ],
    },
];

const typeConfig: Record<ChangelogEntry['type'], { label: string; color: string }> = {
    feature: { label: 'Feature', color: 'bg-green-500' },
    major: { label: 'Major', color: 'bg-purple-500' },
    fix: { label: 'Bug Fix', color: 'bg-red-500' },
    security: { label: 'Security', color: 'bg-orange-500' },
    improvement: { label: 'Improvement', color: 'bg-blue-500' },
};

export default function ChangelogPage() {
    const { theme } = useTheme();
    const isDarkMode = theme.darkMode;

    return (
        <>
            {/* Hero Section */}
            <section className="pt-32 pb-12 px-4">
                <div className="container mx-auto max-w-3xl">
                    <SectionHeading
                        title="Changelog"
                        description="Track our journey of continuous improvement and see what is new."
                        isDarkMode={isDarkMode}
                        className="mb-8"
                    />

                    {/* Subscribe to Updates */}
                    <div className="text-center">
                        <p className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                            Stay updated with the latest changes.{' '}
                            <a
                                href="#subscribe"
                                className={`font-medium underline underline-offset-2 ${isDarkMode ? 'text-amber-400' : 'text-amber-600'
                                    }`}
                            >
                                Subscribe to updates
                            </a>
                        </p>
                    </div>
                </div>
            </section>

            {/* Stats Bar */}
            <section className="pb-12 px-4">
                <div className="container mx-auto max-w-3xl">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                        {[
                            { icon: Package, label: 'Total Releases', value: changelogEntries.length.toString() },
                            { icon: Star, label: 'Latest Version', value: changelogEntries[0].version },
                            { icon: GitBranch, label: 'Updates', value: 'Weekly' },
                            { icon: Shield, label: 'Status', value: 'Stable' },
                        ].map((stat, index) => (
                            <div
                                key={index}
                                className={`rounded-xl p-4 text-center backdrop-blur-md border ${isDarkMode
                                        ? 'bg-gray-900/30 border-amber-900/30'
                                        : 'bg-white border-amber-200/50'
                                    }`}
                            >
                                <stat.icon className="w-5 h-5 text-amber-500 mx-auto mb-2" />
                                <div className={`text-lg font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                                    {stat.value}
                                </div>
                                <div className={`text-xs ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                                    {stat.label}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Timeline */}
            <section className="py-12 px-4">
                <div className="container mx-auto max-w-3xl">
                    <div className="relative">
                        {/* Timeline line */}
                        <div
                            className={`absolute left-6 md:left-8 top-0 bottom-0 w-px ${isDarkMode ? 'bg-amber-900/50' : 'bg-amber-200'
                                }`}
                            aria-hidden="true"
                        />

                        <div className="space-y-10">
                            {changelogEntries.map((entry, index) => (
                                <motion.article
                                    key={entry.version}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.4, delay: index * 0.05 }}
                                    className="relative pl-16 md:pl-20"
                                >
                                    {/* Timeline dot */}
                                    <div
                                        className={`absolute left-4 md:left-6 w-10 h-10 md:w-12 md:h-12 rounded-full border-2 flex items-center justify-center z-10 ${isDarkMode
                                                ? 'bg-black border-amber-500/50'
                                                : 'bg-[rgb(240,252,245)] border-amber-300'
                                            }`}
                                    >
                                        <div className={`w-6 h-6 md:w-7 md:h-7 ${entry.bgColor} rounded-full flex items-center justify-center`}>
                                            <entry.icon className={`w-3.5 h-3.5 md:w-4 md:h-4 ${entry.color}`} />
                                        </div>
                                    </div>

                                    {/* Card */}
                                    <div
                                        className={`group rounded-2xl p-5 md:p-6 backdrop-blur-md border shadow-md hover:shadow-lg transition-all duration-300 ${isDarkMode
                                                ? 'bg-gray-900/30 border-amber-900/30 hover:border-amber-500/30'
                                                : 'bg-white border-amber-200/50 hover:border-amber-400/50'
                                            }`}
                                    >
                                        {/* Header */}
                                        <div className="flex flex-wrap items-center gap-2 md:gap-3 mb-3">
                                            <span
                                                className={`px-2.5 py-0.5 rounded-full text-xs font-semibold font-mono ${isDarkMode
                                                        ? 'bg-amber-500/20 text-amber-400'
                                                        : 'bg-amber-500/20 text-amber-700'
                                                    }`}
                                            >
                                                {entry.version}
                                            </span>
                                            <span
                                                className={`px-2 py-0.5 rounded-full text-xs font-medium text-white ${typeConfig[entry.type].color
                                                    }`}
                                            >
                                                {typeConfig[entry.type].label}
                                            </span>
                                            {entry.breaking && (
                                                <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-red-500 text-white">
                                                    Breaking
                                                </span>
                                            )}
                                            <span
                                                className={`text-xs md:text-sm ${isDarkMode ? 'text-gray-500' : 'text-gray-400'
                                                    }`}
                                            >
                                                {entry.date}
                                            </span>
                                        </div>

                                        {/* Title */}
                                        <h3
                                            className={`text-lg md:text-xl font-semibold mb-3 group-hover:text-amber-500 transition-colors duration-200 ${isDarkMode ? 'text-white' : 'text-gray-900'
                                                }`}
                                        >
                                            {entry.title}
                                        </h3>

                                        {/* Changes List */}
                                        <ul className="space-y-2">
                                            {entry.changes.map((change, cIndex) => (
                                                <li
                                                    key={cIndex}
                                                    className={`flex items-start gap-2.5 text-sm ${isDarkMode ? 'text-gray-300' : 'text-gray-600'
                                                        }`}
                                                >
                                                    <Sparkles className="w-4 h-4 text-amber-500 flex-shrink-0 mt-0.5" />
                                                    <span>{change}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </motion.article>
                            ))}
                        </div>
                    </div>

                    {/* View All Link */}
                    <div className="text-center mt-12">
                        <a
                            href="#"
                            className={`inline-flex items-center gap-2 px-6 py-3 rounded-xl border-2 font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-amber-500 ${isDarkMode
                                    ? 'border-amber-500/50 text-amber-400 hover:bg-amber-500/10'
                                    : 'border-amber-500 text-amber-600 hover:bg-amber-500/10'
                                }`}
                        >
                            <GitBranch className="w-4 h-4" />
                            <span>View All Releases</span>
                        </a>
                    </div>
                </div>
            </section>

            {/* Newsletter */}
            <section id="subscribe" className="py-16 px-4">
                <div className="container mx-auto max-w-3xl">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className={`relative overflow-hidden rounded-3xl p-8 md:p-10 text-center backdrop-blur-md border shadow-2xl ${isDarkMode
                                ? 'bg-gradient-to-r from-amber-900/30 via-orange-900/30 to-red-900/30 border-amber-500/20'
                                : 'bg-gradient-to-r from-amber-400 via-orange-500 to-red-500 border-amber-300/50'
                            }`}
                    >
                        <div className="absolute inset-0 bg-black/10 dark:bg-black/20 backdrop-blur-sm" aria-hidden="true" />
                        <div className="relative z-10">
                            <Rocket className="w-10 h-10 md:w-12 md:h-12 text-white/80 mx-auto mb-4" />
                            <h2 className="text-2xl md:text-3xl font-bold text-white mb-3">
                                Never Miss an Update
                            </h2>
                            <p className="text-base md:text-lg text-white/90 mb-8 max-w-xl mx-auto">
                                Get notified about new features, improvements, and bug fixes as soon as they are released.
                            </p>
                            <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto" onSubmit={(e) => e.preventDefault()}>
                                <input
                                    type="email"
                                    placeholder="your@email.com"
                                    className="flex-1 px-5 py-3 rounded-xl bg-white/20 backdrop-blur-sm text-white placeholder-white/60 border border-white/30 focus:outline-none focus:ring-2 focus:ring-white focus:border-transparent text-sm"
                                />
                                <button
                                    type="submit"
                                    className="px-6 py-3 rounded-xl bg-white text-amber-600 hover:bg-white/90 transition-all duration-200 font-medium text-sm focus:outline-none focus:ring-2 focus:ring-white"
                                >
                                    Subscribe
                                </button>
                            </form>
                        </div>
                    </motion.div>
                </div>
            </section>
        </>
    );
}