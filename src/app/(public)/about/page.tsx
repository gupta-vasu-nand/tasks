'use client';

import { motion } from 'framer-motion';
import {
    Target,
    Heart,
    Globe,
    Users,
    Code2,
    Flag,
    Rocket,
} from 'lucide-react';
import { GoogleIcon } from '@/components/common/GoogleIcon';
import { SectionHeading } from '@/components/common/SectionHeading';
import { LoginButton } from '@/components/auth/login-button';
import { useTheme } from '@/hooks/use-theme';

const values = [
    {
        icon: Target,
        title: 'Our Mission',
        description: 'To empower individuals to take control of their daily lives through intuitive habit tracking and meaningful insights.',
        color: 'text-amber-500',
        bgColor: 'bg-amber-500/10',
    },
    {
        icon: Heart,
        title: 'Our Passion',
        description: 'We believe small daily habits lead to remarkable long-term results. We build tools that make consistency effortless.',
        color: 'text-red-500',
        bgColor: 'bg-red-500/10',
    },
    {
        icon: Globe,
        title: 'Our Reach',
        description: 'Serving thousands of users worldwide, helping people from all walks of life build better routines.',
        color: 'text-orange-500',
        bgColor: 'bg-orange-500/10',
    },
];

const stats = [
    { icon: Code2, label: 'Lines of Code', value: '50K+' },
    { icon: Users, label: 'Active Users', value: '10K+' },
    { icon: Flag, label: 'Tasks Tracked', value: '1M+' },
    { icon: Rocket, label: 'Team Members', value: '8' },
];

const timelineEvents = [
    {
        year: '2024',
        title: 'Platform Launch',
        description: 'LifeTracker officially launched with core task tracking and analytics features.',
    },
    {
        year: '2024',
        title: 'Custom Themes',
        description: 'Introduced full theme customization with gradient support and dark mode.',
    },
    {
        year: '2024',
        title: '10K Users',
        description: 'Reached 10,000 active users milestone with growing community.',
    },
];

export default function AboutPage() {
    const { theme } = useTheme();
    const isDarkMode = theme.darkMode;

    return (
        <>
            {/* Hero Section */}
            <section className="pt-32 pb-16 px-4">
                <div className="container mx-auto max-w-4xl">
                    <SectionHeading
                        title="About LifeTracker"
                        description="We are on a mission to help people build better habits and live more intentional lives."
                        isDarkMode={isDarkMode}
                        className="mb-16"
                    />
                </div>
            </section>

            {/* Values Section */}
            <section className="py-12 px-4">
                <div className="container mx-auto max-w-5xl">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 mb-16">
                        {values.map((value, index) => (
                            <motion.article
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                className={`group rounded-2xl p-6 md:p-8 backdrop-blur-md border shadow-lg hover:shadow-xl transition-all duration-300 text-center ${isDarkMode
                                        ? 'bg-gray-900/30 border-amber-900/30 hover:border-amber-500/30'
                                        : 'bg-white border-amber-200/50 hover:border-amber-400/50'
                                    }`}
                            >
                                <div className={`w-14 h-14 md:w-16 md:h-16 ${value.bgColor} rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300`}>
                                    <value.icon className={`w-7 h-7 md:w-8 md:h-8 ${value.color}`} />
                                </div>
                                <h3 className={`text-lg md:text-xl font-semibold mb-3 ${isDarkMode ? 'text-white' : 'text-gray-900'
                                    }`}>
                                    {value.title}
                                </h3>
                                <p className={`text-sm md:text-base ${isDarkMode ? 'text-gray-400' : 'text-gray-600'
                                    }`}>
                                    {value.description}
                                </p>
                            </motion.article>
                        ))}
                    </div>
                </div>
            </section>

            {/* Stats Section */}
            <section className={`py-16 px-4 ${isDarkMode ? 'bg-gray-900/30' : 'bg-white/50'}`}>
                <div className="container mx-auto max-w-4xl">
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
                        {stats.map((stat, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.3, delay: index * 0.1 }}
                                className={`rounded-2xl p-6 text-center backdrop-blur-md border shadow-lg hover:shadow-xl transition-all duration-300 ${isDarkMode
                                        ? 'bg-gray-900/30 border-amber-900/30'
                                        : 'bg-white border-amber-200/50'
                                    }`}
                            >
                                <stat.icon className="w-8 h-8 text-amber-500 mx-auto mb-3" />
                                <div className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-amber-400 via-orange-500 to-red-500 bg-clip-text text-transparent mb-1">
                                    {stat.value}
                                </div>
                                <div className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                                    {stat.label}
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Story Section */}
            <section className="py-16 px-4">
                <div className="container mx-auto max-w-4xl">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className={`rounded-2xl p-6 md:p-10 backdrop-blur-md border shadow-lg ${isDarkMode
                                ? 'bg-gray-900/30 border-amber-900/30'
                                : 'bg-white border-amber-200/50'
                            }`}
                    >
                        <h2 className={`text-2xl md:text-3xl font-bold mb-6 ${isDarkMode ? 'text-white' : 'text-gray-900'
                            }`}>
                            Our Story
                        </h2>
                        <div className={`space-y-4 text-sm md:text-base leading-relaxed ${isDarkMode ? 'text-gray-300' : 'text-gray-600'
                            }`}>
                            <p>
                                LifeTracker was born from a simple observation: the most successful people are those who
                                consistently follow through on their daily habits. We wanted to create a tool that makes
                                habit tracking not just effective, but genuinely enjoyable.
                            </p>
                            <p>
                                What started as a side project has grown into a comprehensive life management platform
                                used by thousands of people worldwide. We combine beautiful design with powerful analytics
                                to help you understand and optimize your daily routines.
                            </p>
                            <p>
                                We believe in privacy, simplicity, and continuous improvement. Every feature we build is
                                designed to help you become the best version of yourself, one day at a time. Our team is
                                dedicated to creating a platform that respects your data while providing the insights you
                                need to grow.
                            </p>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Timeline Section */}
            <section className={`py-16 px-4 ${isDarkMode ? 'bg-gray-900/30' : 'bg-white/50'}`}>
                <div className="container mx-auto max-w-4xl">
                    <SectionHeading
                        title="Our Journey"
                        description="Key milestones in the LifeTracker story."
                        isDarkMode={isDarkMode}
                        className="mb-12"
                    />

                    <div className="relative">
                        {/* Timeline line */}
                        <div className={`absolute left-4 md:left-1/2 top-0 bottom-0 w-px -translate-x-1/2 ${isDarkMode ? 'bg-amber-900/50' : 'bg-amber-200'
                            }`} />

                        <div className="space-y-8">
                            {timelineEvents.map((event, index) => (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.5, delay: index * 0.1 }}
                                    className={`relative flex flex-col md:flex-row gap-4 md:gap-8 items-start ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                                        }`}
                                >
                                    {/* Timeline dot */}
                                    <div className={`absolute left-4 md:left-1/2 w-4 h-4 rounded-full border-2 -translate-x-1/2 z-10 ${isDarkMode
                                            ? 'bg-black border-amber-500'
                                            : 'bg-[rgb(240,252,245)] border-amber-500'
                                        }`} />

                                    <div className={`flex-1 ${index % 2 === 0 ? 'md:text-right md:pr-12' : 'md:text-left md:pl-12'} pl-10 md:pl-0`}>
                                        <div className={`inline-block rounded-xl p-5 backdrop-blur-md border shadow-lg hover:shadow-xl transition-all duration-300 ${isDarkMode
                                                ? 'bg-gray-900/30 border-amber-900/30'
                                                : 'bg-white border-amber-200/50'
                                            }`}>
                                            <span className={`text-xs font-semibold px-2 py-1 rounded-full ${isDarkMode ? 'bg-amber-500/20 text-amber-400' : 'bg-amber-500/20 text-amber-700'
                                                }`}>
                                                {event.year}
                                            </span>
                                            <h3 className={`text-lg font-semibold mt-2 mb-1 ${isDarkMode ? 'text-white' : 'text-gray-900'
                                                }`}>
                                                {event.title}
                                            </h3>
                                            <p className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                                                {event.description}
                                            </p>
                                        </div>
                                    </div>
                                    <div className="flex-1 hidden md:block" />
                                </motion.div>
                            ))}
                        </div>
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
                        <div className="absolute inset-0 bg-black/10 dark:bg-black/20 backdrop-blur-sm" aria-hidden="true" />
                        <div className="relative z-10">
                            <h2 className="text-2xl md:text-4xl font-bold text-white mb-4">
                                Join Our Growing Community
                            </h2>
                            <p className="text-base md:text-xl text-white/90 mb-8 max-w-2xl mx-auto">
                                Start your journey today and discover what consistent habits can do for your life.
                            </p>
                            <LoginButton>
                                <button className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-white/20 backdrop-blur-sm text-white hover:bg-white/30 transition-all duration-300 font-medium focus:outline-none focus:ring-2 focus:ring-white">
                                    <GoogleIcon className="w-5 h-5" />
                                    <span>Get Started Free</span>
                                </button>
                            </LoginButton>
                        </div>
                    </motion.div>
                </div>
            </section>
        </>
    );
}