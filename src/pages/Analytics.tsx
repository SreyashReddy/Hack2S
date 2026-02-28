import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell, AreaChart, Area } from 'recharts';

const monthlyAlerts = [
  { month: 'Aug', tsunami: 2, storm: 5, flood: 8, cyclone: 1 },
  { month: 'Sep', tsunami: 1, storm: 12, flood: 15, cyclone: 3 },
  { month: 'Oct', tsunami: 0, storm: 8, flood: 11, cyclone: 5 },
  { month: 'Nov', tsunami: 3, storm: 14, flood: 20, cyclone: 7 },
  { month: 'Dec', tsunami: 1, storm: 6, flood: 9, cyclone: 2 },
  { month: 'Jan', tsunami: 0, storm: 3, flood: 5, cyclone: 1 },
  { month: 'Feb', tsunami: 2, storm: 7, flood: 12, cyclone: 4 },
];

const citizenReportsTrend = [
  { week: 'W1', reports: 32, verified: 24 },
  { week: 'W2', reports: 45, verified: 38 },
  { week: 'W3', reports: 28, verified: 20 },
  { week: 'W4', reports: 67, verified: 52 },
  { week: 'W5', reports: 53, verified: 41 },
  { week: 'W6', reports: 72, verified: 60 },
  { week: 'W7', reports: 48, verified: 39 },
];

const hazardDistribution = [
  { name: 'Storm Surge', value: 35, color: 'hsl(199, 89%, 42%)' },
  { name: 'Flooding', value: 28, color: 'hsl(187, 69%, 45%)' },
  { name: 'Cyclone', value: 18, color: 'hsl(36, 100%, 45%)' },
  { name: 'Tsunami', value: 12, color: 'hsl(0, 84%, 52%)' },
  { name: 'Erosion', value: 7, color: 'hsl(193, 82%, 31%)' },
];

const responseTimeData = [
  { day: 'Mon', time: 4.2 },
  { day: 'Tue', time: 3.8 },
  { day: 'Wed', time: 5.1 },
  { day: 'Thu', time: 3.2 },
  { day: 'Fri', time: 2.9 },
  { day: 'Sat', time: 6.4 },
  { day: 'Sun', time: 5.7 },
];

const regionData = [
  { name: 'Tamil Nadu Coast', alerts: 42, reports: 156, risk: 'high' },
  { name: 'Andhra Pradesh', alerts: 28, reports: 98, risk: 'medium' },
  { name: 'Kerala Coast', alerts: 15, reports: 67, risk: 'medium' },
  { name: 'Odisha Coast', alerts: 35, reports: 120, risk: 'high' },
  { name: 'Gujarat Coast', alerts: 12, reports: 45, risk: 'low' },
  { name: 'Andaman & Nicobar', alerts: 22, reports: 34, risk: 'high' },
];

const riskColor = (r: string) => {
  if (r === 'high') return 'bg-destructive text-destructive-foreground';
  if (r === 'medium') return 'bg-warning text-warning-foreground';
  return 'bg-success text-success-foreground';
};

const Analytics = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <div>
        <h1 className="text-2xl font-black text-foreground">Analytics</h1>
        <p className="text-sm text-muted-foreground mt-1">Comprehensive ocean hazard data insights and trends.</p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Total Alerts (30d)', value: '127', change: '+12%', up: true, icon: 'notifications' },
          { label: 'Citizen Reports', value: '345', change: '+28%', up: true, icon: 'groups' },
          { label: 'Avg Response Time', value: '4.2 min', change: '-15%', up: false, icon: 'schedule' },
          { label: 'Verification Rate', value: '78%', change: '+5%', up: true, icon: 'verified' },
        ].map((m) => (
          <Card key={m.label} className="hover-lift">
            <CardContent className="p-5">
              <div className="flex items-center justify-between mb-3">
                <span className="material-symbols-outlined text-primary">{m.icon}</span>
                <span className={`text-xs font-bold ${m.up ? 'text-success' : 'text-destructive'}`}>
                  {m.change}
                </span>
              </div>
              <p className="text-2xl font-black text-foreground">{m.value}</p>
              <p className="text-xs text-muted-foreground">{m.label}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <Tabs defaultValue="alerts" className="space-y-4">
        <TabsList>
          <TabsTrigger value="alerts">Alert Trends</TabsTrigger>
          <TabsTrigger value="reports">Citizen Reports</TabsTrigger>
          <TabsTrigger value="response">Response Time</TabsTrigger>
        </TabsList>

        <TabsContent value="alerts">
          <div className="grid lg:grid-cols-3 gap-6">
            <Card className="lg:col-span-2">
              <CardHeader className="pb-2">
                <CardTitle className="text-base">Monthly Alert Breakdown</CardTitle>
                <CardDescription>Alerts by hazard type over the past 7 months</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={320}>
                  <BarChart data={monthlyAlerts}>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                    <XAxis dataKey="month" tick={{ fontSize: 12, fill: 'hsl(var(--muted-foreground))' }} />
                    <YAxis tick={{ fontSize: 12, fill: 'hsl(var(--muted-foreground))' }} />
                    <Tooltip contentStyle={{ background: 'hsl(var(--card))', border: '1px solid hsl(var(--border))', borderRadius: '8px', fontSize: 12 }} />
                    <Bar dataKey="storm" fill="hsl(199, 89%, 42%)" radius={[2, 2, 0, 0]} name="Storm Surge" />
                    <Bar dataKey="flood" fill="hsl(187, 69%, 45%)" radius={[2, 2, 0, 0]} name="Flooding" />
                    <Bar dataKey="cyclone" fill="hsl(36, 100%, 45%)" radius={[2, 2, 0, 0]} name="Cyclone" />
                    <Bar dataKey="tsunami" fill="hsl(0, 84%, 52%)" radius={[2, 2, 0, 0]} name="Tsunami" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-base">Hazard Distribution</CardTitle>
                <CardDescription>Current period breakdown</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={200}>
                  <PieChart>
                    <Pie
                      data={hazardDistribution}
                      cx="50%"
                      cy="50%"
                      innerRadius={50}
                      outerRadius={80}
                      dataKey="value"
                      paddingAngle={3}
                    >
                      {hazardDistribution.map((entry) => (
                        <Cell key={entry.name} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
                <div className="space-y-2 mt-4">
                  {hazardDistribution.map((h) => (
                    <div key={h.name} className="flex items-center justify-between text-xs">
                      <span className="flex items-center gap-2">
                        <span className="size-2 rounded-full" style={{ background: h.color }}></span>
                        <span className="text-foreground font-medium">{h.name}</span>
                      </span>
                      <span className="text-muted-foreground">{h.value}%</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="reports">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-base">Citizen Reports vs Verified Reports</CardTitle>
              <CardDescription>Weekly trend of community submissions</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={320}>
                <AreaChart data={citizenReportsTrend}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="week" tick={{ fontSize: 12, fill: 'hsl(var(--muted-foreground))' }} />
                  <YAxis tick={{ fontSize: 12, fill: 'hsl(var(--muted-foreground))' }} />
                  <Tooltip contentStyle={{ background: 'hsl(var(--card))', border: '1px solid hsl(var(--border))', borderRadius: '8px', fontSize: 12 }} />
                  <Area type="monotone" dataKey="reports" stroke="hsl(199, 89%, 42%)" fill="hsl(199, 89%, 42% / 0.2)" name="Total Reports" />
                  <Area type="monotone" dataKey="verified" stroke="hsl(162, 69%, 40%)" fill="hsl(162, 69%, 40% / 0.2)" name="Verified" />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="response">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-base">Average Response Time (minutes)</CardTitle>
              <CardDescription>Time from report to acknowledgement</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={320}>
                <LineChart data={responseTimeData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="day" tick={{ fontSize: 12, fill: 'hsl(var(--muted-foreground))' }} />
                  <YAxis tick={{ fontSize: 12, fill: 'hsl(var(--muted-foreground))' }} />
                  <Tooltip contentStyle={{ background: 'hsl(var(--card))', border: '1px solid hsl(var(--border))', borderRadius: '8px', fontSize: 12 }} />
                  <Line type="monotone" dataKey="time" stroke="hsl(199, 89%, 42%)" strokeWidth={2} dot={{ fill: 'hsl(199, 89%, 42%)' }} name="Response Time" />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Regional Breakdown */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base flex items-center gap-2">
            <span className="material-symbols-outlined text-primary">location_on</span>
            Regional Risk Assessment
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {regionData.map((region) => (
              <div key={region.name} className="flex items-center gap-4">
                <div className="w-40 shrink-0">
                  <p className="text-sm font-semibold text-foreground">{region.name}</p>
                </div>
                <div className="flex-1">
                  <Progress value={(region.alerts / 50) * 100} className="h-2" />
                </div>
                <div className="w-16 text-right">
                  <p className="text-xs text-muted-foreground">{region.alerts} alerts</p>
                </div>
                <Badge className={riskColor(region.risk)}>{region.risk}</Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Analytics;
