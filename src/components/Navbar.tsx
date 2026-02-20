"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, Scissors } from "lucide-react";

export default function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const navLinks = [
        { name: "Início", href: "#hero" },
        { name: "Serviços", href: "#servicos" },
        { name: "Agendar", href: "#agendar" },
        { name: "Planos", href: "#planos" },
        { name: "Loja", href: "#loja" },
        { name: "Contato", href: "#contato" },
    ];

    return (
        <nav
            className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${isScrolled ? "bg-black/90 backdrop-blur-md border-b border-gold/20 py-4" : "bg-transparent py-6"
                }`}
        >
            <div className="container mx-auto px-6 flex justify-between items-center">
                <Link href="/" className="flex items-center space-x-2 group">
                    <Scissors className="w-8 h-8 text-gold group-hover:rotate-12 transition-transform duration-300" />
                    <span className="text-2xl font-serif font-bold tracking-wider text-white">
                        D. CASSIUS <span className="text-gold">BARBERSHOP</span>
                    </span>
                </Link>

                {/* Desktop Menu */}
                <div className="hidden md:flex items-center space-x-8">
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            href={link.href}
                            className="text-white hover:text-gold transition-colors font-medium text-sm tracking-widest uppercase"
                        >
                            {link.name}
                        </Link>
                    ))}
                    <Link
                        href="#agendar"
                        className="bg-gold hover:bg-gold-light text-black px-6 py-2 rounded-full font-bold transition-all transform hover:scale-105"
                    >
                        AGENDAR
                    </Link>
                </div>

                {/* Mobile Menu Toggle */}
                <button
                    className="md:hidden text-white hover:text-gold transition-colors"
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                >
                    {isMobileMenuOpen ? <X size={32} /> : <Menu size={32} />}
                </button>
            </div>

            {/* Mobile Menu */}
            {isMobileMenuOpen && (
                <div className="md:hidden absolute top-full left-0 w-full bg-black border-t border-gold/10 px-6 py-8 flex flex-col space-y-6 animate-fade-in">
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            href={link.href}
                            className="text-white text-xl font-serif hover:text-gold transition-colors"
                            onClick={() => setIsMobileMenuOpen(false)}
                        >
                            {link.name}
                        </Link>
                    ))}
                    <Link
                        href="#agendar"
                        className="bg-gold text-black text-center py-3 rounded-lg font-bold"
                        onClick={() => setIsMobileMenuOpen(false)}
                    >
                        AGENDAR AGORA
                    </Link>
                </div>
            )}
        </nav>
    );
}
