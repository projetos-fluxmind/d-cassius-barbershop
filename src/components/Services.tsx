"use client";

import { motion } from "framer-motion";
import { Scissors, User, Sparkles, Paintbrush, Ruler, Hash } from "lucide-react";

const services = [
    {
        icon: <Scissors className="w-8 h-8" />,
        name: "Corte de Cabelo",
        description: "Corte personalizado com acabamento impecável, seguindo as últimas tendências e o seu estilo.",
        price: "R$ 45,00",
    },
    {
        icon: <User className="w-8 h-8" />,
        name: "Barba",
        description: "Modelagem e acabamento com navalha e toalha quente, proporcionando relaxamento e precisão.",
        price: "R$ 35,00",
    },
    {
        icon: <Sparkles className="w-8 h-8" />,
        name: "Selagem Capilar",
        description: "Tratamento profundo para fios alinhados, com brilho intenso, hidratação e redução de volume.",
        price: "R$ 80,00",
    },
    {
        icon: <Paintbrush className="w-8 h-8" />,
        name: "Pintura / Coloração",
        description: "Coloração profissional masculina para cobertura de fios brancos ou mudança de visual moderna.",
        price: "R$ 60,00",
    },
    {
        icon: <Hash className="w-8 h-8" />,
        name: "Pezinho",
        description: "Acabamento detalhado na nuca e contornos com máquina e navalha para um visual sempre limpo.",
        price: "R$ 15,00",
    },
    {
        icon: <Ruler className="w-8 h-8" />,
        name: "Sobrancelha",
        description: "Design e limpeza de sobrancelha masculina, mantendo a naturalidade e harmonia do rosto.",
        price: "R$ 20,00",
    },
];

export default function Services() {
    return (
        <section id="servicos" className="py-24 bg-surface relative overflow-hidden">
            {/* Decorative background element */}
            <div className="absolute top-0 right-0 w-1/3 h-1/3 bg-gold/5 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/2"></div>

            <div className="container mx-auto px-6 relative z-10">
                <div className="text-center mb-16">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="text-gold font-sans tracking-[0.2em] uppercase text-sm mb-4"
                    >
                        Excelência em cada detalhe
                    </motion.h2>
                    <motion.h3
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                        className="text-4xl md:text-5xl font-serif font-bold mb-4"
                    >
                        NOSSOS <span className="text-gold">SERVIÇOS</span>
                    </motion.h3>
                    <motion.p
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="text-gray-400 max-w-2xl mx-auto"
                    >
                        Cada detalhe pensado para realçar o seu melhor. Vivencie um ritual de cuidado e sofisticação único.
                    </motion.p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {services.map((service, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.95, y: 20 }}
                            whileInView={{ opacity: 1, scale: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            whileHover={{ y: -10, transition: { duration: 0.2 } }}
                            className="bg-black border border-gold/10 p-8 rounded-2xl group hover:border-gold/40 transition-all shadow-xl"
                        >
                            <div className="text-gold mb-6 group-hover:scale-110 transition-transform duration-300">
                                {service.icon}
                            </div>
                            <h4 className="text-2xl font-serif font-bold mb-4 text-white group-hover:text-gold transition-colors">
                                {service.name}
                            </h4>
                            <p className="text-gray-400 mb-6 leading-relaxed">
                                {service.description}
                            </p>
                            <div className="flex justify-between items-center pt-6 border-t border-white/5">
                                <span className="text-gold font-bold text-xl">{service.price}</span>
                                <a
                                    href="#agendar"
                                    className="text-sm font-bold tracking-widest uppercase text-white/40 group-hover:text-gold transition-colors"
                                >
                                    Agendar
                                </a>
                            </div>
                        </motion.div>
                    ))}
                </div>

                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.6 }}
                    className="text-center mt-12"
                >
                    <p className="text-gray-500 italic">
                        "Combine serviços e monte seu pacote ideal no agendamento!"
                    </p>
                </motion.div>
            </div>
        </section>
    );
}
