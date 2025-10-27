import { Button } from "./ui/button";
import { Sparkles, Zap, TrendingUp } from "lucide-react";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 px-4">
      <div className="container mx-auto relative z-10">
        <div className="flex flex-col items-center text-center gap-8 animate-fade-in">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-card/80 border border-primary/20 backdrop-blur-sm">
            <Sparkles className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-primary uppercase tracking-wide">AI-Powered Instagram Automation</span>
          </div>

          <h1 className="text-5xl md:text-7xl font-extrabold leading-tight max-w-4xl">
            Automate Your Instagram
            <span className="block bg-gradient-primary bg-clip-text text-transparent mt-2">
              Like a Pro
            </span>
          </h1>

          <p className="text-xl text-foreground/80 max-w-2xl">
            Generate stunning content, schedule posts, analyze performance, and grow your audience—all powered by AI. Built for creators, influencers, and brands.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mt-4">
            <Button 
              size="lg" 
              className="bg-primary text-primary-foreground hover:bg-secondary font-bold uppercase tracking-wider shadow-glow text-lg px-8 transition-all hover:shadow-[0_0_50px_rgba(255,215,0,0.5)] hover:-translate-y-1"
            >
              <Zap className="w-5 h-5 mr-2" />
              Start Free Trial
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="text-lg px-8 border-primary text-foreground hover:bg-primary hover:text-primary-foreground font-semibold uppercase tracking-wide"
            >
              Watch Demo
            </Button>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-8 mt-8 text-sm text-foreground/70">
            <div className="flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-primary" />
              <span className="uppercase tracking-wide">10x Faster Content</span>
            </div>
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-primary" />
              <span className="uppercase tracking-wide">AI-Powered</span>
            </div>
            <div className="flex items-center gap-2">
              <Zap className="w-4 h-4 text-primary" />
              <span className="uppercase tracking-wide">Auto-Schedule</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
