import { cn } from '@/lib/utils/cn';

interface PageContainerProps {
    children: React.ReactNode;
    className?: string;
    maxWidth?: 'sm' | 'md' | 'lg' | 'xl' | '2xl' | 'full';
}

const maxWidthClasses = {
    sm: 'max-w-2xl',
    md: 'max-w-3xl',
    lg: 'max-w-4xl',
    xl: 'max-w-6xl',
    '2xl': 'max-w-7xl',
    full: 'max-w-full',
};

export function PageContainer({ children, className, maxWidth = 'full' }: PageContainerProps) {
    return (
        <div className={cn('mx-auto px-4 sm:px-6 lg:px-8 py-6', maxWidthClasses[maxWidth], className)}>
            {children}
        </div>
    );
}