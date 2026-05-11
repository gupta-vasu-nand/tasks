'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import {
    CheckCircle2,
    Clock,
    Palette,
    Shield,
    TrendingUp,
    Zap,
    BarChart3,
    Bell,
    Share2,
    Cloud,
    Lock,
    Target,
    Layout,
} from 'lucide-react';
import { LoginButton } from '@/components/auth/login-button';
import { GoogleIcon } from '@/components/common/GoogleIcon';
import { SectionHeading } from '@/components/common/SectionHeading';
import { useTheme } from '@/hooks/use-theme';

const allFeatures = [
    {
        icon: CheckCircle2,
        title: 'Smart Task Tracking',
        description: 'Create, manage, and track daily tasks with intelligent categorization. Set priorities, time blocks, and recurring schedules for maximum efficiency.',
        color: 'text-amber-600',
        bgColor: 'bg-amber-500/10',
        details: 'Our smart task tracking system learns from your patterns and suggests optimal scheduling. With color-coded categories and priority levels, you can quickly identify what needs your attention most.',
        highlights: ['Priority levels', 'Color labels', 'Recurring tasks', 'Time blocking'],
    },
    {
        icon: TrendingUp,
        title: 'Advanced Analytics',
        description: 'Comprehensive analytics with beautiful charts help you understand your productivity patterns and make data-driven improvements.',
        color: 'text-orange-600',
        bgColor: 'bg-orange-500/10',
        details: 'Track your completion rates, identify trends, and measure your progress over time. Our analytics engine provides actionable insights to help you optimize your daily routines.',
        highlights: ['Performance charts', 'Trend analysis', 'Streak tracking', 'Productivity score'],
    },
    {
        icon: Palette,
        title: 'Custom Themes',
        description: 'Full theme customization with gradient support, color pickers, and dark mode to create your perfect workspace.',
        color: 'text-red-500',
        bgColor: 'bg-red-500/10',
        details: 'Choose from preset themes or create your own with our advanced gradient creator. Every element adapts to your color choices for a truly personalized experience.',
        highlights: ['Color picker', 'Gradient creator', 'Dark mode', 'Font settings'],
    },
    {
        icon: BarChart3,
        title: 'Visualization Tools',
        description: 'Interactive heatmaps, streak counters, and progress bars make tracking your habits engaging and motivating.',
        color: 'text-amber-500',
        bgColor: 'bg-amber-500/10',
        details: 'See your activity patterns at a glance with our GitHub-style heatmap. Track streaks and celebrate milestones with visual progress indicators.',
        highlights: ['Activity heatmap', 'Streak counter', 'Progress bars', 'Calendar view'],
    },
    {
        icon: Bell,
        title: 'Smart Reminders',
        description: 'Never miss a task with intelligent reminders that adapt to your schedule and preferences.',
        color: 'text-orange-500',
        bgColor: 'bg-orange-500/10',
        details: 'Set custom reminder times for each task. Our smart notification system ensures you stay on track without being overwhelmed.',
        highlights: ['Custom reminders', 'Smart notifications', 'Time-based alerts'],
    },
    {
        icon: Share2,
        title: 'Data Export',
        description: 'Export your data in multiple formats for external analysis or backup purposes.',
        color: 'text-amber-600',
        bgColor: 'bg-amber-500/10',
        details: 'Export your task history, analytics, and reports in CSV or JSON format. Keep your data portable and accessible.',
        highlights: ['CSV export', 'JSON format', 'Report generation'],
    },
    {
        icon: Cloud,
        title: 'Cloud Sync',
        description: 'Real-time synchronization across all your devices powered by Firebase.',
        color: 'text-orange-600',
        bgColor: 'bg-orange-500/10',
        details: 'Access your tasks and data from anywhere. Changes sync instantly across desktop and mobile devices.',
        highlights: ['Real-time sync', 'Multi-device', 'Auto-save'],
    },
    {
        icon: Lock,
        title: 'Privacy First',
        description: 'Your data is encrypted and protected with enterprise-grade security.',
        color: 'text-red-500',
        bgColor: 'bg-red-500/10',
        details: 'We use Firebase Authentication and Firestore security rules to ensure your data is only accessible by you.',
        highlights: ['Encryption', 'Secure auth', 'Data isolation'],
    },
    {
        icon: Target,
        title: 'Goal Setting',
        description: 'Set daily, weekly, and monthly goals with progress tracking to stay motivated.',
        color: 'text-amber-500',
        bgColor: 'bg-amber-500/10',
        details: 'Define targets for task completion rates and track your progress. Celebrate when you hit your goals and adjust when needed.',
        highlights: ['Daily goals', 'Progress tracking', 'Achievement badges'],
    },
    {
        icon: Layout,
        title: 'Flexible Views',
        description: 'Switch between day, week, and month views to manage your schedule effectively.',
        color: 'text-orange-500',
        bgColor: 'bg-orange-500/10',
        details: 'Choose the view that works best for your workflow. Filter, search, and organize tasks with our intuitive interface.',
        highlights: ['Day view', 'Week view', 'Month view', 'Filters'],
    },
];

export default function FeaturesPage() {
    const { theme } = useTheme();
    const isDarkMode = theme.darkMode;

    return (
        <>
            {/* Hero Section */}
            <section className="pt-32 pb-16 px-4">
                <div className="container mx-auto">
                    <SectionHeading
                        title="Powerful Features for Maximum Productivity"
                        description="Everything you need to build better habits, track your progress, and achieve your goals."
                        isDarkMode={isDarkMode}
                    />
                </div>
            </section>

            {/* Features Grid */}
            <section className="py-12 px-4">
                <div className="container mx-auto">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
                        {allFeatures.map((feature, index) => (
                            <motion.article
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                className={`group rounded-2xl p-6 md:p-8 backdrop-blur-md border shadow-lg hover:shadow-2xl transition-all duration-300 ${isDarkMode
                                        ? 'bg-gray-900/30 border-amber-900/30 hover:border-amber-500/30'
                                        : 'bg-white border-amber-200/50 hover:border-amber-400/50'
                                    }`}
                            >
                                <div className={`w-12 h-12 md:w-14 md:h-14 ${feature.bgColor} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                                    <feature.icon className={`w-6 h-6 md:w-7 md:h-7 ${feature.color}`} />
                                </div>
                                <h3 className={`text-xl md:text-2xl font-semibold mb-3 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                                    {feature.title}
                                </h3>
                                <p className={`mb-4 text-sm md:text-base ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                                    {feature.description}
                                </p>
                                <p className={`mb-4 text-xs md:text-sm ${isDarkMode ? 'text-gray-500' : 'text-gray-500'}`}>
                                    {feature.details}
                                </p>
                                <div className="flex flex-wrap gap-2">
                                    {feature.highlights.map((highlight, hIndex) => (
                                        <span
                                            key={hIndex}
                                            className={`px-2.5 py-1 rounded-full text-xs font-medium ${isDarkMode
                                                    ? 'bg-amber-500/10 text-amber-400'
                                                    : 'bg-amber-500/10 text-amber-600'
                                                }`}
                                        >
                                            {highlight}
                                        </span>
                                    ))}
                                </div>
                            </motion.article>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-16 px-4">
                <div className="container mx-auto max-w-4xl">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className={`relative overflow-hidden rounded-3xl p-8 md:p-12 text-center backdrop-blur-md border shadow-2xl ${isDarkMode
                                ? 'bg-gradient-to-r from-amber-900/30 via-orange-900/30 to-red-900/30 border-amber-500/20'
                                : 'bg-gradient-to-r from-amber-400 via-orange-500 to-red-500 border-amber-300/50'
                            }`}
                    >
                        <div className="absolute inset-0 bg-black/10 dark:bg-black/20 backdrop-blur-sm" />
                        <div className="relative z-10">
                            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                                Ready to Get Started?
                            </h2>
                            <p className="text-lg md:text-xl text-white/90 mb-8">
                                Join thousands of productive users today.
                            </p>
                            <LoginButton>
                                <button className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-white/20 backdrop-blur-sm text-white hover:bg-white/30 transition-all duration-300 font-medium focus:outline-none focus:ring-2 focus:ring-white">
                                    <GoogleIcon className="w-5 h-5" />
                                    <span>Start Free</span>
                                </button>
                            </LoginButton>
                        </div>
                    </motion.div>
                </div>
            </section>
        </>
    );
}