import { forwardRef } from 'react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { motion } from 'framer-motion';

function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

import { HTMLMotionProps } from 'framer-motion';

interface CardProps extends HTMLMotionProps<"div"> {
    hoverEffect?: boolean;
}

const Card = forwardRef<HTMLDivElement, CardProps>(
    ({ className, hoverEffect = true, children, ...props }, ref) => {
        return (
            <motion.div
                ref={ref}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className={cn(
                    'bg-tekbot-card rounded-2xl p-6 text-white relative overflow-hidden shadow-lg border border-tekbot-slate/50',
                    hoverEffect && 'hover:shadow-2xl hover:-translate-y-1 transition-all duration-300',
                    className
                )}
                {...props}
            >
                <div className="relative z-10">{children}</div>
                {/* Decorative gradient blob */}
                <div className="absolute -top-10 -right-10 w-32 h-32 bg-tekbot-blue/10 rounded-full blur-3xl pointer-events-none" />
            </motion.div>
        );
    }
);

Card.displayName = 'Card';

export { Card };
