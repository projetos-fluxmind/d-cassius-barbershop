import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import FirstVisitPopup from "@/components/FirstVisitPopup";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-serif",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "D. CASSIUS BARBERSHOP | Alagoinhas - BA",
  description: "Onde estilo, tradição e excelência se encontram. A experiência premium que todo homem merece.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className="scroll-smooth">
      <body
        className={`${inter.variable} ${playfair.variable} antialiased font-sans bg-black text-white`}
      >
        <Navbar />
        <main>
          {children}
        </main>
        <Footer />
        <WhatsAppButton />
        <FirstVisitPopup />
      </body>
    </html>
  );
}
