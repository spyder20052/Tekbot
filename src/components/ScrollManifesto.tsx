import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export default function ScrollManifesto() {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end start"]
    });

    const opacity1 = useTransform(scrollYProgress, [0.1, 0.3], [0, 1]);
    const opacity2 = useTransform(scrollYProgress, [0.3, 0.5], [0, 1]);
    const opacity3 = useTransform(scrollYProgress, [0.5, 0.7], [0, 1]);
    const opacity4 = useTransform(scrollYProgress, [0.7, 0.9], [0, 1]);

    const y1 = useTransform(scrollYProgress, [0.1, 0.3], [50, 0]);
    const y2 = useTransform(scrollYProgress, [0.3, 0.5], [50, 0]);
    const y3 = useTransform(scrollYProgress, [0.5, 0.7], [50, 0]);
    const y4 = useTransform(scrollYProgress, [0.7, 0.9], [50, 0]);

    return (
        <section ref={containerRef} className="bg-[#313338] h-[500vh] relative z-10">
            <div className="sticky top-0 h-screen flex flex-col items-center justify-center overflow-hidden pt-20">
                {/* Background Elements */}
                <div className="absolute inset-0 pointer-events-none">
                    <div className="absolute top-1/4 left-0 w-[500px] h-[500px] bg-tekbot-blue/5 rounded-full blur-[120px]" />
                    <div className="absolute bottom-1/4 right-0 w-[500px] h-[500px] bg-purple-500/5 rounded-full blur-[120px]" />
                </div>

                <div className="max-w-5xl mx-auto px-6 text-center z-10">
                    <motion.h2
                        style={{ opacity: opacity1, y: y1 }}
                        className="text-4xl md:text-7xl font-grotesk font-bold text-white mb-2 leading-tight"
                    >
                        À Epitech, on ne fait pas
                    </motion.h2>

                    <motion.h2
                        style={{ opacity: opacity2, y: y2 }}
                        className="text-4xl md:text-7xl font-grotesk font-bold text-white mb-8 leading-tight"
                    >
                        que du code.
                    </motion.h2>

                    <motion.h2
                        style={{ opacity: opacity3, y: y3 }}
                        className="text-4xl md:text-7xl font-grotesk font-bold text-transparent bg-clip-text bg-gradient-to-r from-slate-400 to-white mb-16 leading-tight"
                    >
                        On construit <span className="text-tekbot-accent">le futur</span>.
                    </motion.h2>

                    <motion.p
                        style={{ opacity: opacity4, y: y4 }}
                        className="text-xl md:text-3xl font-outfit text-slate-400 max-w-3xl mx-auto mb-16 leading-relaxed"
                    >
                        L'Association Tekbot est le point de rencontre entre votre curiosité et la réalité technologique.
                    </motion.p>
                </div>
            </div>
        </section>
    );
}
