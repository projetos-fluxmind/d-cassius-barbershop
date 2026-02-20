import Hero from "@/components/Hero";
import Services from "@/components/Services";
import AppointmentSystem from "@/components/Appointment/AppointmentSystem";
import Plans from "@/components/Plans";
import Store from "@/components/Store";
import Benefits from "@/components/Benefits";
import Gallery from "@/components/Gallery";
import Testimonials from "@/components/Testimonials";
import About from "@/components/About";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <div className="min-h-screen">
      <Hero />
      <Services />
      <AppointmentSystem />
      <Plans />
      <Store />
      <Benefits />
      <Gallery />
      <Testimonials />
      <About />
      <Contact />
    </div>
  );
}
