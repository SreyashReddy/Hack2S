import { ArrowRight, Brain, CheckCircle2 } from "lucide-react";

const SolutionSlide = () => {
  const features = ["NLP", "Embeddings", "Fuzzy Matching", "Dashboard"];

  return (
    <div className="h-full flex flex-col">
      <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-12">
        Our AI Engine Standardizes Everything
      </h2>
      
      <div className="flex-1 flex flex-col justify-center">
        {/* Pipeline Diagram */}
        <div className="flex items-center justify-center gap-4 mb-12">
          <div className="flex-1 max-w-xs p-6 bg-muted rounded-lg text-center">
            <p className="text-sm font-medium text-muted-foreground mb-1">Input</p>
            <p className="font-semibold text-foreground">PO CSV</p>
          </div>
          
          <ArrowRight className="w-8 h-8 text-primary flex-shrink-0" />
          
          <div className="flex-1 max-w-xs p-6 bg-primary/10 rounded-lg text-center border-2 border-primary/20">
            <Brain className="w-8 h-8 text-primary mx-auto mb-2" />
            <p className="font-semibold text-foreground">AI Engine</p>
          </div>
          
          <ArrowRight className="w-8 h-8 text-primary flex-shrink-0" />
          
          <div className="flex-1 max-w-xs p-6 bg-success/10 rounded-lg text-center border-2 border-success/20">
            <CheckCircle2 className="w-8 h-8 text-success mx-auto mb-2" />
            <p className="text-sm font-medium text-muted-foreground mb-1">Output</p>
            <p className="font-semibold text-foreground">Standardized Items + Prices</p>
          </div>
        </div>

        {/* Features */}
        <div className="flex flex-wrap justify-center gap-3">
          {features.map((feature, index) => (
            <div
              key={index}
              className="px-4 py-2 bg-primary/5 border border-primary/20 rounded-full"
            >
              <span className="text-sm font-medium text-primary">{feature}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SolutionSlide;
