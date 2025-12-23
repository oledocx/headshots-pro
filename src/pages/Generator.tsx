import { useState } from "react";
import { Link } from "react-router-dom";
import { HeadshotForm } from "@/components/HeadshotForm";
import { HeadshotResult } from "@/components/HeadshotResult";
import { LoadingState } from "@/components/LoadingState";
import { PreviewPlaceholder } from "@/components/PreviewPlaceholder";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { Sparkles, ArrowLeft } from "lucide-react";

interface HeadshotFormData {
  description: string;
  gender: string;
  ageRange: string;
  ethnicity: string;
  hairDescription: string;
  eyeColor: string;
  shirtStyle: string;
  jacketStyle: string;
  style?: string;
  professionCategory?: string;
  sportType?: string;
  bodyType?: string;
  athleticVibe?: string;
}

const Generator = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);

  const generateHeadshot = async (data: HeadshotFormData) => {
    setIsLoading(true);
    
    try {
      const response = await fetch(`${import.meta.env.VITE_SUPABASE_URL}/functions/v1/generate-headshot`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY}`,
        },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Failed to generate headshot");
      }

      const result = await response.json();
      setGeneratedImage(result.imageUrl);
      toast.success("Your professional headshot is ready!");
    } catch (error) {
      console.error("Generation error:", error);
      toast.error(error instanceof Error ? error.message : "Failed to generate headshot. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setGeneratedImage(null);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Simple Header */}
      <header className="border-b border-border/50 bg-background/80 backdrop-blur-lg sticky top-0 z-50">
        <div className="container py-4">
          <div className="flex items-center justify-between">
            <Link to="/" className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors">
              <ArrowLeft className="w-4 h-4" />
              <span className="text-sm">Back to Home</span>
            </Link>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-primary/60 flex items-center justify-center">
                <Sparkles className="w-4 h-4 text-primary-foreground" />
              </div>
              <span className="font-semibold text-foreground">AI Headshots Pro</span>
            </div>
            <div className="w-24" /> {/* Spacer for centering */}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container py-8">
        <div className="max-w-6xl mx-auto">
          {/* Page Title */}
          <div className="text-center mb-8">
            <h1 className="text-2xl md:text-3xl font-bold text-foreground mb-2">
              Create Your Headshot
            </h1>
            <p className="text-muted-foreground">
              Customize your professional photo in just a few steps
            </p>
          </div>

          <div className="grid lg:grid-cols-5 gap-8 items-start">
            {/* Form Card */}
            <div className="lg:col-span-3 glass-card rounded-2xl p-6 md:p-8">
              <HeadshotForm onSubmit={generateHeadshot} isLoading={isLoading} />
            </div>

            {/* Preview Panel */}
            <div className="lg:col-span-2 lg:sticky lg:top-24">
              <div className="glass-card rounded-2xl p-6">
                <div className="mb-4">
                  <h2 className="text-xl font-semibold text-foreground mb-1">Your Headshot</h2>
                  <p className="text-sm text-muted-foreground">Preview will appear here</p>
                </div>
                
                {isLoading ? (
                  <LoadingState />
                ) : generatedImage ? (
                  <HeadshotResult imageUrl={generatedImage} onReset={handleReset} />
                ) : (
                  <PreviewPlaceholder />
                )}
              </div>

              {/* Quick Tips */}
              <div className="mt-6 glass-card rounded-xl p-4">
                <h3 className="text-sm font-medium text-foreground mb-2">Quick Tips</h3>
                <ul className="space-y-2 text-xs text-muted-foreground">
                  <li>• Be specific about your appearance details</li>
                  <li>• Choose a style that matches your industry</li>
                  <li>• Professional attire creates the best results</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Generator;
