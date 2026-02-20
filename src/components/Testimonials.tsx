"use client";

import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const testimonials = [
    {
        name: "Ricardo Souza",
        role: "Cliente Diamond",
        text: "O atendimento na D. Cassius é de outro nível. O ambiente é sofisticado e o serviço impecável. Me sinto em casa todas as vezes.",
        rating: 5,
        image: "https://i.pravatar.cc/150?u=ricardo"
    },
    {
        name: "Felipe Mendes",
        role: "Empreendedor",
        text: "Melhor barbearia de Alagoinhas. A precisão no corte e o cuidado com a barba são diferenciais que não encontro em outro lugar.",
        rating: 5,
        image: "https://i.pravatar.cc/150?u=felipe"
    },
    {
        name: "André Oliveira",
        role: "Membro Prata",
        text: "O plano de assinatura vale muito a pena. Faço meu corte toda semana sem me preocupar com pagamento na hora. Praticidade total!",
        rating: 5,
        image: "https://i.pravatar.cc/150?u=andre"
    }
];

export default function Testimonials() {
    return (
        <section id="depoimentos" className="py-24 bg-surface relative overflow-hidden">
            <div className="container mx-auto px-6">
                <div className="text-center mb-16">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-gold font-sans tracking-[0.2em] uppercase text-sm mb-4"
                    >
                        Voz de quem confia
                    </motion.h2>
                    <motion.h3
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-4xl md:text-5xl font-serif font-bold mb-4"
                    >
                        O QUE NOSSOS <span className="text-gold">CLIENTES DIZEM</span>
                    </motion.h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {testimonials.map((t, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="bg-black p-10 rounded-3xl border border-white/5 relative group hover:border-gold/30 transition-all"
                        >
                            <Quote className="absolute top-6 right-8 text-gold/10 group-hover:text-gold/20 transition-colors" size={60} />

                            <div className="flex gap-1 mb-6">
                                {[...Array(t.rating)].map((_, i) => (
                                    <Star key={i} size={16} fill="#C9A84C" className="text-gold" />
                                ))}
                            </div>

                            <p className="text-gray-300 italic mb-8 leading-relaxed relative z-10">
                                "{t.text}"
                            </p>

                            <div className="flex items-center gap-4">
                                <img src={t.image} alt={t.name} className="w-14 h-14 rounded-full border-2 border-gold/20 grayscale group-hover:grayscale-0 transition-all" />
                                <div>
                                    <h4 className="text-white font-bold">{t.name}</h4>
                                    <span className="text-gold text-xs uppercase tracking-widest">{t.role}</span>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Stats Counter Section */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-24 border-t border-white/5 pt-16">
                    <div className="text-center">
                        <span className="block text-4xl md:text-5xl font-serif font-bold text-gold mb-2">+2k</span>
                        <span className="text-gray-500 text-xs uppercase tracking-[0.2em]">Cortes Realizados</span>
                    </div>
                    <div className="text-center">
                        <span className="block text-4xl md:text-5xl font-serif font-bold text-gold mb-2">4.9</span>
                        <span className="text-gray-500 text-xs uppercase tracking-[0.2em]">Avaliação Google</span>
                    </div>
                    <div className="text-center">
                        <span className="block text-4xl md:text-5xl font-serif font-bold text-gold mb-2">+500</span>
                        <span className="text-gray-500 text-xs uppercase tracking-[0.2em]">Clientes Ativos</span>
                    </div>
                    <div className="text-center">
                        <span className="block text-4xl md:text-5xl font-serif font-bold text-gold mb-2">100%</span>
                        <span className="text-gray-500 text-xs uppercase tracking-[0.2em]">Satisfação</span>
                    </div>
                </div>
            </div>
        </section>
    );
}
