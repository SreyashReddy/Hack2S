import { AlertCircle } from "lucide-react";

const ProblemSlide = () => {
  const items = [
    { text: '"SS bolt 10mm"', color: "bg-accent/20 border-accent" },
    { text: '"Stainless Steel Bolt 10 mm"', color: "bg-primary/10 border-primary/30" },
    { text: '"10mm SS fastener"', color: "bg-secondary/10 border-secondary/30" },
  ];

  return (
    <div className="h-full flex flex-col">
      <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-12">
        Procurement Data Is Messy
      </h2>
      
      <div className="flex-1 flex flex-col items-center justify-center gap-6">
        {items.map((item, index) => (
          <div
            key={index}
            className={`w-full max-w-xl p-6 rounded-lg border-2 ${item.color} shadow-sm transform -rotate-1 hover:rotate-0 transition-transform`}
          >
            <p className="text-lg md:text-xl font-medium text-foreground text-center">
              {item.text}
            </p>
          </div>
        ))}
        
        <div className="mt-8 flex items-center gap-3 text-destructive">
          <AlertCircle className="w-8 h-8" />
          <p className="text-lg font-semibold">Hard to match → No price comparison</p>
        </div>
      </div>
    </div>
  );
};

export default ProblemSlide;
