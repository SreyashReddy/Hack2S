import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import TitleSlide from "@/components/slides/TitleSlide";
import ProblemSlide from "@/components/slides/ProblemSlide";
import SolutionSlide from "@/components/slides/SolutionSlide";
import WorkflowSlide from "@/components/slides/WorkflowSlide";
import ImpactSlide from "@/components/slides/ImpactSlide";
import CTASlide from "@/components/slides/CTASlide";

const slides = [
  { id: 1, component: TitleSlide },
  { id: 2, component: ProblemSlide },
  { id: 3, component: SolutionSlide },
  { id: 4, component: WorkflowSlide },
  { id: 5, component: ImpactSlide },
  { id: 6, component: CTASlide },
];

const PitchDeck = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") nextSlide();
      if (e.key === "ArrowLeft") prevSlide();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const CurrentSlideComponent = slides[currentSlide].component;

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-4 md:p-8">
      {/* Slide Container */}
      <div className="relative w-full max-w-6xl aspect-[16/9] bg-slide-bg rounded-xl shadow-2xl border-2 border-slide-border overflow-hidden">
        <div className="absolute inset-0 p-8 md:p-12 lg:p-16">
          <CurrentSlideComponent />
        </div>

        {/* Navigation Buttons */}
        <Button
          onClick={prevSlide}
          variant="ghost"
          size="icon"
          className="absolute left-4 top-1/2 -translate-y-1/2 bg-card/80 hover:bg-card shadow-lg"
          disabled={currentSlide === 0}
        >
          <ChevronLeft className="h-6 w-6" />
        </Button>

        <Button
          onClick={nextSlide}
          variant="ghost"
          size="icon"
          className="absolute right-4 top-1/2 -translate-y-1/2 bg-card/80 hover:bg-card shadow-lg"
          disabled={currentSlide === slides.length - 1}
        >
          <ChevronRight className="h-6 w-6" />
        </Button>
      </div>

      {/* Slide Indicators */}
      <div className="flex gap-2 mt-6">
        {slides.map((slide, index) => (
          <button
            key={slide.id}
            onClick={() => setCurrentSlide(index)}
            className={`h-2 rounded-full transition-all ${
              index === currentSlide
                ? "w-8 bg-primary"
                : "w-2 bg-muted-foreground/30 hover:bg-muted-foreground/50"
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>

      {/* Slide Counter */}
      <div className="mt-4 text-sm text-muted-foreground">
        Slide {currentSlide + 1} of {slides.length}
      </div>
    </div>
  );
};

export default PitchDeck;
