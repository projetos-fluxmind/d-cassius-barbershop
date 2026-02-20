"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ShoppingCart, Heart, Grid, Droplets, User, Users, Star, Flower, Gem, Search } from "lucide-react";

interface Product {
    id: number;
    brand: string;
    name: string;
    price: string;
    category: string;
    badge?: string;
    image?: string;
}

const products: Product[] = [
    // IMPORTADOS MASCULINOS
    { id: 1, brand: "NAUTICA", name: "Voyage", price: "R$ 155,00", category: "mask" },
    { id: 2, brand: "JACQUES BOGART", name: "Silver Scent", price: "R$ 199,99", category: "mask" },
    { id: 3, brand: "MAISON ALHAMBRA", name: "Perseus Exclusif", price: "R$ 270,00", category: "mask" },
    { id: 4, brand: "LATTAFA", name: "Asad Zanzibar", price: "R$ 330,00", category: "mask" },
    { id: 5, brand: "PACO RABANNE", name: "One Million EDT 100ml", price: "R$ 430,00", category: "mask" },
    { id: 6, brand: "PACO RABANNE", name: "Invictus EDT 100ml", price: "R$ 450,00", category: "mask" },
    { id: 7, brand: "CAROLINA HERRERA", name: "212 Sexy Men", price: "R$ 469,99", category: "mask" },
    { id: 8, brand: "VERSACE", name: "Dylan Blue 100ml", price: "R$ 469,90", category: "mask" },
    { id: 9, brand: "JEAN PAUL GAULTIER", name: "Le Male Le Parfum 75ml", price: "R$ 470,00", category: "mask" },
    { id: 10, brand: "EMPORIO ARMANI", name: "Stronger With You Tobacco", price: "R$ 1.194,99", category: "rare", badge: "ULTRA RARO" },

    // ÁRABES
    { id: 11, brand: "AL WATANIAH", name: "Special Oud", price: "R$ 250,00", category: "arab" },
    { id: 12, brand: "LATAFFA", name: "Khamrah", price: "R$ 330,00", category: "arab" },
    { id: 13, brand: "LATAFFA", name: "Asad 100ml", price: "R$ 350,00", category: "arab" },
    { id: 14, brand: "AL HARAMAIN", name: "Amber Oud Gold Edition", price: "R$ 480,00", category: "arab" },

    // FEMININOS
    { id: 15, brand: "LANCÔME", name: "La Vie Est Belle", price: "R$ 365,00", category: "fem" },
    { id: 16, brand: "JEAN PAUL GAULTIER", name: "Divine", price: "R$ 394,99", category: "fem" },
    { id: 17, brand: "LATTAFA", name: "Yara Moi", price: "R$ 350,00", category: "fem" },
    { id: 18, brand: "CHLOÉ", name: "Signature 75ml", price: "R$ 630,00", category: "fem" },

    // CUIDADOS
    { id: 19, brand: "D. CASSIUS", name: "Pomada Modeladora Efeito Matte", price: "R$ 45,00", category: "care" },
    { id: 20, brand: "D. CASSIUS", name: "Óleo para Barba Premium", price: "R$ 38,00", category: "care" },

    // LUCI LUCI
    { id: 21, brand: "LUCI LUCI", name: "Perfumes Inspirados Masculinos", price: "R$ 110,00", category: "luci" },
    { id: 22, brand: "LUCI LUCI", name: "Perfumes Inspirados Femininos", price: "R$ 110,00", category: "luci" },

    // RAROS
    { id: 23, brand: "VAN CLEEF & ARPELS", name: "Pour Homme", price: "R$ 865,00", category: "rare", badge: "RARO E DESCONTINUADO" },
];

const categories = [
    { id: "all", name: "Todos", icon: <Grid size={18} /> },
    { id: "care", name: "Cuidados", icon: <Droplets size={18} /> },
    { id: "mask", name: "Masculinos", icon: <User size={18} /> },
    { id: "fem", name: "Femininos", icon: <Users size={18} /> },
    { id: "arab", name: "Árabes", icon: <Star size={18} /> },
    { id: "luci", name: "Luci Luci", icon: <Flower size={18} /> },
    { id: "rare", name: "Raros", icon: <Gem size={18} /> },
];

export default function Store() {
    const [activeTab, setActiveTab] = useState("all");
    const [searchQuery, setSearchQuery] = useState("");

    const filteredProducts = products.filter((product) => {
        const matchesTab = activeTab === "all" || product.category === activeTab;
        const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            product.brand.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesTab && matchesSearch;
    });

    return (
        <section id="loja" className="py-24 bg-black relative">
            <div className="container mx-auto px-6">
                <div className="flex flex-col md:flex-row justify-between items-end gap-8 mb-12">
                    <div>
                        <motion.h2
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="text-gold font-sans tracking-[0.2em] uppercase text-sm mb-4"
                        >
                            Exclusividade em Frascos
                        </motion.h2>
                        <motion.h3
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1 }}
                            className="text-4xl md:text-5xl font-serif font-bold"
                        >
                            LOJA <span className="text-gold">D. CASSIUS</span>
                        </motion.h3>
                    </div>

                    <div className="w-full md:w-auto relative">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={20} />
                        <input
                            type="text"
                            placeholder="Buscar perfume ou marca..."
                            className="bg-surface border border-white/10 rounded-full py-3 pl-12 pr-6 text-white w-full md:w-80 focus:outline-none focus:border-gold transition-colors"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                    </div>
                </div>

                {/* Categories Tabs */}
                <div className="flex flex-wrap gap-4 mb-12 overflow-x-auto pb-4 scrollbar-hide">
                    {categories.map((cat) => (
                        <button
                            key={cat.id}
                            onClick={() => setActiveTab(cat.id)}
                            className={`flex items-center gap-2 px-6 py-3 rounded-full border transition-all whitespace-nowrap ${activeTab === cat.id
                                    ? "bg-gold border-gold text-black font-bold shadow-lg"
                                    : "bg-surface border-white/10 text-gray-400 hover:border-gold/50"
                                }`}
                        >
                            {cat.icon}
                            {cat.name}
                        </button>
                    ))}
                </div>

                {/* Product Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                    <AnimatePresence mode="popLayout">
                        {filteredProducts.map((product) => (
                            <motion.div
                                layout
                                key={product.id}
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                transition={{ duration: 0.3 }}
                                className="bg-surface border border-white/5 rounded-2xl overflow-hidden group hover:border-gold/30 transition-all flex flex-col"
                            >
                                {/* Product Image Placeholder */}
                                <div className="aspect-[4/5] relative bg-gradient-to-br from-black to-zinc-900 flex items-center justify-center overflow-hidden">
                                    <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors z-10"></div>
                                    <motion.div
                                        whileHover={{ scale: 1.1 }}
                                        transition={{ duration: 0.5 }}
                                        className="text-center p-8 z-0 opacity-40 group-hover:opacity-60 transition-opacity"
                                    >
                                        <Star className="w-16 h-16 text-gold mx-auto mb-4 opacity-20" />
                                        <span className="text-white font-serif text-lg tracking-widest uppercase">{product.brand}</span>
                                    </motion.div>

                                    {product.badge && (
                                        <div className="absolute top-4 right-4 z-20">
                                            <span className={`text-[9px] font-bold py-1 px-3 rounded-full uppercase tracking-tighter ${product.badge.includes('RARO') ? 'bg-red-600 text-white' : 'bg-gold text-black'
                                                }`}>
                                                {product.badge}
                                            </span>
                                        </div>
                                    )}

                                    {/* Hover Actions */}
                                    <div className="absolute top-4 left-4 z-20 opacity-0 group-hover:opacity-100 transition-opacity">
                                        <button className="p-2 bg-black/60 backdrop-blur-md rounded-full text-white hover:text-red-500 transition-colors">
                                            <Heart size={18} />
                                        </button>
                                    </div>
                                </div>

                                <div className="p-6 flex flex-col flex-grow">
                                    <span className="text-[10px] text-gold font-bold uppercase tracking-widest mb-1">{product.brand}</span>
                                    <h4 className="text-white font-bold text-lg mb-4 line-clamp-2 h-14">{product.name}</h4>

                                    <div className="mt-auto pt-4 border-t border-white/5 flex items-center justify-between">
                                        <span className="text-gold text-2xl font-bold">{product.price}</span>
                                        <button className="bg-white/5 hover:bg-gold p-3 rounded-xl transition-all text-white hover:text-black group/btn shadow-lg">
                                            <ShoppingCart size={20} className="group-hover/btn:scale-110 transition-transform" />
                                        </button>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </div>

                {filteredProducts.length === 0 && (
                    <div className="text-center py-20 text-gray-500">
                        <p className="text-xl">Nenhum produto encontrado nesta categoria.</p>
                    </div>
                )}
            </div>
        </section>
    );
}
