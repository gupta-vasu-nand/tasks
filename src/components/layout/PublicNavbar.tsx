'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { Sparkles, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { ThemeToggle } from '@/components/common/ThemeToggle';
import { GoogleIcon } from '@/components/common/GoogleIcon';
import { LoginButton } from '@/components/auth/login-button';

interface PublicNavbarProps {
    isDarkMode: boolean;
    onToggleTheme: () => void;
}

const navLinks = [
    { href: '/features', label: 'Features' },
    { href: '/pricing', label: 'Pricing' },
    { href: '/changelog', label: 'Changelog' },
    { href: '/about', label: 'About' },
    { href: '/blog', label: 'Blog' },
    { href: '/contact', label: 'Contact' },
];

export function PublicNavbar({ isDarkMode, onToggleTheme }: PublicNavbarProps) {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const pathname = usePathname();

    const isActive = (href: string) => pathname === href;

    return (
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
                                    className={`px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-amber-500 ${isActive(link.href)
                                        ? isDarkMode
                                            ? 'text-amber-400 bg-amber-500/10'
                                            : 'text-amber-600 bg-amber-500/10'
                                        : isDarkMode
                                            ? 'text-gray-300 hover:text-amber-400 hover:bg-amber-500/5'
                                            : 'text-gray-600 hover:text-amber-600 hover:bg-amber-500/5'
                                        }`}
                                    aria-current={isActive(link.href) ? 'page' : undefined}
                                >
                                    {link.label}
                                </Link>
                            ))}
                        </div>

                        {/* Desktop Actions */}
                        <div className="hidden lg:flex items-center space-x-3">
                            <ThemeToggle isDarkMode={isDarkMode} onToggle={onToggleTheme} />
                            <LoginButton>
                                <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-amber-400 via-orange-500 to-red-500 text-white hover:from-amber-500 hover:via-orange-600 hover:to-red-600 transition-all duration-300 shadow-lg hover:shadow-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-amber-500">
                                    <GoogleIcon className="w-4 h-4" />
                                    <span>Sign in</span>
                                </button>
                            </LoginButton>
                        </div>

                        {/* Mobile Actions */}
                        <div className="flex lg:hidden items-center space-x-2">
                            <ThemeToggle isDarkMode={isDarkMode} onToggle={onToggleTheme} />
                            <button
                                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                                className={`p-2 rounded-lg transition-colors ${isDarkMode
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
            </nav>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.2 }}
                        className={`fixed inset-x-0 top-16 z-40 lg:hidden border-b backdrop-blur-lg ${isDarkMode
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
                                        className={`px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-amber-500 ${isActive(link.href)
                                            ? isDarkMode
                                                ? 'text-amber-400 bg-amber-500/10'
                                                : 'text-amber-600 bg-amber-500/10'
                                            : isDarkMode
                                                ? 'text-gray-300 hover:text-amber-400 hover:bg-amber-500/5'
                                                : 'text-gray-600 hover:text-amber-600 hover:bg-amber-500/5'
                                            }`}
                                        aria-current={isActive(link.href) ? 'page' : undefined}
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
            </AnimatePresence>
        </header>
    );
}