import Header from "@/components/Header";
import Hero from "@/components/Hero";
import TrustBar from "@/components/TrustBar";
import Services from "@/components/Services";
import About from "@/components/About";
import WhyChooseUs from "@/components/WhyChooseUs";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import Reviews from "@/components/Reviews";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#F5F9FA] text-slate-800">
      <Header />
      <Hero />
      <TrustBar />
      <Services />
      <About />
      <WhyChooseUs />
      <Reviews />
      <ContactSection />
      <Footer />
    </main>
  );
}