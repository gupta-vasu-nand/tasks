import { cn } from '@/lib/utils/cn';

interface PageTitleProps {
    title: string;
    description?: string;
    className?: string;
    children?: React.ReactNode;
}

export function PageTitle({ title, description, className, children }: PageTitleProps) {
    return (
        <div className={cn("mb-8", className)}>
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold text-foreground">
                        {title}
                    </h1>
                    {description && (
                        <p className="mt-2 text-muted-foreground">
                            {description}
                        </p>
                    )}
                </div>
                {children}
            </div>
        </div>
    );
}