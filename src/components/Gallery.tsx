"use client";

import { motion } from "framer-motion";
import { Instagram, Fullscreen } from "lucide-react";

const photos = [
    { id: 1, category: "Cortes", url: "https://images.unsplash.com/photo-1593702295094-ada74bc4a149?q=80&w=2070&auto=format&fit=crop" },
    { id: 2, category: "Barbas", url: "https://images.unsplash.com/photo-1621605815841-28d9446e3a53?q=80&w=2070&auto=format&fit=crop" },
    { id: 3, category: "Selagem", url: "https://images.unsplash.com/photo-1589710751893-f9a6770ad71b?q=80&w=1974&auto=format&fit=crop" },
    { id: 4, category: "Cortes", url: "https://images.unsplash.com/photo-1599351431247-f13b283253d9?q=80&w=1994&auto=format&fit=crop" },
    { id: 5, category: "Cortes", url: "https://images.unsplash.com/photo-1605497788044-5a32c7078486?q=80&w=1974&auto=format&fit=crop" },
    { id: 6, category: "Barbas", url: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?q=80&w=2070&auto=format&fit=crop" },
];

export default function Gallery() {
    return (
        <section id="trabalho" className="py-24 bg-black">
            <div className="container mx-auto px-6">
                <div className="text-center mb-16">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-gold font-sans tracking-[0.2em] uppercase text-sm mb-4"
                    >
                        Nossa Arte
                    </motion.h2>
                    <motion.h3
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-4xl md:text-5xl font-serif font-bold mb-4"
                    >
                        NOSSO <span className="text-gold">TRABALHO</span>
                    </motion.h3>
                    <motion.p className="text-gray-400 max-w-2xl mx-auto">
                        Resultados que falam por si. Explore alguns dos nossos melhores cortes e modelagens.
                    </motion.p>
                </div>

                <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
                    {photos.map((photo, index) => (
                        <motion.div
                            key={photo.id}
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="relative group overflow-hidden rounded-2xl break-inside-avoid"
                        >
                            <img
                                src={photo.url}
                                alt={`${photo.category} D. Cassius`}
                                className="w-full grayscale group-hover:grayscale-0 transition-all duration-700 transform group-hover:scale-110"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-8">
                                <span className="text-gold text-xs font-bold uppercase tracking-widest mb-2">{photo.category}</span>
                                <div className="flex justify-between items-center">
                                    <h4 className="text-white font-serif text-xl font-bold">D. Cassius Style</h4>
                                    <button className="text-white/60 hover:text-gold transition-colors">
                                        <Fullscreen size={20} />
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    className="mt-16 text-center"
                >
                    <a
                        href="https://www.instagram.com/barbershopd.cassius"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-3 text-gold hover:text-white transition-colors group"
                    >
                        <Instagram size={24} className="group-hover:rotate-12 transition-transform" />
                        <div className="text-left">
                            <span className="block text-xs uppercase tracking-[0.2em] text-gray-500">Siga-nos no Instagram</span>
                            <span className="block text-lg font-bold">@barbershopd.cassius</span>
                        </div>
                    </a>
                </motion.div>
            </div>
        </section>
    );
}
