import { motion, useScroll, useTransform } from 'framer-motion';
import { Button } from '../components/ui/Button';
import { Marquee } from '../components/ui/Marquee';
import { PlayCircle, Star, ChevronDown, Gamepad2, Rocket, Code, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useState } from 'react';
import ScrollManifesto from '../components/ScrollManifesto';
import TekbotTimeline from '../components/TekbotTimeline';
import BentoEcosystem from '../components/BentoEcosystem';

// --- DATA ---
const TECH_STACK = [
    { name: 'Python', icon: '🐍' },
    { name: 'ROS 2', icon: '🤖' },
    { name: 'C++', icon: '⚙️' },
    { name: 'TensorFlow', icon: '🧠' },
    { name: 'Arduino', icon: '🔌' },
    { name: 'Raspberry Pi', icon: '🥧' },
    { name: 'Gazebo', icon: '🌐' },
    { name: 'OpenCV', icon: '👁️' },
];

const TESTIMONIALS = [
    { name: 'Thomas R.', role: 'Président 2024', text: "Gérer l'asso m'a plus appris sur le management que n'importe quel cours.", color: 'bg-[#5865F2]' },
    { name: 'Julie M.', role: 'Resp. Coupe de France', text: "Le stress de la compétition, l'adrénaline quand le robot démarre... Inoubliable.", color: 'bg-[#EB459E]' },
    { name: 'Lucas B.', role: 'Membre Actif', text: "Je suis arrivé sans savoir souder, je repars en ayant construit mon propre drone.", color: 'bg-[#23A559]' },
];

const FAQS = [
    { q: "Je suis débutant, je peux venir ?", a: "Oui ! L'asso est là pour ça. Nos workshops débutants sont faits pour te mettre le pied à l'étrier." },
    { q: "Ça prend combien de temps ?", a: "C'est à la carte. Tu peux passer juste pour les workshops ou t'investir à fond dans la Coupe de France." },
    { q: "Il faut payer ?", a: "L'adhésion est symbolique pour l'année. Tout le matériel (imprimantes 3D, composants) est ensuite en libre accès." },
];

const FAQItem = ({ q, a }: { q: string, a: string }) => {
    const [isOpen, setIsOpen] = useState(false);
    return (
        <div className="bg-[#2B2D31] rounded-lg mb-4 overflow-hidden transition-all duration-200 hover:bg-[#35373C]">
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="w-full px-6 py-4 flex items-center justify-between text-left focus:outline-none"
            >
                <span className="text-lg font-bold text-white">{q}</span>
                <ChevronDown className={`w-5 h-5 text-slate-400 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
            </button>
            <motion.div
                initial={false}
                animate={{ height: isOpen ? 'auto' : 0, opacity: isOpen ? 1 : 0 }}
                className="overflow-hidden"
            >
                <div className="px-6 pb-6 text-[#949BA4] leading-relaxed">
                    {a}
                </div>
            </motion.div>
        </div>
    );
}

export default function Landing() {
    const { scrollY } = useScroll();
    const yHero = useTransform(scrollY, [0, 1000], [0, 200]);

    return (
        <div className="bg-[#313338] min-h-screen">

            {/* --- HERO SECTION --- */}
            <section className="relative min-h-[90vh] flex items-center justify-center pt-20 overflow-hidden bg-[#313338]">
                {/* Abstract Bloom Background */}
                <div className="absolute inset-0 pointer-events-none overflow-hidden">
                    <div className="absolute top-[-50%] left-[-10%] w-[1000px] h-[1000px] bg-[#5865F2]/10 rounded-full blur-[150px] animate-blob" />
                    <div className="absolute top-[20%] right-[-10%] w-[800px] h-[800px] bg-[#EB459E]/10 rounded-full blur-[150px] animate-blob animation-delay-4000" />
                </div>

                {/* Content */}
                <motion.div style={{ y: yHero }} className="relative z-10 px-6 text-center max-w-5xl mx-auto">

                    <motion.h1
                        initial={{ opacity: 0, scale: 0.9, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        transition={{ duration: 0.5, ease: "backOut" }}
                        className="text-5xl md:text-8xl lg:text-9xl font-grotesk font-black text-white tracking-tighter mb-8 leading-[0.9] drop-shadow-2xl"
                    >
                        CRÉEZ L'IMPOSSIBLE <br />
                        <span className="text-[#5865F2]">ENSEMBLE</span>
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        className="text-xl md:text-2xl text-[#949BA4] max-w-2xl mx-auto mb-12 font-medium"
                    >
                        Rejoignez la communauté de robotique la plus dynamique du campus. <br /> Projets fous, compétitions et entraide.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.4 }}
                        className="flex flex-col sm:flex-row items-center justify-center gap-6"
                    >
                        <Link to="/register">
                            <Button size="lg" className="rounded-full h-14 px-10 text-xl font-bold bg-[#5865F2] hover:bg-[#4752C4] shadow-xl hover:shadow-2xl hover:shadow-[#5865F2]/20 hover:-translate-y-1 transition-all">
                                <Rocket className="w-6 h-6 mr-2" />
                                Devenir Membre
                            </Button>
                        </Link>
                        <button className="flex items-center gap-3 px-8 py-4 rounded-full bg-[#2B2D31] text-white font-bold hover:bg-[#35373C] transition-colors group">
                            <PlayCircle className="w-6 h-6 group-hover:text-[#23A559] transition-colors" />
                            Découvrir le Lab
                        </button>
                    </motion.div>
                </motion.div>

                {/* Floating Elements (Discord style) */}
                <motion.div
                    animate={{ y: [0, -20, 0], rotate: [0, 5, 0] }}
                    transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute top-[20%] left-[5%] text-[#5865F2]/20 pointer-events-none hidden md:block"
                >
                    <Gamepad2 size={120} />
                </motion.div>
                <motion.div
                    animate={{ y: [0, 20, 0], rotate: [0, -5, 0] }}
                    transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute bottom-[20%] right-[5%] text-[#EB459E]/20 pointer-events-none hidden md:block"
                >
                    <Code size={120} />
                </motion.div>
                <motion.div
                    animate={{ y: [0, -15, 0], rotate: [0, 10, 0] }}
                    transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute top-[15%] right-[20%] text-[#23A559]/20 pointer-events-none hidden md:block"
                >
                    <Zap size={80} />
                </motion.div>

            </section>

            {/* --- MARQUEE --- */}
            <div className="bg-[#2B2D31] py-8 rotate-1 scale-105 border-y-4 border-[#1E1F22]">
                <Marquee speed="slow">
                    {TECH_STACK.map((tech, i) => (
                        <div key={i} className="flex items-center space-x-4 px-12 opacity-70 hover:opacity-100 transition-opacity cursor-default">
                            <span className="text-4xl filter drop-shadow-lg">{tech.icon}</span>
                            <span className="text-2xl font-black text-white uppercase tracking-wider">{tech.name}</span>
                        </div>
                    ))}
                </Marquee>
            </div>

            {/* --- MANIFESTO --- */}
            <ScrollManifesto />

            {/* --- BENTO & TIMELINE --- */}
            <div className="relative z-10 bg-[#313338]">
                <BentoEcosystem />
            </div>

            <div className="bg-[#2B2D31] py-20 relative">
                <div className="absolute top-0 w-full h-24 bg-gradient-to-b from-[#313338] to-transparent" />
                <TekbotTimeline />
                <div className="absolute bottom-0 w-full h-24 bg-gradient-to-t from-[#313338] to-transparent" />
            </div>

            {/* --- TESTIMONIALS --- */}
            <section className="py-32 bg-[#313338]">
                <div className="max-w-6xl mx-auto px-6">
                    <h2 className="text-center text-4xl md:text-6xl font-black text-white mb-20">
                        PAROLES DE <span className="text-[#5865F2]">MEMBRES</span>
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {TESTIMONIALS.map((t, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 50 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: i * 0.1 }}
                                className="bg-[#2B2D31] p-8 rounded-[32px] shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 flex flex-col items-start"
                            >
                                <div className={`${t.color} p-3 rounded-2xl mb-6 shadow-lg`}>
                                    <Star className="w-6 h-6 text-white fill-current" />
                                </div>
                                <p className="text-[#949BA4] text-lg font-medium mb-8 flex-grow leading-relaxed">"{t.text}"</p>
                                <div>
                                    <div className="font-extrabold text-white text-xl">{t.name}</div>
                                    <div className="text-[#5865F2] font-bold text-sm uppercase tracking-wide">{t.role}</div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* --- FAQ --- */}
            <section className="py-32 bg-[#2B2D31]">
                <div className="max-w-4xl mx-auto px-6">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl md:text-5xl font-black text-white mb-6">QUESTIONS ?</h2>
                        <p className="text-[#949BA4] text-xl">On a probablement la réponse.</p>
                    </div>
                    <div className="space-y-2">
                        {FAQS.map((faq, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.3, delay: i * 0.1 }}
                            >
                                <FAQItem q={faq.q} a={faq.a} />
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* --- CTA FINAL --- */}
            <section className="py-40 bg-[#313338] relative overflow-hidden flex items-center justify-center">
                <div className="absolute inset-0 bg-[url('https://assets-global.website-files.com/6257adef93867e56f84d31dd/6257adef93867e44ba4d31fb_bg-hero-home.svg')] bg-cover opacity-10" />

                <div className="relative z-10 text-center max-w-4xl px-6">
                    <h2 className="text-5xl md:text-8xl font-black text-white mb-10 tracking-tight leading-tight">
                        PRÊT À <br /> <span className="text-[#23A559]">DÉCOLLER ?</span>
                    </h2>
                    <Link to="/register">
                        <Button className="bg-[#5865F2] hover:bg-[#4752C4] text-white text-2xl font-bold py-8 px-16 rounded-full shadow-[0_10px_40px_rgba(88,101,242,0.4)] hover:shadow-[0_10px_60px_rgba(88,101,242,0.6)] hover:scale-105 transition-all">
                            Rejoindre l'Aventure
                        </Button>
                    </Link>
                </div>
            </section>

        </div>
    );
}
