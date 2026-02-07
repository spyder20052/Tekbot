import { useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Flag, Terminal, Trophy, Rocket } from 'lucide-react';

const MILESTONES = [
    {
        icon: Flag,
        year: "Septembre",
        title: "L'Onboarding",
        desc: "Découverte du Lab, premiers workshops 'Hello World' avec Arduino. Aucune compétence requise.",
        color: "text-tekbot-blue",
        bg: "bg-tekbot-blue",
        glow: "shadow-tekbot-blue/50"
    },
    {
        icon: Terminal,
        year: "Novembre",
        title: "Hackathon de Rentrée",
        desc: "48h pour prototyper une solution en équipe. Pizza, Red Bull et code jusqu'à l'aube.",
        color: "text-purple-400",
        bg: "bg-purple-400",
        glow: "shadow-purple-400/50"
    },
    {
        icon: Rocket,
        year: "Février",
        title: "Projets Libres",
        desc: "Validation des budgets. On vous donne les moyens de construire ce que vous avez en tête.",
        color: "text-orange-400",
        bg: "bg-orange-400",
        glow: "shadow-orange-400/50"
    },
    {
        icon: Trophy,
        year: "Mai",
        title: "La Grande Coupe",
        desc: "Coupe de France de Robotique. 1 an de travail qui se joue en 90 secondes de match.",
        color: "text-yellow-400",
        bg: "bg-yellow-400",
        glow: "shadow-yellow-400/50"
    }
];

export default function TekbotTimeline() {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start 20%", "end 50%"]
    });

    const scaleY = useSpring(scrollYProgress, {
        stiffness: 100,
        damping: 30,
        restDelta: 0.001
    });

    return (
        <section ref={containerRef} className="py-20 md:py-40 bg-tekbot-dark relative overflow-hidden">

            {/* Background Elements */}
            <div className="absolute inset-0 opacity-20 pointer-events-none">
                <div className="absolute top-0 left-1/4 w-96 h-96 bg-tekbot-blue rounded-full blur-[128px]" />
                <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500 rounded-full blur-[128px]" />
            </div>

            <div className="max-w-5xl mx-auto px-6 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-32"
                >
                    <h2 className="text-4xl md:text-7xl font-grotesk font-bold text-white mb-6">
                        Votre Parcours <span className="text-transparent bg-clip-text bg-gradient-to-r from-tekbot-blue to-purple-400">Tekbot</span>
                    </h2>
                    <p className="text-slate-400 text-lg max-w-2xl mx-auto">
                        Une année intense pour passer de zéro à héros. Chaque étape est conçue pour repousser vos limites.
                    </p>
                </motion.div>

                <div className="relative">
                    {/* Tracing Beam Line */}
                    <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-1 bg-slate-800 origin-top md:-translate-x-1/2 rounded-full overflow-hidden">
                        <motion.div
                            style={{ scaleY }}
                            className="absolute top-0 left-0 right-0 w-full bg-gradient-to-b from-tekbot-blue via-purple-500 to-tekbot-accent origin-top h-full"
                        >
                            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-4 h-4 bg-white rounded-full blur-md shadow-[0_0_20px_rgba(255,255,255,0.8)]" />
                        </motion.div>
                    </div>

                    <div className="space-y-32 md:space-y-64 pb-32">
                        {MILESTONES.map((item, i) => (
                            <MilestoneCard key={i} item={item} index={i} />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}

function MilestoneCard({ item, index }: { item: any, index: number }) {
    const isEven = index % 2 === 0;
    const cardRef = useRef(null);

    return (
        <div ref={cardRef} className={`relative flex flex-col md:flex-row items-center gap-12 md:gap-24 ${isEven ? 'md:flex-row-reverse' : ''}`}>

            {/* Content Side */}
            <motion.div
                initial={{ opacity: 0, x: isEven ? 50 : -50, rotateY: isEven ? 10 : -10 }}
                whileInView={{ opacity: 1, x: 0, rotateY: 0 }}
                viewport={{ once: false, margin: "-10%" }}
                transition={{ duration: 0.7, type: "spring", bounce: 0.3 }}
                className={`flex-1 ${isEven ? 'text-left md:text-left' : 'text-left md:text-right'} group`}
            >
                <div className={`inline-flex items-center gap-3 mb-4 px-4 py-1.5 rounded-full bg-slate-900/50 border border-slate-700/50 backdrop-blur-sm ${isEven ? 'flex-row' : 'md:flex-row-reverse'}`}>
                    <span className={`w-2 h-2 rounded-full ${item.bg} shadow-[0_0_10px_currentColor] animate-pulse`} />
                    <span className="font-mono font-bold text-sm uppercase tracking-widest text-slate-300">{item.year}</span>
                </div>

                <h3 className="text-3xl md:text-5xl font-bold text-white mb-6 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-slate-400 transition-all duration-300">
                    {item.title}
                </h3>

                <div className={`p-6 md:p-8 rounded-2xl bg-gradient-to-br from-slate-900/90 to-slate-900/50 border border-slate-800 backdrop-blur-xl group-hover:border-slate-700/80 transition-all duration-500 group-hover:shadow-2xl group-hover:shadow-tekbot-blue/10 ${isEven ? 'origin-left' : 'origin-right'}`}>
                    <p className="text-slate-400 text-lg leading-relaxed font-light">
                        {item.desc}
                    </p>
                </div>
            </motion.div>

            {/* Center Node */}
            <div className="absolute left-8 md:left-1/2 -translate-x-1/2 md:-translate-x-1/2 flex items-center justify-center">
                <TimelineNode item={item} />
            </div>

            {/* Empty Side for alignment */}
            <div className="hidden md:block flex-1" />
        </div>
    );
}

function TimelineNode({ item }: { item: any }) {
    return (
        <motion.div
            initial={{ scale: 0, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: false, margin: "-20%" }}
            transition={{ type: "spring", duration: 0.6 }}
            className="relative z-10 w-16 h-16 md:w-20 md:h-20"
        >
            {/* Glowing Backdrop */}
            <div className={`absolute inset-0 rounded-full ${item.bg} opacity-20 blur-xl animate-pulse`} />

            {/* Core Node */}
            <div className={`relative w-full h-full rounded-full bg-slate-900 border-4 ${item.color.replace('text', 'border')} flex items-center justify-center shadow-[0_0_30px_rgba(0,0,0,0.5)] group overflow-hidden`}>

                {/* Shine Effect */}
                <div className="absolute inset-0 bg-gradient-to-tr from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                <item.icon className={`w-6 h-6 md:w-8 md:h-8 ${item.color} drop-shadow-[0_0_8px_currentColor]`} />
            </div>
        </motion.div>
    );
}
