'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Sparkles, ArrowUp } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface PublicFooterProps {
    isDarkMode: boolean;
}

export function PublicFooter({ isDarkMode }: PublicFooterProps) {
    const [showScrollTop, setShowScrollTop] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setShowScrollTop(window.scrollY > 400);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const productLinks = [
        { href: '/features', label: 'Features' },
        { href: '/pricing', label: 'Pricing' },
        { href: '/changelog', label: 'Changelog' },
    ];

    const companyLinks = [
        { href: '/about', label: 'About' },
        { href: '/blog', label: 'Blog' },
        { href: '/contact', label: 'Contact' },
    ];

    const legalLinks = [
        { href: '/privacy', label: 'Privacy Policy' },
        { href: '/terms', label: 'Terms of Service' },
    ];

    return (
        <footer className={`py-12 px-4 border-t transition-colors duration-300 ${isDarkMode ? 'border-amber-900/30 bg-black' : 'border-amber-200 bg-[rgb(240,252,245)]'
            }`} role="contentinfo">
            <div className="container mx-auto">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
                    {/* Brand Column */}
                    <div className="sm:col-span-2 lg:col-span-1">
                        <Link href="/" className="flex items-center space-x-2 mb-4 focus:outline-none focus:ring-2 focus:ring-amber-500 rounded-lg inline-flex">
                            <Sparkles className="w-6 h-6 text-amber-500" />
                            <span className="text-lg font-bold bg-gradient-to-r from-amber-400 via-orange-500 to-red-500 bg-clip-text text-transparent">
                                LifeTracker
                            </span>
                        </Link>
                        <p className={`text-sm max-w-xs ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                            Your comprehensive life management platform. Track habits, build routines, and achieve your goals with confidence.
                        </p>
                    </div>

                    {/* Product Links */}
                    <div>
                        <h4 className={`font-semibold mb-4 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                            Product
                        </h4>
                        <ul className="space-y-2">
                            {productLinks.map((link) => (
                                <li key={link.href}>
                                    <Link
                                        href={link.href}
                                        className={`text-sm transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-amber-500 rounded px-1 -mx-1 ${isDarkMode
                                                ? 'text-gray-400 hover:text-amber-400'
                                                : 'text-gray-600 hover:text-amber-600'
                                            }`}
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Company Links */}
                    <div>
                        <h4 className={`font-semibold mb-4 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                            Company
                        </h4>
                        <ul className="space-y-2">
                            {companyLinks.map((link) => (
                                <li key={link.href}>
                                    <Link
                                        href={link.href}
                                        className={`text-sm transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-amber-500 rounded px-1 -mx-1 ${isDarkMode
                                                ? 'text-gray-400 hover:text-amber-400'
                                                : 'text-gray-600 hover:text-amber-600'
                                            }`}
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Legal Links */}
                    <div>
                        <h4 className={`font-semibold mb-4 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                            Legal
                        </h4>
                        <ul className="space-y-2">
                            {legalLinks.map((link) => (
                                <li key={link.href}>
                                    <Link
                                        href={link.href}
                                        className={`text-sm transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-amber-500 rounded px-1 -mx-1 ${isDarkMode
                                                ? 'text-gray-400 hover:text-amber-400'
                                                : 'text-gray-600 hover:text-amber-600'
                                            }`}
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className={`pt-8 border-t text-center text-sm transition-colors duration-300 ${isDarkMode ? 'border-amber-900/30 text-gray-400' : 'border-amber-200 text-gray-600'
                    }`}>
                    <p>2024 LifeTracker. All rights reserved.</p>
                </div>
            </div>

            {/* Back to Top Button */}
            <AnimatePresence>
                {showScrollTop && (
                    <motion.button
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.8 }}
                        onClick={scrollToTop}
                        className={`fixed bottom-6 right-6 z-50 p-3 rounded-full shadow-lg transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-amber-500 ${isDarkMode
                                ? 'bg-amber-500/20 text-amber-400 hover:bg-amber-500/30'
                                : 'bg-amber-500/10 text-amber-600 hover:bg-amber-500/20'
                            }`}
                        aria-label="Scroll to top"
                    >
                        <ArrowUp className="w-5 h-5" />
                    </motion.button>
                )}
            </AnimatePresence>
        </footer>
    );
}