import { TrendingDown, Clock, Bell } from "lucide-react";

const ImpactSlide = () => {
  const impacts = [
    {
      icon: TrendingDown,
      title: "Save 5–15% on procurement",
      color: "text-success bg-success/10",
    },
    {
      icon: Clock,
      title: "Automate item matching",
      color: "text-primary bg-primary/10",
    },
    {
      icon: Bell,
      title: "Real-time alerts for anomalies",
      color: "text-secondary bg-secondary/10",
    },
  ];

  return (
    <div className="h-full flex flex-col">
      <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-12">
        Business Impact
      </h2>
      
      <div className="flex-1 flex items-center justify-center">
        <div className="w-full max-w-4xl">
          {/* Chart Visualization */}
          <div className="mb-12 p-8 bg-card rounded-xl border-2 border-slide-border">
            <div className="flex items-end justify-around h-48 gap-4">
              <div className="flex flex-col items-center gap-2 flex-1">
                <div className="w-full bg-muted/50 h-32 rounded-t-lg" />
                <span className="text-sm font-medium text-muted-foreground">Before</span>
              </div>
              <div className="flex flex-col items-center gap-2 flex-1">
                <div className="w-full bg-success h-48 rounded-t-lg animate-scale-in" />
                <span className="text-sm font-medium text-success">After</span>
              </div>
            </div>
            <p className="text-center mt-4 text-sm font-semibold text-foreground">
              Cost Reduction
            </p>
          </div>

          {/* Impact Points */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {impacts.map((impact, index) => {
              const Icon = impact.icon;
              return (
                <div
                  key={index}
                  className="flex flex-col items-center text-center p-6 rounded-xl bg-card border-2 border-slide-border"
                >
                  <div className={`w-12 h-12 rounded-xl ${impact.color} flex items-center justify-center mb-3`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <p className="text-sm font-semibold text-foreground leading-relaxed">
                    {impact.title}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ImpactSlide;
