import { Link } from "react-router-dom";
import { Navbar } from "@/components/Navbar";
import { HowItWorks } from "@/components/HowItWorks";
import { TrustBadges } from "@/components/TrustBadges";
import { Button } from "@/components/ui/button";
import { Sparkles, ArrowRight, Building2, Briefcase, Sun, Crown, Image, Palette, Zap, Shield, Check } from "lucide-react";

const styles = [
  {
    id: "studio-professional",
    name: "Studio Professional",
    description: "Classic corporate look with clean studio lighting",
    icon: Building2,
  },
  {
    id: "ai-glamour",
    name: "AI Enhanced Glamour",
    description: "Polished & refined with subtle retouching",
    icon: Sparkles,
  },
  {
    id: "corporate-executive",
    name: "Corporate Executive",
    description: "C-suite ready with authority presence",
    icon: Briefcase,
  },
  {
    id: "soft-natural",
    name: "Soft Natural Light",
    description: "Warm & approachable with natural feel",
    icon: Sun,
  },
];

const proFeatures = [
  { icon: Image, text: "20 HD headshots" },
  { icon: Palette, text: "All styles unlocked" },
  { icon: Zap, text: "Faster generation" },
  { icon: Shield, text: "Privacy-safe processing" },
];

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      
      {/* Hero Section */}
      <header className="relative overflow-hidden pt-16">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-transparent" />
        <div className="absolute top-20 left-1/4 w-72 h-72 bg-primary/10 rounded-full blur-3xl animate-float" />
        <div className="absolute top-40 right-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-float" style={{ animationDelay: "2s" }} />
        
        <div className="container relative pt-16 pb-12 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-6">
            <Sparkles className="w-4 h-4" />
            AI-Powered Professional Photos
          </div>
          
          <h1 className="text-4xl md:text-6xl font-bold mb-4">
            <span className="text-gradient">Create Stunning, Studio-Quality</span>
            <br />
            <span className="text-foreground">Headshots in Seconds</span>
          </h1>
          
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
            AI-retouched professional photos for LinkedIn, resumes, business profiles, and more. 
            No photographer needed.
          </p>

          {/* Primary CTA */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
            <Link to="/app">
              <Button size="xl" className="btn-gradient group">
                <Sparkles className="w-5 h-5" />
                Get Your Headshot
                <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
            <Link to="/styles">
              <Button variant="outline" size="lg">
                Browse Styles
              </Button>
            </Link>
          </div>

          {/* Trust Badges */}
          <TrustBadges />
        </div>
      </header>

      {/* How It Works */}
      <section id="how-it-works" className="container scroll-mt-20">
        <HowItWorks />
      </section>

      {/* Styles Preview Section */}
      <section id="styles" className="container py-16 scroll-mt-20">
        <div className="text-center mb-10">
          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-2">
            Professional Headshot Styles
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Choose from our curated collection of professional styles designed for different industries and preferences.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
          {styles.map((style) => {
            const Icon = style.icon;
            return (
              <div
                key={style.id}
                className="glass-card rounded-xl p-6 text-center group hover:border-primary/30 transition-all duration-300"
              >
                <div className="w-14 h-14 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/20 transition-colors">
                  <Icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">{style.name}</h3>
                <p className="text-sm text-muted-foreground mb-4">{style.description}</p>
              </div>
            );
          })}
        </div>

        <div className="text-center mt-8">
          <Link to="/styles">
            <Button variant="outline" className="group">
              View All Styles
              <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Pricing Preview Section */}
      <section id="pricing" className="container py-16 scroll-mt-20">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-2">
              Simple, Transparent Pricing
            </h2>
            <p className="text-muted-foreground">
              Start free, upgrade when you need more.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {/* Free Tier */}
            <div className="glass-card rounded-xl p-6">
              <h3 className="text-xl font-semibold text-foreground mb-2">Free</h3>
              <p className="text-muted-foreground text-sm mb-4">Try it out</p>
              <div className="flex items-baseline gap-1 mb-6">
                <span className="text-3xl font-bold text-foreground">$0</span>
              </div>
              <ul className="space-y-3 mb-6">
                <li className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Check className="w-4 h-4 text-primary" />
                  <span>3 headshots per day</span>
                </li>
                <li className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Check className="w-4 h-4 text-primary" />
                  <span>Basic styles</span>
                </li>
                <li className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Check className="w-4 h-4 text-primary" />
                  <span>Standard resolution</span>
                </li>
              </ul>
              <Link to="/app">
                <Button variant="outline" className="w-full">
                  Start Free
                </Button>
              </Link>
            </div>

            {/* Pro Tier */}
            <div className="glass-card rounded-xl p-6 border-primary/30 bg-gradient-to-br from-primary/5 to-accent/5 relative">
              <div className="absolute -top-3 right-4">
                <span className="px-3 py-1 text-xs font-medium bg-primary text-primary-foreground rounded-full">
                  Coming Soon
                </span>
              </div>
              <div className="flex items-center gap-2 mb-2">
                <Crown className="w-5 h-5 text-primary" />
                <h3 className="text-xl font-semibold text-foreground">Pro</h3>
              </div>
              <p className="text-muted-foreground text-sm mb-4">For professionals</p>
              <div className="flex items-baseline gap-1 mb-6">
                <span className="text-3xl font-bold text-foreground">$9.99</span>
                <span className="text-sm text-muted-foreground">one-time</span>
              </div>
              <ul className="space-y-3 mb-6">
                {proFeatures.map((feature, index) => {
                  const Icon = feature.icon;
                  return (
                    <li key={index} className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Icon className="w-4 h-4 text-primary" />
                      <span>{feature.text}</span>
                    </li>
                  );
                })}
              </ul>
              <Link to="/pricing">
                <Button className="w-full btn-gradient" disabled>
                  <Crown className="w-4 h-4 mr-2" />
                  Notify Me
                </Button>
              </Link>
            </div>
          </div>

          <div className="text-center mt-8">
            <Link to="/pricing" className="text-sm text-primary hover:underline">
              View full pricing details →
            </Link>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="container py-16">
        <div className="glass-card rounded-2xl p-8 md:p-12 text-center max-w-3xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
            Ready to Create Your Professional Headshot?
          </h2>
          <p className="text-muted-foreground mb-6 max-w-xl mx-auto">
            Join thousands of professionals who've upgraded their online presence with AI-powered headshots.
          </p>
          <Link to="/app">
            <Button size="xl" className="btn-gradient group">
              <Sparkles className="w-5 h-5" />
              Generate Now — It's Free
              <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
            </Button>
          </Link>
        </div>
      </section>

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

export default Index;
