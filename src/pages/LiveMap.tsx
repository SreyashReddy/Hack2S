import { useEffect, useRef, useState } from 'react';

// ── Sensor data with real Indian coastal coordinates ──
const sensorData = [
  {
    id: 1, name: 'Buoy A-12', location: 'Bay of Bengal', status: 'online',
    reading: 'Wave: 2.4m', lat: 13.08, lng: 80.3,
    detail: 'Wind: 18 km/h · Temp: 28°C',
  },
  {
    id: 2, name: 'Buoy B-07', location: 'Arabian Sea', status: 'online',
    reading: 'Wave: 1.8m', lat: 15.42, lng: 72.8,
    detail: 'Wind: 12 km/h · Temp: 27°C',
  },
  {
    id: 3, name: 'Tide Gauge T-03', location: 'Chennai', status: 'warning',
    reading: 'Tide: +0.6m', lat: 13.06, lng: 80.28,
    detail: 'Surge risk: Moderate · Rising',
  },
  {
    id: 4, name: 'Buoy C-21', location: 'Andaman Sea', status: 'offline',
    reading: 'N/A', lat: 11.67, lng: 92.7,
    detail: 'Last ping: 3h 12m ago',
  },
  {
    id: 5, name: 'Seismometer S-01', location: 'Nicobar Islands', status: 'online',
    reading: 'Mag: 0.2', lat: 7.11, lng: 93.8,
    detail: 'Ground motion: Normal',
  },
  {
    id: 6, name: 'Buoy D-04', location: 'Lakshadweep Sea', status: 'online',
    reading: 'Wave: 1.2m', lat: 10.57, lng: 72.6,
    detail: 'Wind: 9 km/h · Temp: 29°C',
  },
  {
    id: 7, name: 'Tide Gauge T-07', location: 'Mumbai', status: 'warning',
    reading: 'Tide: +0.4m', lat: 18.96, lng: 72.82,
    detail: 'Surge risk: Low · Stable',
  },
];

const statusColors: Record<string, string> = {
  online: '#10b981',
  warning: '#f59e0b',
  offline: '#ef4444',
};

const statusBg: Record<string, string> = {
  online: '#ecfdf5',
  warning: '#fffbeb',
  offline: '#fef2f2',
};

const statusText: Record<string, string> = {
  online: '#065f46',
  warning: '#92400e',
  offline: '#991b1b',
};

const LiveMap = () => {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<any>(null);
  const [selected, setSelected] = useState<number | null>(null);
  const [loaded, setLoaded] = useState(false);
  const markersRef = useRef<any[]>([]);

  const selectedSensor = sensorData.find((s) => s.id === selected);

  // ── Load Leaflet dynamically ──
  useEffect(() => {
    // Inject Leaflet CSS
    if (!document.getElementById('leaflet-css')) {
      const link = document.createElement('link');
      link.id = 'leaflet-css';
      link.rel = 'stylesheet';
      link.href = 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.css';
      document.head.appendChild(link);
    }

    // Inject Leaflet JS
    if (!(window as any).L) {
      const script = document.createElement('script');
      script.src = 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.js';
      script.onload = () => setLoaded(true);
      document.head.appendChild(script);
    } else {
      setLoaded(true);
    }
  }, []);

  // ── Init map once Leaflet loaded ──
  useEffect(() => {
    if (!loaded || !mapRef.current || mapInstanceRef.current) return;

    const L = (window as any).L;

    // Init map centered on India's coast
    const map = L.map(mapRef.current, {
      center: [12, 80],
      zoom: 5,
      zoomControl: false,
    });

    // Custom zoom control position
    L.control.zoom({ position: 'bottomright' }).addTo(map);

    // Dark ocean tile layer
    L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
      attribution: '© OpenStreetMap © CARTO',
      maxZoom: 19,
    }).addTo(map);

    mapInstanceRef.current = map;

    // ── Add sensor markers ──
    sensorData.forEach((sensor) => {
      const color = statusColors[sensor.status];

      // Custom SVG marker
      const svgIcon = L.divIcon({
        className: '',
        html: `
          <div style="position:relative;width:36px;height:36px;">
            <div style="
              position:absolute;inset:0;border-radius:50%;
              background:${color};opacity:0.2;
              animation:ping 1.5s cubic-bezier(0,0,0.2,1) infinite;
            "></div>
            <div style="
              position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);
              width:16px;height:16px;border-radius:50%;
              background:${color};
              border:2.5px solid white;
              box-shadow:0 0 0 2px ${color}55, 0 2px 8px rgba(0,0,0,0.4);
              cursor:pointer;
            "></div>
          </div>
        `,
        iconSize: [36, 36],
        iconAnchor: [18, 18],
      });

      const marker = L.marker([sensor.lat, sensor.lng], { icon: svgIcon })
        .addTo(map)
        .on('click', () => setSelected(sensor.id));

      markersRef.current.push(marker);
    });

    // Inject ping animation
    const style = document.createElement('style');
    style.textContent = `
      @keyframes ping {
        75%, 100% { transform: scale(2.2); opacity: 0; }
      }
    `;
    document.head.appendChild(style);
  }, [loaded]);

  // ── Pan map when sensor selected ──
  useEffect(() => {
    if (!mapInstanceRef.current || !selected) return;
    const sensor = sensorData.find((s) => s.id === selected);
    if (sensor) {
      mapInstanceRef.current.flyTo([sensor.lat, sensor.lng], 7, { duration: 1 });
    }
  }, [selected]);

  return (
    <div className="min-h-screen pb-16" style={{ background: '#f8fafc' }}>
      <div className="max-w-7xl mx-auto px-6 py-8">

        {/* Header */}
        <div className="mb-6">
          <h1 className="text-2xl font-black text-slate-900 tracking-tighter uppercase">
            Live Map <span style={{ color: '#2563eb' }}>&amp; Sensors</span>
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Real-time view of ocean sensors, buoys, and hazard zones across Indian coastal waters.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">

          {/* ── Map ── */}
          <div
            className="lg:col-span-2 rounded-3xl overflow-hidden relative"
            style={{ height: '540px', boxShadow: '0 4px 24px rgba(0,0,0,0.12)', border: '1px solid rgba(0,0,0,0.06)' }}
          >
            {/* Map container */}
            <div ref={mapRef} className="w-full h-full" />

            {/* Loading overlay */}
            {!loaded && (
              <div className="absolute inset-0 bg-slate-900 flex items-center justify-center rounded-3xl">
                <div className="text-center">
                  <div className="w-10 h-10 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-3" />
                  <p className="text-slate-400 text-sm font-medium">Loading map…</p>
                </div>
              </div>
            )}

            {/* Legend overlay */}
            <div
              className="absolute bottom-4 left-4 px-4 py-3 rounded-2xl flex items-center gap-4"
              style={{ background: 'rgba(15,23,42,0.85)', backdropFilter: 'blur(12px)', border: '1px solid rgba(255,255,255,0.1)' }}
            >
              {[
                { label: 'Online', color: '#10b981' },
                { label: 'Warning', color: '#f59e0b' },
                { label: 'Offline', color: '#ef4444' },
              ].map((l) => (
                <div key={l.label} className="flex items-center gap-1.5">
                  <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: l.color }} />
                  <span className="text-[11px] font-semibold text-white/80">{l.label}</span>
                </div>
              ))}
            </div>

            {/* Selected sensor overlay */}
            {selectedSensor && (
              <div
                className="absolute top-4 left-4 right-4 md:right-auto md:w-72 px-4 py-3 rounded-2xl"
                style={{ background: 'rgba(15,23,42,0.9)', backdropFilter: 'blur(16px)', border: '1px solid rgba(255,255,255,0.1)', boxShadow: '0 8px 32px rgba(0,0,0,0.3)' }}
              >
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <p className="text-white font-black text-sm">{selectedSensor.name}</p>
                    <p className="text-slate-400 text-xs">{selectedSensor.location}</p>
                  </div>
                  <div className="flex items-center gap-1.5 px-2 py-1 rounded-full text-[10px] font-bold uppercase" style={{ background: statusBg[selectedSensor.status] + '22', color: statusColors[selectedSensor.status], border: `1px solid ${statusColors[selectedSensor.status]}44` }}>
                    <span className="w-1.5 h-1.5 rounded-full" style={{ background: statusColors[selectedSensor.status] }} />
                    {selectedSensor.status}
                  </div>
                </div>
                <div className="flex gap-4 text-xs">
                  <div>
                    <p className="text-slate-500 text-[10px] uppercase tracking-wide">Reading</p>
                    <p className="text-white font-bold mt-0.5">{selectedSensor.reading}</p>
                  </div>
                  <div>
                    <p className="text-slate-500 text-[10px] uppercase tracking-wide">Detail</p>
                    <p className="text-slate-300 mt-0.5">{selectedSensor.detail}</p>
                  </div>
                </div>
                <button
                  onClick={() => setSelected(null)}
                  className="absolute top-2 right-3 text-slate-500 hover:text-white text-lg leading-none"
                >×</button>
              </div>
            )}
          </div>

          {/* ── Sensor List ── */}
          <div
            className="bg-white rounded-3xl overflow-hidden flex flex-col"
            style={{ height: '540px', boxShadow: '0 1px 8px rgba(0,0,0,0.07)', border: '1px solid rgba(0,0,0,0.06)' }}
          >
            {/* Header */}
            <div className="px-5 py-4 flex-shrink-0" style={{ borderBottom: '1px solid #f1f5f9' }}>
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="font-black text-slate-900 text-sm uppercase tracking-tight">Sensor Status</h2>
                  <p className="text-[11px] text-slate-400 mt-0.5">{sensorData.length} nodes monitored</p>
                </div>
                <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-bold" style={{ background: '#ecfdf5', color: '#065f46', border: '1px solid #a7f3d0' }}>
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  Live
                </div>
              </div>
            </div>

            {/* Scrollable list */}
            <div className="flex-1 overflow-y-auto px-4 py-3 space-y-2">
              {sensorData.map((sensor) => (
                <button
                  key={sensor.id}
                  onClick={() => setSelected(selected === sensor.id ? null : sensor.id)}
                  className="w-full text-left rounded-2xl p-4 transition-all duration-200"
                  style={{
                    background: selected === sensor.id ? '#eff6ff' : '#f8fafc',
                    border: `1.5px solid ${selected === sensor.id ? '#93c5fd' : '#e2e8f0'}`,
                    boxShadow: selected === sensor.id ? '0 2px 12px rgba(37,99,235,0.1)' : 'none',
                  }}
                >
                  <div className="flex items-start justify-between mb-1">
                    <p className="font-bold text-slate-900 text-sm leading-tight">{sensor.name}</p>
                    <span
                      className="text-[10px] font-black px-2 py-0.5 rounded-full uppercase flex-shrink-0 ml-2"
                      style={{ background: statusBg[sensor.status], color: statusText[sensor.status] }}
                    >
                      {sensor.status}
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 mb-1">{sensor.location}</p>
                  <div className="flex items-center justify-between">
                    <p className="text-xs font-semibold text-slate-700">{sensor.reading}</p>
                    <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: statusColors[sensor.status] }} />
                  </div>
                  {selected === sensor.id && (
                    <p className="text-[11px] text-slate-500 mt-2 pt-2 border-t border-slate-200">{sensor.detail}</p>
                  )}
                </button>
              ))}
            </div>

            {/* Footer count */}
            <div className="px-5 py-3 flex-shrink-0 flex items-center justify-between text-[11px] font-semibold" style={{ borderTop: '1px solid #f1f5f9' }}>
              <span className="text-emerald-600">● {sensorData.filter(s => s.status === 'online').length} Online</span>
              <span className="text-amber-600">⚠ {sensorData.filter(s => s.status === 'warning').length} Warning</span>
              <span className="text-red-500">✕ {sensorData.filter(s => s.status === 'offline').length} Offline</span>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default LiveMap;