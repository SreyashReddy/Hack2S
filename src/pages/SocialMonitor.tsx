import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { Twitter, Facebook, MessageCircle, ShieldCheck, Zap, Search, MapPin, Radio, AlertTriangle } from 'lucide-react';

const socialPosts = [
  {
    id: 1, platform: 'twitter', user: '@coastal_watch', time: '2m ago',
    text: 'URGENT: Water receding significantly at Vizag beach. This is a classic tsunami precursor. Residents move to higher ground! #OceanAlert #Vizag',
    image: 'https://images.unsplash.com/photo-1519046904884-53103b34b206?w=800&q=80',
    sentiment: 'critical', relevance: 98, verified: true, location: 'Visakhapatnam, AP'
  },
  {
    id: 2, platform: 'twitter', user: '@fishermen_assoc', time: '12m ago',
    text: 'Heavy swells damaging small vessels in Kakinada harbor. Requesting immediate Coast Guard support. #StormSurge',
    image: 'https://images.unsplash.com/photo-1567899378494-47b22a2ae96a?w=800&q=80',
    sentiment: 'warning', relevance: 92, verified: true, location: 'Kakinada Port'
  },
  {
    id: 3, platform: 'facebook', user: 'Chennai Disaster Mgmt', time: '25m ago',
    text: 'CCTV footage shows seawater entering low-lying streets near Marina. Deployment of drainage pumps in progress.',
    image: 'https://images.unsplash.com/photo-1439405326854-014607f694d7?w=800&q=80',
    sentiment: 'warning', relevance: 88, verified: true, location: 'Marina Beach, TN'
  },
  {
    id: 4, platform: 'whatsapp', user: 'Odisha Marine Network', time: '45m ago',
    text: 'Local sightings of unusual bioluminescence and fish jumping near shore. Possible seismic activity detected by buoys.',
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&q=80',
    sentiment: 'info', relevance: 76, verified: false, location: 'Puri Coast, OD'
  },
  {
    id: 5, platform: 'twitter', user: '@met_india_live', time: '1h ago',
    text: 'Satellite imagery confirms deep depression forming. Wind speeds expected to hit 80km/h by midnight. #CycloneUpdate',
    image: 'https://images.unsplash.com/photo-1504333638930-c8787321eee0?w=800&q=80',
    sentiment: 'warning', relevance: 95, verified: true, location: 'Bay of Bengal'
  },
  {
    id: 6, platform: 'twitter', user: '@ocean_researcher', time: '3h ago',
    text: 'SST (Sea Surface Temperature) anomalies in Sector 7 are 2.5°C above average. Analyzing impact on coral health.',
    image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=800&q=80',
    sentiment: 'info', relevance: 62, verified: true, location: 'Andaman Sea'
  }
];

const platformVolume = [
  { platform: 'Twitter/X', posts: 1240, color: '#0f1419' },
  { platform: 'Facebook', posts: 680, color: '#1877f2' },
  { platform: 'WhatsApp', posts: 890, color: '#25d366' },
  { platform: 'News/Web', posts: 310, color: '#dc2626' },
];

const SocialMonitor = () => {
  const [search, setSearch] = useState('');

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 pb-20">
      <div className="max-w-7xl mx-auto px-6 py-10">
        
        {/* Top Intelligence Bar */}
        <header className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-6">
          <div className="space-y-1">
            <h1 className="text-4xl font-black tracking-tighter uppercase italic flex items-center gap-3">
              <Radio className="text-blue-600 animate-pulse" size={32} />
              Signal <span className="text-blue-600">Scraper</span>
            </h1>
            <p className="text-slate-500 font-bold text-xs uppercase tracking-widest">Global Maritime Social Intelligence Feed</p>
          </div>
          
          <div className="flex gap-4 w-full md:w-auto">
            <div className="relative flex-1 md:w-80">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 size-4 text-slate-400" />
              <Input 
                className="pl-12 h-12 rounded-2xl border-none shadow-sm bg-white focus:ring-2 focus:ring-blue-600" 
                placeholder="Search Vizag, Storm, etc..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>
        </header>

        <div className="grid lg:grid-cols-12 gap-8">
          
          {/* Main Feed: 2-Column Grid for visibility */}
          <div className="lg:col-span-9 grid md:grid-cols-2 gap-6">
            {socialPosts.map((post) => (
              <Card key={post.id} className="border-none shadow-xl shadow-slate-200/60 rounded-[2.5rem] overflow-hidden bg-white flex flex-col group hover:ring-2 hover:ring-blue-600/20 transition-all">
                {/* Visual Header */}
                <div className="h-48 relative overflow-hidden bg-slate-200">
                  <img src={post.image} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" alt="Incident" />
                  <div className="absolute top-4 left-4 flex gap-2">
                    <Badge className={`${post.sentiment === 'critical' ? 'bg-red-600' : post.sentiment === 'warning' ? 'bg-orange-500' : 'bg-blue-600'} text-white border-none px-3 py-1 font-black uppercase text-[9px] tracking-widest`}>
                      {post.sentiment}
                    </Badge>
                  </div>
                  <div className="absolute bottom-4 left-4 bg-black/40 backdrop-blur-md px-3 py-1 rounded-full flex items-center gap-2 text-white border border-white/20">
                    <MapPin size={10} className="text-blue-400" />
                    <span className="text-[10px] font-bold">{post.location}</span>
                  </div>
                </div>

                <CardContent className="p-6 flex-1 flex flex-col">
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex items-center gap-3">
                      <div className="size-10 rounded-xl bg-slate-900 flex items-center justify-center text-white shadow-lg">
                        {post.platform === 'twitter' ? <Twitter size={18} /> : post.platform === 'facebook' ? <Facebook size={18} /> : <MessageCircle size={18} />}
                      </div>
                      <div>
                        <div className="flex items-center gap-1">
                          <h4 className="font-bold text-sm text-slate-900">{post.user}</h4>
                          {post.verified && <ShieldCheck className="size-4 text-blue-500 fill-blue-50" />}
                        </div>
                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-tighter">{post.time}</p>
                      </div>
                    </div>
                  </div>

                  <p className="text-slate-700 text-sm leading-relaxed font-semibold mb-6">"{post.text}"</p>

                  {/* Metrics & Actions */}
                  <div className="mt-auto pt-4 border-t border-slate-50 flex items-center justify-between">
                    <div>
                       <p className="text-[9px] font-black text-slate-300 uppercase tracking-widest">Relevance</p>
                       <p className="text-lg font-black text-blue-600">{post.relevance}%</p>
                    </div>
                    <button className="bg-slate-950 text-white px-5 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-blue-600 transition-colors shadow-lg">
                      Dispatch
                    </button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Side Intelligence Panel */}
          <div className="lg:col-span-3 space-y-6">
            <Card className="bg-slate-950 text-white rounded-[2.5rem] border-none p-8 relative overflow-hidden">
               <div className="relative z-10">
                  <div className="flex items-center gap-3 mb-6">
                    <AlertTriangle className="text-orange-500" />
                    <h3 className="font-black uppercase tracking-widest text-[11px]">System Brief</h3>
                  </div>
                  <p className="text-sm text-slate-400 leading-relaxed font-medium">
                    Automated scan of <span className="text-white font-bold">8,902</span> social nodes completed.
                    Anomaly detected in <span className="text-blue-400 font-bold">Vizag Sector</span>.
                  </p>
                  <div className="mt-8 space-y-4">
                    <div className="flex justify-between text-[10px] font-black uppercase">
                      <span>Threat Level</span>
                      <span className="text-red-500">Elevated</span>
                    </div>
                    <div className="w-full bg-white/10 h-1 rounded-full overflow-hidden">
                      <div className="bg-red-500 h-full w-[75%]"></div>
                    </div>
                  </div>
               </div>
            </Card>

            <Card className="bg-white rounded-[2.5rem] border-none shadow-xl p-8">
               <h3 className="font-black uppercase tracking-widest text-[11px] text-slate-400 mb-8">Platform Load</h3>
               <ResponsiveContainer width="100%" height={300}>
                <BarChart data={platformVolume}>
                  <XAxis dataKey="platform" hide />
                  <YAxis hide />
                  <Tooltip cursor={{fill: 'transparent'}} contentStyle={{borderRadius: '12px', border: 'none', fontWeight: 'bold'}} />
                  <Bar dataKey="posts" radius={[10, 10, 10, 10]} barSize={30}>
                    {platformVolume.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SocialMonitor;