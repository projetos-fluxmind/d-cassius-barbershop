"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { MapPin, Phone, MessageCircle, Instagram, Clock } from "lucide-react";

export default function Contact() {
    const [isOpen, setIsOpen] = useState(false);

    useEffect(() => {
        const checkOpenStatus = () => {
            const now = new Date();
            const day = now.getDay(); // 0 = Sun, 1 = Mon, ..., 6 = Sat
            const hour = now.getHours();

            if (day >= 1 && day <= 5) { // Mon-Fri
                setIsOpen(hour >= 8 && hour < 20);
            } else if (day === 6) { // Sat
                setIsOpen(hour >= 8 && hour < 18);
            } else { // Sun
                setIsOpen(false);
            }
        };

        checkOpenStatus();
        const interval = setInterval(checkOpenStatus, 60000); // Check every minute
        return () => clearInterval(interval);
    }, []);

    const businessHours = [
        { day: "Segunda a Sexta", hours: "08:00 — 20:00", status: "Aberto", color: "text-green-500" },
        { day: "Sábado", hours: "08:00 — 18:00", status: "Aberto", color: "text-yellow-500" },
        { day: "Domingo", hours: "Fechado", status: "Fechado", color: "text-red-500" },
    ];

    return (
        <section id="contato" className="py-24 bg-surface relative">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                    {/* Contact Details */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="text-gold font-sans tracking-[0.2em] uppercase text-sm mb-4">Venha nos visitar</h2>
                        <h3 className="text-4xl md:text-5xl font-serif font-bold text-white mb-8">LOCALIZAÇÃO E <span className="text-gold">CONTATO</span></h3>

                        <div className="space-y-12">
                            {/* Address */}
                            <div className="flex items-start gap-6">
                                <div className="bg-black p-4 rounded-xl text-gold border border-gold/10">
                                    <MapPin size={24} />
                                </div>
                                <div>
                                    <h4 className="text-white font-bold mb-2">Endereço</h4>
                                    <p className="text-gray-400">Av. Severino Viêira - Jardim Petrolar,<br />Alagoinhas - BA, 48005-164</p>
                                </div>
                            </div>

                            {/* Direct Contact */}
                            <div className="flex items-start gap-6">
                                <div className="bg-black p-4 rounded-xl text-gold border border-gold/10">
                                    <Phone size={24} />
                                </div>
                                <div>
                                    <h4 className="text-white font-bold mb-2">Fale Conosco</h4>
                                    <p className="text-gray-400 mb-4">+55 75 8188-5040</p>
                                    <div className="flex gap-4">
                                        <a
                                            href="https://wa.me/557581885040?text=Olá!%20Vim%20pelo%20site%20da%20D.%20Cassius%20e%20gostaria%20de%20mais%20informações."
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="flex items-center gap-2 bg-green-600/10 hover:bg-green-600 text-green-500 hover:text-white px-4 py-2 rounded-lg text-sm font-bold transition-all border border-green-600/20"
                                        >
                                            <MessageCircle size={16} /> WhatsApp
                                        </a>
                                        <a
                                            href="https://www.instagram.com/barbershopd.cassius"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="flex items-center gap-2 bg-purple-600/10 hover:bg-purple-600 text-purple-500 hover:text-white px-4 py-2 rounded-lg text-sm font-bold transition-all border border-purple-600/20"
                                        >
                                            <Instagram size={16} /> Instagram
                                        </a>
                                    </div>
                                </div>
                            </div>

                            {/* Hours */}
                            <div className="flex items-start gap-6">
                                <div className="bg-black p-4 rounded-xl text-gold border border-gold/10">
                                    <Clock size={24} />
                                </div>
                                <div className="flex-grow">
                                    <div className="flex justify-between items-center mb-4">
                                        <h4 className="text-white font-bold">Horário de Funcionamento</h4>
                                        <span className={`flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full border ${isOpen ? "bg-green-500/10 text-green-500 border-green-500/20" : "bg-red-500/10 text-red-500 border-red-500/20"
                                            }`}>
                                            <span className={`w-2 h-2 rounded-full ${isOpen ? "bg-green-500 animate-pulse" : "bg-red-500"}`}></span>
                                            {isOpen ? "Aberto Agora" : "Fechado Agora"}
                                        </span>
                                    </div>
                                    <div className="bg-black/40 rounded-2xl overflow-hidden border border-white/5">
                                        {businessHours.map((row, i) => (
                                            <div key={i} className={`flex justify-between px-6 py-4 ${i !== businessHours.length - 1 ? "border-b border-white/5" : ""}`}>
                                                <span className="text-gray-400 text-sm">{row.day}</span>
                                                <div className="text-right">
                                                    <span className="block text-white text-sm font-bold">{row.hours}</span>
                                                    <span className={`text-[10px] font-bold uppercase tracking-tighter ${row.color}`}>{row.status}</span>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    {/* Map Embed */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="rounded-3xl overflow-hidden border border-gold/20 h-[400px] lg:h-full min-h-[500px] grayscale hover:grayscale-0 transition-all duration-700"
                    >
                        <iframe
                            src="https://www.google.com/maps/embed?pb=!4v1771351943225!6m8!1m7!1skFdRPmnJW6tEstN6rsQJag!2m2!1d-12.14611611066743!2d-38.41558583468577!3f183.51228844511704!4f11.062254134562437!5f0.7820865974627469"
                            width="100%"
                            height="100%"
                            style={{ border: 0 }}
                            allowFullScreen={true}
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                        ></iframe>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
