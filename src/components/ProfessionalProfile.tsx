import { Briefcase, Trophy, Palette, Code, Crown } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

interface ProfessionalProfileProps {
  professionCategory: string;
  sportType: string;
  bodyType: string;
  athleticVibe: string;
  onProfessionChange: (value: string) => void;
  onSportTypeChange: (value: string) => void;
  onBodyTypeChange: (value: string) => void;
  onAthleticVibeChange: (value: string) => void;
}

const professionOptions = [
  { id: "corporate", label: "Corporate Professional", icon: Briefcase, description: "Business & office" },
  { id: "athlete", label: "Athlete / Football Player", icon: Trophy, description: "Sports & fitness" },
  { id: "creative", label: "Creative / Influencer", icon: Palette, description: "Arts & media" },
  { id: "developer", label: "Developer / Engineer", icon: Code, description: "Tech & engineering" },
  { id: "executive", label: "Executive / Founder", icon: Crown, description: "Leadership roles" },
];

const sportOptions = [
  { value: "football", label: "Football (Soccer)" },
  { value: "basketball", label: "Basketball" },
  { value: "tennis", label: "Tennis" },
  { value: "fitness", label: "Fitness / Gym" },
  { value: "other", label: "Other" },
];

const bodyTypeOptions = [
  { value: "lean-athletic", label: "Lean Athletic" },
  { value: "muscular-athletic", label: "Muscular Athletic" },
  { value: "slim", label: "Slim" },
  { value: "average", label: "Average" },
];

const athleticVibeOptions = [
  { value: "competitive-focused", label: "Competitive & Focused" },
  { value: "confident-calm", label: "Confident & Calm" },
  { value: "strong-intense", label: "Strong & Intense" },
  { value: "relaxed-professional", label: "Relaxed Professional Athlete" },
];

export function ProfessionalProfile({
  professionCategory,
  sportType,
  bodyType,
  athleticVibe,
  onProfessionChange,
  onSportTypeChange,
  onBodyTypeChange,
  onAthleticVibeChange,
}: ProfessionalProfileProps) {
  const isAthlete = professionCategory === "athlete";

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <div className="flex items-center gap-2 text-primary">
          <Briefcase className="w-5 h-5" />
          <h3 className="font-semibold text-lg">Professional Profile</h3>
        </div>
        <p className="text-sm text-muted-foreground">
          Help the AI understand your profession and physical presence to generate more accurate results.
        </p>
      </div>

      {/* Profession Category Cards */}
      <div className="space-y-3">
        <Label className="text-muted-foreground">Profession Category <span className="text-primary">*</span></Label>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          {professionOptions.map((option) => {
            const Icon = option.icon;
            const isSelected = professionCategory === option.id;
            return (
              <button
                key={option.id}
                type="button"
                onClick={() => onProfessionChange(option.id)}
                className={cn(
                  "relative flex flex-col items-center gap-2 p-4 rounded-xl border-2 transition-all duration-200",
                  "hover:border-primary/50 hover:bg-primary/5",
                  isSelected
                    ? "border-primary bg-primary/10 shadow-lg shadow-primary/20"
                    : "border-border/50 bg-muted/30"
                )}
              >
                {isSelected && (
                  <div className="absolute -top-1 -right-1 w-3 h-3 bg-primary rounded-full" />
                )}
                <div
                  className={cn(
                    "w-10 h-10 rounded-lg flex items-center justify-center transition-colors",
                    isSelected ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
                  )}
                >
                  <Icon className="w-5 h-5" />
                </div>
                <div className="text-center">
                  <p className={cn(
                    "text-xs font-medium leading-tight",
                    isSelected ? "text-foreground" : "text-muted-foreground"
                  )}>
                    {option.label}
                  </p>
                  <p className="text-[10px] text-muted-foreground/70 mt-0.5">
                    {option.description}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
        <p className="text-xs text-muted-foreground/70">
          This determines the overall look and presence of your headshot.
        </p>
      </div>

      {/* Athlete-specific fields */}
      {isAthlete && (
        <div className="space-y-4 p-4 rounded-xl border border-primary/30 bg-primary/5 animate-in fade-in slide-in-from-top-2 duration-300">
          <p className="text-sm font-medium text-primary flex items-center gap-2">
            <Trophy className="w-4 h-4" />
            Athlete Details
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {/* Sport Type */}
            <div className="space-y-2">
              <Label className="text-muted-foreground">Sport Type</Label>
              <Select value={sportType} onValueChange={onSportTypeChange}>
                <SelectTrigger className="bg-muted/50 border-border/50">
                  <SelectValue placeholder="Select sport" />
                </SelectTrigger>
                <SelectContent>
                  {sportOptions.map((option) => (
                    <SelectItem key={option.value} value={option.value}>
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Body Type */}
            <div className="space-y-2">
              <Label className="text-muted-foreground">Body Type</Label>
              <Select value={bodyType} onValueChange={onBodyTypeChange}>
                <SelectTrigger className="bg-muted/50 border-border/50">
                  <SelectValue placeholder="Select body type" />
                </SelectTrigger>
                <SelectContent>
                  {bodyTypeOptions.map((option) => (
                    <SelectItem key={option.value} value={option.value}>
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <p className="text-xs text-muted-foreground/70">
                Used to shape facial structure and posture.
              </p>
            </div>

            {/* Athletic Vibe */}
            <div className="space-y-2">
              <Label className="text-muted-foreground">Athletic Presence</Label>
              <Select value={athleticVibe} onValueChange={onAthleticVibeChange}>
                <SelectTrigger className="bg-muted/50 border-border/50">
                  <SelectValue placeholder="Select vibe" />
                </SelectTrigger>
                <SelectContent>
                  {athleticVibeOptions.map((option) => (
                    <SelectItem key={option.value} value={option.value}>
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <p className="text-xs text-muted-foreground/70">
                This affects facial expression and overall energy.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
