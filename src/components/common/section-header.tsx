import { cn } from '@/lib/utils/cn';

interface SectionHeaderProps {
    title: string;
    description?: string;
    action?: React.ReactNode;
    className?: string;
}

export function SectionHeader({ title, description, action, className }: SectionHeaderProps) {
    return (
        <div className={cn("flex items-center justify-between", className)}>
            <div>
                <h2 className="text-2xl font-bold text-foreground">
                    {title}
                </h2>
                {description && (
                    <p className="mt-1 text-sm text-muted-foreground">
                        {description}
                    </p>
                )}
            </div>
            {action && (
                <div className="flex-shrink-0">
                    {action}
                </div>
            )}
        </div>
    );
}