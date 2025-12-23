import { Camera, Sparkles } from "lucide-react";

export function LoadingState() {
  return (
    <div className="aspect-[3/4] rounded-xl bg-gradient-to-br from-secondary via-muted to-secondary/80 flex flex-col items-center justify-center animate-fade-in relative overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/5 animate-pulse" />
      <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-primary/10 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-24 h-24 bg-accent/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "0.5s" }} />
      
      <div className="relative z-10 flex flex-col items-center">
        {/* Spinner */}
        <div className="relative mb-6">
          <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
            <Camera className="w-8 h-8 text-primary" />
          </div>
          <div className="absolute inset-0 rounded-full border-2 border-primary/20 border-t-primary animate-spin" />
          <div className="absolute inset-[-4px] rounded-full border-2 border-transparent border-t-accent/50 animate-spin" style={{ animationDuration: "1.5s", animationDirection: "reverse" }} />
        </div>
        
        {/* Text */}
        <div className="text-center space-y-2 px-4">
          <div className="flex items-center justify-center gap-2">
            <Sparkles className="w-4 h-4 text-primary" />
            <h3 className="text-lg font-semibold text-foreground">Creating your headshot</h3>
          </div>
          <p className="text-sm text-muted-foreground max-w-[220px]">
            Please wait while our AI crafts your professional portrait...
          </p>
        </div>

        {/* Bouncing dots */}
        <div className="flex gap-1.5 mt-6">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="w-2.5 h-2.5 rounded-full bg-primary animate-bounce"
              style={{ animationDelay: `${i * 0.15}s` }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
