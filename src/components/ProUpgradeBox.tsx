import { Crown, Image, Palette, Zap, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";

const features = [
  { icon: Image, text: "20 HD headshots" },
  { icon: Palette, text: "All styles unlocked" },
  { icon: Zap, text: "Faster generation" },
  { icon: Shield, text: "Privacy-safe processing" },
];

export function ProUpgradeBox() {
  return (
    <div className="glass-card rounded-xl p-6 border-primary/20 bg-gradient-to-br from-primary/5 to-accent/5">
      <div className="flex items-center gap-2 mb-4">
        <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center">
          <Crown className="w-5 h-5 text-primary" />
        </div>
        <div>
          <h3 className="font-semibold text-foreground">Pro Upgrade</h3>
          <span className="text-xs text-primary font-medium">Coming Soon</span>
        </div>
      </div>

      <ul className="space-y-2 mb-4">
        {features.map((feature, index) => {
          const Icon = feature.icon;
          return (
            <li key={index} className="flex items-center gap-2 text-sm text-muted-foreground">
              <Icon className="w-4 h-4 text-primary/70" />
              <span>{feature.text}</span>
            </li>
          );
        })}
      </ul>

      <div className="flex items-baseline gap-1 mb-4">
        <span className="text-2xl font-bold text-foreground">$9.99</span>
        <span className="text-sm text-muted-foreground">one-time</span>
      </div>

      <Button variant="outline" className="w-full" disabled>
        <Crown className="w-4 h-4 mr-2" />
        Notify Me
      </Button>
    </div>
  );
}
