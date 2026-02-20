"use client";

import { motion } from "framer-motion";
import { Award, Clock, Heart, Sparkles } from "lucide-react";

export default function About() {
    return (
        <section id="sobre" className="py-24 bg-black overflow-hidden">
            <div className="container mx-auto px-6">
                <div className="flex flex-col lg:flex-row items-center gap-16">
                    {/* Image Side */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="w-full lg:w-1/2 relative"
                    >
                        <div className="absolute -top-10 -left-10 w-40 h-40 bg-gold/10 blur-[80px] rounded-full"></div>
                        <div className="relative z-10 border border-gold/20 p-4 rounded-3xl">
                            <img
                                src="https://images.unsplash.com/photo-1585747860715-2ba37e788b70?q=80&w=2074&auto=format&fit=crop"
                                alt="Barbeiro D. Cassius trabalhando"
                                className="rounded-2xl grayscale hover:grayscale-0 transition-all duration-1000 shadow-2xl"
                            />
                        </div>
                        {/* Experience Badge */}
                        <motion.div
                            initial={{ scale: 0 }}
                            whileInView={{ scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.5, type: "spring" }}
                            className="absolute -bottom-8 -right-8 bg-gold text-black p-8 rounded-full shadow-[0_0_40px_rgba(201,168,76,0.4)] z-20"
                        >
                            <div className="text-center">
                                <span className="block text-4xl font-bold leading-none">05</span>
                                <span className="text-[10px] font-bold uppercase tracking-widest">Anos de <br />Excelência</span>
                            </div>
                        </motion.div>
                    </motion.div>

                    {/* Text Side */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="w-full lg:w-1/2"
                    >
                        <h2 className="text-gold font-sans tracking-[0.2em] uppercase text-sm mb-4">Desde 2019</h2>
                        <h3 className="text-4xl md:text-5xl font-serif font-bold text-white mb-8">CONHEÇA O <span className="text-gold">D. CASSIUS</span></h3>

                        <p className="text-gray-400 mb-8 leading-relaxed text-lg">
                            Em Alagoinhas, a D. Cassius Barbershop nasceu com a missão de resgatar o ritual clássico da barbearia, elevando-o a um novo patamar de luxo e sofisticação.
                        </p>
                        <p className="text-gray-400 mb-12 leading-relaxed">
                            Não somos apenas uma barbearia; somos um refúgio de masculinidade premium onde cada cliente é tratado com exclusividade. Nossa história é pautada na busca incessante pela perfeição técnica e no atendimento que prioriza o conforto e o bem-estar de quem nos visita.
                        </p>

                        <div className="grid grid-cols-2 gap-8">
                            <div className="flex gap-4">
                                <div className="text-gold mt-1"><Award size={24} /></div>
                                <div>
                                    <h4 className="text-white font-bold mb-2">Excelência</h4>
                                    <p className="text-gray-500 text-sm">Padrão internacional em cada corte.</p>
                                </div>
                            </div>
                            <div className="flex gap-4">
                                <div className="text-gold mt-1"><Clock size={24} /></div>
                                <div>
                                    <h4 className="text-white font-bold mb-2">Pontualidade</h4>
                                    <p className="text-gray-500 text-sm">Respeito total ao seu tempo.</p>
                                </div>
                            </div>
                            <div className="flex gap-4">
                                <div className="text-gold mt-1"><Heart size={24} /></div>
                                <div>
                                    <h4 className="text-white font-bold mb-2">Tradição</h4>
                                    <p className="text-gray-500 text-sm">O rito clássico da toalha quente.</p>
                                </div>
                            </div>
                            <div className="flex gap-4">
                                <div className="text-gold mt-1"><Sparkles size={24} /></div>
                                <div>
                                    <h4 className="text-white font-bold mb-2">Inovação</h4>
                                    <p className="text-gray-500 text-sm">Técnicas modernas e produtos premium.</p>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
