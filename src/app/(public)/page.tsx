'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  Sparkles,
  TrendingUp,
  Users,
  Menu,
  X,
} from 'lucide-react';
import { LoginButton } from '@/components/auth/login-button';
import { GoogleIcon } from '@/components/common/GoogleIcon';
import { ThemeToggle } from '@/components/common/ThemeToggle';
import { PublicFooter } from '@/components/layout/PublicFooter';
import { SectionHeading } from '@/components/common/SectionHeading';
import { useAuthStore } from '@/store/auth-store';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

const navLinks = [
  { href: '/features', label: 'Features' },
  { href: '/pricing', label: 'Pricing' },
  { href: '/changelog', label: 'Changelog' },
  { href: '/about', label: 'About' },
  { href: '/blog', label: 'Blog' },
  { href: '/contact', label: 'Contact' },
];

const features = [
  {
    icon: CheckCircle2,
    title: 'Smart Task Tracking',
    description: 'Track daily tasks and habits with precision. Never miss an important routine again.',
    color: 'text-amber-600',
    bgColor: 'bg-amber-500/10',
  },
  {
    icon: TrendingUp,
    title: 'Detailed Analytics',
    description: 'Visualize your progress with beautiful charts and comprehensive analytics.',
    color: 'text-orange-600',
    bgColor: 'bg-orange-500/10',
  },
  {
    icon: Sparkles,
    title: 'Customizable Themes',
    description: 'Personalize your experience with custom colors, gradients, and dark mode support.',
    color: 'text-red-500',
    bgColor: 'bg-red-500/10',
  },
  {
    icon: BarChart3,
    title: 'Schedule Management',
    description: 'Manage daily, weekly, and monthly schedules with intelligent reminders.',
    color: 'text-amber-500',
    bgColor: 'bg-amber-500/10',
  },
  {
    icon: CheckCircle2,
    title: 'Secure and Private',
    description: 'Your data is encrypted and secure with Firebase authentication and Firestore.',
    color: 'text-orange-500',
    bgColor: 'bg-orange-500/10',
  },
  {
    icon: TrendingUp,
    title: 'Real-time Updates',
    description: 'Changes sync instantly across all your devices with real-time database updates.',
    color: 'text-yellow-600',
    bgColor: 'bg-yellow-500/10',
  },
];

const stats = [
  { icon: Users, label: 'Active Users', value: '10,000+' },
  { icon: CheckCircle2, label: 'Tasks Completed', value: '1M+' },
  { icon: BarChart3, label: 'Insights Generated', value: '500K+' },
];

const analyticsItems = [
  { label: 'Daily Completion Rate', value: '85%', color: 'bg-amber-500' },
  { label: 'Weekly Streak', value: '7 days', color: 'bg-orange-500' },
  { label: 'Monthly Goals Achieved', value: '12/15', color: 'bg-red-500' },
];

const keyFeatures = [
  'Interactive charts and graphs',
  'Performance trend analysis',
  'Habit streak tracking',
  'Productivity scoring system',
  'Custom report generation',
  'Data export capabilities',
];

export default function LandingPage() {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const router = useRouter();
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    setMounted(true);
    const savedTheme = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

    if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
      setIsDarkMode(true);
      document.documentElement.classList.add('dark');
    } else {
      setIsDarkMode(false);
      document.documentElement.classList.remove('dark');
    }

    if (isAuthenticated) {
      router.push('/tasks');
    }
  }, [isAuthenticated, router]);

  const toggleTheme = () => {
    const newDarkMode = !isDarkMode;
    setIsDarkMode(newDarkMode);
    if (newDarkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  };

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMobileMenuOpen(false);
  };

  if (!mounted) {
    return (
      <div className="min-h-screen bg-[rgb(240,252,245)]">
        <div className="h-16" />
      </div>
    );
  }

  return (
    <div className={`min-h-screen transition-colors duration-300 ${isDarkMode ? 'bg-black' : 'bg-[rgb(240,252,245)]'}`}>
      {/* Navigation */}
      <header>
        <nav
          className={`fixed top-0 left-0 right-0 z-50 backdrop-blur-lg border-b transition-colors duration-300 ${isDarkMode
              ? 'bg-black/80 border-amber-900/30'
              : 'bg-[rgb(240,252,245)]/80 border-amber-200'
            }`}
          role="navigation"
          aria-label="Main navigation"
        >
          <div className="container mx-auto px-4">
            <div className="flex items-center justify-between h-16">
              {/* Logo */}
              <Link
                href="/"
                className="flex items-center space-x-2 focus:outline-none focus:ring-2 focus:ring-amber-500 rounded-lg"
                aria-label="LifeTracker Home"
              >
                <Image src="/logo-main.png" alt="Logo" width={32} height={32} className="text-amber-500" />
                <span className="text-xl font-bold bg-gradient-to-r from-amber-400 via-orange-500 to-red-500 bg-clip-text text-transparent">
                  LifeTracker
                </span>
              </Link>

              {/* Desktop Navigation */}
              <div className="hidden lg:flex items-center space-x-1">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-amber-500 ${isDarkMode
                        ? 'text-gray-300 hover:text-amber-400 hover:bg-amber-500/5'
                        : 'text-gray-600 hover:text-amber-600 hover:bg-amber-500/5'
                      }`}
                  >
                    {link.label}
                  </Link>
                ))}
              </div>

              {/* Desktop Actions */}
              <div className="hidden lg:flex items-center space-x-3">
                <ThemeToggle isDarkMode={isDarkMode} onToggle={toggleTheme} />
                <LoginButton>
                  <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-amber-400 via-orange-500 to-red-500 text-white hover:from-amber-500 hover:via-orange-600 hover:to-red-600 transition-all duration-300 shadow-lg hover:shadow-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-amber-500">
                    <GoogleIcon className="w-4 h-4" />
                    <span>Sign in</span>
                  </button>
                </LoginButton>
              </div>

              {/* Mobile Actions */}
              <div className="flex lg:hidden items-center space-x-2">
                <ThemeToggle isDarkMode={isDarkMode} onToggle={toggleTheme} />
                <button
                  onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                  className={`p-2 rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-amber-500 ${isDarkMode
                      ? 'text-gray-300 hover:bg-amber-500/10'
                      : 'text-gray-600 hover:bg-amber-500/10'
                    }`}
                  aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
                  aria-expanded={isMobileMenuOpen}
                >
                  {isMobileMenuOpen ? (
                    <X className="w-6 h-6" />
                  ) : (
                    <Menu className="w-6 h-6" />
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Mobile Menu */}
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2 }}
              className={`lg:hidden border-t ${isDarkMode
                  ? 'bg-black/95 border-amber-900/30'
                  : 'bg-[rgb(240,252,245)]/95 border-amber-200'
                }`}
            >
              <div className="container mx-auto px-4 py-4">
                <div className="flex flex-col space-y-1">
                  {navLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className={`px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-amber-500 ${isDarkMode
                          ? 'text-gray-300 hover:text-amber-400 hover:bg-amber-500/5'
                          : 'text-gray-600 hover:text-amber-600 hover:bg-amber-500/5'
                        }`}
                    >
                      {link.label}
                    </Link>
                  ))}
                  <div className="pt-3 mt-3 border-t border-amber-500/20">
                    <LoginButton>
                      <button className="flex items-center justify-center gap-2 w-full px-4 py-3 rounded-xl bg-gradient-to-r from-amber-400 via-orange-500 to-red-500 text-white hover:from-amber-500 hover:via-orange-600 hover:to-red-600 transition-all duration-300 shadow-lg text-sm font-medium focus:outline-none focus:ring-2 focus:ring-amber-500">
                        <GoogleIcon className="w-4 h-4" />
                        <span>Sign in with Google</span>
                      </button>
                    </LoginButton>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </nav>
      </header>

      <main>
        {/* Hero Section */}
        <section className="pt-32 pb-20 px-4">
          <div className="container mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center max-w-4xl mx-auto"
            >
              <div className={`inline-flex items-center space-x-2 px-4 py-2 rounded-full text-sm font-medium mb-8 border transition-colors duration-300 ${isDarkMode
                  ? 'bg-gradient-to-r from-amber-500/20 to-orange-500/20 text-amber-300 border-amber-500/30'
                  : 'bg-gradient-to-r from-amber-400/20 to-orange-400/20 text-amber-700 border-amber-400/30'
                }`}>
                <Sparkles className="w-4 h-4" />
                <span>Your Personal Life Management System</span>
              </div>

              <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-amber-400 via-orange-500 to-red-500 bg-clip-text text-transparent leading-tight">
                Master Your Daily Life
              </h1>

              <p className={`text-lg md:text-xl mb-10 max-w-3xl mx-auto leading-relaxed ${isDarkMode ? 'text-gray-300' : 'text-gray-600'
                }`}>
                Track habits, manage routines, and optimize your productivity with an intelligent,
                beautiful, and powerful life management platform.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <LoginButton>
                  <button className="flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-amber-400 via-orange-500 to-red-500 text-white hover:from-amber-500 hover:via-orange-600 hover:to-red-600 transition-all duration-300 shadow-lg hover:shadow-xl font-medium focus:outline-none focus:ring-2 focus:ring-amber-500 w-full sm:w-auto">
                    <GoogleIcon className="w-5 h-5" />
                    <span>Sign in with Google</span>
                  </button>
                </LoginButton>
                <button
                  onClick={() => scrollToSection('features')}
                  className={`inline-flex items-center justify-center space-x-2 px-8 py-4 rounded-xl border-2 transition-all duration-200 font-medium focus:outline-none focus:ring-2 focus:ring-amber-500 w-full sm:w-auto ${isDarkMode
                      ? 'border-amber-500/50 text-amber-400 hover:bg-amber-500/10'
                      : 'border-amber-500 text-amber-600 hover:bg-amber-500/10'
                    }`}
                >
                  <span>Learn More</span>
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>

              {/* Stats */}
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-20"
              >
                {stats.map((stat, index) => (
                  <div
                    key={index}
                    className={`rounded-2xl p-6 text-center backdrop-blur-md border shadow-lg transition-all duration-300 hover:shadow-xl ${isDarkMode
                        ? 'bg-gray-900/30 border-amber-900/30'
                        : 'bg-white/80 border-amber-200/50'
                      }`}
                  >
                    <stat.icon className="w-8 h-8 text-amber-500 mx-auto mb-3" />
                    <div className={`text-3xl font-bold mb-1 ${isDarkMode ? 'text-white' : 'text-gray-900'
                      }`}>
                      {stat.value}
                    </div>
                    <div className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-600'
                      }`}>
                      {stat.label}
                    </div>
                  </div>
                ))}
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* Features Section */}
        <section
          id="features"
          className={`py-20 px-4 transition-colors duration-300 ${isDarkMode ? 'bg-gray-900/30' : 'bg-white/50'
            }`}
        >
          <div className="container mx-auto">
            <SectionHeading
              title="Everything You Need to Stay on Track"
              description="Powerful features designed to help you build better habits and achieve your goals."
              isDarkMode={isDarkMode}
              className="mb-16"
            />

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {features.map((feature, index) => (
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
                  <div className={`w-12 h-12 ${feature.bgColor} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                    <feature.icon className={`w-6 h-6 ${feature.color}`} />
                  </div>
                  <h3 className={`text-lg md:text-xl font-semibold mb-2 ${isDarkMode ? 'text-white' : 'text-gray-900'
                    }`}>
                    {feature.title}
                  </h3>
                  <p className={`text-sm md:text-base ${isDarkMode ? 'text-gray-400' : 'text-gray-600'
                    }`}>
                    {feature.description}
                  </p>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        {/* Analytics Preview */}
        <section id="analytics" className="py-20 px-4">
          <div className="container mx-auto">
            <SectionHeading
              title="Powerful Analytics Dashboard"
              description="Gain deep insights into your habits with comprehensive analytics and beautiful visualizations."
              isDarkMode={isDarkMode}
              className="mb-16"
            />

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className={`rounded-2xl p-6 md:p-8 backdrop-blur-md border shadow-lg ${isDarkMode
                    ? 'bg-gray-900/30 border-amber-900/30'
                    : 'bg-white border-amber-200/50'
                  }`}
              >
                <h3 className={`text-xl md:text-2xl font-semibold mb-6 ${isDarkMode ? 'text-white' : 'text-gray-900'
                  }`}>
                  Track Your Progress
                </h3>
                <div className="space-y-3">
                  {analyticsItems.map((item, index) => (
                    <div
                      key={index}
                      className={`flex items-center justify-between p-4 rounded-xl transition-colors duration-200 ${isDarkMode ? 'bg-gray-800/50 hover:bg-gray-800/70' : 'bg-gray-50 hover:bg-gray-100'
                        }`}
                    >
                      <span className={`text-sm md:text-base ${isDarkMode ? 'text-gray-300' : 'text-gray-700'
                        }`}>
                        {item.label}
                      </span>
                      <div className="flex items-center space-x-2">
                        <div className={`w-3 h-3 ${item.color} rounded-full`} aria-hidden="true" />
                        <span className={`font-semibold text-sm md:text-base ${isDarkMode ? 'text-white' : 'text-gray-900'
                          }`}>
                          {item.value}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className={`rounded-2xl p-6 md:p-8 backdrop-blur-md border shadow-lg ${isDarkMode
                    ? 'bg-gray-900/30 border-amber-900/30'
                    : 'bg-white border-amber-200/50'
                  }`}
              >
                <h3 className={`text-xl md:text-2xl font-semibold mb-6 ${isDarkMode ? 'text-white' : 'text-gray-900'
                  }`}>
                  Key Features
                </h3>
                <div className="space-y-2">
                  {keyFeatures.map((item, index) => (
                    <div
                      key={index}
                      className={`flex items-center space-x-3 p-2 rounded-lg transition-colors duration-200 ${isDarkMode ? 'hover:bg-amber-500/5' : 'hover:bg-amber-500/5'
                        }`}
                    >
                      <CheckCircle2 className="w-5 h-5 text-amber-500 flex-shrink-0" />
                      <span className={`text-sm md:text-base ${isDarkMode ? 'text-gray-300' : 'text-gray-700'
                        }`}>
                        {item}
                      </span>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 px-4">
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
                <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
                  Start Your Journey Today
                </h2>
                <p className="text-lg md:text-xl text-white/90 mb-8 max-w-2xl mx-auto">
                  Join thousands of users who have transformed their daily routines with LifeTracker.
                </p>
                <LoginButton>
                  <button className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-white/20 backdrop-blur-sm text-white hover:bg-white/30 transition-all duration-300 font-medium focus:outline-none focus:ring-2 focus:ring-white">
                    <GoogleIcon className="w-5 h-5" />
                    <span>Sign in with Google</span>
                  </button>
                </LoginButton>
              </div>
            </motion.div>
          </div>
        </section>
      </main>
    </div>
  );
}