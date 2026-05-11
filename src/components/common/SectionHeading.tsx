import { motion } from 'framer-motion';

interface SectionHeadingProps {
    title: string;
    description?: string;
    centered?: boolean;
    className?: string;
    isDarkMode: boolean;
}

export function SectionHeading({ title, description, centered = true, className = "", isDarkMode }: SectionHeadingProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className={`${centered ? 'text-center' : ''} ${className}`}
        >
            <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-amber-400 via-orange-500 to-red-500 bg-clip-text text-transparent">
                {title}
            </h2>
            {description && (
                <p className={`text-lg md:text-xl max-w-3xl ${centered ? 'mx-auto' : ''} ${isDarkMode ? 'text-gray-300' : 'text-gray-600'
                    }`}>
                    {description}
                </p>
            )}
        </motion.div>
    );
}