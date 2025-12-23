import { Upload, Palette, Zap } from "lucide-react";

const steps = [
  {
    icon: Upload,
    step: "Step 1",
    title: "Describe Yourself",
    description: "Fill in your details and preferences",
  },
  {
    icon: Palette,
    step: "Step 2",
    title: "Choose Your Style",
    description: "Select from professional styles",
  },
  {
    icon: Zap,
    step: "Step 3",
    title: "Generate Instantly",
    description: "Get your headshot in seconds",
  },
];

export function HowItWorks() {
  return (
    <section className="py-12">
      <div className="text-center mb-8">
        <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-2">
          How It Works
        </h2>
        <p className="text-muted-foreground">
          Three simple steps to your professional headshot
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {steps.map((item, index) => {
          const Icon = item.icon;
          return (
            <div
              key={index}
              className="relative glass-card rounded-xl p-6 text-center group hover:border-primary/30 transition-all duration-300"
            >
              {/* Connector line */}
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-1/2 -right-3 w-6 h-0.5 bg-border/50" />
              )}
              
              <div className="w-14 h-14 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/20 transition-colors">
                <Icon className="w-6 h-6 text-primary" />
              </div>
              
              <span className="text-xs font-medium text-primary uppercase tracking-wider">
                {item.step}
              </span>
              <h3 className="text-lg font-semibold text-foreground mt-1 mb-2">
                {item.title}
              </h3>
              <p className="text-sm text-muted-foreground">
                {item.description}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
