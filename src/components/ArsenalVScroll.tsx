import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Trophy, Wrench, Users, Calendar, CircuitBoard, Lightbulb, GraduationCap } from 'lucide-react';
import { Card } from './ui/Card';

export default function ArsenalVScroll() {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"]
    });

    // Animations
    const rotateLeft = useTransform(scrollYProgress, [0, 0.5], [0, -15]);
    const translateLeft = useTransform(scrollYProgress, [0, 0.5], [0, -200]);

    const rotateRight = useTransform(scrollYProgress, [0, 0.5], [0, 15]);
    const translateRight = useTransform(scrollYProgress, [0, 0.5], [0, 200]);

    const centerScale = useTransform(scrollYProgress, [0.1, 0.5], [0.8, 1]);
    const centerOpacity = useTransform(scrollYProgress, [0.1, 0.4], [0, 1]);

    const fadeOutOnExit = useTransform(scrollYProgress, [0.8, 1], [1, 0]);

    return (
        <section ref={containerRef} className="relative h-[250vh] bg-tekbot-dark">
            <div className="sticky top-0 h-screen flex flex-col items-center justify-center overflow-hidden">

                {/* Title pinned at top */}
                <motion.div
                    style={{ opacity: fadeOutOnExit }}
                    className="absolute top-32 z-20 text-center"
                >
                    <h2 className="text-5xl md:text-7xl font-grotesk font-bold text-white mb-4">Nos Pôles <span className="text-slate-600">d'Activité</span></h2>
                    <p className="text-lg text-slate-400 font-light tracking-wide">4 PILIERS POUR L'EXCELLENCE</p>
                </motion.div>

                {/* --- CENTRAL CORE (REVEALED CONTENT) --- */}
                <motion.div
                    style={{ scale: centerScale, opacity: centerOpacity }}
                    className="absolute z-10 w-full max-w-2xl text-center"
                >
                    <div className="relative p-10 glass-panel rounded-3xl border-tekbot-blue/30 shadow-[0_0_100px_rgba(59,130,246,0.2)]">
                        <div className="absolute inset-0 bg-tekbot-blue/5 rounded-3xl animate-pulse" />
                        <CircuitBoard className="w-20 h-20 text-tekbot-blue mx-auto mb-6" />
                        <h3 className="text-3xl font-bold text-white mb-4">Le Lab Tekbot</h3>
                        <p className="text-lg text-slate-300 mb-8 leading-relaxed">
                            Le cœur de l'association. Un espace ouvert 24/7 avec imprimantes 3D, oscilloscopes, bras robotiques et stock de composants libre-service pour concrétiser vos idées.
                        </p>
                    </div>
                </motion.div>

                <div className="relative z-20 flex gap-8 md:gap-12 pointer-events-none">
                    {/* LEFT WING - COMPETITION & FORMATION */}
                    <motion.div
                        style={{ rotate: rotateLeft, x: translateLeft, opacity: fadeOutOnExit }}
                        className="flex flex-col gap-6 md:gap-8 origin-bottom-right"
                    >
                        {/* CARD: COMPETITION */}
                        <Card className="glass-panel w-80 md:w-96 h-64 relative overflow-hidden group border-yellow-500/40 shadow-[0_0_50px_rgba(234,179,8,0.15)] bg-gradient-to-br from-yellow-900/40 to-black/80">
                            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_var(--tw-gradient-stops))] from-yellow-500/20 via-transparent to-transparent" />

                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                                <Trophy className="w-32 h-32 text-yellow-500/20 animate-pulse" />
                            </div>

                            <div className="absolute bottom-6 left-6 right-6 z-10">
                                <div className="flex items-center gap-2 text-yellow-400 mb-2">
                                    <span className="text-xs font-bold uppercase tracking-wider">Eurobot & CdF</span>
                                </div>
                                <h3 className="text-2xl font-bold text-white mb-1">Pôle Compétition</h3>
                                <p className="text-slate-300 text-sm">Représentez Epitech face aux meilleures écoles d'ingénieurs d'Europe.</p>
                            </div>
                        </Card>

                        {/* CARD: FORMATION */}
                        <Card className="glass-panel w-80 md:w-96 h-56 relative overflow-hidden group border-cyan-500/40 shadow-[0_0_50px_rgba(6,182,212,0.15)] bg-gradient-to-br from-cyan-900/40 to-black/80">
                            <div className="absolute right-0 top-0 w-40 h-40 bg-cyan-500/20 blur-[50px]" />
                            <div className="p-8 relative z-10 h-full flex flex-col justify-between">
                                <div className="flex items-start justify-between">
                                    <GraduationCap className="w-10 h-10 text-cyan-400" />
                                    <div className="px-2 py-1 bg-cyan-500/20 rounded text-[10px] font-bold text-cyan-300 border border-cyan-500/20">PEER LEARNING</div>
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold text-white">Workshops Hebdo</h3>
                                    <p className="text-slate-400 text-sm mt-2">Formations Arduino, ROS 2 et IA dispensées par les anciens pour les nouveaux.</p>
                                </div>
                            </div>
                        </Card>
                    </motion.div>

                    {/* RIGHT WING - PROJETS & EVENTS */}
                    <motion.div
                        style={{ rotate: rotateRight, x: translateRight, opacity: fadeOutOnExit }}
                        className="flex flex-col gap-6 md:gap-8 origin-bottom-left"
                    >
                        {/* CARD: PROJETS */}
                        <Card className="glass-panel w-80 md:w-96 h-56 relative overflow-hidden group border-purple-500/40 shadow-[0_0_50px_rgba(168,85,247,0.15)] bg-gradient-to-br from-purple-900/40 to-black/80">
                            <div className="absolute left-0 bottom-0 w-40 h-40 bg-purple-500/20 blur-[50px]" />
                            <div className="p-8 relative z-10 h-full flex flex-col justify-between">
                                <div className="flex justify-between items-start">
                                    <Lightbulb className="w-10 h-10 text-purple-400" />
                                    <div className="flex flex-col items-end">
                                        <span className="text-purple-400 font-bold text-lg">MAKER</span>
                                        <span className="text-slate-500 text-xs">LIBERTÉ TOTALE</span>
                                    </div>
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold text-white">Projets Libres</h3>
                                    <p className="text-slate-400 text-sm mt-2">Budget alloué pour vos projets persos. De l'idée au prototype final.</p>
                                </div>
                            </div>
                        </Card>

                        {/* CARD: EVENTS */}
                        <Card className="glass-panel w-80 md:w-96 h-64 relative overflow-hidden group border-pink-500/40 shadow-[0_0_50px_rgba(236,72,153,0.15)] bg-gradient-to-br from-pink-900/40 to-black/80">
                            <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'linear-gradient(pink 1px, transparent 1px), linear-gradient(90deg, pink 1px, transparent 1px)', backgroundSize: '20px 20px' }} />

                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 border-2 border-pink-500/50 rounded-full flex items-center justify-center">
                                <Calendar className="w-12 h-12 text-pink-400 animate-pulse" />
                            </div>

                            <div className="absolute bottom-6 left-6 right-6 z-10">
                                <h3 className="text-xl font-bold text-white">Vie Associative</h3>
                                <p className="text-slate-300 text-sm mt-2">Hackathons, Game Jams Robotique, Sorties et Afterworks.</p>
                            </div>
                        </Card>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
