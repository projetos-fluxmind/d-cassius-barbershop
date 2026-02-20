"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Calendar as CalendarIcon, Clock, CheckCircle2, ChevronRight, ChevronLeft, Scissors, Phone, User, Mail, Calendar } from "lucide-react";
import { createAppointment, getAvailableSlots } from "@/app/actions/appointments";

const services = [
    { id: "corte", name: "Corte de Cabelo", price: 45 },
    { id: "barba", name: "Barba", price: 35 },
    { id: "selagem", name: "Selagem Capilar", price: 80 },
    { id: "pintura", name: "Pintura / Coloração", price: 60 },
    { id: "pezinho", name: "Pezinho", price: 15 },
    { id: "sobrancelha", name: "Sobrancelha", price: 20 },
];

const timeSlots = [
    "08:00", "08:30", "09:00", "09:30", "10:00", "10:30", "11:00", "11:30",
    "14:00", "14:30", "15:00", "15:30", "16:00", "16:30", "17:00", "17:30", "18:00", "18:30", "19:00", "19:30"
];

export default function AppointmentSystem() {
    const [step, setStep] = useState(1);
    const [selectedServices, setSelectedServices] = useState<string[]>([]);
    const [selectedDate, setSelectedDate] = useState("");
    const [selectedTime, setSelectedTime] = useState("");
    const [takenSlots, setTakenSlots] = useState<string[]>([]);
    const [userData, setUserData] = useState({ name: "", phone: "", email: "" });
    const [isLoading, setIsLoading] = useState(false);

    const totalPrice = selectedServices.reduce((sum, id) => {
        const s = services.find(serv => serv.id === id);
        return sum + (s?.price || 0);
    }, 0);

    const handleDateChange = async (date: string) => {
        setSelectedDate(date);
        setSelectedTime("");
        if (date) {
            setIsLoading(true);
            const slots = await getAvailableSlots(date);
            setTakenSlots(slots);
            setIsLoading(false);
        }
    };

    const toggleService = (id: string) => {
        if (selectedServices.includes(id)) {
            setSelectedServices(selectedServices.filter(s => s !== id));
        } else {
            setSelectedServices([...selectedServices, id]);
        }
    };

    const isStep1Valid = selectedServices.length > 0;
    const isStep2Valid = selectedDate !== "" && selectedTime !== "" && !takenSlots.includes(selectedTime);
    const isStep3Valid = userData.name !== "" && userData.phone !== "";

    const handleNext = () => setStep(step + 1);
    const handleBack = () => setStep(step - 1);

    const handleConfirm = async () => {
        setIsLoading(true);
        const result = await createAppointment({
            ...userData,
            date: selectedDate,
            time: selectedTime,
            services: selectedServices.map(id => services.find(s => s.id === id)?.name || id),
            price: totalPrice
        });

        setIsLoading(false);
        if (result.success) {
            alert("Agendamento Confirmado! Você receberá uma mensagem no WhatsApp.");
            setStep(1);
            setSelectedServices([]);
            setSelectedDate("");
            setSelectedTime("");
            setUserData({ name: "", phone: "", email: "" });
        } else {
            alert(result.error);
        }
    };

    return (
        <section id="agendar" className="py-24 bg-black relative">
            {/* Decorative bg */}
            <div className="absolute top-1/2 left-0 w-64 h-64 bg-gold/5 blur-[100px] rounded-full -translate-x-1/2"></div>

            <div className="container mx-auto px-6 max-w-4xl relative z-10">
                <div className="text-center mb-12">
                    <motion.h2
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        className="text-gold font-sans tracking-[0.2em] uppercase text-sm mb-4"
                    >
                        Sua vez na cadeira
                    </motion.h2>
                    <motion.h3
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        className="text-4xl md:text-5xl font-serif font-bold text-white"
                    >
                        AGENDE SEU <span className="text-gold">HORÁRIO</span>
                    </motion.h3>
                </div>

                {/* Stepper Header */}
                <div className="flex justify-between items-center mb-12 relative">
                    <div className="absolute h-0.5 bg-white/5 left-0 right-0 top-1/2 -translate-y-1/2 z-0"></div>
                    <div className="absolute h-0.5 bg-gold left-0 transition-all duration-500 z-0" style={{ width: `${((step - 1) / 2) * 100}%` }}></div>

                    {[1, 2, 3].map((s) => (
                        <div key={s} className="relative z-10 flex flex-col items-center">
                            <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold transition-all duration-500 ${step >= s ? "bg-gold text-black scale-110 shadow-[0_0_15px_rgba(201,168,76,0.5)]" : "bg-surface text-gray-500 border border-white/10"
                                }`}>
                                {step > s ? <CheckCircle2 size={20} /> : s}
                            </div>
                            <span className={`text-[10px] uppercase tracking-widest mt-2 font-bold ${step >= s ? "text-white" : "text-gray-600"}`}>
                                {s === 1 ? "Serviços" : s === 2 ? "Data & Hora" : "Confirmação"}
                            </span>
                        </div>
                    ))}
                </div>

                <div className="bg-surface border border-white/10 rounded-3xl p-8 md:p-12 shadow-2xl min-h-[500px] flex flex-col">
                    <AnimatePresence mode="wait">
                        {step === 1 && (
                            <motion.div
                                key="step1"
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                className="flex flex-col flex-grow"
                            >
                                <div className="flex items-center gap-3 mb-8">
                                    <Scissors className="text-gold" />
                                    <h4 className="text-2xl font-serif font-bold text-white">Selecione os Serviços</h4>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                                    {services.map((s) => (
                                        <button
                                            key={s.id}
                                            onClick={() => toggleService(s.id)}
                                            className={`p-6 rounded-2xl border transition-all flex justify-between items-center group ${selectedServices.includes(s.id)
                                                ? "bg-gold/10 border-gold text-white shadow-[0_0_20px_rgba(201,168,76,0.1)]"
                                                : "bg-black/40 border-white/5 text-gray-400 hover:border-gold/30"
                                                }`}
                                        >
                                            <div className="text-left">
                                                <span className={`block font-bold text-lg ${selectedServices.includes(s.id) ? "text-gold" : "text-white"}`}>
                                                    {s.name}
                                                </span>
                                                <span className="text-xs text-gray-500">Acabamento impecável</span>
                                            </div>
                                            <span className="text-xl font-serif font-bold">R$ {s.price},00</span>
                                        </button>
                                    ))}
                                </div>

                                <div className="mt-auto pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
                                    <div className="text-center md:text-left">
                                        <span className="block text-gray-500 text-xs uppercase tracking-widest mb-1">Total acumulado</span>
                                        <span className="text-3xl font-bold text-gold">R$ {totalPrice},00</span>
                                    </div>
                                    <button
                                        disabled={!isStep1Valid}
                                        onClick={handleNext}
                                        className="w-full md:w-auto bg-gold disabled:bg-gray-800 disabled:text-gray-500 text-black px-12 py-4 rounded-full font-bold transition-all flex items-center justify-center gap-2"
                                    >
                                        CONTINUAR <ChevronRight size={20} />
                                    </button>
                                </div>
                            </motion.div>
                        )}

                        {step === 2 && (
                            <motion.div
                                key="step2"
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                className="flex flex-col flex-grow"
                            >
                                <div className="flex items-center gap-3 mb-8">
                                    <CalendarIcon className="text-gold" />
                                    <h4 className="text-2xl font-serif font-bold text-white">Data e Horário</h4>
                                </div>

                                <div className="flex flex-col md:flex-row gap-8 mb-8">
                                    <div className="w-full md:w-1/2">
                                        <label className="block text-xs uppercase tracking-widest text-gray-500 mb-3 ml-2 font-bold">Escolha o dia</label>
                                        <input
                                            type="date"
                                            className="w-full bg-black/40 border border-white/10 rounded-xl p-4 text-white focus:outline-none focus:border-gold transition-colors [color-scheme:dark]"
                                            onChange={(e) => handleDateChange(e.target.value)}
                                            value={selectedDate}
                                        />
                                        {selectedDate && new Date(selectedDate).getDay() === 6 && (
                                            <p className="mt-4 text-red-500 text-xs flex items-center gap-2 bg-red-500/10 p-4 rounded-lg">
                                                Não atendemos aos domingos. Escolha outro dia! 😉
                                            </p>
                                        )}
                                    </div>
                                    <div className="w-full md:w-1/2">
                                        <label className="block text-xs uppercase tracking-widest text-gray-500 mb-3 ml-2 font-bold">Horários disponíveis</label>
                                        <div className="grid grid-cols-4 gap-2 max-h-64 overflow-y-auto pr-2 scrollbar-thin scrollbar-thumb-gold/20">
                                            {timeSlots.map((time) => {
                                                const isTaken = takenSlots.includes(time);
                                                return (
                                                    <button
                                                        key={time}
                                                        disabled={isTaken}
                                                        onClick={() => setSelectedTime(time)}
                                                        className={`py-3 rounded-lg text-sm transition-all border ${selectedTime === time
                                                            ? "bg-gold border-gold text-black font-bold"
                                                            : isTaken ? "bg-red-500/10 border-red-500/20 text-red-500/50 cursor-not-allowed" : "bg-black/40 border-white/5 text-gray-400 hover:border-gold/30"
                                                            }`}
                                                    >
                                                        {time}
                                                    </button>
                                                )
                                            })}
                                        </div>
                                        {isLoading && <p className="text-xs text-gold animate-pulse mt-2">Carregando horários...</p>}
                                    </div>
                                </div>

                                <div className="mt-auto pt-8 border-t border-white/5 flex justify-between gap-4">
                                    <button
                                        onClick={handleBack}
                                        className="flex items-center gap-2 text-gray-500 hover:text-white transition-colors"
                                    >
                                        <ChevronLeft size={20} /> VOLTAR
                                    </button>
                                    <button
                                        disabled={!isStep2Valid || isLoading}
                                        onClick={handleNext}
                                        className="bg-gold disabled:bg-gray-800 disabled:text-gray-500 text-black px-12 py-4 rounded-full font-bold transition-all flex items-center gap-2"
                                    >
                                        CONTINUAR <ChevronRight size={20} />
                                    </button>
                                </div>
                            </motion.div>
                        )}

                        {step === 3 && (
                            <motion.div
                                key="step3"
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                className="flex flex-col flex-grow"
                            >
                                <div className="flex items-center gap-3 mb-8">
                                    <User className="text-gold" />
                                    <h4 className="text-2xl font-serif font-bold text-white">Seus Dados</h4>
                                </div>

                                <div className="space-y-6 mb-8">
                                    <div className="relative">
                                        <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gold/50" size={18} />
                                        <input
                                            type="text"
                                            placeholder="Nome Completo"
                                            className="w-full bg-black/40 border border-white/5 rounded-xl py-4 pl-12 pr-6 text-white focus:outline-none focus:border-gold transition-colors"
                                            value={userData.name}
                                            onChange={(e) => setUserData({ ...userData, name: e.target.value })}
                                        />
                                    </div>
                                    <div className="relative">
                                        <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-gold/50" size={18} />
                                        <input
                                            type="tel"
                                            placeholder="WhatsApp (ex: 75999999999)"
                                            className="w-full bg-black/40 border border-white/5 rounded-xl py-4 pl-12 pr-6 text-white focus:outline-none focus:border-gold transition-colors"
                                            value={userData.phone}
                                            onChange={(e) => setUserData({ ...userData, phone: e.target.value })}
                                        />
                                    </div>
                                    <div className="relative">
                                        <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gold/50" size={18} />
                                        <input
                                            type="email"
                                            placeholder="E-mail (opcional)"
                                            className="w-full bg-black/40 border border-white/5 rounded-xl py-4 pl-12 pr-6 text-white focus:outline-none focus:border-gold transition-colors"
                                            value={userData.email}
                                            onChange={(e) => setUserData({ ...userData, email: e.target.value })}
                                        />
                                    </div>
                                </div>

                                {/* Summary Card */}
                                <div className="bg-black/60 border border-gold/20 p-6 rounded-2xl mb-8">
                                    <h5 className="text-gold text-xs font-bold uppercase tracking-widest mb-4">Resumo do Agendamento</h5>
                                    <div className="space-y-3">
                                        <div className="flex justify-between text-sm">
                                            <span className="text-gray-500">Data e Hora:</span>
                                            <span className="text-white font-bold">{selectedDate.split('-').reverse().join('/')} às {selectedTime}</span>
                                        </div>
                                        <div className="flex justify-between text-sm">
                                            <span className="text-gray-500">Serviços:</span>
                                            <span className="text-white font-bold">{selectedServices.length} selecionado(s)</span>
                                        </div>
                                        <div className="flex justify-between border-t border-white/5 pt-3">
                                            <span className="text-white font-bold">Total a pagar:</span>
                                            <span className="text-gold text-xl font-bold font-serif text-2xl">R$ {totalPrice},00</span>
                                        </div>
                                    </div>
                                </div>

                                <div className="mt-auto pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between gap-4">
                                    <button
                                        disabled={isLoading}
                                        onClick={handleBack}
                                        className="flex items-center gap-2 text-gray-500 hover:text-white transition-colors justify-center"
                                    >
                                        <ChevronLeft size={20} /> VOLTAR
                                    </button>
                                    <button
                                        disabled={!isStep3Valid || isLoading}
                                        onClick={handleConfirm}
                                        className="bg-gold disabled:bg-gray-800 disabled:text-gray-500 text-black px-12 py-4 rounded-full font-bold transition-all flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(201,168,76,0.3)] hover:shadow-[0_0_30px_rgba(201,168,76,0.5)]"
                                    >
                                        {isLoading ? "PROCESSANDO..." : "CONFIRMAR AGENDAMENTO"} <CheckCircle2 size={20} />
                                    </button>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>
        </section>
    );
}
