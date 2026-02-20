"use client";

import { motion } from "framer-motion";
import { Check, Star, Info, FileText } from "lucide-react";

const plans = [
    {
        name: "Plano Start",
        service: "Corte de Cabelo (SEG a QUA)",
        price: "R$ 64,90",
        period: "/mês",
        vagas: 14,
        features: [
            "Cortes de cabelo ilimitados",
            "Válido de segunda a quarta",
            "Prioridade no agendamento",
        ],
        highlight: false,
    },
    {
        name: "Plano Gold 1",
        service: "Cabelo ILIMITADO",
        price: "R$ 79,99",
        period: "/mês",
        vagas: 19,
        features: [
            "Cortes de cabelo ilimitados",
            "Todos os dias de funcionamento",
            "Prioridade no agendamento",
        ],
        highlight: false,
    },
    {
        name: "Plano Gold 2",
        service: "Barba ILIMITADA",
        price: "R$ 74,99",
        period: "/mês",
        vagas: 23,
        features: [
            "Barba ilimitada",
            "Todos os dias de funcionamento",
            "Prioridade no agendamento",
        ],
        highlight: false,
    },
    {
        name: "Plano Diamond",
        service: "Cabelo e Barba ILIMITADOS",
        price: "R$ 129,99",
        period: "/mês",
        vagas: 4,
        features: [
            "Corte + Barba ilimitados",
            "Todos os dias de funcionamento",
            "Prioridade máxima",
            "10% OFF em produtos",
        ],
        highlight: true,
        badge: "MAIS VENDIDO",
    },
    {
        name: "Plano Família",
        service: "Cabelo, Barba e Infantil",
        price: "R$ 189,99",
        period: "/mês",
        vagas: 9,
        features: [
            "Corte + Barba ilimitados",
            "Corte infantil incluído",
            "Ideal para pais e filhos",
            "Prioridade máxima",
        ],
        highlight: false,
    },
];

export default function Plans() {
    return (
        <section id="planos" className="py-24 bg-black relative">
            <div className="container mx-auto px-6">
                <div className="text-center mb-16">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-gold font-sans tracking-[0.2em] uppercase text-sm mb-4"
                    >
                        Clube de Assinatura
                    </motion.h2>
                    <motion.h3
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-4xl md:text-5xl font-serif font-bold mb-4"
                    >
                        PLANOS EXCLUSIVOS <span className="text-gold">D. CASSIUS</span>
                    </motion.h3>
                    <motion.p className="text-gray-400 max-w-2xl mx-auto">
                        Cuide do seu visual sem preocupação. Assine e economize com benefícios exclusivos.
                    </motion.p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
                    {plans.map((plan, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className={`relative bg-surface border ${plan.highlight ? "border-gold shadow-[0_0_30px_rgba(201,168,76,0.2)] scale-105 z-10" : "border-white/10"
                                } p-8 rounded-2xl flex flex-col h-full overflow-hidden group`}
                        >
                            {plan.badge && (
                                <div className="absolute top-4 right-[-35px] bg-gold text-black text-[10px] font-bold py-1 px-10 rotate-45 shadow-lg uppercase">
                                    {plan.badge}
                                </div>
                            )}

                            <h4 className="text-xl font-serif font-bold mb-2 text-white">{plan.name}</h4>
                            <p className="text-gold text-sm font-medium mb-6">{plan.service}</p>

                            <div className="mb-6">
                                <span className="text-4xl font-bold text-white">{plan.price}</span>
                                <span className="text-gray-400 text-sm ml-1">{plan.period}</span>
                            </div>

                            <div className="mb-6 flex flex-col gap-1">
                                <div className="flex justify-between items-center text-[10px] uppercase tracking-wider mb-1">
                                    <span className={`${plan.vagas < 5 ? "text-red-500 animate-pulse font-bold" : "text-gray-500"}`}>
                                        {plan.vagas < 5 ? "⚠️ ÚLTIMAS VAGAS" : "🟢 VAGAS DISPONÍVEIS"}
                                    </span>
                                    <span className="text-white">{plan.vagas} restantes</span>
                                </div>
                                <div className="w-full bg-white/5 h-1.5 rounded-full overflow-hidden">
                                    <motion.div
                                        initial={{ width: 0 }}
                                        whileInView={{ width: `${(plan.vagas / 30) * 100}%` }}
                                        transition={{ duration: 1, delay: 0.5 }}
                                        className={`h-full ${plan.vagas < 5 ? "bg-red-500" : "bg-gold"}`}
                                    ></motion.div>
                                </div>
                            </div>

                            <ul className="space-y-4 mb-8 flex-grow">
                                {plan.features.map((feature, i) => (
                                    <li key={i} className="flex items-start gap-3 text-sm text-gray-400">
                                        <Check size={16} className="text-gold mt-0.5 flex-shrink-0" />
                                        <span>{feature}</span>
                                    </li>
                                ))}
                            </ul>

                            <div className="space-y-4 mt-auto">
                                <button className={`w-full py-3 rounded-lg font-bold transition-all ${plan.highlight ? "bg-gold text-black hover:bg-gold-light" : "bg-white/5 text-white hover:bg-white/10 border border-white/10"
                                    }`}>
                                    ASSINAR AGORA
                                </button>

                                <div className="flex justify-center gap-4">
                                    <button className="flex items-center gap-1 text-[10px] text-gray-500 hover:text-gold transition-colors">
                                        <Info size={12} /> Vantagens
                                    </button>
                                    <button className="flex items-center gap-1 text-[10px] text-gray-500 hover:text-gold transition-colors">
                                        <FileText size={12} /> Termos
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                <div className="text-center mt-12 text-gray-500 text-sm italic">
                    💡 Assinantes têm prioridade no agendamento e descontos exclusivos na loja.
                </div>
            </div>
        </section>
    );
}
