import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Button } from '@/components/ui/button';

const Navigation = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { name: 'Dashboard', path: '/' },
    { name: 'Report Hazard', path: '/report' },
    { name: 'Live Map', path: '/map' },
    { name: 'Analytics', path: '/analytics' },
    { name: 'Social Monitor', path: '/social' },
    { name: 'Reports', path: '/reports' },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between" style={{ height: '72px' }}>
          
          {/* Logo Section */}
          <Link to="/" className="flex items-center gap-4 group">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-xl bg-blue-600 flex items-center justify-center shadow-lg shadow-blue-200 transition-transform group-hover:scale-105">
                {/* Modernized Wave/Maritime Signal Icon */}
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M2 17C4.5 17 5.5 13 8 13C10.5 13 11.5 17 14 17C16.5 17 17.5 13 20 13" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M2 11C4.5 11 5.5 7 8 7C10.5 7 11.5 11 14 11C16.5 11 17.5 7 20 7" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" opacity="0.6"/>
                  <circle cx="18" cy="6" r="1.5" fill="white"/>
                </svg>
              </div>
              <div>
                <div className="text-gray-900 font-black text-lg tracking-tighter leading-none">INCOIS</div>
                <div className="text-blue-600 text-[10px] font-bold uppercase tracking-[0.15em] mt-0.5">Coastal Nexus</div>
              </div>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === '/'}
                className={({ isActive }) =>
                  `px-4 py-2 text-sm font-bold transition-all duration-300 rounded-lg ${
                    isActive
                      ? 'text-blue-600 bg-blue-50/80'
                      : 'text-slate-500 hover:text-slate-900 hover:bg-slate-50'
                  }`
                }
              >
                {item.name}
              </NavLink>
            ))}
          </div>

          {/* Right Section */}
          <div className="flex items-center gap-4">
            <div className="hidden xl:flex items-center gap-2 px-3 py-1.5 bg-emerald-50 rounded-full border border-emerald-100">
              <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse"></div>
              <span className="text-[10px] font-black uppercase tracking-wider text-emerald-700">Live Grid Active</span>
            </div>

            <Link to="/report" className="hidden lg:block">
              <Button 
                className="bg-slate-950 hover:bg-blue-600 text-white px-6 h-10 rounded-xl font-bold text-[11px] uppercase tracking-widest transition-all shadow-md active:scale-95"
              >
                Emergency Report
              </Button>
            </Link>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden p-2 rounded-xl text-slate-600 hover:bg-slate-100 transition-colors"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {mobileOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-slate-100 bg-white animate-in slide-in-from-top duration-300">
          <div className="px-6 py-6 space-y-2">
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `block px-4 py-3 text-base font-bold rounded-xl transition-all ${
                    isActive ? 'text-blue-600 bg-blue-50' : 'text-slate-700 hover:bg-slate-50'
                  }`
                }
              >
                {item.name}
              </NavLink>
            ))}
            <div className="pt-4 border-t border-slate-100">
              <Link to="/report" onClick={() => setMobileOpen(false)}>
                <Button className="w-full bg-red-600 hover:bg-red-700 text-white py-6 rounded-2xl font-black uppercase tracking-widest text-xs h-auto">
                  Emergency Report
                </Button>
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navigation;