import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

const hazardReports = [
  { id: 'HR-001', date: '2026-02-14', type: 'Storm Surge', region: 'Chennai Coast', severity: 'critical', status: 'Active', source: 'INCOIS Sensor', reports: 23 },
  { id: 'HR-002', date: '2026-02-13', type: 'High Waves', region: 'Goa Coast', severity: 'warning', status: 'Monitoring', source: 'Citizen Report', reports: 12 },
  { id: 'HR-003', date: '2026-02-13', type: 'Cyclone Warning', region: 'Bay of Bengal', severity: 'critical', status: 'Active', source: 'IMD', reports: 45 },
  { id: 'HR-004', date: '2026-02-12', type: 'Coastal Flooding', region: 'Puri, Odisha', severity: 'warning', status: 'Resolved', source: 'Citizen Report', reports: 18 },
  { id: 'HR-005', date: '2026-02-12', type: 'Tsunami Alert', region: 'Andaman Sea', severity: 'critical', status: 'Resolved', source: 'Seismometer', reports: 67 },
  { id: 'HR-006', date: '2026-02-11', type: 'Erosion', region: 'Kerala Coast', severity: 'info', status: 'Monitoring', source: 'Citizen Report', reports: 8 },
  { id: 'HR-007', date: '2026-02-10', type: 'Unusual Currents', region: 'Vizag', severity: 'info', status: 'Resolved', source: 'Fishermen Assoc.', reports: 5 },
  { id: 'HR-008', date: '2026-02-09', type: 'Storm Surge', region: 'Mumbai Coast', severity: 'warning', status: 'Resolved', source: 'INCOIS Sensor', reports: 31 },
];

const citizenSubmissions = [
  { id: 'CR-001', date: '2026-02-14', reporter: 'Fisherman - Vizag', type: 'Unusual Waves', location: '17.7°N, 83.2°E', status: 'Verified', priority: 'high' },
  { id: 'CR-002', date: '2026-02-14', reporter: 'Coast Guard - Chennai', type: 'Water Recession', location: '13.0°N, 80.2°E', status: 'Verified', priority: 'critical' },
  { id: 'CR-003', date: '2026-02-14', reporter: 'Citizen - Puri', type: 'Strong Currents', location: '19.8°N, 85.8°E', status: 'Pending', priority: 'medium' },
  { id: 'CR-004', date: '2026-02-13', reporter: 'NGO Worker - Kochi', type: 'Flooding', location: '9.9°N, 76.2°E', status: 'Verified', priority: 'high' },
  { id: 'CR-005', date: '2026-02-13', reporter: 'Harbor Master - Tuticorin', type: 'Tidal Anomaly', location: '8.8°N, 78.1°E', status: 'Rejected', priority: 'low' },
  { id: 'CR-006', date: '2026-02-12', reporter: 'Fisherman - Kakinada', type: 'Sea Color Change', location: '16.9°N, 82.2°E', status: 'Pending', priority: 'medium' },
];

const severityBadge = (s: string) => {
  if (s === 'critical') return 'bg-destructive text-destructive-foreground';
  if (s === 'warning') return 'bg-warning text-warning-foreground';
  return 'bg-accent text-accent-foreground';
};

const statusBadge = (s: string) => {
  if (s === 'Active') return 'bg-destructive/10 text-destructive border-destructive/20';
  if (s === 'Monitoring') return 'bg-warning/10 text-warning border-warning/20';
  if (s === 'Verified') return 'bg-success/10 text-success border-success/20';
  if (s === 'Rejected') return 'bg-muted text-muted-foreground border-border';
  if (s === 'Pending') return 'bg-primary/10 text-primary border-primary/20';
  return 'bg-muted text-muted-foreground border-border';
};

const AllReports = () => {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all');

  const filteredHazards = hazardReports.filter(
    (r) =>
      (filter === 'all' || r.status.toLowerCase() === filter) &&
      (r.type.toLowerCase().includes(search.toLowerCase()) ||
        r.region.toLowerCase().includes(search.toLowerCase()) ||
        r.id.toLowerCase().includes(search.toLowerCase()))
  );

  const filteredCitizen = citizenSubmissions.filter(
    (r) =>
      r.reporter.toLowerCase().includes(search.toLowerCase()) ||
      r.type.toLowerCase().includes(search.toLowerCase()) ||
      r.location.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-foreground">All Reports</h1>
          <p className="text-sm text-muted-foreground mt-1">Complete view of hazard events and citizen submissions.</p>
        </div>
        <Button variant="outline" size="sm" className="gap-1.5 self-start">
          <span className="material-symbols-outlined text-[16px]">download</span>
          Export CSV
        </Button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Total Events', value: hazardReports.length.toString(), icon: 'crisis_alert', color: 'text-destructive' },
          { label: 'Active Now', value: hazardReports.filter((r) => r.status === 'Active').length.toString(), icon: 'warning', color: 'text-warning' },
          { label: 'Citizen Reports', value: citizenSubmissions.length.toString(), icon: 'groups', color: 'text-primary' },
          { label: 'Verified', value: citizenSubmissions.filter((r) => r.status === 'Verified').length.toString(), icon: 'verified', color: 'text-success' },
        ].map((s) => (
          <Card key={s.label}>
            <CardContent className="p-4 flex items-center gap-3">
              <span className={`material-symbols-outlined ${s.color}`}>{s.icon}</span>
              <div>
                <p className="text-xl font-black text-foreground">{s.value}</p>
                <p className="text-xs text-muted-foreground">{s.label}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Input
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search reports by ID, type, region, reporter..."
        className="max-w-md"
      />

      <Tabs defaultValue="hazards" className="space-y-4">
        <TabsList>
          <TabsTrigger value="hazards">Hazard Events</TabsTrigger>
          <TabsTrigger value="citizen">Citizen Submissions</TabsTrigger>
        </TabsList>

        <TabsContent value="hazards">
          <Card>
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-base">Hazard Events</CardTitle>
                <div className="flex gap-2">
                  {['all', 'active', 'monitoring', 'resolved'].map((f) => (
                    <Button
                      key={f}
                      variant={filter === f ? 'default' : 'outline'}
                      size="sm"
                      onClick={() => setFilter(f)}
                      className="text-xs capitalize"
                    >
                      {f}
                    </Button>
                  ))}
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>ID</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Region</TableHead>
                    <TableHead>Severity</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Source</TableHead>
                    <TableHead className="text-right">Reports</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredHazards.map((r) => (
                    <TableRow key={r.id} className="cursor-pointer hover:bg-muted/50">
                      <TableCell className="font-mono text-xs font-semibold">{r.id}</TableCell>
                      <TableCell className="text-xs text-muted-foreground">{r.date}</TableCell>
                      <TableCell className="text-sm font-medium">{r.type}</TableCell>
                      <TableCell className="text-sm">{r.region}</TableCell>
                      <TableCell><Badge className={severityBadge(r.severity)}>{r.severity}</Badge></TableCell>
                      <TableCell><Badge variant="outline" className={statusBadge(r.status)}>{r.status}</Badge></TableCell>
                      <TableCell className="text-xs text-muted-foreground">{r.source}</TableCell>
                      <TableCell className="text-right text-sm font-semibold">{r.reports}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="citizen">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base">Citizen Submissions</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>ID</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Reporter</TableHead>
                    <TableHead>Hazard Type</TableHead>
                    <TableHead>Coordinates</TableHead>
                    <TableHead>Priority</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredCitizen.map((r) => (
                    <TableRow key={r.id} className="cursor-pointer hover:bg-muted/50">
                      <TableCell className="font-mono text-xs font-semibold">{r.id}</TableCell>
                      <TableCell className="text-xs text-muted-foreground">{r.date}</TableCell>
                      <TableCell className="text-sm font-medium">{r.reporter}</TableCell>
                      <TableCell className="text-sm">{r.type}</TableCell>
                      <TableCell className="text-xs font-mono text-muted-foreground">{r.location}</TableCell>
                      <TableCell><Badge className={severityBadge(r.priority === 'critical' ? 'critical' : r.priority === 'high' ? 'warning' : 'info')}>{r.priority}</Badge></TableCell>
                      <TableCell><Badge variant="outline" className={statusBadge(r.status)}>{r.status}</Badge></TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default AllReports;
