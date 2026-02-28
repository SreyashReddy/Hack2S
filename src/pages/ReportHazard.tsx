import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';

const hazardTypes = [
  { id: 'tsunami', label: 'Tsunami Signs', icon: 'tsunami', desc: 'Water recession, unusual waves' },
  { id: 'storm_surge', label: 'Storm Surge', icon: 'storm', desc: 'Coastal flooding, high tides' },
  { id: 'cyclone', label: 'Cyclone', icon: 'cyclone', desc: 'Strong winds, heavy rain' },
  { id: 'flooding', label: 'Coastal Flooding', icon: 'flood', desc: 'Rising water levels' },
  { id: 'erosion', label: 'Erosion', icon: 'landscape', desc: 'Land/beach erosion' },
  { id: 'other', label: 'Other', icon: 'warning', desc: 'Any other ocean hazard' },
];

const ReportHazard = () => {
  const { toast } = useToast();
  const [selected, setSelected] = useState('');
  const [location, setLocation] = useState('');
  const [description, setDescription] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: 'Report Submitted',
      description: 'Thank you! Your hazard report has been sent to INCOIS for verification.',
    });
    setSelected('');
    setLocation('');
    setDescription('');
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      <div>
        <h1 className="text-2xl font-black text-foreground">Report a Hazard</h1>
        <p className="text-sm text-muted-foreground mt-1">Help INCOIS verify ground-level conditions by reporting what you observe.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Hazard Type Selection */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base">What are you observing?</CardTitle>
            <CardDescription>Select the type of hazard</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {hazardTypes.map((type) => (
                <button
                  key={type.id}
                  type="button"
                  onClick={() => setSelected(type.id)}
                  className={`p-4 rounded-xl border-2 text-left transition-all ${
                    selected === type.id
                      ? 'border-primary bg-primary/5'
                      : 'border-border hover:border-primary/30 hover:bg-muted/50'
                  }`}
                >
                  <span className={`material-symbols-outlined text-2xl mb-2 ${selected === type.id ? 'text-primary' : 'text-muted-foreground'}`}>
                    {type.icon}
                  </span>
                  <p className="text-sm font-semibold text-foreground">{type.label}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">{type.desc}</p>
                </button>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Location & Description */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base">Details</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="text-sm font-medium text-foreground mb-1.5 block">Location</label>
              <Input
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="e.g., Marina Beach, Chennai"
                required
              />
            </div>
            <div>
              <label className="text-sm font-medium text-foreground mb-1.5 block">Description</label>
              <Textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Describe what you're observing..."
                rows={4}
                required
              />
            </div>
            <Button type="submit" className="w-full" disabled={!selected}>
              <span className="material-symbols-outlined text-[18px]">send</span>
              Submit Report
            </Button>
          </CardContent>
        </Card>
      </form>
    </div>
  );
};

export default ReportHazard;
