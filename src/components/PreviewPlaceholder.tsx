import { User, Sparkles } from "lucide-react";

export function PreviewPlaceholder() {
  return (
    <div className="aspect-[3/4] rounded-xl bg-gradient-to-br from-secondary via-muted to-secondary/80 border border-dashed border-border/50 flex flex-col items-center justify-center text-muted-foreground relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/5" />
      <div className="absolute top-4 right-4 w-20 h-20 bg-primary/10 rounded-full blur-2xl" />
      <div className="absolute bottom-4 left-4 w-16 h-16 bg-accent/10 rounded-full blur-2xl" />
      
      {/* Placeholder avatar */}
      <div className="relative z-10 w-24 h-24 rounded-full bg-muted/50 border-2 border-dashed border-border flex items-center justify-center mb-4">
        <User className="w-12 h-12 text-muted-foreground/40" />
      </div>
      
      <div className="relative z-10 text-center px-4">
        <div className="flex items-center justify-center gap-1 mb-2">
          <Sparkles className="w-4 h-4 text-primary/60" />
          <p className="text-sm font-medium text-foreground/70">Your Headshot Preview</p>
        </div>
        <p className="text-xs text-muted-foreground max-w-[200px]">
          Fill in the form and click generate to create your professional headshot
        </p>
      </div>
    </div>
  );
}
