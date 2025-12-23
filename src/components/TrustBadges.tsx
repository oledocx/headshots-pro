import { Sparkles, Shield, Camera, UserX } from "lucide-react";

const badges = [
  {
    icon: Sparkles,
    label: "AI Powered",
    sublabel: "Advanced Models",
  },
  {
    icon: Shield,
    label: "Privacy First",
    sublabel: "Data Protected",
  },
  {
    icon: Camera,
    label: "Studio-Quality",
    sublabel: "Professional Results",
  },
  {
    icon: UserX,
    label: "No Photographer",
    sublabel: "Instant Generation",
  },
];

export function TrustBadges() {
  return (
    <div className="flex flex-wrap justify-center gap-4 md:gap-8">
      {badges.map((badge, index) => {
        const Icon = badge.icon;
        return (
          <div
            key={index}
            className="flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/50 border border-border/30"
          >
            <Icon className="w-4 h-4 text-primary" />
            <div className="text-left">
              <p className="text-sm font-medium text-foreground leading-tight">{badge.label}</p>
              <p className="text-xs text-muted-foreground leading-tight">{badge.sublabel}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
