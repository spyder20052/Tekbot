import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ArrowRight } from 'lucide-react';
import { Button } from './ui/Button';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'Académie', path: '/academy' },
        { name: 'Compétitions', path: '/competitions' },
        { name: 'Forum', path: '/forum' },
    ];

    return (
        <>
            <div className="fixed top-6 left-0 right-0 z-50 flex justify-center px-4 pointer-events-none">
                <nav
                    className={`pointer-events-auto transition-all duration-500 ease-out border border-white/5 ${scrolled || isOpen
                        ? 'bg-[#1E1F22]/90 backdrop-blur-xl shadow-2xl rounded-2xl w-full max-w-6xl px-6 py-3'
                        : 'bg-[#1E1F22]/80 backdrop-blur-lg shadow-lg rounded-full w-full max-w-5xl px-8 py-4'
                        }`}
                >
                    <div className="flex items-center justify-between">
                        {/* Logo */}
                        <Link to="/" className="flex items-center space-x-3 group">
                            <div className="relative w-10 h-10 rounded-full overflow-hidden bg-[#5865F2] flex items-center justify-center group-hover:bg-[#4752C4] transition-colors">
                                <span className="font-grotesk font-bold text-xl text-white">T</span>
                            </div>
                            <span className="font-grotesk font-bold text-lg tracking-tight text-white group-hover:text-[#5865F2] transition-colors">
                                Tekbot<span className="text-[#949BA4]">Academy</span>
                            </span>
                        </Link>

                        {/* Desktop Nav */}
                        <div className="hidden md:flex items-center space-x-1">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.name}
                                    to={link.path}
                                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${location.pathname === link.path
                                        ? 'bg-white/10 text-white'
                                        : 'text-slate-400 hover:text-white hover:bg-white/5'
                                        }`}
                                >
                                    {link.name}
                                </Link>
                            ))}
                        </div>

                        <div className="hidden md:flex items-center space-x-3">
                            <Link to="/login" className="text-sm font-medium text-slate-300 hover:text-white transition-colors">
                                Connexion
                            </Link>
                            <Link to="/register">
                                <Button variant="primary" size="sm" className="rounded-lg shadow-sm">
                                    Rejoindre <ArrowRight className="ml-2 w-4 h-4" />
                                </Button>
                            </Link>
                        </div>

                        {/* Mobile Menu Button */}
                        <div className="md:hidden">
                            <button
                                onClick={() => setIsOpen(!isOpen)}
                                className="text-slate-300 hover:text-white p-2 rounded-lg hover:bg-white/5 transition-colors"
                            >
                                {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                            </button>
                        </div>
                    </div>
                </nav>
            </div>

            {/* Mobile Nav Overlay */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -20, scale: 0.95 }}
                        className="fixed top-24 left-4 right-4 z-40 md:hidden"
                    >
                        <div className="bg-tekbot-slate/90 backdrop-blur-xl border border-white/10 rounded-2xl p-4 shadow-2xl space-y-2">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.name}
                                    to={link.path}
                                    onClick={() => setIsOpen(false)}
                                    className="block px-4 py-3 rounded-xl text-base font-medium text-slate-300 hover:bg-white/5 hover:text-white transition-all"
                                >
                                    {link.name}
                                </Link>
                            ))}
                            <div className="h-px bg-white/10 my-2" />
                            <Link to="/login" onClick={() => setIsOpen(false)} className="block px-4 py-3 text-center text-slate-300">
                                Connexion
                            </Link>
                            <Link to="/register" onClick={() => setIsOpen(false)}>
                                <Button variant="primary" className="w-full justify-center">
                                    Rejoindre
                                </Button>
                            </Link>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
