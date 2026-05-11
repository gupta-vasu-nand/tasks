'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { useState } from 'react';
import {
    Check,
    ArrowRight,
    Shield,
    Zap,
    Users,
    Star,
    Infinity,
    BarChart3,
    Palette,
    Download,
    Headphones,
    Smartphone,
    Lock,
    HelpCircle,
    BadgeCheck,
    Building2,
} from 'lucide-react';
import { GoogleIcon } from '@/components/common/GoogleIcon';
import { SectionHeading } from '@/components/common/SectionHeading';
import { LoginButton } from '@/components/auth/login-button';
import { useTheme } from '@/hooks/use-theme';

interface PricingPlan {
    name: string;
    price: number;
    period: string;
    description: string;
    features: { text: string; icon: React.ComponentType<{ className?: string }> }[];
    highlighted: boolean;
    cta: string;
    badge?: string;
}

const plans: PricingPlan[] = [
    {
        name: 'Free',
        price: 0,
        period: 'forever',
        description: 'Perfect for getting started with habit tracking and building your first routines.',
        features: [
            { text: 'Up to 10 active tasks', icon: Check },
            { text: 'Daily task tracking', icon: Check },
            { text: 'Basic analytics dashboard', icon: BarChart3 },
            { text: 'Light and dark mode', icon: Palette },
            { text: 'Google authentication', icon: Shield },
            { text: 'Mobile responsive design', icon: Smartphone },
        ],
        highlighted: false,
        cta: 'Get Started Free',
    },
    {
        name: 'Pro',
        price: 9,
        period: 'per month',
        description: 'For serious productivity enthusiasts who want advanced features and unlimited tracking.',
        features: [
            { text: 'Unlimited tasks', icon: Infinity },
            { text: 'Advanced analytics with charts', icon: BarChart3 },
            { text: 'Custom themes and gradients', icon: Palette },
            { text: 'Weekly and monthly views', icon: Check },
            { text: 'Streak tracking and heatmaps', icon: Zap },
            { text: 'Data export (CSV and JSON)', icon: Download },
            { text: 'Priority email support', icon: Headphones },
            { text: 'Smart reminders and notifications', icon: Check },
        ],
        highlighted: true,
        cta: 'Start Pro Trial',
        badge: 'Most Popular',
    },
    {
        name: 'Team',
        price: 29,
        period: 'per month',
        description: 'For teams and organizations that need collaboration features and advanced management.',
        features: [
            { text: 'Everything in Pro plan', icon: BadgeCheck },
            { text: 'Team collaboration tools', icon: Users },
            { text: 'Shared task boards', icon: Check },
            { text: 'Admin dashboard and controls', icon: Building2 },
            { text: 'Team analytics and reports', icon: BarChart3 },
            { text: 'Custom integrations (API)', icon: Zap },
            { text: 'Dedicated account manager', icon: Headphones },
            { text: 'SSO authentication (SAML)', icon: Lock },
        ],
        highlighted: false,
        cta: 'Contact Sales',
    },
];

const comparisonFeatures = [
    { name: 'Active Tasks', free: '10', pro: 'Unlimited', team: 'Unlimited' },
    { name: 'Analytics', free: 'Basic', pro: 'Advanced', team: 'Team-wide' },
    { name: 'Custom Themes', free: 'Preset only', pro: 'Full customization', team: 'Full customization' },
    { name: 'Data Export', free: 'Limited', pro: 'CSV, JSON', team: 'CSV, JSON, API' },
    { name: 'Support', free: 'Community', pro: 'Priority email', team: 'Dedicated manager' },
    { name: 'Collaboration', free: 'Personal only', pro: 'Personal only', team: 'Full team' },
    { name: 'API Access', free: 'No', pro: 'No', team: 'Yes' },
    { name: 'SSO', free: 'Google only', pro: 'Google only', team: 'Google + SAML' },
];

const faqs = [
    {
        question: 'Can I switch plans at any time?',
        answer: 'Yes, you can upgrade or downgrade your plan at any time. When upgrading, you will get immediate access to new features. When downgrading, changes take effect at the next billing cycle.',
    },
    {
        question: 'Is there a free trial for Pro?',
        answer: 'Yes, the Pro plan comes with a 14-day free trial. No credit card is required to start your trial.',
    },
    {
        question: 'What payment methods do you accept?',
        answer: 'We accept all major credit cards (Visa, Mastercard, American Express) and PayPal. For Team plans, we also support invoicing.',
    },
    {
        question: 'Can I cancel my subscription?',
        answer: 'Absolutely. You can cancel your subscription at any time from your account settings. Your access will continue until the end of the current billing period.',
    },
    {
        question: 'Is my data secure?',
        answer: 'Yes, security is our top priority. All data is encrypted in transit and at rest. We use Firebase Authentication and strict Firestore security rules to protect your information.',
    },
];

export default function PricingPage() {
    const { theme } = useTheme();
    const isDarkMode = theme.darkMode;
    const [isAnnual, setIsAnnual] = useState(false);
    const [openFaq, setOpenFaq] = useState<number | null>(null);

    const calculatePrice = (basePrice: number): string => {
        if (basePrice === 0) return '$0';
        const annualPrice = basePrice * 12 * 0.8; // 20% discount
        return `$${annualPrice.toFixed(2)}`;
    };

    const toggleFaq = (index: number) => {
        setOpenFaq(openFaq === index ? null : index);
    };

    return (
        <>
            {/* Hero Section */}
            <section className="pt-32 pb-12 px-4">
                <div className="container mx-auto max-w-4xl">
                    <SectionHeading
                        title="Simple, Transparent Pricing"
                        description="Choose the plan that fits your needs. No hidden fees, no surprises."
                        isDarkMode={isDarkMode}
                        className="mb-10"
                    />

                    {/* Billing Toggle */}
                    <div className="flex items-center justify-center gap-4">
                        <span
                            className={`text-sm font-medium transition-colors duration-200 ${!isAnnual
                                    ? isDarkMode ? 'text-white' : 'text-gray-900'
                                    : isDarkMode ? 'text-gray-500' : 'text-gray-400'
                                }`}
                        >
                            Monthly
                        </span>
                        <button
                            onClick={() => setIsAnnual(!isAnnual)}
                            className={`relative w-14 h-7 rounded-full transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-amber-500 ${isAnnual
                                    ? 'bg-gradient-to-r from-amber-400 via-orange-500 to-red-500'
                                    : 'bg-gray-300 dark:bg-gray-600'
                                }`}
                            role="switch"
                            aria-checked={isAnnual}
                            aria-label="Toggle annual billing"
                        >
                            <div
                                className={`absolute top-0.5 w-6 h-6 rounded-full bg-white shadow-md transition-transform duration-300 ${isAnnual ? 'translate-x-7' : 'translate-x-0.5'
                                    }`}
                            />
                        </button>
                        <span
                            className={`text-sm font-medium transition-colors duration-200 ${isAnnual
                                    ? isDarkMode ? 'text-white' : 'text-gray-900'
                                    : isDarkMode ? 'text-gray-500' : 'text-gray-400'
                                }`}
                        >
                            Annual{' '}
                            <span className="text-amber-500 font-semibold">(Save 20%)</span>
                        </span>
                    </div>
                </div>
            </section>

            {/* Pricing Cards */}
            <section className="py-8 px-4">
                <div className="container mx-auto max-w-6xl">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
                        {plans.map((plan, index) => (
                            <motion.div
                                key={plan.name}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                className={`relative rounded-2xl p-6 md:p-8 backdrop-blur-md border shadow-lg hover:shadow-2xl transition-all duration-300 flex flex-col ${plan.highlighted
                                        ? isDarkMode
                                            ? 'bg-gradient-to-b from-amber-900/30 to-gray-900/30 border-amber-500/50 md:scale-105'
                                            : 'bg-gradient-to-b from-amber-50 to-white border-amber-400/50 md:scale-105'
                                        : isDarkMode
                                            ? 'bg-gray-900/30 border-amber-900/30 hover:border-amber-500/30'
                                            : 'bg-white border-amber-200/50 hover:border-amber-400/50'
                                    }`}
                            >
                                {/* Badge */}
                                {plan.badge && (
                                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-5 py-1.5 rounded-full bg-gradient-to-r from-amber-400 via-orange-500 to-red-500 text-white text-xs font-semibold shadow-lg whitespace-nowrap">
                                        <Star className="w-3 h-3 inline mr-1" />
                                        {plan.badge}
                                    </div>
                                )}

                                {/* Plan Header */}
                                <div className="mb-6">
                                    <h3
                                        className={`text-xl font-semibold mb-2 ${isDarkMode ? 'text-white' : 'text-gray-900'
                                            }`}
                                    >
                                        {plan.name}
                                    </h3>
                                    <div className="mb-2">
                                        <span
                                            className={`text-4xl md:text-5xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'
                                                }`}
                                        >
                                            {isAnnual ? calculatePrice(plan.price) : `$${plan.price}`}
                                        </span>
                                        {plan.price > 0 && (
                                            <span className={`text-sm ml-1 ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                                                {isAnnual ? '/year' : ` ${plan.period}`}
                                            </span>
                                        )}
                                    </div>
                                    {isAnnual && plan.price > 0 && (
                                        <p className={`text-xs ${isDarkMode ? 'text-amber-400' : 'text-amber-600'}`}>
                                            ${plan.price}/month when billed annually
                                        </p>
                                    )}
                                </div>

                                <p className={`mb-6 text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                                    {plan.description}
                                </p>

                                {/* Features List */}
                                <ul className="space-y-3 mb-8 flex-1">
                                    {plan.features.map((feature, fIndex) => (
                                        <li
                                            key={fIndex}
                                            className={`flex items-start gap-2.5 text-sm ${isDarkMode ? 'text-gray-300' : 'text-gray-700'
                                                }`}
                                        >
                                            <feature.icon className="w-4 h-4 text-amber-500 flex-shrink-0 mt-0.5" />
                                            <span>{feature.text}</span>
                                        </li>
                                    ))}
                                </ul>

                                {/* CTA Button */}
                                <button
                                    className={`w-full py-3 rounded-xl font-medium transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-amber-500 ${plan.highlighted
                                            ? 'bg-gradient-to-r from-amber-400 via-orange-500 to-red-500 text-white hover:from-amber-500 hover:via-orange-600 hover:to-red-600 shadow-lg hover:shadow-xl'
                                            : isDarkMode
                                                ? 'bg-amber-500/10 text-amber-400 hover:bg-amber-500/20 border border-amber-500/30'
                                                : 'bg-amber-500/10 text-amber-600 hover:bg-amber-500/20 border border-amber-400/30'
                                        }`}
                                >
                                    {plan.cta}
                                </button>

                                {/* Trial Info */}
                                {plan.price > 0 && (
                                    <p className={`text-xs text-center mt-3 ${isDarkMode ? 'text-gray-500' : 'text-gray-400'}`}>
                                        {plan.name === 'Pro' ? '14-day free trial' : 'Contact us for a demo'}
                                    </p>
                                )}
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Feature Comparison Table */}
            <section className="py-16 px-4">
                <div className="container mx-auto max-w-4xl">
                    <SectionHeading
                        title="Compare Plans"
                        description="Detailed feature comparison to help you choose the right plan."
                        isDarkMode={isDarkMode}
                        className="mb-10"
                    />

                    <div className={`rounded-2xl overflow-hidden backdrop-blur-md border shadow-lg ${isDarkMode ? 'bg-gray-900/30 border-amber-900/30' : 'bg-white border-amber-200/50'
                        }`}>
                        <div className="overflow-x-auto">
                            <table className="w-full text-sm">
                                <thead>
                                    <tr className={`border-b ${isDarkMode ? 'border-amber-900/30' : 'border-amber-200'}`}>
                                        <th className={`text-left p-4 font-semibold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                                            Feature
                                        </th>
                                        <th className={`p-4 font-semibold text-center ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                                            Free
                                        </th>
                                        <th className={`p-4 font-semibold text-center ${isDarkMode ? 'text-amber-400' : 'text-amber-600'}`}>
                                            Pro
                                        </th>
                                        <th className={`p-4 font-semibold text-center ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                                            Team
                                        </th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {comparisonFeatures.map((feature, index) => (
                                        <tr
                                            key={index}
                                            className={`border-b transition-colors duration-200 ${isDarkMode
                                                    ? 'border-amber-900/20 hover:bg-amber-500/5'
                                                    : 'border-amber-100 hover:bg-amber-500/5'
                                                }`}
                                        >
                                            <td className={`p-4 font-medium ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                                                {feature.name}
                                            </td>
                                            <td className={`p-4 text-center ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                                                {feature.free}
                                            </td>
                                            <td className={`p-4 text-center font-medium ${isDarkMode ? 'text-amber-400' : 'text-amber-600'}`}>
                                                {feature.pro}
                                            </td>
                                            <td className={`p-4 text-center ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                                                {feature.team}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </section>

            {/* Enterprise CTA */}
            <section className="py-12 px-4">
                <div className="container mx-auto max-w-4xl">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className={`relative overflow-hidden rounded-3xl p-8 md:p-12 backdrop-blur-md border shadow-2xl ${isDarkMode
                                ? 'bg-gradient-to-r from-amber-900/30 via-orange-900/30 to-red-900/30 border-amber-500/20'
                                : 'bg-gradient-to-r from-amber-400 via-orange-500 to-red-500 border-amber-300/50'
                            }`}
                    >
                        <div className="absolute inset-0 bg-black/10 dark:bg-black/20 backdrop-blur-sm" aria-hidden="true" />
                        <div className="relative z-10 text-center">
                            <Building2 className="w-10 h-10 md:w-12 md:h-12 text-white/80 mx-auto mb-4" />
                            <h2 className="text-2xl md:text-3xl font-bold text-white mb-3">
                                Need a Custom Plan?
                            </h2>
                            <p className="text-base md:text-lg text-white/90 mb-8 max-w-xl mx-auto">
                                We offer custom enterprise plans for larger teams with specific requirements. Contact our sales team for a personalized quote.
                            </p>
                            <div className="flex flex-col sm:flex-row gap-3 justify-center">
                                <Link
                                    href="/contact"
                                    className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-white/20 backdrop-blur-sm text-white hover:bg-white/30 transition-all duration-300 font-medium focus:outline-none focus:ring-2 focus:ring-white"
                                >
                                    <span>Contact Sales</span>
                                    <ArrowRight className="w-5 h-5" />
                                </Link>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* FAQ Section */}
            <section className="py-16 px-4">
                <div className="container mx-auto max-w-3xl">
                    <SectionHeading
                        title="Frequently Asked Questions"
                        description="Everything you need to know about our pricing and plans."
                        isDarkMode={isDarkMode}
                        className="mb-10"
                    />

                    <div className="space-y-3">
                        {faqs.map((faq, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 10 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.3, delay: index * 0.1 }}
                                className={`rounded-xl backdrop-blur-md border overflow-hidden ${isDarkMode
                                        ? 'bg-gray-900/30 border-amber-900/30'
                                        : 'bg-white border-amber-200/50'
                                    }`}
                            >
                                <button
                                    onClick={() => toggleFaq(index)}
                                    className={`w-full flex items-center justify-between p-4 md:p-5 text-left text-sm md:text-base font-medium focus:outline-none focus:ring-2 focus:ring-amber-500 rounded-xl ${isDarkMode ? 'text-white' : 'text-gray-900'
                                        }`}
                                >
                                    <span className="flex items-center gap-2">
                                        <HelpCircle className="w-4 h-4 text-amber-500 flex-shrink-0" />
                                        {faq.question}
                                    </span>
                                    <svg
                                        className={`w-5 h-5 flex-shrink-0 ml-2 transition-transform duration-200 ${openFaq === index ? 'rotate-180' : ''
                                            } ${isDarkMode ? 'text-amber-400' : 'text-amber-600'}`}
                                        fill="none"
                                        viewBox="0 0 24 24"
                                        stroke="currentColor"
                                    >
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                    </svg>
                                </button>
                                {openFaq === index && (
                                    <motion.div
                                        initial={{ opacity: 0, height: 0 }}
                                        animate={{ opacity: 1, height: 'auto' }}
                                        exit={{ opacity: 0, height: 0 }}
                                        transition={{ duration: 0.2 }}
                                        className={`px-4 md:px-5 pb-4 md:pb-5 text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-600'
                                            }`}
                                    >
                                        {faq.answer}
                                    </motion.div>
                                )}
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Money Back Guarantee */}
            <section className="pb-16 px-4">
                <div className="container mx-auto max-w-2xl text-center">
                    <div className={`inline-flex items-center gap-3 px-6 py-3 rounded-full border ${isDarkMode
                            ? 'bg-gray-900/30 border-amber-900/30 text-gray-300'
                            : 'bg-white border-amber-200/50 text-gray-700'
                        }`}>
                        <Shield className="w-5 h-5 text-amber-500" />
                        <span className="text-sm font-medium">
                            30-day money-back guarantee on all paid plans
                        </span>
                    </div>
                </div>
            </section>
        </>
    );
}