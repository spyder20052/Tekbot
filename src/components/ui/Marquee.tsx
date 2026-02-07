import { ReactNode } from 'react';
import { cn } from './Button';

interface MarqueeProps {
    children: ReactNode;
    direction?: 'left' | 'right';
    speed?: 'slow' | 'normal' | 'fast';
    className?: string;
}

export const Marquee = ({
    children,
    direction = 'left',
    speed = 'normal',
    className
}: MarqueeProps) => {
    const duration = {
        slow: '40s',
        normal: '20s',
        fast: '10s',
    };

    return (
        <div className={cn("group flex overflow-hidden p-2 [--gap:1rem] [gap:var(--gap)]", className)}>
            <div
                className={cn("flex shrink-0 justify-around [gap:var(--gap)] min-w-full animate-scroll",
                    direction === 'right' ? 'animate-scroll-reverse' : ''
                )}
                style={{ animationDuration: duration[speed] }}
            >
                {children}
            </div>
            <div
                className={cn("flex shrink-0 justify-around [gap:var(--gap)] min-w-full animate-scroll",
                    direction === 'right' ? 'animate-scroll-reverse' : ''
                )}
                style={{ animationDuration: duration[speed] }}
                aria-hidden="true"
            >
                {children}
            </div>
        </div>
    );
};
