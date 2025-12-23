import { Link } from "react-router-dom";
import { Navbar } from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import { Crown, Image, Palette, Zap, Shield, Check, X, Sparkles, Lock, Users, Clock } from "lucide-react";

const freeFeatures = [
  { text: "3 headshots per day", included: true },
  { text: "4 basic styles", included: true },
  { text: "Standard resolution (1024px)", included: true },
  { text: "Basic backgrounds", included: true },
  { text: "HD resolution (2048px)", included: false },
  { text: "All premium styles", included: false },
  { text: "Priority generation", included: false },
  { text: "Athlete & sports styles", included: false },
];

const proFeatures = [
  { text: "20 HD headshots", included: true },
  { text: "All styles unlocked", included: true },
  { text: "HD resolution (2048px)", included: true },
  { text: "Premium backgrounds", included: true },
  { text: "Athlete & sports styles", included: true },
  { text: "Priority generation queue", included: true },
  { text: "Privacy-safe processing", included: true },
  { text: "Download in multiple formats", included: true },
];

const trustPoints = [
  {
    icon: Lock,
    title: "Secure Processing",
    description: "Your data never leaves our secure servers",
  },
  {
    icon: Clock,
    title: "Instant Generation",
    description: "Get your headshot in under 30 seconds",
  },
  {
    icon: Users,
    title: "Trusted by Thousands",
    description: "Join professionals who trust our AI",
  },
];

const Pricing = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      
      {/* Hero */}
      <header className="pt-24 pb-12">
        <div className="container text-center">
          <h1 className="text-3xl md:text-5xl font-bold text-foreground mb-4">
            Simple, Transparent Pricing
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Start free, upgrade when you need more. No hidden fees, no subscriptions.
          </p>
        </div>
      </header>

      {/* Pricing Cards */}
      <main className="container pb-20">
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* Free Tier */}
          <div className="glass-card rounded-2xl p-8 flex flex-col">
            <div className="mb-6">
              <h3 className="text-2xl font-bold text-foreground mb-1">Free</h3>
              <p className="text-muted-foreground">Perfect for trying it out</p>
            </div>
            
            <div className="flex items-baseline gap-1 mb-8">
              <span className="text-5xl font-bold text-foreground">$0</span>
            </div>

            <ul className="space-y-4 mb-8 flex-grow">
              {freeFeatures.map((feature, index) => (
                <li key={index} className="flex items-center gap-3">
                  {feature.included ? (
                    <Check className="w-5 h-5 text-primary flex-shrink-0" />
                  ) : (
                    <X className="w-5 h-5 text-muted-foreground/50 flex-shrink-0" />
                  )}
                  <span className={feature.included ? "text-foreground" : "text-muted-foreground/50"}>
                    {feature.text}
                  </span>
                </li>
              ))}
            </ul>

            <Link to="/app">
              <Button variant="outline" size="lg" className="w-full">
                Get Started Free
              </Button>
            </Link>
          </div>

          {/* Pro Tier */}
          <div className="glass-card rounded-2xl p-8 border-primary/30 bg-gradient-to-br from-primary/5 to-accent/5 relative flex flex-col">
            <div className="absolute -top-4 left-1/2 -translate-x-1/2">
              <span className="px-4 py-1.5 text-sm font-medium bg-primary text-primary-foreground rounded-full shadow-lg">
                Coming Soon
              </span>
            </div>

            <div className="mb-6">
              <div className="flex items-center gap-2 mb-1">
                <Crown className="w-6 h-6 text-primary" />
                <h3 className="text-2xl font-bold text-foreground">Pro</h3>
              </div>
              <p className="text-muted-foreground">For serious professionals</p>
            </div>
            
            <div className="flex items-baseline gap-2 mb-8">
              <span className="text-5xl font-bold text-foreground">$9.99</span>
              <span className="text-muted-foreground">one-time</span>
            </div>

            <ul className="space-y-4 mb-8 flex-grow">
              {proFeatures.map((feature, index) => (
                <li key={index} className="flex items-center gap-3">
                  <Check className="w-5 h-5 text-primary flex-shrink-0" />
                  <span className="text-foreground">{feature.text}</span>
                </li>
              ))}
            </ul>

            <Button size="lg" className="w-full btn-gradient" disabled>
              <Crown className="w-5 h-5 mr-2" />
              Notify Me When Available
            </Button>
          </div>
        </div>

        {/* Trust Section */}
        <div className="mt-20 max-w-4xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-2xl font-bold text-foreground mb-2">
              Why Choose AI Headshots Pro?
            </h2>
            <p className="text-muted-foreground">
              Trusted by professionals worldwide
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {trustPoints.map((point, index) => {
              const Icon = point.icon;
              return (
                <div
                  key={index}
                  className="glass-card rounded-xl p-6 text-center"
                >
                  <div className="w-12 h-12 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center mx-auto mb-4">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="font-semibold text-foreground mb-2">{point.title}</h3>
                  <p className="text-sm text-muted-foreground">{point.description}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* FAQ Teaser */}
        <div className="mt-20 text-center">
          <div className="glass-card rounded-2xl p-8 max-w-2xl mx-auto">
            <h2 className="text-2xl font-bold text-foreground mb-4">
              Ready to Get Started?
            </h2>
            <p className="text-muted-foreground mb-6">
              Create your first professional headshot in seconds. It's completely free to try.
            </p>
            <Link to="/app">
              <Button size="lg" className="btn-gradient">
                <Sparkles className="w-5 h-5 mr-2" />
                Create Your Headshot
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

export default Pricing;
