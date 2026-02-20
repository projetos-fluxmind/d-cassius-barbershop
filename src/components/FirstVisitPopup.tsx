"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Scissors, Mail, ChevronRight } from "lucide-react";

export default function FirstVisitPopup() {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const hasVisited = localStorage.getItem("dcassius_visited");
        if (!hasVisited) {
            const timer = setTimeout(() => {
                setIsVisible(true);
            }, 3000);
            return () => clearTimeout(timer);
        }
    }, []);

    const handleClose = () => {
        localStorage.setItem("dcassius_visited", "true");
        setIsVisible(false);
    };

    return (
        <AnimatePresence>
            {isVisible && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="absolute inset-0 bg-black/80 backdrop-blur-md"
                        onClick={handleClose}
                    ></motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.9, y: 20 }}
                        className="relative bg-surface border border-gold/30 w-full max-w-lg rounded-3xl overflow-hidden shadow-[0_0_50px_rgba(201,168,76,0.2)]"
                    >
                        <button
                            onClick={handleClose}
                            className="absolute top-6 right-6 text-gray-500 hover:text-gold transition-colors z-20"
                        >
                            <X size={24} />
                        </button>

                        <div className="relative p-10 flex flex-col items-center text-center">
                            <div className="bg-gold/10 p-4 rounded-2xl text-gold mb-6 border border-gold/20">
                                <Scissors size={40} />
                            </div>

                            <h2 className="text-3xl font-serif font-bold text-white mb-4">
                                BEM-VINDO À <span className="text-gold">D. CASSIUS!</span> 🎉
                            </h2>

                            <p className="text-gray-400 mb-8 leading-relaxed">
                                Agende seu primeiro corte e ganhe <span className="text-gold font-bold">10% de desconto</span> em qualquer produto da nossa loja!
                            </p>

                            <div className="w-full space-y-4 mb-6">
                                <div className="relative">
                                    <Mail size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
                                    <input
                                        type="email"
                                        placeholder="Seu melhor e-mail"
                                        className="w-full bg-black/40 border border-white/10 rounded-xl py-4 pl-12 pr-6 text-white focus:outline-none focus:border-gold transition-colors"
                                    />
                                </div>
                                <button
                                    onClick={handleClose}
                                    className="w-full bg-gold hover:bg-gold-light text-black font-bold py-4 rounded-xl shadow-lg transition-all flex items-center justify-center gap-2 group"
                                >
                                    QUERO MEU DESCONTO <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" />
                                </button>
                            </div>

                            <button
                                onClick={handleClose}
                                className="text-gray-500 text-sm hover:text-white transition-colors underline underline-offset-4"
                            >
                                Não, obrigado
                            </button>

                            {/* Decorative border bottom */}
                            <div className="absolute bottom-0 left-0 w-full h-1 gold-gradient"></div>
                        </div>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
}
