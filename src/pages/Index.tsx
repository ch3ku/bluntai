import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import Dashboard from "@/components/Dashboard";
import AnimatedBackground from "@/components/AnimatedBackground";

const Index = () => {
  return (
    <div className="min-h-screen relative">
      <AnimatedBackground />
      <div className="relative z-10">
        <Navbar />
        <Hero />
        <Features />
        <Dashboard />
        <footer className="py-12 px-4 bg-card/80 backdrop-blur-sm border-t border-primary/20">
          <div className="container mx-auto text-center text-foreground/70">
            <p className="uppercase tracking-wide">© 2024 BLUNT AI. Automate your Instagram like a pro.</p>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default Index;
