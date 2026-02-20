import Link from "next/link";
import { Scissors, Instagram, Facebook, MapPin, Phone, Mail } from "lucide-react";

export default function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-black border-t border-gold/20 pt-16 pb-8">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
                    {/* Brand Info */}
                    <div className="space-y-6">
                        <Link href="/" className="flex items-center space-x-2">
                            <Scissors className="w-8 h-8 text-gold" />
                            <span className="text-2xl font-serif font-bold tracking-wider text-white">
                                D. CASSIUS <span className="text-gold">BARBERSHOP</span>
                            </span>
                        </Link>
                        <p className="text-gray-400 leading-relaxed italic">
                            "Onde estilo, tradição e excelência se encontram. A experiência premium que todo homem merece."
                        </p>
                        <div className="flex space-x-4">
                            <a href="https://www.instagram.com/barbershopd.cassius" target="_blank" rel="noopener noreferrer" className="bg-surface p-3 rounded-full text-gold hover:bg-gold hover:text-black transition-all">
                                <Instagram size={20} />
                            </a>
                            <a href="#" className="bg-surface p-3 rounded-full text-gold hover:bg-gold hover:text-black transition-all">
                                <Facebook size={20} />
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-white font-serif text-xl font-bold mb-6">Links Rápidos</h4>
                        <ul className="space-y-4">
                            <li><Link href="#hero" className="text-gray-400 hover:text-gold transition-colors">Início</Link></li>
                            <li><Link href="#servicos" className="text-gray-400 hover:text-gold transition-colors">Serviços</Link></li>
                            <li><Link href="#agendar" className="text-gray-400 hover:text-gold transition-colors">Agendar Horário</Link></li>
                            <li><Link href="#planos" className="text-gray-400 hover:text-gold transition-colors">Planos Exclusivos</Link></li>
                            <li><Link href="#loja" className="text-gray-400 hover:text-gold transition-colors">Loja</Link></li>
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h4 className="text-white font-serif text-xl font-bold mb-6">Contato</h4>
                        <ul className="space-y-4">
                            <li className="flex items-start space-x-3">
                                <MapPin className="text-gold flex-shrink-0 mt-1" size={18} />
                                <span className="text-gray-400">Av. Severino Viêira - Jardim Petrolar, Alagoinhas - BA, 48005-164</span>
                            </li>
                            <li className="flex items-center space-x-3">
                                <Phone className="text-gold flex-shrink-0" size={18} />
                                <span className="text-gray-400">+55 75 8188-5040</span>
                            </li>
                            <li className="flex items-center space-x-3">
                                <Mail className="text-gold flex-shrink-0" size={18} />
                                <span className="text-gray-400">contato@dcassius.com.br</span>
                            </li>
                        </ul>
                    </div>

                    {/* Navigation/Helper */}
                    <div>
                        <h4 className="text-white font-serif text-xl font-bold mb-6">Explore</h4>
                        <ul className="space-y-4 text-gray-400">
                            <li><Link href="#" className="hover:text-gold transition-colors">Política de Privacidade</Link></li>
                            <li><Link href="#" className="hover:text-gold transition-colors">Termos de Uso</Link></li>
                            <li><Link href="#sobre" className="hover:text-gold transition-colors">Sobre Nós</Link></li>
                            <li><Link href="#fidelidade" className="hover:text-gold transition-colors">Clube de Fidelidade</Link></li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-gold/10 pt-8 flex flex-col md:flex-row justify-between items-center text-gray-500 text-sm">
                    <p>© {currentYear} D. Cassius Barbershop. Todos os direitos reservados.</p>
                    <p className="mt-4 md:mt-0">Desenvolvido com ✂️ em Alagoinhas - BA</p>
                </div>
            </div>
        </footer>
    );
}
