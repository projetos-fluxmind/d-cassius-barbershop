"use client";

import { motion } from "framer-motion";
import { ShieldCheck, Gift, Handshake, MessageCircle, Star } from "lucide-react";

export default function Benefits() {
    return (
        <section id="fidelidade" className="py-24 bg-surface relative overflow-hidden">
            <div className="container mx-auto px-6">
                <div className="text-center mb-16">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-gold font-sans tracking-[0.2em] uppercase text-sm mb-4"
                    >
                        Vantagens de ser VIP
                    </motion.h2>
                    <motion.h3
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-4xl md:text-5xl font-serif font-bold mb-4"
                    >
                        CLUBE DE <span className="text-gold">BENEFÍCIOS</span>
                    </motion.h3>
                    <motion.p className="text-gray-400 max-w-2xl mx-auto">
                        Ser cliente D. Cassius tem suas recompensas. Aproveite parcerias e promoções exclusivas.
                    </motion.p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                    {/* Partner Card 1 */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="bg-black border border-gold/10 p-8 rounded-2xl group hover:border-gold/40 transition-all flex flex-col md:flex-row gap-6 items-center md:items-start"
                    >
                        <div className="bg-gold/10 p-4 rounded-xl text-gold group-hover:bg-gold group-hover:text-black transition-all">
                            <ShieldCheck size={32} />
                        </div>
                        <div>
                            <h4 className="text-xl font-bold text-white mb-2">Nex Rumo — Rastreamentos</h4>
                            <p className="text-gray-400 text-sm mb-6">
                                Descontos exclusivos em rastreamento veicular para membros do Clube D. Cassius. Proteja seu patrimônio com condições especiais.
                            </p>
                            <button className="text-gold font-bold text-xs uppercase tracking-widest hover:text-white transition-colors">
                                SAIBA MAIS
                            </button>
                        </div>
                    </motion.div>

                    {/* Promo Card */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="bg-black border border-gold rounded-2xl p-8 shadow-[0_0_30px_rgba(201,168,76,0.1)] relative overflow-hidden flex flex-col md:flex-row gap-6 items-center md:items-start group"
                    >
                        <div className="absolute top-4 right-4 bg-gold text-black text-[10px] font-bold px-3 py-1 rounded-full flex items-center gap-1">
                            <Star size={10} fill="black" /> DESTAQUE
                        </div>
                        <div className="bg-gold p-4 rounded-xl text-black">
                            <Gift size={32} />
                        </div>
                        <div>
                            <h4 className="text-xl font-bold text-white mb-2">Promoção do Clube</h4>
                            <p className="text-gray-400 text-sm mb-6">
                                Membros do clube e assinantes de planos ganham <span className="text-gold font-bold">10% de desconto</span> em toda a loja de produtos.
                            </p>
                            <button className="bg-gold text-black px-6 py-2 rounded-lg font-bold text-xs uppercase tracking-widest hover:bg-gold-light transition-all">
                                APROVEITAR
                            </button>
                        </div>
                    </motion.div>
                </div>

                {/* CTA Parceria */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mt-16 text-center bg-black/40 backdrop-blur-sm border border-white/5 p-10 rounded-2xl max-w-2xl mx-auto"
                >
                    <Handshake className="text-gold mx-auto mb-6" size={48} />
                    <h4 className="text-2xl font-serif font-bold mb-4">Seja um Parceiro</h4>
                    <p className="text-gray-400 mb-8">
                        Quer ser parceiro do Clube D. Cassius e oferecer benefícios para nossos clientes? Vamos fortalecer nossa rede local juntos!
                    </p>
                    <a
                        href="https://wa.me/557581885040?text=Olá!%20Tenho%20interesse%20em%20ser%20parceiro%20do%20Clube%20benefícios%20D.%20Cassius."
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-500 text-white px-8 py-4 rounded-full font-bold transition-all shadow-xl"
                    >
                        <MessageCircle size={20} />
                        QUERO SER PARCEIRO
                    </a>
                </motion.div>
            </div>
        </section>
    );
}
