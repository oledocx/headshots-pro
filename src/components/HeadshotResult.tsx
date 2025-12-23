import { Download, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";

interface HeadshotResultProps {
  imageUrl: string;
  onReset: () => void;
}

export function HeadshotResult({ imageUrl, onReset }: HeadshotResultProps) {
  const handleDownload = () => {
    const link = document.createElement("a");
    link.href = imageUrl;
    link.download = "professional-headshot.png";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="relative group">
        <div className="absolute -inset-1 bg-gradient-to-r from-primary/50 to-accent/50 rounded-2xl blur-xl opacity-50 group-hover:opacity-75 transition-opacity" />
        <div className="relative overflow-hidden rounded-xl border border-border/50">
          <img
            src={imageUrl}
            alt="Generated professional headshot"
            className="w-full aspect-[3/4] object-cover"
          />
        </div>
      </div>

      <div className="flex gap-3">
        <Button
          variant="gradient"
          size="lg"
          className="flex-1"
          onClick={handleDownload}
        >
          <Download className="w-4 h-4" />
          Download
        </Button>
        <Button
          variant="outline"
          size="lg"
          className="flex-1"
          onClick={onReset}
        >
          <RefreshCw className="w-4 h-4" />
          New Photo
        </Button>
      </div>
    </div>
  );
}
