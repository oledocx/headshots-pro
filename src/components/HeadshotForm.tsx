import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Sparkles, User, Palette, Camera } from "lucide-react";
import { StyleSelector } from "./StyleSelector";
import { ProfessionalProfile } from "./ProfessionalProfile";

export interface HeadshotFormData {
  description: string;
  gender: string;
  ageRange: string;
  ethnicity: string;
  hairDescription: string;
  eyeColor: string;
  shirtStyle: string;
  jacketStyle: string;
  style: string;
  professionCategory: string;
  sportType: string;
  bodyType: string;
  athleticVibe: string;
}

interface HeadshotFormProps {
  onSubmit: (data: HeadshotFormData) => void;
  isLoading: boolean;
}

export function HeadshotForm({ onSubmit, isLoading }: HeadshotFormProps) {
  const [formData, setFormData] = useState<HeadshotFormData>({
    description: "",
    gender: "",
    ageRange: "",
    ethnicity: "",
    hairDescription: "",
    eyeColor: "",
    shirtStyle: "",
    jacketStyle: "",
    style: "studio-professional",
    professionCategory: "corporate",
    sportType: "",
    bodyType: "",
    athleticVibe: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  const updateField = (field: keyof HeadshotFormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {/* Style Selection */}
      <div id="styles" className="scroll-mt-24">
        <StyleSelector 
          selectedStyle={formData.style} 
          onStyleChange={(style) => updateField("style", style)} 
        />
      </div>

      {/* Professional Profile Section */}
      <ProfessionalProfile
        professionCategory={formData.professionCategory}
        sportType={formData.sportType}
        bodyType={formData.bodyType}
        athleticVibe={formData.athleticVibe}
        onProfessionChange={(v) => updateField("professionCategory", v)}
        onSportTypeChange={(v) => updateField("sportType", v)}
        onBodyTypeChange={(v) => updateField("bodyType", v)}
        onAthleticVibeChange={(v) => updateField("athleticVibe", v)}
      />

      {/* Personal Details Section */}
      <div className="space-y-4">
        <div className="flex items-center gap-2 text-primary mb-4">
          <User className="w-5 h-5" />
          <h3 className="font-semibold text-lg">Personal Details</h3>
        </div>
        
        <div className="grid gap-4">
          <div className="space-y-2">
            <Label htmlFor="description" className="text-muted-foreground">Brief Description</Label>
            <Textarea
              id="description"
              placeholder="e.g., A professional software engineer with a warm smile..."
              value={formData.description}
              onChange={(e) => updateField("description", e.target.value)}
              className="bg-muted/50 border-border/50 focus:border-primary/50 min-h-[80px] resize-none"
            />
            <p className="text-xs text-muted-foreground/70">
              This helps the AI understand the vibe of your headshot (e.g., "Confident software engineer").
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label className="text-muted-foreground">Gender</Label>
              <Select value={formData.gender} onValueChange={(v) => updateField("gender", v)}>
                <SelectTrigger className="bg-muted/50 border-border/50">
                  <SelectValue placeholder="Select" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="male">Male</SelectItem>
                  <SelectItem value="female">Female</SelectItem>
                  <SelectItem value="non-binary">Non-binary</SelectItem>
                </SelectContent>
              </Select>
              <p className="text-xs text-muted-foreground/70">
                Used to generate accurate facial structure.
              </p>
            </div>

            <div className="space-y-2">
              <Label className="text-muted-foreground">Age Range</Label>
              <Select value={formData.ageRange} onValueChange={(v) => updateField("ageRange", v)}>
                <SelectTrigger className="bg-muted/50 border-border/50">
                  <SelectValue placeholder="Select" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="20-30">20-30</SelectItem>
                  <SelectItem value="30-40">30-40</SelectItem>
                  <SelectItem value="40-50">40-50</SelectItem>
                  <SelectItem value="50-60">50-60</SelectItem>
                  <SelectItem value="60+">60+</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label className="text-muted-foreground">Ethnicity</Label>
            <Input
              placeholder="e.g., Caucasian, Asian, African American..."
              value={formData.ethnicity}
              onChange={(e) => updateField("ethnicity", e.target.value)}
              className="bg-muted/50 border-border/50 focus:border-primary/50"
            />
          </div>
        </div>
      </div>

      {/* Appearance Section */}
      <div className="space-y-4">
        <div className="flex items-center gap-2 text-primary mb-4">
          <Palette className="w-5 h-5" />
          <h3 className="font-semibold text-lg">Appearance</h3>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label className="text-muted-foreground">Hair</Label>
            <Input
              placeholder="e.g., Short brown, curly"
              value={formData.hairDescription}
              onChange={(e) => updateField("hairDescription", e.target.value)}
              className="bg-muted/50 border-border/50 focus:border-primary/50"
            />
          </div>

          <div className="space-y-2">
            <Label className="text-muted-foreground">Eye Color</Label>
            <Select value={formData.eyeColor} onValueChange={(v) => updateField("eyeColor", v)}>
              <SelectTrigger className="bg-muted/50 border-border/50">
                <SelectValue placeholder="Select" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="brown">Brown</SelectItem>
                <SelectItem value="blue">Blue</SelectItem>
                <SelectItem value="green">Green</SelectItem>
                <SelectItem value="hazel">Hazel</SelectItem>
                <SelectItem value="gray">Gray</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      {/* Outfit Section */}
      <div className="space-y-4">
        <div className="flex items-center gap-2 text-primary mb-4">
          <Camera className="w-5 h-5" />
          <h3 className="font-semibold text-lg">Professional Attire</h3>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label className="text-muted-foreground">Shirt Style</Label>
            <Select value={formData.shirtStyle} onValueChange={(v) => updateField("shirtStyle", v)}>
              <SelectTrigger className="bg-muted/50 border-border/50">
                <SelectValue placeholder="Select" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="crisp white dress shirt">White Dress Shirt</SelectItem>
                <SelectItem value="light blue dress shirt">Light Blue Shirt</SelectItem>
                <SelectItem value="navy blue dress shirt">Navy Shirt</SelectItem>
                <SelectItem value="professional blouse">Professional Blouse</SelectItem>
                <SelectItem value="casual button-down">Casual Button-Down</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label className="text-muted-foreground">Jacket Style</Label>
            <Select value={formData.jacketStyle} onValueChange={(v) => updateField("jacketStyle", v)}>
              <SelectTrigger className="bg-muted/50 border-border/50">
                <SelectValue placeholder="Select" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="charcoal suit jacket">Charcoal Suit</SelectItem>
                <SelectItem value="navy blazer">Navy Blazer</SelectItem>
                <SelectItem value="black suit jacket">Black Suit</SelectItem>
                <SelectItem value="no jacket">No Jacket</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
        <p className="text-xs text-muted-foreground/70">
          Select your preferred professional outfit for the headshot.
        </p>
      </div>

      <Button 
        type="submit" 
        variant="gradient" 
        size="xl" 
        className="w-full"
        disabled={isLoading}
      >
        {isLoading ? (
          <>
            <div className="w-5 h-5 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
            Generating...
          </>
        ) : (
          <>
            <Sparkles className="w-5 h-5" />
            Generate Headshot
          </>
        )}
      </Button>
    </form>
  );
}
