import { Link } from "react-router-dom";
import { Navbar } from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import { Building2, Sparkles, Briefcase, Sun, ArrowRight, Trophy, Camera, Star } from "lucide-react";

const styles = [
  {
    id: "studio-professional",
    name: "Studio Professional",
    description: "The classic corporate headshot with clean studio lighting, neutral backgrounds, and polished appearance. Perfect for LinkedIn, company websites, and professional directories.",
    icon: Building2,
    bestFor: ["LinkedIn", "Corporate websites", "Email signatures"],
    background: "Light gray or white gradient",
  },
  {
    id: "ai-glamour",
    name: "AI Enhanced Glamour",
    description: "A refined look with subtle AI retouching for flawless skin, enhanced lighting, and magazine-quality results. Great for personal branding and public-facing roles.",
    icon: Sparkles,
    bestFor: ["Personal branding", "Speaker profiles", "Social media"],
    background: "Soft studio gradient",
  },
  {
    id: "corporate-executive",
    name: "Corporate Executive",
    description: "Authority and leadership presence with deeper tones and confident posing. Designed for C-suite executives, board members, and senior leadership.",
    icon: Briefcase,
    bestFor: ["Executive bios", "Board profiles", "Press releases"],
    background: "Dark professional gradient",
  },
  {
    id: "soft-natural",
    name: "Soft Natural Light",
    description: "Warm, approachable look with soft natural lighting that feels authentic and friendly. Ideal for creative industries and approachable roles.",
    icon: Sun,
    bestFor: ["Creative portfolios", "Consulting", "Healthcare"],
    background: "Warm natural tones",
  },
  {
    id: "athlete-professional",
    name: "Athlete Professional",
    description: "Dynamic athletic presence with confident posture and competitive energy. Perfect for professional athletes, fitness professionals, and sports industry.",
    icon: Trophy,
    bestFor: ["Sports profiles", "Fitness brands", "Athletic sponsorships"],
    background: "Dynamic gradient",
  },
  {
    id: "editorial",
    name: "Editorial Portrait",
    description: "Magazine-style editorial look with creative lighting and artistic composition. For influencers, creatives, and those who want to stand out.",
    icon: Camera,
    bestFor: ["Influencer profiles", "Creative industry", "Media"],
    background: "Creative studio setup",
  },
];

const Styles = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      
      {/* Hero */}
      <header className="pt-24 pb-12">
        <div className="container text-center">
          <h1 className="text-3xl md:text-5xl font-bold text-foreground mb-4">
            Headshot Styles
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Explore our professionally designed styles, each crafted for different industries and personal branding needs.
          </p>
        </div>
      </header>

      {/* Styles Grid */}
      <main className="container pb-20">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {styles.map((style) => {
            const Icon = style.icon;
            return (
              <div
                key={style.id}
                className="glass-card rounded-xl p-6 group hover:border-primary/30 transition-all duration-300 flex flex-col"
              >
                <div className="w-14 h-14 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <Icon className="w-7 h-7 text-primary" />
                </div>
                
                <h3 className="text-xl font-semibold text-foreground mb-2">{style.name}</h3>
                <p className="text-sm text-muted-foreground mb-4 flex-grow">{style.description}</p>
                
                <div className="mb-4">
                  <p className="text-xs font-medium text-foreground mb-2">Best for:</p>
                  <div className="flex flex-wrap gap-2">
                    {style.bestFor.map((use, index) => (
                      <span
                        key={index}
                        className="px-2 py-1 text-xs bg-muted/50 text-muted-foreground rounded-md"
                      >
                        {use}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex items-center gap-2 text-xs text-muted-foreground mb-4">
                  <Star className="w-3 h-3 text-primary" />
                  <span>Background: {style.background}</span>
                </div>

                <Link to="/app" className="mt-auto">
                  <Button className="w-full group/btn" variant="outline">
                    Generate This Style
                    <ArrowRight className="w-4 h-4 ml-2 group-hover/btn:translate-x-1 transition-transform" />
                  </Button>
                </Link>
              </div>
            );
          })}
        </div>

        {/* CTA Section */}
        <div className="text-center mt-16">
          <div className="glass-card rounded-2xl p-8 max-w-2xl mx-auto">
            <h2 className="text-2xl font-bold text-foreground mb-4">
              Not Sure Which Style to Choose?
            </h2>
            <p className="text-muted-foreground mb-6">
              Our AI adapts to your profession and preferences. Start generating and experiment with different looks!
            </p>
            <Link to="/app">
              <Button size="lg" className="btn-gradient">
                <Sparkles className="w-5 h-5 mr-2" />
                Start Creating
              </Button>
            </Link>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-border/50 py-8">
        <div className="container text-center space-y-2">
          <p className="text-sm text-muted-foreground">
            Powered by AI — Professional quality headshots for everyone
          </p>
          <p className="text-xs text-muted-foreground/70">
            © 2025 AI Headshots Pro. All Rights Reserved.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Styles;
