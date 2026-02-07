import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ArrowUpRight, Microscope, PartyPopper, Trophy } from 'lucide-react';
import epibotImage from '../assets/epibot_trc.jpg';

export default function BentoEcosystem() {
    return (
        <section className="py-32 bg-tekbot-dark overflow-hidden">
            <div className="max-w-7xl mx-auto px-6">
                <div className="mb-20 space-y-4">
                    <h2 className="text-4xl md:text-7xl font-grotesk font-bold text-white">
                        L'Écosystème <span className="text-transparent bg-clip-text bg-gradient-to-r from-tekbot-blue to-purple-400">Complet</span>
                    </h2>
                    <p className="text-slate-400 text-lg md:text-xl max-w-2xl leading-relaxed">
                        Tout ce dont vous avez besoin pour passer de l'idée au prototype, au sein même du campus.
                        Un environnement conçu pour l'excellence.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 md:grid-rows-2 gap-6 md:h-[600px]">

                    {/* EPIBOT VICTORY - MAIN BLOCK */}
                    <TiltCard classes="md:col-span-2 md:row-span-2" delay={0}>
                        <div className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110" style={{ backgroundImage: `url(${epibotImage})` }} />
                        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />

                        <div className="absolute top-6 right-6 z-20">
                            <div className="bg-yellow-500/20 backdrop-blur-md border border-yellow-500/30 px-4 py-2 rounded-full flex items-center gap-2 shadow-[0_0_15px_rgba(234,179,8,0.3)]">
                                <Trophy className="w-4 h-4 text-yellow-500" />
                                <span className="text-yellow-400 font-bold text-xs md:text-sm tracking-wider">MÉDAILLE DE BRONZE</span>
                            </div>
                        </div>

                        <div className="absolute bottom-8 left-8 right-8 z-20">
                            <h3 className="text-3xl md:text-5xl font-bold text-white mb-4 leading-tight">Epibot @ TRC</h3>
                            <p className="text-slate-200 text-lg mb-8 max-w-lg font-medium drop-shadow-md">
                                3ème place internationale. L'équipe Tekbot a brillé face aux géants mondiaux. Une fierté pour toute l'asso.
                            </p>
                            <button className="flex items-center gap-2 text-white font-bold group/btn hover:text-tekbot-blue transition-colors text-lg">
                                Voir le replay <ArrowUpRight className="w-5 h-5 group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform" />
                            </button>
                        </div>
                    </TiltCard>

                    {/* THE LAB */}
                    <TiltCard classes="md:col-span-1 md:row-span-1" delay={0.1}>
                        <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 to-blue-600/5 transition-opacity group-hover:opacity-100" />
                        <div className="relative h-full flex flex-col justify-between z-10">
                            <div className="flex justify-between items-start">
                                <div className="p-3 bg-cyan-500/10 rounded-xl text-cyan-400 border border-cyan-500/20 shadow-[0_0_15px_rgba(6,182,212,0.1)]">
                                    <Microscope className="w-8 h-8" />
                                </div>
                                <span className="text-xs font-mono text-cyan-500/50 border border-cyan-500/20 px-2 py-1 rounded-full">24/7 ACCESS</span>
                            </div>
                            <div>
                                <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-cyan-400 transition-colors">Le Lab</h3>
                                <p className="text-slate-400 leading-relaxed">Imprimantes 3D, Découpe Laser, et composants en libre service pour vos idées.</p>
                            </div>
                        </div>
                    </TiltCard>

                    {/* EVENTS */}
                    <TiltCard classes="md:col-span-1 md:row-span-1" delay={0.2}>
                        <div className="absolute inset-0 bg-gradient-to-br from-pink-500/10 to-rose-600/5 transition-opacity group-hover:opacity-100" />
                        <div className="relative h-full flex flex-col justify-between z-10">
                            <div className="flex justify-between items-start">
                                <div className="p-3 bg-pink-500/10 rounded-xl text-pink-400 border border-pink-500/20 shadow-[0_0_15px_rgba(236,72,153,0.1)]">
                                    <PartyPopper className="w-8 h-8" />
                                </div>
                                <span className="text-xs font-mono text-pink-500/50 border border-pink-500/20 px-2 py-1 rounded-full">FUN</span>
                            </div>
                            <div>
                                <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-pink-400 transition-colors">Vie Asso</h3>
                                <p className="text-slate-400 leading-relaxed">Afterworks de légende, sorties tech et LAN parties jusqu'au bout de la nuit.</p>
                            </div>
                        </div>
                    </TiltCard>
                </div>
            </div>
        </section>
    );
}

function TiltCard({ children, classes, delay }: { children: React.ReactNode, classes?: string, delay: number }) {
    const x = useMotionValue(0);
    const y = useMotionValue(0);

    const mouseX = useSpring(x, { stiffness: 500, damping: 100 });
    const mouseY = useSpring(y, { stiffness: 500, damping: 100 });

    const rotateX = useTransform(mouseY, [-0.5, 0.5], ["17.5deg", "-17.5deg"]);
    const rotateY = useTransform(mouseX, [-0.5, 0.5], ["-17.5deg", "17.5deg"]);

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        const rect = e.currentTarget.getBoundingClientRect();

        const width = rect.width;
        const height = rect.height;

        const mouseXFromCenter = e.clientX - rect.left - width / 2;
        const mouseYFromCenter = e.clientY - rect.top - height / 2;

        const xPct = mouseXFromCenter / width;
        const yPct = mouseYFromCenter / height;

        x.set(xPct);
        y.set(yPct);
    };

    const handleMouseLeave = () => {
        x.set(0);
        y.set(0);
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay }}
            className={`perspective-1000 ${classes}`}
        >
            <motion.div
                style={{
                    rotateX,
                    rotateY,
                    transformStyle: "preserve-3d",
                }}
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
                className="relative h-full w-full rounded-3xl bg-slate-900 border border-slate-800 p-8 overflow-hidden group hover:shadow-2xl hover:shadow-tekbot-blue/10 transition-shadow duration-500"
            >
                {/* Spotlight Gradient */}
                <motion.div
                    style={{
                        background: useTransform(
                            [mouseX, mouseY],
                            ([latestX, latestY]: any) => `radial-gradient(
                                800px circle at ${latestX * 100 + 50}% ${latestY * 100 + 50}%, 
                                rgba(255,255,255,0.06), 
                                transparent 40%
                            )`
                        )
                    }}
                    className="absolute inset-0 z-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                />

                <div className="relative z-10 h-full">
                    {children}
                </div>
            </motion.div>
        </motion.div>
    );
}
