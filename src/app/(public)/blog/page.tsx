'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import {
    ArrowRight,
    Clock,
    User,
    Calendar,
    Tag,
    BookOpen,
    TrendingUp,
    Zap,
    Palette,
    Search,
} from 'lucide-react';
import { GoogleIcon } from '@/components/common/GoogleIcon';
import { SectionHeading } from '@/components/common/SectionHeading';
import { LoginButton } from '@/components/auth/login-button';
import { useTheme } from '@/hooks/use-theme';

const blogPosts = [
    {
        id: 'morning-routine',
        category: 'Productivity',
        title: '10 Habits That Will Transform Your Morning Routine',
        description: 'Discover science-backed morning habits that successful people swear by to start their day with energy and focus.',
        author: 'Sarah Chen',
        date: 'Dec 15, 2024',
        readTime: '8 min read',
        image: 'from-amber-400 to-orange-500',
        tags: ['habits', 'morning', 'productivity'],
    },
    {
        id: 'analytics-guide',
        category: 'Guide',
        title: 'How to Use Analytics to Improve Your Daily Habits',
        description: 'Learn how to interpret your habit data and make meaningful changes based on your personal analytics.',
        author: 'Marcus Johnson',
        date: 'Dec 10, 2024',
        readTime: '6 min read',
        image: 'from-orange-400 to-red-500',
        tags: ['analytics', 'data', 'improvement'],
    },
    {
        id: 'habit-stacking',
        category: 'Tips',
        title: 'The Power of Habit Stacking for Maximum Efficiency',
        description: 'Master the art of habit stacking to build multiple positive routines that reinforce each other.',
        author: 'Emily Roberts',
        date: 'Dec 5, 2024',
        readTime: '5 min read',
        image: 'from-amber-500 to-red-500',
        tags: ['habits', 'efficiency', 'techniques'],
    },
    {
        id: 'custom-themes',
        category: 'Product Update',
        title: 'Introducing Custom Themes and Gradient Creator',
        description: 'Personalize your LifeTracker experience with our new theme engine featuring unlimited color combinations.',
        author: 'David Park',
        date: 'Nov 28, 2024',
        readTime: '4 min read',
        image: 'from-amber-400 via-orange-500 to-red-500',
        tags: ['update', 'themes', 'customization'],
    },
    {
        id: 'tracking-research',
        category: 'Research',
        title: 'Why Tracking Your Habits Leads to Better Outcomes',
        description: 'Recent studies show that people who track their habits are 2x more likely to achieve their goals.',
        author: 'Sarah Chen',
        date: 'Nov 20, 2024',
        readTime: '7 min read',
        image: 'from-orange-500 to-amber-400',
        tags: ['research', 'habits', 'science'],
    },
    {
        id: 'evening-routine',
        category: 'Guide',
        title: 'Building a Productive Evening Routine for Better Sleep',
        description: 'Your evening routine is just as important as your morning. Here is how to optimize your wind-down time.',
        author: 'Marcus Johnson',
        date: 'Nov 15, 2024',
        readTime: '6 min read',
        image: 'from-red-500 via-orange-500 to-amber-400',
        tags: ['sleep', 'evening', 'wellness'],
    },
];

const categories = ['All', 'Productivity', 'Guide', 'Tips', 'Product Update', 'Research'];

const featuredPost = blogPosts[0];
const gridPosts = blogPosts.slice(1);

export default function BlogPage() {
    const { theme } = useTheme();
    const isDarkMode = theme.darkMode;

    return (
        <>
            {/* Hero Section */}
            <section className="pt-32 pb-12 px-4">
                <div className="container mx-auto max-w-6xl">
                    <SectionHeading
                        title="Blog"
                        description="Insights on productivity, habits, and personal growth."
                        isDarkMode={isDarkMode}
                        className="mb-12"
                    />

                    {/* Category Filter Pills */}
                    <div className="flex flex-wrap justify-center gap-2 mb-12">
                        {categories.map((category) => (
                            <button
                                key={category}
                                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-amber-500 ${category === 'All'
                                        ? isDarkMode
                                            ? 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
                                            : 'bg-amber-500/20 text-amber-700 border border-amber-400/30'
                                        : isDarkMode
                                            ? 'text-gray-400 hover:text-amber-400 hover:bg-amber-500/10 border border-transparent'
                                            : 'text-gray-600 hover:text-amber-600 hover:bg-amber-500/10 border border-transparent'
                                    }`}
                            >
                                {category}
                            </button>
                        ))}
                    </div>
                </div>
            </section>

            {/* Featured Post */}
            <section className="pb-12 px-4">
                <div className="container mx-auto max-w-6xl">
                    <motion.article
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className={`group rounded-3xl overflow-hidden backdrop-blur-md border shadow-lg hover:shadow-2xl transition-all duration-300 ${isDarkMode
                                ? 'bg-gray-900/30 border-amber-900/30'
                                : 'bg-white border-amber-200/50'
                            }`}
                    >
                        <div className="grid grid-cols-1 lg:grid-cols-2">
                            {/* Featured Image */}
                            <div className="relative h-64 lg:h-auto overflow-hidden">
                                <div className={`absolute inset-0 bg-gradient-to-br ${featuredPost.image}`} />
                                <div className="absolute top-4 left-4">
                                    <span className={`px-3 py-1.5 rounded-full text-xs font-semibold backdrop-blur-md ${isDarkMode
                                            ? 'bg-black/40 text-amber-300 border border-amber-500/30'
                                            : 'bg-white/40 text-amber-800 border border-amber-400/30'
                                        }`}>
                                        <Tag className="w-3 h-3 inline mr-1" />
                                        {featuredPost.category}
                                    </span>
                                </div>
                            </div>

                            {/* Featured Content */}
                            <div className="p-6 md:p-8 lg:p-10 flex flex-col justify-center">
                                <div className="flex items-center gap-3 text-xs mb-3">
                                    <span className={`px-2.5 py-1 rounded-full font-semibold ${isDarkMode
                                            ? 'bg-amber-500/20 text-amber-400'
                                            : 'bg-amber-500/20 text-amber-700'
                                        }`}>
                                        Featured
                                    </span>
                                </div>
                                <h2 className={`text-xl md:text-2xl lg:text-3xl font-bold mb-4 group-hover:text-amber-500 transition-colors duration-300 ${isDarkMode ? 'text-white' : 'text-gray-900'
                                    }`}>
                                    {featuredPost.title}
                                </h2>
                                <p className={`mb-6 text-sm md:text-base leading-relaxed ${isDarkMode ? 'text-gray-400' : 'text-gray-600'
                                    }`}>
                                    {featuredPost.description}
                                </p>

                                {/* Tags */}
                                <div className="flex flex-wrap gap-2 mb-6">
                                    {featuredPost.tags.map((tag) => (
                                        <span
                                            key={tag}
                                            className={`px-2.5 py-1 rounded-lg text-xs font-medium ${isDarkMode
                                                    ? 'bg-gray-800 text-gray-400'
                                                    : 'bg-gray-100 text-gray-600'
                                                }`}
                                        >
                                            {tag}
                                        </span>
                                    ))}
                                </div>

                                {/* Author and Meta */}
                                <div className={`flex flex-wrap items-center gap-4 text-sm ${isDarkMode ? 'text-gray-500' : 'text-gray-400'
                                    }`}>
                                    <span className="flex items-center gap-1.5">
                                        <User className="w-4 h-4" />
                                        {featuredPost.author}
                                    </span>
                                    <span className="flex items-center gap-1.5">
                                        <Calendar className="w-4 h-4" />
                                        {featuredPost.date}
                                    </span>
                                    <span className="flex items-center gap-1.5">
                                        <Clock className="w-4 h-4" />
                                        {featuredPost.readTime}
                                    </span>
                                </div>

                                <Link
                                    href={`/blog/${featuredPost.id}`}
                                    className={`inline-flex items-center gap-2 mt-6 font-medium transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-amber-500 rounded-lg self-start ${isDarkMode
                                            ? 'text-amber-400 hover:text-amber-300'
                                            : 'text-amber-600 hover:text-amber-700'
                                        }`}
                                >
                                    Read Article
                                    <ArrowRight className="w-4 h-4" />
                                </Link>
                            </div>
                        </div>
                    </motion.article>
                </div>
            </section>

            {/* Posts Grid */}
            <section className="py-12 px-4">
                <div className="container mx-auto max-w-6xl">
                    <div className="flex items-center justify-between mb-8">
                        <h3 className={`text-2xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                            Latest Articles
                        </h3>
                        <div className="relative">
                            <Search className={`absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 ${isDarkMode ? 'text-gray-500' : 'text-gray-400'
                                }`} />
                            <input
                                type="text"
                                placeholder="Search articles..."
                                className={`pl-10 pr-4 py-2.5 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all duration-200 w-48 md:w-64 ${isDarkMode
                                        ? 'bg-black border-amber-900/50 text-white placeholder-gray-600'
                                        : 'bg-white border-amber-200 text-gray-900 placeholder-gray-400'
                                    }`}
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                        {gridPosts.map((post, index) => (
                            <motion.article
                                key={post.id}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                className={`group rounded-2xl overflow-hidden backdrop-blur-md border shadow-lg hover:shadow-xl transition-all duration-300 flex flex-col ${isDarkMode
                                        ? 'bg-gray-900/30 border-amber-900/30 hover:border-amber-500/30'
                                        : 'bg-white border-amber-200/50 hover:border-amber-400/50'
                                    }`}
                            >
                                {/* Card Image */}
                                <div className="relative h-48 overflow-hidden">
                                    <div className={`absolute inset-0 bg-gradient-to-br ${post.image} group-hover:scale-105 transition-transform duration-500`} />
                                    <div className="absolute top-3 left-3">
                                        <span className={`px-2.5 py-1 rounded-full text-xs font-semibold backdrop-blur-md ${isDarkMode
                                                ? 'bg-black/40 text-amber-300'
                                                : 'bg-white/40 text-amber-800'
                                            }`}>
                                            {post.category}
                                        </span>
                                    </div>
                                </div>

                                {/* Card Content */}
                                <div className="p-5 md:p-6 flex flex-col flex-1">
                                    <h3 className={`text-base md:text-lg font-semibold mb-2 group-hover:text-amber-500 transition-colors duration-300 line-clamp-2 ${isDarkMode ? 'text-white' : 'text-gray-900'
                                        }`}>
                                        {post.title}
                                    </h3>
                                    <p className={`text-sm mb-4 line-clamp-2 flex-1 ${isDarkMode ? 'text-gray-400' : 'text-gray-600'
                                        }`}>
                                        {post.description}
                                    </p>

                                    {/* Tags */}
                                    <div className="flex flex-wrap gap-1.5 mb-4">
                                        {post.tags.map((tag) => (
                                            <span
                                                key={tag}
                                                className={`px-2 py-0.5 rounded-md text-xs font-medium ${isDarkMode
                                                        ? 'bg-gray-800 text-gray-500'
                                                        : 'bg-gray-100 text-gray-500'
                                                    }`}
                                            >
                                                {tag}
                                            </span>
                                        ))}
                                    </div>

                                    {/* Meta */}
                                    <div className={`flex items-center justify-between text-xs pt-4 border-t ${isDarkMode ? 'border-gray-800 text-gray-500' : 'border-gray-100 text-gray-400'
                                        }`}>
                                        <span className="flex items-center gap-1.5">
                                            <User className="w-3.5 h-3.5" />
                                            {post.author}
                                        </span>
                                        <span className="flex items-center gap-1.5">
                                            <Clock className="w-3.5 h-3.5" />
                                            {post.readTime}
                                        </span>
                                    </div>
                                </div>
                            </motion.article>
                        ))}
                    </div>

                    {/* Load More Button */}
                    <div className="text-center mt-12">
                        <button className={`px-8 py-3 rounded-xl border-2 font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-amber-500 ${isDarkMode
                                ? 'border-amber-500/50 text-amber-400 hover:bg-amber-500/10'
                                : 'border-amber-500 text-amber-600 hover:bg-amber-500/10'
                            }`}>
                            Load More Articles
                        </button>
                    </div>
                </div>
            </section>

            {/* Newsletter CTA */}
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
                            <BookOpen className="w-12 h-12 text-white/80 mx-auto mb-4" />
                            <h2 className="text-2xl md:text-4xl font-bold text-white mb-4">
                                Stay Updated
                            </h2>
                            <p className="text-base md:text-xl text-white/90 mb-8 max-w-2xl mx-auto">
                                Get the latest productivity tips and LifeTracker updates delivered to your inbox.
                            </p>
                            <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto" onSubmit={(e) => e.preventDefault()}>
                                <input
                                    type="email"
                                    placeholder="Enter your email"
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