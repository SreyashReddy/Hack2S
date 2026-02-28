import { Upload, Brain, Network, BarChart3 } from "lucide-react";

const WorkflowSlide = () => {
  const steps = [
    {
      icon: Upload,
      title: "Upload CSV",
      description: "item, vendor, price, date",
      color: "text-primary bg-primary/10",
    },
    {
      icon: Brain,
      title: "NLP + Embeddings",
      description: "normalize text",
      color: "text-secondary bg-secondary/10",
    },
    {
      icon: Network,
      title: "Clustering / Match",
      description: "group identical items",
      color: "text-accent bg-accent/10",
    },
    {
      icon: BarChart3,
      title: "Price Engine + Dashboard",
      description: "cheapest vendor, trends, alerts",
      color: "text-success bg-success/10",
    },
  ];

  return (
    <div className="h-full flex flex-col">
      <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-12">
        How It Works
      </h2>
      
      <div className="flex-1 flex items-center">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 w-full">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <div
                key={index}
                className="flex flex-col items-center text-center p-6 rounded-xl border-2 border-slide-border hover:border-primary/30 transition-colors"
              >
                <div className={`w-16 h-16 rounded-2xl ${step.color} flex items-center justify-center mb-4`}>
                  <Icon className="w-8 h-8" />
                </div>
                <h3 className="text-lg font-bold text-foreground mb-2">
                  {step.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {step.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default WorkflowSlide;
