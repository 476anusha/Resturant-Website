import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Menu from "@/components/Menu";
import Features from "@/components/Features";
import Gallery from "@/components/Gallery";
import Testimonials from "@/components/Testimonials";
import Reservation from "@/components/Reservation";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="relative">
      <Navbar />
      <Hero />
      <About />
      <Menu />
      <Features />
      <Gallery />
      <Testimonials />
      <Reservation />
      <Footer />
      
      {/* Mobile Sticky CTA */}
      <div className="fixed bottom-6 left-6 right-6 z-40 lg:hidden">
        <a
          href="tel:+919669727643"
          className="flex items-center justify-center space-x-3 w-full bg-accent text-secondary py-4 rounded-2xl font-bold shadow-2xl animate-bounce-subtle"
        >
          <span className="uppercase tracking-widest text-sm">Call to Reserve Table</span>
        </a>
      </div>
    </main>
  );
}
