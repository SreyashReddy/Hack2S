import { useState } from 'react';
import coastalHero from '@/assests/coastal-hero.png';

const alertsData = [
  { id: 1, type: 'Tsunami Warning', severity: 'CRITICAL', location: 'Andaman Islands', time: '2 min ago' },
  { id: 2, type: 'Storm Surge Alert', severity: 'WARNING', location: 'Chennai Coast', time: '15 min ago' },
  { id: 3, type: 'Coastal Flood Watch', severity: 'WATCH', location: 'Goa Coast', time: '1 hr ago' },
];

const recentReports = [
  {
    id: 1, user: 'Capt. Kumar', role: 'Vessel Vizag',
    type: 'Unusual wave patterns observed near sector 4.', time: '5 min ago',
    avatar: 'https://images.unsplash.com/photo-1544168190-79c17527004f?w=100&fit=crop',
  },
  {
    id: 2, user: 'Lt. Menon', role: 'Coast Guard',
    type: 'Rapid water recession detected. Possible surge.', time: '12 min ago',
    avatar: 'https://images.unsplash.com/photo-1600486913747-55e5470d6f40?w=100&fit=crop',
  },
  {
   id: 3, user: 'Dr. S. Ray', role: 'Oceanographer',
    type: 'Salinity levels spiking in North Sector.', time: '28 min ago',
    avatar: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=150&h=150&fit=crop',
  },
  {
    id: 4, user: 'A. Sharma', role: 'Port Authority',
    type: 'Debris blocking North channel entrance.', time: '40 min ago',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&fit=crop',
  },
];

const stats = [
  { label: 'Live Alerts', value: '03', trend: '+1', img: 'https://images.unsplash.com/photo-1505118380757-91f5f5632de0?w=400' },
  { label: 'Field Logs', value: '47', trend: '+12', img: 'https://images.unsplash.com/photo-1567899378494-47b22a2ae96a?w=400' },
  { label: 'Signals', value: '1.2k', trend: '+340', img: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=400' },
  { label: 'Uptime', value: '98%', trend: 'Stable', img: 'https://images.unsplash.com/photo-1505144808419-1957a94ca61e?w=400' },
];

const Dashboard = () => {
  const [selectedAlert, setSelectedAlert] = useState<number | null>(null);

  // High contrast card for white background
  const cardBase = "bg-white border border-slate-200 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] rounded-[2rem] transition-all duration-500 hover:shadow-xl";

  return (
    <div className="min-h-screen pb-16 bg-white font-sans selection:bg-blue-600 selection:text-white text-slate-900">
      <div className="max-w-7xl mx-auto px-6 pt-6">

        {/* ── Hero Section ── */}
        <div className="relative w-full rounded-[2.5rem] overflow-hidden mb-10 shadow-xl" style={{ height: '400px' }}>
          <img 
            src={coastalHero} 
            alt="Dashboard Hero" 
            className="w-full h-full object-cover"
            onError={(e) => { (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1439405326854-014607f694d7?w=1200'; }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/40 to-transparent" />
          <div className="absolute bottom-10 left-10 right-10">
            <h1 className="text-6xl font-black text-white tracking-tighter uppercase mb-2">Coastal<span className="text-blue-400">Nexus</span></h1>
            <p className="text-slate-200 max-w-md font-medium">Strategic maritime intelligence and real-time threat detection interface.</p>
          </div>
        </div>

        {/* ── Stats Grid ── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          {stats.map((s, idx) => (
            <div key={idx} className={`${cardBase} overflow-hidden group border-none relative h-40`}>
              <img src={s.img} className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
              <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-[2px]" />
              <div className="relative p-6 h-full flex flex-col justify-between">
                <div className="flex justify-between items-start">
                  <span className="text-[10px] font-black text-blue-400 uppercase tracking-widest">{s.label}</span>
                  <span className="text-[9px] font-bold bg-white/10 text-white px-2 py-1 rounded backdrop-blur-md">{s.trend}</span>
                </div>
                <p className="text-4xl font-black text-white tracking-tighter">{s.value}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-12 gap-8">
          {/* ── Alerts Feed ── */}
          <div className="lg:col-span-4">
            <div className={`${cardBase} p-8`}>
              <h2 className="text-xs font-black uppercase tracking-[0.2em] mb-6 text-slate-400">Priority Alerts</h2>
              <div className="space-y-4">
                {alertsData.map((alert) => (
                  <div 
                    key={alert.id}
                    onClick={() => setSelectedAlert(selectedAlert === alert.id ? null : alert.id)}
                    className={`p-5 rounded-3xl border-2 transition-all cursor-pointer ${
                      selectedAlert === alert.id ? 'bg-blue-50 border-blue-500' : 'bg-slate-50 border-transparent hover:border-slate-200'
                    }`}
                  >
                    <div className="flex justify-between items-center mb-2">
                      <span className={`text-[9px] font-black px-2 py-1 rounded ${
                        alert.severity === 'CRITICAL' ? 'bg-red-500 text-white' : 'bg-amber-500 text-white'
                      }`}>{alert.severity}</span>
                      <span className="text-[10px] font-bold text-slate-600">{alert.time}</span>
                    </div>
                    <h3 className="font-black text-sm">{alert.type}</h3>
                    <p className="text-[10px] font-bold text-slate-400 mt-1 uppercase tracking-tighter">📍 {alert.location}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* ── Field Intelligence ── */}
          <div className="lg:col-span-8">
            <div className={`${cardBase} p-8 md:p-10`}>
              <div className="flex justify-between items-center mb-10">
                <h2 className="text-2xl font-black tracking-tighter uppercase">Intelligence Logs</h2>
                <button className="bg-slate-900 text-white text-[10px] font-black uppercase tracking-widest px-6 py-3 rounded-xl hover:bg-blue-600 transition-colors">New Report</button>
              </div>
              
              <div className="grid md:grid-cols-2 gap-6">
                {recentReports.map((report) => (
                  <div key={report.id} className="p-6 rounded-[2rem] bg-slate-50 border border-slate-100 group hover:bg-white hover:shadow-lg transition-all">
                    <div className="flex items-center gap-4 mb-4">
                      <img src={report.avatar} className="w-12 h-12 rounded-xl object-cover" alt={report.user} />
                      <div>
                        <h4 className="font-black text-sm leading-none mb-1">{report.user}</h4>
                        <p className="text-[9px] font-black text-blue-600 uppercase tracking-widest">{report.role}</p>
                      </div>
                    </div>
                    <p className="text-xs font-medium text-slate-700 italic mb-4 leading-relaxed">"{report.type}"</p>
                    <div className="flex justify-between items-center border-t border-slate-200 pt-4">
                      <span className="text-[10px] font-black text-slate-900 uppercase tracking-widest">{report.time}</span>
                      <span className="text-[10px] font-black text-blue-500 uppercase cursor-pointer">Verify →</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;