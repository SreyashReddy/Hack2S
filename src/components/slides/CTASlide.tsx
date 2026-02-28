import { QrCode, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";

const CTASlide = () => {
  return (
    <div className="h-full flex flex-col items-center justify-center text-center">
      <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
        See Our Live Demo
      </h2>
      
      <p className="text-xl text-muted-foreground mb-12">
        Experience the power of AI-driven procurement
      </p>

      {/* QR Code Placeholder */}
      <div className="w-48 h-48 bg-card rounded-2xl border-2 border-slide-border flex items-center justify-center mb-8 shadow-lg">
        <QrCode className="w-32 h-32 text-muted-foreground/30" />
      </div>

      <p className="text-sm text-muted-foreground mb-8">
        Scan to view the full presentation
      </p>

      <Button size="lg" className="gap-2">
        <ExternalLink className="w-5 h-5" />
        Visit Demo
      </Button>

      <div className="mt-12 text-muted-foreground">
        <p className="font-semibold">Team Innovation</p>
        <p className="text-sm mt-1">contact@procurement-ai.demo</p>
      </div>
    </div>
  );
};

export default CTASlide;
