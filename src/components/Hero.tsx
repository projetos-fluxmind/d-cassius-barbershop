"use client";

import { motion } from "framer-motion";
import { ChevronDown, MapPin, Star, Calendar } from "lucide-react";

export default function Hero() {
    return (
        <section id="hero" className="relative h-screen flex items-center justify-center overflow-hidden bg-black">
            {/* Background Image/Video with Overlay */}
            <div className="absolute inset-0 z-0">
                <div
                    className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-60 transform scale-105"
                    style={{ backgroundImage: "url('https://images.unsplash.com/photo-1503951914875-452162b0f3f1?q=80&w=2070&auto=format&fit=crop')" }}
                ></div>
                <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/40 to-black"></div>
            </div>

            {/* Content */}
            <div className="container mx-auto px-6 relative z-10 text-center pt-24">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="max-w-4xl mx-auto"
                >
                    <motion.h2
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.2, duration: 1 }}
                        className="text-gold font-sans tracking-[0.3em] uppercase text-sm mb-6"
                    >
                        A experiência premium que todo homem merece
                    </motion.h2>

                    <motion.h1
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.4, duration: 0.8 }}
                        className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold text-white mb-8 leading-tight"
                    >
                        ONDE <span className="gold-text-gradient">ESTILO</span>, TRADIÇÃO E EXCELÊNCIA SE ENCONTRAM.
                    </motion.h1>

                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.8, duration: 0.5 }}
                        className="flex flex-col md:flex-row items-center justify-center gap-6 mb-16"
                    >
                        <a
                            href="#agendar"
                            className="bg-gold hover:bg-gold-light text-black px-10 py-4 rounded-full font-bold text-lg transition-all shadow-[0_0_20px_rgba(201,168,76,0.3)] hover:shadow-[0_0_30px_rgba(201,168,76,0.5)] transform hover:-translate-y-1"
                        >
                            AGENDAR AGORA
                        </a>
                        <a
                            href="#planos"
                            className="border-2 border-white/20 hover:border-gold text-white px-10 py-4 rounded-full font-bold text-lg transition-all hover:bg-gold/10 backdrop-blur-sm transform hover:-translate-y-1"
                        >
                            CONHECER PLANOS
                        </a>
                    </motion.div>
                </motion.div>

                {/* Floating Info */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.2, duration: 0.8 }}
                    className="absolute bottom-12 left-0 w-full px-6 flex flex-wrap justify-center gap-8 md:gap-16 text-white/60 text-sm font-medium tracking-widest uppercase"
                >
                    <div className="flex items-center space-x-2">
                        <MapPin size={18} className="text-gold" />
                        <span>Alagoinhas - BA</span>
                    </div>
                    <div className="flex items-center space-x-2">
                        <Star size={18} className="text-gold" />
                        <span>+500 clientes satisfeitos</span>
                    </div>
                    <div className="flex items-center space-x-2">
                        <Calendar size={18} className="text-gold" />
                        <span>Desde 2019</span>
                    </div>
                </motion.div>

                {/* Scroll Indicator */}
                <motion.div
                    animate={{ y: [0, 10, 0] }}
                    transition={{ repeat: Infinity, duration: 2 }}
                    className="absolute bottom-6 left-1/2 -translate-x-1/2 text-gold/50 cursor-pointer hidden md:block"
                    onClick={() => document.getElementById('servicos')?.scrollIntoView({ behavior: 'smooth' })}
                >
                    <ChevronDown size={32} />
                </motion.div>
            </div>
        </section>
    );
}
