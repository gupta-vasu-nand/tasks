'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import {
    Mail,
    MessageCircle,
    MapPin,
    Clock,
    Send,
    CheckCircle2,
    Phone,
    Globe,
    HelpCircle,
    FileText,
    AlertCircle,
    Loader2,
} from 'lucide-react';
import { GoogleIcon } from '@/components/common/GoogleIcon';
import { SectionHeading } from '@/components/common/SectionHeading';
import { LoginButton } from '@/components/auth/login-button';
import { useTheme } from '@/hooks/use-theme';

interface ContactFormData {
    name: string;
    email: string;
    subject: string;
    category: string;
    message: string;
}

interface FormErrors {
    name?: string;
    email?: string;
    subject?: string;
    message?: string;
}

const contactInfo = [
    {
        icon: Mail,
        title: 'Email',
        value: 'hello@lifetracker.app',
        href: 'mailto:hello@lifetracker.app',
        color: 'text-amber-500',
        bgColor: 'bg-amber-500/10',
    },
    {
        icon: MessageCircle,
        title: 'Discord',
        value: 'Join our community',
        href: 'https://discord.gg/lifetracker',
        color: 'text-orange-500',
        bgColor: 'bg-orange-500/10',
    },
    {
        icon: Globe,
        title: 'Website',
        value: 'lifetracker.app',
        href: 'https://lifetracker.app',
        color: 'text-red-500',
        bgColor: 'bg-red-500/10',
    },
    {
        icon: Clock,
        title: 'Response Time',
        value: 'Within 24 hours',
        href: undefined,
        color: 'text-amber-600',
        bgColor: 'bg-amber-500/10',
    },
];

const categories = [
    'General Inquiry',
    'Technical Support',
    'Feature Request',
    'Bug Report',
    'Billing Question',
    'Partnership',
];

const faqs = [
    {
        question: 'Is LifeTracker free to use?',
        answer: 'Yes, LifeTracker offers a generous free tier with up to 10 active tasks. Premium plans are available for users who need unlimited tasks and advanced features.',
    },
    {
        question: 'How do I reset my password?',
        answer: 'Since LifeTracker uses Google OAuth for authentication, you do not need a separate password. Simply sign in with your Google account.',
    },
    {
        question: 'Can I export my data?',
        answer: 'Yes, Pro users can export their task history and analytics data in CSV and JSON formats from the settings page.',
    },
    {
        question: 'Is my data secure?',
        answer: 'Absolutely. We use Firebase Authentication and Firestore with strict security rules. Your data is encrypted and only accessible by you.',
    },
];

export default function ContactPage() {
    const { theme } = useTheme();
    const isDarkMode = theme.darkMode;

    const [formData, setFormData] = useState<ContactFormData>({
        name: '',
        email: '',
        subject: '',
        category: 'General Inquiry',
        message: '',
    });
    const [errors, setErrors] = useState<FormErrors>({});
    const [submitted, setSubmitted] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);

    const validateForm = (): boolean => {
        const newErrors: FormErrors = {};

        if (!formData.name.trim()) {
            newErrors.name = 'Name is required';
        } else if (formData.name.trim().length < 2) {
            newErrors.name = 'Name must be at least 2 characters';
        }

        if (!formData.email.trim()) {
            newErrors.email = 'Email is required';
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
            newErrors.email = 'Please enter a valid email address';
        }

        if (!formData.subject.trim()) {
            newErrors.subject = 'Subject is required';
        }

        if (!formData.message.trim()) {
            newErrors.message = 'Message is required';
        } else if (formData.message.trim().length < 10) {
            newErrors.message = 'Message must be at least 10 characters';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!validateForm()) return;

        setIsSubmitting(true);

        // Simulate API call
        await new Promise((resolve) => setTimeout(resolve, 1500));

        setIsSubmitting(false);
        setSubmitted(true);
    };

    const handleReset = () => {
        setFormData({
            name: '',
            email: '',
            subject: '',
            category: 'General Inquiry',
            message: '',
        });
        setErrors({});
        setSubmitted(false);
    };

    return (
        <>
            {/* Hero Section */}
            <section className="pt-32 pb-12 px-4">
                <div className="container mx-auto max-w-6xl">
                    <SectionHeading
                        title="Get in Touch"
                        description="Have questions, feedback, or need help? We would love to hear from you."
                        isDarkMode={isDarkMode}
                        className="mb-16"
                    />
                </div>
            </section>

            {/* Contact Section */}
            <section className="pb-12 px-4">
                <div className="container mx-auto max-w-6xl">
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
                        {/* Contact Info Sidebar */}
                        <div className="lg:col-span-1">
                            <div className="space-y-3">
                                <h3 className={`text-lg font-semibold mb-4 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                                    Contact Information
                                </h3>
                                {contactInfo.map((info, index) => (
                                    <motion.div
                                        key={index}
                                        initial={{ opacity: 0, x: -20 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ duration: 0.3, delay: index * 0.1 }}
                                        className={`group rounded-xl p-4 backdrop-blur-md border transition-all duration-300 hover:shadow-md ${isDarkMode
                                                ? 'bg-gray-900/30 border-amber-900/30 hover:border-amber-500/30'
                                                : 'bg-white border-amber-200/50 hover:border-amber-400/50'
                                            }`}
                                    >
                                        {info.href ? (
                                            <a
                                                href={info.href}
                                                target={info.href.startsWith('http') ? '_blank' : undefined}
                                                rel={info.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                                                className="flex items-center gap-3 focus:outline-none focus:ring-2 focus:ring-amber-500 rounded-lg"
                                            >
                                                <div className={`w-10 h-10 ${info.bgColor} rounded-lg flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300`}>
                                                    <info.icon className={`w-5 h-5 ${info.color}`} />
                                                </div>
                                                <div className="min-w-0">
                                                    <div className={`text-xs ${isDarkMode ? 'text-gray-500' : 'text-gray-400'}`}>
                                                        {info.title}
                                                    </div>
                                                    <div className={`text-sm font-medium truncate ${isDarkMode ? 'text-white group-hover:text-amber-400' : 'text-gray-900 group-hover:text-amber-600'
                                                        } transition-colors duration-200`}>
                                                        {info.value}
                                                    </div>
                                                </div>
                                            </a>
                                        ) : (
                                            <div className="flex items-center gap-3">
                                                <div className={`w-10 h-10 ${info.bgColor} rounded-lg flex items-center justify-center flex-shrink-0`}>
                                                    <info.icon className={`w-5 h-5 ${info.color}`} />
                                                </div>
                                                <div className="min-w-0">
                                                    <div className={`text-xs ${isDarkMode ? 'text-gray-500' : 'text-gray-400'}`}>
                                                        {info.title}
                                                    </div>
                                                    <div className={`text-sm font-medium ${isDarkMode ? 'text-white' : 'text-gray-900'
                                                        }`}>
                                                        {info.value}
                                                    </div>
                                                </div>
                                            </div>
                                        )}
                                    </motion.div>
                                ))}

                                {/* Quick Links */}
                                <div className={`mt-6 p-4 rounded-xl backdrop-blur-md border ${isDarkMode ? 'bg-gray-900/30 border-amber-900/30' : 'bg-white border-amber-200/50'
                                    }`}>
                                    <h4 className={`text-sm font-semibold mb-3 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                                        Quick Links
                                    </h4>
                                    <div className="space-y-2">
                                        {[
                                            { icon: HelpCircle, label: 'Help Center', href: '/help' },
                                            { icon: FileText, label: 'Documentation', href: '/docs' },
                                        ].map((link, index) => (
                                            <a
                                                key={index}
                                                href={link.href}
                                                className={`flex items-center gap-2 text-sm transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-amber-500 rounded px-1 -mx-1 ${isDarkMode
                                                        ? 'text-gray-400 hover:text-amber-400'
                                                        : 'text-gray-600 hover:text-amber-600'
                                                    }`}
                                            >
                                                <link.icon className="w-4 h-4" />
                                                <span>{link.label}</span>
                                            </a>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Contact Form */}
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                            className={`lg:col-span-2 rounded-2xl p-6 md:p-8 backdrop-blur-md border shadow-lg ${isDarkMode
                                    ? 'bg-gray-900/30 border-amber-900/30'
                                    : 'bg-white border-amber-200/50'
                                }`}
                        >
                            {submitted ? (
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    className="text-center py-8 md:py-12"
                                >
                                    <div className="w-20 h-20 bg-green-500/10 rounded-full flex items-center justify-center mx-auto mb-6">
                                        <CheckCircle2 className="w-10 h-10 text-green-500" />
                                    </div>
                                    <h3 className={`text-2xl md:text-3xl font-bold mb-3 ${isDarkMode ? 'text-white' : 'text-gray-900'
                                        }`}>
                                        Message Sent Successfully
                                    </h3>
                                    <p className={`text-base mb-8 max-w-md mx-auto ${isDarkMode ? 'text-gray-400' : 'text-gray-600'
                                        }`}>
                                        Thank you for reaching out. We will get back to you within 24 hours.
                                    </p>
                                    <button
                                        onClick={handleReset}
                                        className={`px-6 py-3 rounded-xl border-2 font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-amber-500 ${isDarkMode
                                                ? 'border-amber-500/50 text-amber-400 hover:bg-amber-500/10'
                                                : 'border-amber-500 text-amber-600 hover:bg-amber-500/10'
                                            }`}
                                    >
                                        Send Another Message
                                    </button>
                                </motion.div>
                            ) : (
                                <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                        {/* Name Field */}
                                        <div>
                                            <label
                                                htmlFor="contact-name"
                                                className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}
                                            >
                                                Name <span className="text-red-500">*</span>
                                            </label>
                                            <input
                                                id="contact-name"
                                                type="text"
                                                value={formData.name}
                                                onChange={(e) => {
                                                    setFormData({ ...formData, name: e.target.value });
                                                    if (errors.name) setErrors({ ...errors, name: undefined });
                                                }}
                                                className={`w-full px-4 py-2.5 rounded-xl border transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent ${errors.name
                                                        ? 'border-red-500 focus:ring-red-500'
                                                        : isDarkMode
                                                            ? 'bg-black border-amber-900/50 text-white placeholder-gray-600'
                                                            : 'bg-white border-amber-200 text-gray-900 placeholder-gray-400'
                                                    }`}
                                                placeholder="Your full name"
                                                aria-invalid={!!errors.name}
                                                aria-describedby={errors.name ? 'name-error' : undefined}
                                            />
                                            {errors.name && (
                                                <p id="name-error" className="mt-1.5 text-xs text-red-500 flex items-center gap-1">
                                                    <AlertCircle className="w-3 h-3" />
                                                    {errors.name}
                                                </p>
                                            )}
                                        </div>

                                        {/* Email Field */}
                                        <div>
                                            <label
                                                htmlFor="contact-email"
                                                className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}
                                            >
                                                Email <span className="text-red-500">*</span>
                                            </label>
                                            <input
                                                id="contact-email"
                                                type="email"
                                                value={formData.email}
                                                onChange={(e) => {
                                                    setFormData({ ...formData, email: e.target.value });
                                                    if (errors.email) setErrors({ ...errors, email: undefined });
                                                }}
                                                className={`w-full px-4 py-2.5 rounded-xl border transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent ${errors.email
                                                        ? 'border-red-500 focus:ring-red-500'
                                                        : isDarkMode
                                                            ? 'bg-black border-amber-900/50 text-white placeholder-gray-600'
                                                            : 'bg-white border-amber-200 text-gray-900 placeholder-gray-400'
                                                    }`}
                                                placeholder="you@example.com"
                                                aria-invalid={!!errors.email}
                                                aria-describedby={errors.email ? 'email-error' : undefined}
                                            />
                                            {errors.email && (
                                                <p id="email-error" className="mt-1.5 text-xs text-red-500 flex items-center gap-1">
                                                    <AlertCircle className="w-3 h-3" />
                                                    {errors.email}
                                                </p>
                                            )}
                                        </div>
                                    </div>

                                    {/* Category Field */}
                                    <div>
                                        <label
                                            htmlFor="contact-category"
                                            className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}
                                        >
                                            Category
                                        </label>
                                        <select
                                            id="contact-category"
                                            value={formData.category}
                                            onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                                            className={`w-full px-4 py-2.5 rounded-xl border transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent ${isDarkMode
                                                    ? 'bg-black border-amber-900/50 text-white'
                                                    : 'bg-white border-amber-200 text-gray-900'
                                                }`}
                                        >
                                            {categories.map((cat) => (
                                                <option key={cat} value={cat}>{cat}</option>
                                            ))}
                                        </select>
                                    </div>

                                    {/* Subject Field */}
                                    <div>
                                        <label
                                            htmlFor="contact-subject"
                                            className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}
                                        >
                                            Subject <span className="text-red-500">*</span>
                                        </label>
                                        <input
                                            id="contact-subject"
                                            type="text"
                                            value={formData.subject}
                                            onChange={(e) => {
                                                setFormData({ ...formData, subject: e.target.value });
                                                if (errors.subject) setErrors({ ...errors, subject: undefined });
                                            }}
                                            className={`w-full px-4 py-2.5 rounded-xl border transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent ${errors.subject
                                                    ? 'border-red-500 focus:ring-red-500'
                                                    : isDarkMode
                                                        ? 'bg-black border-amber-900/50 text-white placeholder-gray-600'
                                                        : 'bg-white border-amber-200 text-gray-900 placeholder-gray-400'
                                                }`}
                                            placeholder="What is this about?"
                                            aria-invalid={!!errors.subject}
                                            aria-describedby={errors.subject ? 'subject-error' : undefined}
                                        />
                                        {errors.subject && (
                                            <p id="subject-error" className="mt-1.5 text-xs text-red-500 flex items-center gap-1">
                                                <AlertCircle className="w-3 h-3" />
                                                {errors.subject}
                                            </p>
                                        )}
                                    </div>

                                    {/* Message Field */}
                                    <div>
                                        <label
                                            htmlFor="contact-message"
                                            className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}
                                        >
                                            Message <span className="text-red-500">*</span>
                                        </label>
                                        <textarea
                                            id="contact-message"
                                            rows={6}
                                            value={formData.message}
                                            onChange={(e) => {
                                                setFormData({ ...formData, message: e.target.value });
                                                if (errors.message) setErrors({ ...errors, message: undefined });
                                            }}
                                            className={`w-full px-4 py-2.5 rounded-xl border transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent resize-none ${errors.message
                                                    ? 'border-red-500 focus:ring-red-500'
                                                    : isDarkMode
                                                        ? 'bg-black border-amber-900/50 text-white placeholder-gray-600'
                                                        : 'bg-white border-amber-200 text-gray-900 placeholder-gray-400'
                                                }`}
                                            placeholder="Tell us how we can help you..."
                                            aria-invalid={!!errors.message}
                                            aria-describedby={errors.message ? 'message-error' : undefined}
                                        />
                                        {errors.message && (
                                            <p id="message-error" className="mt-1.5 text-xs text-red-500 flex items-center gap-1">
                                                <AlertCircle className="w-3 h-3" />
                                                {errors.message}
                                            </p>
                                        )}
                                        <p className={`mt-1.5 text-xs ${isDarkMode ? 'text-gray-500' : 'text-gray-400'}`}>
                                            {formData.message.length} / 1000 characters minimum
                                        </p>
                                    </div>

                                    {/* Submit Button */}
                                    <div className="flex flex-col sm:flex-row items-center gap-3 pt-2">
                                        <button
                                            type="submit"
                                            disabled={isSubmitting}
                                            className="inline-flex items-center justify-center gap-2 px-8 py-3 rounded-xl bg-gradient-to-r from-amber-400 via-orange-500 to-red-500 text-white hover:from-amber-500 hover:via-orange-600 hover:to-red-600 transition-all duration-300 shadow-lg hover:shadow-xl font-medium focus:outline-none focus:ring-2 focus:ring-amber-500 disabled:opacity-50 disabled:cursor-not-allowed w-full sm:w-auto"
                                        >
                                            {isSubmitting ? (
                                                <>
                                                    <Loader2 className="w-5 h-5 animate-spin" />
                                                    <span>Sending...</span>
                                                </>
                                            ) : (
                                                <>
                                                    <Send className="w-5 h-5" />
                                                    <span>Send Message</span>
                                                </>
                                            )}
                                        </button>
                                        <button
                                            type="button"
                                            onClick={handleReset}
                                            className={`px-6 py-3 rounded-xl text-sm font-medium transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-amber-500 w-full sm:w-auto ${isDarkMode
                                                    ? 'text-gray-400 hover:text-gray-300'
                                                    : 'text-gray-500 hover:text-gray-700'
                                                }`}
                                        >
                                            Clear Form
                                        </button>
                                    </div>
                                </form>
                            )}
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* FAQ Section */}
            <section className="py-16 px-4">
                <div className="container mx-auto max-w-3xl">
                    <SectionHeading
                        title="Frequently Asked Questions"
                        description="Quick answers to common questions."
                        isDarkMode={isDarkMode}
                        className="mb-10"
                    />

                    <div className="space-y-3">
                        {faqs.map((faq, index) => (
                            <motion.details
                                key={index}
                                initial={{ opacity: 0, y: 10 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.3, delay: index * 0.1 }}
                                className={`group rounded-xl backdrop-blur-md border cursor-pointer ${isDarkMode
                                        ? 'bg-gray-900/30 border-amber-900/30'
                                        : 'bg-white border-amber-200/50'
                                    }`}
                            >
                                <summary className={`flex items-center justify-between p-4 md:p-5 text-sm md:text-base font-medium list-none ${isDarkMode ? 'text-white' : 'text-gray-900'
                                    }`}>
                                    {faq.question}
                                    <svg
                                        className={`w-5 h-5 flex-shrink-0 ml-2 transition-transform duration-200 group-open:rotate-180 ${isDarkMode ? 'text-amber-400' : 'text-amber-600'
                                            }`}
                                        fill="none"
                                        viewBox="0 0 24 24"
                                        stroke="currentColor"
                                    >
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                    </svg>
                                </summary>
                                <div className={`px-4 md:px-5 pb-4 md:pb-5 text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-600'
                                    }`}>
                                    {faq.answer}
                                </div>
                            </motion.details>
                        ))}
                    </div>
                </div>
            </section>

            {/* Map Placeholder CTA */}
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
                            <MapPin className="w-10 h-10 md:w-12 md:h-12 text-white/80 mx-auto mb-4" />
                            <h2 className="text-2xl md:text-3xl font-bold text-white mb-3">
                                Based in San Francisco
                            </h2>
                            <p className="text-base md:text-lg text-white/90 mb-8 max-w-xl mx-auto">
                                Our team is headquartered in the heart of San Francisco, serving users worldwide.
                            </p>
                            <LoginButton>
                                <button className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-white/20 backdrop-blur-sm text-white hover:bg-white/30 transition-all duration-300 font-medium focus:outline-none focus:ring-2 focus:ring-white">
                                    <GoogleIcon className="w-5 h-5" />
                                    <span>Join LifeTracker</span>
                                </button>
                            </LoginButton>
                        </div>
                    </motion.div>
                </div>
            </section>
        </>
    );
}