import { Building2, Sparkles, Briefcase, Sun } from "lucide-react";
import { cn } from "@/lib/utils";

interface StyleSelectorProps {
  selectedStyle: string;
  onStyleChange: (style: string) => void;
}

const styles = [
  {
    id: "studio-professional",
    name: "Studio Professional",
    description: "Classic corporate look",
    icon: Building2,
  },
  {
    id: "ai-glamour",
    name: "AI Enhanced Glamour",
    description: "Polished & refined",
    icon: Sparkles,
  },
  {
    id: "corporate-executive",
    name: "Corporate Executive",
    description: "C-suite ready",
    icon: Briefcase,
  },
  {
    id: "soft-natural",
    name: "Soft Natural Light",
    description: "Warm & approachable",
    icon: Sun,
  },
];

export function StyleSelector({ selectedStyle, onStyleChange }: StyleSelectorProps) {
  return (
    <div className="space-y-3">
      <h3 className="font-semibold text-foreground">Choose Your Style</h3>
      <div className="grid grid-cols-2 gap-3">
        {styles.map((style) => {
          const Icon = style.icon;
          const isSelected = selectedStyle === style.id;
          
          return (
            <button
              key={style.id}
              type="button"
              onClick={() => onStyleChange(style.id)}
              className={cn(
                "p-4 rounded-xl border text-left transition-all duration-200",
                "hover:border-primary/50 hover:bg-primary/5",
                isSelected
                  ? "border-primary bg-primary/10 ring-1 ring-primary/30"
                  : "border-border/50 bg-muted/30"
              )}
            >
              <div className={cn(
                "w-10 h-10 rounded-lg flex items-center justify-center mb-2",
                isSelected ? "bg-primary text-primary-foreground" : "bg-secondary text-muted-foreground"
              )}>
                <Icon className="w-5 h-5" />
              </div>
              <p className={cn(
                "font-medium text-sm",
                isSelected ? "text-primary" : "text-foreground"
              )}>
                {style.name}
              </p>
              <p className="text-xs text-muted-foreground">{style.description}</p>
            </button>
          );
        })}
      </div>
    </div>
  );
}
