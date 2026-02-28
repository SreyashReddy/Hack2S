import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useUser } from '../context/UserContext';

type LoadLevel = 'Low' | 'Medium' | 'High';

interface Specialist {
  id: number;
  name: string;
  role: string;
  load: LoadLevel;
  color: string;
}

const AgentPortal = () => {
  const { tickets, updateTicket } = useUser();
  const [currentView, setCurrentView] = useState<'dashboard' | 'customers' | 'billing' | 'detail'>('dashboard');
  const [previousView, setPreviousView] = useState<'dashboard' | 'customers' | 'billing'>('dashboard');
  const [showAssignModal, setShowAssignModal] = useState(false);
  const [assigningId, setAssigningId] = useState<number | null>(null);
  const [recommendationStatus, setRecommendationStatus] = useState<'pending' | 'sent' | 'dismissed'>('pending');
  const [noteInput, setNoteInput] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [showToast, setShowToast] = useState<{message: string, type: 'success' | 'error'} | null>(null);
  
  // 1. Stateful Specialists to simulate live workload updates
  const [specialists, setSpecialists] = useState<Specialist[]>([
    { id: 1, name: "David Chen", role: "Billing Specialist", load: "Low", color: "bg-blue-100 text-blue-700" },
    { id: 2, name: "Maria Garcia", role: "Tech Support L2", load: "Medium", color: "bg-green-100 text-green-700" },
    { id: 3, name: "James Wilson", role: "Retention Manager", load: "High", color: "bg-orange-100 text-orange-700" }
  ]);

  const [agentNotes, setAgentNotes] = useState<{id: number, text: string, time: string}[]>([
    { id: 1, text: "Customer called yesterday regarding the same issue. Escalated to L2.", time: "Yesterday, 2:30 PM" }
  ]);

  const customersList = [
    { id: 101, name: "Leo Stephen", email: "leo.stephen@example.com", plan: "Gigabit Home Internet", status: "Active", joined: "Oct 2022" },
    { id: 102, name: "Harvey Specter", email: "harvey@firm.com", plan: "Gigabit Pro", status: "Active", joined: "Jan 2023" },
    { id: 103, name: "Louis Litt", email: "louis@firm.com", plan: "Mobile Unlimited", status: "Past Due", joined: "Mar 2021" },
    { id: 104, name: "Donna Paulsen", email: "donna@firm.com", plan: "Smart Home Bundle", status: "Active", joined: "Jun 2023" },
    { id: 105, name: "Rachel Zane", email: "rachel@firm.com", plan: "Essential Internet", status: "Paused", joined: "Aug 2022" },
  ];

  const billingList = [
    { id: 201, customer: "Leo Stephen", amount: 1498.00, date: "Oct 01, 2023", status: "Paid", method: "Visa •••• 4242" },
    { id: 202, customer: "Mike Ross", amount: 499.00, date: "Oct 01, 2023", status: "Paid", method: "Mastercard •••• 8832" },
    { id: 203, customer: "Louis Litt", amount: 2499.00, date: "Sep 28, 2023", status: "Failed", method: "Bank •••• 9921" },
    { id: 204, customer: "Jessica Pearson", amount: 5000.00, date: "Sep 25, 2023", status: "Paid", method: "Amex •••• 1001" },
  ];

  // 2. Enhanced handleAssign with Load Simulation
  const handleAssign = (specialistId: number) => {
    if (assigningId !== null) return; // Prevent double clicks
    
    setAssigningId(specialistId);
    
    // Simulate API Network Request (1s Delay)
    setTimeout(() => {
        // Find the specialist name for the toast
        const specialist = specialists.find(s => s.id === specialistId);
        
        // Update ticket status in global context
        updateTicket(884, { status: 'Pending' });
        
        // Simulate load increment on the specialist
        setSpecialists(prev => prev.map(s => {
            if (s.id === specialistId) {
                const newLoad: LoadLevel = s.load === 'Low' ? 'Medium' : 'High';
                return { ...s, load: newLoad };
            }
            return s;
        }));

        setAssigningId(null);
        setShowAssignModal(false);
        setShowToast({ 
          message: `Case successfully assigned to ${specialist?.name || 'specialist'}`, 
          type: 'success' 
        });
        
        // Hide toast after 3s
        setTimeout(() => setShowToast(null), 3000);
    }, 1000);
  };

  const handleAddNote = () => {
    if (!noteInput.trim()) return;
    const newNote = {
      id: Date.now(),
      text: noteInput,
      time: "Just now"
    };
    setAgentNotes([newNote, ...agentNotes]);
    setNoteInput("");
  };

  const handleOfferUpgrade = () => {
    setRecommendationStatus('sent');
  };

  const navigateToDetail = () => {
    setPreviousView(currentView as 'dashboard' | 'customers' | 'billing');
    setCurrentView('detail');
    setIsSidebarOpen(false);
  };

  const activeTicket = tickets.find(t => t.id === 884) || { status: 'Open' };

  const filteredQueue = useMemo(() => {
    if (!searchQuery.trim()) return tickets;
    const query = searchQuery.toLowerCase();
    return tickets.filter(item => 
      item.name.toLowerCase().includes(query) || 
      item.issue.toLowerCase().includes(query)
    );
  }, [searchQuery, tickets]); 

  return (
    <div className="bg-background-light dark:bg-background-dark min-h-screen flex flex-col font-display text-slate-900 dark:text-white transition-colors duration-200">
      
      {/* Toast Notification */}
      {showToast && (
        <div className="fixed top-6 left-1/2 -translate-x-1/2 z-[70] bg-slate-900 text-white px-6 py-3 rounded-full shadow-xl flex items-center gap-3 animate-fade-in border border-slate-700">
            <span className={`material-symbols-outlined ${showToast.type === 'success' ? 'text-green-400' : 'text-slate-400'}`}>
                {showToast.type === 'success' ? 'check_circle' : 'undo'}
            </span>
            <span className="font-bold text-sm">{showToast.message}</span>
        </div>
      )}

      {/* Assign Specialist Modal */}
      {showAssignModal && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => !assigningId && setShowAssignModal(false)}></div>
            <div className="relative bg-white dark:bg-[#1a2632] rounded-xl shadow-xl max-w-md w-full p-6 animate-fade-in border border-slate-200 dark:border-slate-700">
                <div className="flex justify-between items-center mb-4">
                    <h3 className="text-xl font-bold">Assign Case #CR-2023-884</h3>
                    <button onClick={() => !assigningId && setShowAssignModal(false)} className="text-gray-400 hover:text-gray-600">
                        <span className="material-symbols-outlined">close</span>
                    </button>
                </div>
                <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">Select a specialist to take over this billing dispute case.</p>
                <div className="flex flex-col gap-3">
                    {specialists.map(specialist => (
                        <button 
                            key={specialist.id}
                            disabled={assigningId !== null}
                            onClick={() => handleAssign(specialist.id)}
                            className={`flex items-center justify-between p-3 rounded-lg border transition-all group text-left ${
                                assigningId === specialist.id 
                                ? 'border-primary bg-primary/5' 
                                : 'border-gray-200 dark:border-gray-700 hover:border-primary hover:bg-blue-50 dark:hover:bg-blue-900/10'
                            }`}
                        >
                            <div className="flex items-center gap-3">
                                <div className={`size-10 rounded-full flex items-center justify-center text-sm font-bold ${specialist.color}`}>
                                    {specialist.name.charAt(0)}
                                </div>
                                <div>
                                    <p className="font-bold text-sm text-slate-900 dark:text-white">{specialist.name}</p>
                                    <p className="text-xs text-gray-500 dark:text-gray-400">{specialist.role}</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-3">
                                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                                    specialist.load === 'Low' ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' :
                                    specialist.load === 'Medium' ? 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400' :
                                    'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
                                }`}>
                                    {specialist.load} Load
                                </span>
                                {assigningId === specialist.id ? (
                                    <span className="material-symbols-outlined text-primary animate-spin text-[20px]">progress_activity</span>
                                ) : (
                                    <span className="material-symbols-outlined text-gray-300 group-hover:text-primary">arrow_forward</span>
                                )}
                            </div>
                        </button>
                    ))}
                </div>
            </div>
        </div>
      )}

      <div className="flex h-screen overflow-hidden">
        {/* Mobile Sidebar Overlay */}
        {isSidebarOpen && (
          <div 
            className="fixed inset-0 bg-black/50 z-40 md:hidden"
            onClick={() => setIsSidebarOpen(false)}
          />
        )}

        {/* Agent Sidebar */}
        <aside className={`fixed inset-y-0 left-0 z-50 w-72 bg-white dark:bg-[#111a22] border-r border-[#f0f2f4] dark:border-[#22303e] flex flex-col h-full transition-transform duration-300 ease-in-out md:translate-x-0 md:static md:shrink-0 ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
          <div className="p-6 flex items-center justify-between">
            <div className="flex items-center gap-3">
                <div className="size-8 rounded-lg bg-primary flex items-center justify-center text-white">
                <span className="material-symbols-outlined text-xl">concierge</span>
                </div>
                <div>
                <h1 className="text-base font-bold leading-none">Concierge</h1>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">Agent Portal</p>
                </div>
            </div>
            <button onClick={() => setIsSidebarOpen(false)} className="md:hidden text-gray-500">
                <span className="material-symbols-outlined">close</span>
            </button>
          </div>
          <nav className="flex-1 px-4 flex flex-col gap-1 overflow-y-auto no-scrollbar">
            <button 
              onClick={() => { setCurrentView('dashboard'); setIsSidebarOpen(false); }}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors text-left w-full ${
                currentView === 'dashboard' ? 'bg-primary/10 text-primary' : 'text-[#617589] dark:text-[#93adc8] hover:bg-[#f0f2f4] dark:hover:bg-[#1a2632]'
              }`}
            >
              <span className={`material-symbols-outlined ${currentView === 'dashboard' ? 'filled' : ''}`}>dashboard</span>
              <span className="text-sm font-medium">Dashboard</span>
            </button>
            <button 
               onClick={() => { setCurrentView('customers'); setIsSidebarOpen(false); }}
               className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors text-left w-full ${
                currentView === 'customers' ? 'bg-primary/10 text-primary' : 'text-[#617589] dark:text-[#93adc8] hover:bg-[#f0f2f4] dark:hover:bg-[#1a2632]'
              }`}
            >
              <span className="material-symbols-outlined">group</span>
              <span className="text-sm font-medium">Customers</span>
            </button>
            <button 
                onClick={() => { setCurrentView('billing'); setIsSidebarOpen(false); }}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors text-left w-full ${
                currentView === 'billing' ? 'bg-primary/10 text-primary' : 'text-[#617589] dark:text-[#93adc8] hover:bg-[#f0f2f4] dark:hover:bg-[#1a2632]'
                }`}
            >
              <span className="material-symbols-outlined">payments</span>
              <span className="text-sm font-medium">Billing</span>
            </button>
            <Link to="/" className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-[#617589] dark:text-[#93adc8] hover:bg-[#f0f2f4] dark:hover:bg-[#1a2632] mt-auto mb-4">
                <span className="material-symbols-outlined">exit_to_app</span>
                <span className="text-sm font-medium">Exit to User View</span>
            </Link>
          </nav>
          <div className="p-4 border-t border-[#f0f2f4] dark:border-[#22303e]">
            <div className="flex items-center gap-3">
              <div className="size-10 rounded-full bg-cover bg-center" style={{backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBG79os8Yf_CjjpkdhfP7qywxtCXn8TL3pmTgtsEDl-v3Lcz6P7Dg-TDYjIH689R_VzC2hjLoTLi8bYYJwXgZ_hjv1UdhZdEfYqeT_4Rq_ZCD5K6FMHRGX3XQQaCRBBMN6N_3-Cjv4aSPZYwgQ-EAhvkV86w1-nGRHuLn8M8ONqZ7A7loKmxpbEd3hRHr68M_dqQ8TwGwjRU_40dc5Mu7wIi9LuDLbPRju46JYJCCPtNxXeNA_CqZm5feqgBWlRCLqaTS2mzrruQnTH')"}}></div>
              <div className="flex flex-col">
                <span className="text-sm font-bold">Alex Morgan</span>
                <span className="text-xs text-gray-500 dark:text-gray-400">Senior Agent</span>
              </div>
            </div>
          </div>
        </aside>

        <div className="flex-1 flex flex-col h-full overflow-hidden bg-background-light dark:bg-background-dark relative">
          {currentView === 'detail' ? (
            <>
            <header className="bg-white dark:bg-[#111a22] border-b border-[#f0f2f4] dark:border-[#22303e] px-4 md:px-8 py-4 flex items-center justify-between shrink-0">
                <div className="flex items-center gap-4">
                  <button onClick={() => setIsSidebarOpen(true)} className="md:hidden text-gray-500">
                     <span className="material-symbols-outlined">menu</span>
                  </button>
                  <button onClick={() => setCurrentView(previousView)} className="p-2 -ml-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-colors text-gray-500">
                     <span className="material-symbols-outlined">arrow_back</span>
                  </button>
                  <h2 className="text-lg md:text-xl font-bold truncate">Case #CR-2023-884</h2>
                </div>
                <div className="flex items-center gap-6">
                <div className="flex items-center gap-2 bg-green-100 dark:bg-green-900/30 px-3 py-1.5 rounded-full">
                    <div className="size-2 rounded-full bg-green-500"></div>
                    <span className="text-xs font-bold text-green-700 dark:text-green-400 uppercase tracking-wider">Online</span>
                </div>
                </div>
            </header>

            <main className="flex-1 overflow-y-auto p-4 md:p-8">
                <div className="flex flex-col gap-6 max-w-[1400px] mx-auto">
                <div className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/10 dark:to-indigo-900/10 border border-blue-100 dark:border-blue-800 rounded-xl p-6 shadow-sm">
                    <div className="flex flex-col md:flex-row gap-6 md:items-center">
                    <div className="flex-shrink-0 flex items-center gap-3">
                        <div className="size-12 rounded-full bg-primary flex items-center justify-center text-white shadow-lg shadow-blue-500/20">
                        <span className="material-symbols-outlined text-2xl">auto_awesome</span>
                        </div>
                        <div>
                        <h3 className="text-lg font-bold text-slate-900 dark:text-white">Customer Briefing</h3>
                        <p className="text-sm text-gray-500 dark:text-gray-400">At a glance updates for Leo</p>
                        </div>
                    </div>
                    <div className="flex-1 grid grid-cols-1 md:grid-cols-3 gap-4 md:border-l md:border-blue-200 dark:md:border-blue-800 md:pl-6">
                        <div className="flex items-start gap-3">
                        <div className="mt-0.5 text-green-600 dark:text-green-400">
                            <span className="material-symbols-outlined text-xl">check_circle</span>
                        </div>
                        <div>
                            <h4 className="text-sm font-bold text-slate-900 dark:text-white">Bill Status</h4>
                            <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">Last bill paid in full. Next autopay scheduled for Nov 18.</p>
                        </div>
                        </div>
                        <div className="flex items-start gap-3">
                        <div className="mt-0.5 text-orange-500 dark:text-orange-400">
                            <span className="material-symbols-outlined text-xl">pie_chart</span>
                        </div>
                        <div>
                            <h4 className="text-sm font-bold text-slate-900 dark:text-white">Data Usage Warning</h4>
                            <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">80% of data used on mobile plan. Resets in 2 days.</p>
                        </div>
                        </div>
                        <div className="flex items-start gap-3">
                        <div className="mt-0.5 text-blue-500 dark:text-blue-400">
                            <span className="material-symbols-outlined text-xl">broadcast_on_home</span>
                        </div>
                        <div>
                            <h4 className="text-sm font-bold text-slate-900 dark:text-white">Service Health</h4>
                            <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">No outages reported in Mumbai area. Network is stable.</p>
                        </div>
                        </div>
                    </div>
                    </div>
                </div>

                <div className="grid grid-cols-12 gap-6">
                    <div className="col-span-12 lg:col-span-3 flex flex-col gap-6">
                    <div className="bg-surface-light dark:bg-surface-dark rounded-xl p-6 shadow-sm border border-gray-100 dark:border-gray-800 flex flex-col items-center text-center">
                        <div className="relative mb-4">
                        <div className="size-24 rounded-full bg-cover bg-center border-4 border-white dark:border-gray-700 shadow-md" style={{backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuAdT0QgDsjeOLy1JT4LItNAILa1nRFXbre-4PPkORwdZOJ9jw_4VYIBHvez_2N2Ki4URvPzLbYUMazn7QgXkMn5E-je_awE0HyOhUJDFLvHXoRvlCL6EeYQYTTGu96MjU0FlJKDgF0TsTNJBGvZi928Ttz2FFwsab2D8C2Efvh6qiFbh_sC2meiHwwZ2wmwQJE7kbNqhKPXuFQfZjDS4A0PXprcNLAHo_wTFSi35FCruJ2aUXnR8soze2ZaHDK9yCVvt2Ya3OTujOjd')"}}></div>
                        <div className="absolute bottom-0 right-0 bg-primary text-white p-1 rounded-full border-2 border-white dark:border-gray-700 shadow-sm" title="Verified Customer">
                            <span className="material-symbols-outlined text-sm block">verified</span>
                        </div>
                        </div>
                        <h3 className="text-lg font-bold">Leo Stephen</h3>
                        <p className="text-primary text-sm font-medium mb-1">Platinum Member</p>
                        <p className="text-gray-500 dark:text-gray-400 text-xs">ID: 8839201 • Mumbai, MH</p>
                        <div className="grid grid-cols-3 gap-2 w-full mt-6 pt-6 border-t border-gray-100 dark:border-gray-800">
                        <div className="flex flex-col">
                            <span className="text-xs text-gray-500 dark:text-gray-400">Tenure</span>
                            <span className="font-bold text-sm">5 Yrs</span>
                        </div>
                        <div className="flex flex-col border-l border-gray-100 dark:border-gray-800">
                            <span className="text-xs text-gray-500 dark:text-gray-400">NPS</span>
                            <span className="font-bold text-sm text-green-600">9/10</span>
                        </div>
                        <div className="flex flex-col border-l border-gray-100 dark:border-gray-800">
                            <span className="text-xs text-gray-500 dark:text-gray-400">Status</span>
                            <span className="font-bold text-sm text-green-600">Active</span>
                        </div>
                        </div>
                    </div>

                    <div className="bg-surface-light dark:bg-surface-dark rounded-xl p-6 shadow-sm border border-gray-100 dark:border-gray-800">
                        <h4 className="text-sm font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-4">Contact Details</h4>
                        <div className="flex flex-col gap-4">
                        <div className="flex items-start gap-3">
                            <span className="material-symbols-outlined text-gray-500 dark:text-gray-500 mt-0.5 text-lg">mail</span>
                            <div>
                            <p className="text-sm font-medium">leo.stephen@example.com</p>
                            <p className="text-xs text-gray-500 dark:text-gray-500">Primary</p>
                            </div>
                        </div>
                        <div className="flex items-start gap-3">
                            <span className="material-symbols-outlined text-gray-500 dark:text-gray-500 mt-0.5 text-lg">call</span>
                            <div>
                            <p className="text-sm font-medium">+91 98765 43210</p>
                            <p className="text-xs text-gray-500 dark:text-gray-500">Mobile</p>
                            </div>
                        </div>
                        </div>
                    </div>
                    </div>

                    <div className="col-span-12 lg:col-span-6 flex flex-col gap-6">
                    <div className="bg-surface-light dark:bg-surface-dark rounded-xl shadow-sm border border-gray-100 dark:border-gray-800 overflow-hidden">
                        <div className="px-6 py-4 border-b border-gray-100 dark:border-gray-800 flex justify-between items-center bg-gray-50/50 dark:bg-white/5">
                        <h3 className="font-bold text-lg">Active Services</h3>
                        <button className="text-primary text-sm font-bold hover:underline">Manage Plans</button>
                        </div>
                        <div className="p-6 border-b border-gray-100 dark:border-gray-800 last:border-0">
                        <div className="flex justify-between items-start mb-4">
                            <div className="flex gap-4">
                            <div className="size-10 rounded-lg bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-primary">
                                <span className="material-symbols-outlined">router</span>
                            </div>
                            <div>
                                <h4 className="font-bold text-base">Gigabit Home Internet</h4>
                                <p className="text-xs text-gray-500 dark:text-gray-400">Activated Oct 2022 • ₹999.00/mo</p>
                            </div>
                            </div>
                            <span className="bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 px-2 py-0.5 rounded text-xs font-bold">Active</span>
                        </div>
                        </div>
                    </div>

                    <div className="bg-surface-light dark:bg-surface-dark rounded-xl shadow-sm border border-purple-200 dark:border-purple-900/50 p-6 relative overflow-hidden">
                        <div className="absolute top-0 right-0 p-4 opacity-5">
                        <span className="material-symbols-outlined text-9xl text-purple-500">gavel</span>
                        </div>
                        <div className="relative z-10">
                        <div className="flex justify-between items-center mb-6">
                            <div className="flex items-center gap-3">
                            <div className="size-10 rounded-lg bg-purple-100 dark:bg-purple-900/30 flex items-center justify-center text-purple-600 dark:text-purple-400">
                                <span className="material-symbols-outlined">shield_lock</span>
                            </div>
                            <div>
                                <h3 className="font-bold text-lg">Conflict Resolution</h3>
                                <p className="text-xs text-gray-500 dark:text-gray-400">Case ID: #CR-2023-884</p>
                            </div>
                            </div>
                            <span className={`text-xs font-bold px-3 py-1.5 rounded-full uppercase tracking-wider flex items-center gap-1 ${
                                activeTicket.status === 'Pending' 
                                ? 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400' 
                                : 'bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300'
                            }`}>
                                <span className={`size-1.5 rounded-full ${
                                    activeTicket.status === 'Pending' ? 'bg-yellow-500' : 'bg-purple-500'
                                } animate-pulse`}></span>
                                {activeTicket.status === 'Open' ? 'In Progress' : activeTicket.status}
                            </span>
                        </div>
                        <div className="bg-orange-50 dark:bg-orange-900/10 border border-orange-100 dark:border-orange-900/30 rounded-lg p-4 mb-6 flex items-start gap-3">
                            <span className="material-symbols-outlined text-orange-600 dark:text-orange-400 mt-0.5">warning</span>
                            <div>
                            <h4 className="text-sm font-bold text-slate-900 dark:text-white mb-1">Billing Discrepancy Reported</h4>
                            <p className="text-xs text-gray-500 dark:text-gray-400">User disputes <span className="font-bold text-slate-900 dark:text-gray-300">₹500.00 data overage charge</span> from August 2023 statement.</p>
                            </div>
                        </div>
                        
                        {activeTicket.status === 'Pending' ? (
                            <div className="bg-gray-100 dark:bg-gray-800 rounded-lg p-3 flex items-center justify-center gap-2 border border-dashed border-gray-300 dark:border-gray-600">
                                <span className="material-symbols-outlined text-[18px] text-gray-500">person_check</span>
                                <span className="text-sm font-bold text-gray-500 uppercase tracking-wide">Assignment Complete</span>
                            </div>
                        ) : (
                            <button 
                                onClick={() => setShowAssignModal(true)}
                                className="w-full py-2.5 bg-purple-600 hover:bg-purple-700 text-white font-bold rounded-lg transition-all flex items-center justify-center gap-2 shadow-lg shadow-purple-500/20 group"
                            >
                                <span className="material-symbols-outlined text-[18px] group-hover:scale-110 transition-transform">person_add</span>
                                Assign to Specialist
                            </button>
                        )}

                        </div>
                    </div>

                    {/* Agent Notes System */}
                    <div className="bg-surface-light dark:bg-surface-dark rounded-xl shadow-sm border border-gray-100 dark:border-gray-800 p-6 flex flex-col h-[300px]">
                        <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                           <span className="material-symbols-outlined text-gray-400">sticky_note_2</span>
                           Internal Notes
                        </h3>
                        <div className="flex-1 overflow-y-auto mb-4 flex flex-col gap-3 pr-2 no-scrollbar">
                            {agentNotes.map(note => (
                                <div key={note.id} className="bg-yellow-50 dark:bg-yellow-900/10 p-3 rounded-lg text-sm border border-yellow-100 dark:border-yellow-900/30">
                                   <p className="text-slate-800 dark:text-slate-200 mb-1">{note.text}</p>
                                   <p className="text-xs text-gray-400">{note.time}</p>
                                </div>
                            ))}
                        </div>
                        <div className="flex gap-2">
                            <input 
                                type="text" 
                                value={noteInput}
                                onChange={(e) => setNoteInput(e.target.value)}
                                onKeyDown={(e) => e.key === 'Enter' && handleAddNote()}
                                placeholder="Type a note..."
                                className="flex-1 rounded-lg border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-sm focus:ring-primary focus:border-primary"
                            />
                            <button onClick={handleAddNote} className="px-3 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 rounded-lg text-gray-600 dark:text-gray-300 transition-colors">
                                <span className="material-symbols-outlined text-[20px]">send</span>
                            </button>
                        </div>
                    </div>
                    </div>

                    <div className="col-span-12 lg:col-span-3 flex flex-col gap-6">
                    {recommendationStatus !== 'dismissed' && (
                        <div className="bg-gradient-to-br from-primary/10 to-primary/5 dark:from-primary/20 dark:to-background-dark border border-primary/20 rounded-xl p-6 relative overflow-hidden transition-all">
                            {recommendationStatus === 'sent' ? (
                                <div className="text-center py-4 animate-fade-in">
                                    <div className="size-12 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-3">
                                        <span className="material-symbols-outlined">check</span>
                                    </div>
                                    <h4 className="font-bold text-lg text-slate-900 dark:text-white">Proposal Sent</h4>
                                    <p className="text-sm text-gray-500 mt-1">Leo has received the upgrade offer in his dashboard.</p>
                                </div>
                            ) : (
                                <>
                                    <div className="flex items-center gap-2 mb-3 text-primary">
                                    <span className="material-symbols-outlined">auto_awesome</span>
                                    <span className="text-xs font-bold uppercase tracking-wider">Recommended Action</span>
                                    </div>
                                    <h4 className="font-bold text-lg mb-2">Upgrade Equipment</h4>
                                    <p className="text-sm text-gray-500 dark:text-gray-300 mb-4">Leo's router is 3 years old. He is eligible for a free upgrade to Wi-Fi 6.</p>
                                    <button onClick={handleOfferUpgrade} className="w-full bg-primary hover:bg-blue-600 text-white font-bold py-2.5 rounded-lg text-sm shadow-sm transition-colors">
                                    Offer Upgrade
                                    </button>
                                    <button onClick={() => setRecommendationStatus('dismissed')} className="w-full mt-2 text-gray-500 dark:text-gray-400 hover:text-slate-900 dark:hover:text-white text-xs font-medium py-1">
                                    Dismiss Suggestion
                                    </button>
                                </>
                            )}
                        </div>
                    )}
                    </div>
                </div>
                </div>
            </main>
            </>
          ) : (
             <div className="flex flex-col h-full">
                <header className="bg-white dark:bg-[#111a22] border-b border-[#f0f2f4] dark:border-[#22303e] px-4 md:px-8 py-6 flex items-center justify-between shrink-0">
                  <div className="flex items-center gap-4">
                    <button onClick={() => setIsSidebarOpen(true)} className="md:hidden text-gray-500">
                        <span className="material-symbols-outlined">menu</span>
                    </button>
                    <div>
                        <h2 className="text-xl md:text-2xl font-bold">
                            {currentView === 'dashboard' ? 'Agent Dashboard' : 
                            currentView === 'customers' ? 'Customer Directory' : 'Billing History'}
                        </h2>
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                            {currentView === 'dashboard' ? 'Good morning, Alex. You have 3 active cases.' : 
                            currentView === 'customers' ? 'View and manage all customer records.' : 'Recent transactions and invoice statuses.'}
                        </p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                     <div className="text-right hidden sm:block">
                        <p className="text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wide font-bold">Avg Response</p>
                        <p className="text-xl font-bold font-mono tabular-nums">4m 20s</p>
                     </div>
                     <div className="w-px bg-gray-200 dark:bg-gray-700 hidden sm:block"></div>
                     <div className="text-right hidden sm:block">
                        <p className="text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wide font-bold">CSAT Score</p>
                        <p className="text-xl font-bold text-green-600">4.8/5.0</p>
                     </div>
                  </div>
                </header>
                <main className="flex-1 overflow-y-auto p-4 md:p-8">
                   <div className="max-w-[1200px] mx-auto">
                      {currentView === 'dashboard' && (
                          <>
                            <div className="flex items-center justify-between mb-4">
                                <h3 className="font-bold text-lg">My Queue</h3>
                                <div className="flex gap-2">
                                    <div className="relative">
                                        <span className="absolute left-3 top-1/2 -translate-y-1/2 material-symbols-outlined text-gray-400 text-sm">search</span>
                                        <input 
                                            type="text" 
                                            placeholder="Search queue..." 
                                            value={searchQuery}
                                            onChange={(e) => setSearchQuery(e.target.value)}
                                            className="pl-9 pr-4 py-1.5 text-sm bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg focus:ring-1 focus:ring-primary w-full md:w-64"
                                        />
                                    </div>
                                    <button className="px-3 py-1.5 text-sm font-medium bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50">Sort</button>
                                </div>
                            </div>
                            <div className="flex flex-col gap-3">
                                {filteredQueue.length === 0 ? (
                                    <div className="text-center py-8 text-gray-500">No tickets found matching your search.</div>
                                ) : (
                                    filteredQueue.map(item => (
                                        <div key={item.id} onClick={navigateToDetail} className="group flex items-center gap-4 p-4 bg-white dark:bg-surface-dark border border-gray-200 dark:border-gray-700 rounded-xl hover:shadow-md hover:border-primary/50 cursor-pointer transition-all">
                                        <div className="size-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0 text-primary font-bold text-lg">{item.name.charAt(0)}</div>
                                        <div className="flex-1 min-w-0">
                                            <div className="flex items-center gap-2 mb-1">
                                                <h4 className="font-bold text-base truncate">{item.name}</h4>
                                                <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold uppercase tracking-wider ${
                                                    item.status === 'Escalated' ? 'bg-red-100 text-red-700' : 
                                                    item.status === 'Pending' ? 'bg-yellow-100 text-yellow-700' : 'bg-green-100 text-green-700'
                                                }`}>{item.status}</span>
                                            </div>
                                            <p className="text-sm text-gray-500 dark:text-gray-400 truncate">{item.issue}</p>
                                        </div>
                                        <div className="flex flex-col items-end gap-1">
                                            <span className={`text-xs font-bold px-2 py-1 rounded ${
                                                item.priority === 'High' ? 'bg-red-50 text-red-600 dark:bg-red-900/20 dark:text-red-400' : 
                                                'bg-orange-50 text-orange-600 dark:bg-orange-900/20 dark:text-orange-400'
                                            }`}>{item.priority} Priority</span>
                                            <span className="text-xs text-gray-400">{item.time}</span>
                                        </div>
                                        <div className="px-2 hidden sm:block">
                                            <span className="material-symbols-outlined text-gray-300 group-hover:text-primary transition-colors">arrow_forward_ios</span>
                                        </div>
                                        </div>
                                    ))
                                )}
                            </div>
                          </>
                      )}

                      {currentView === 'customers' && (
                        <div className="bg-white dark:bg-[#1a2632] rounded-xl border border-gray-200 dark:border-gray-700 overflow-hidden overflow-x-auto">
                            <table className="w-full text-left text-sm min-w-[600px]">
                                <thead className="bg-gray-50 dark:bg-gray-800 text-gray-500 dark:text-gray-400 font-bold uppercase tracking-wider text-xs">
                                    <tr>
                                        <th className="px-6 py-4">Name</th>
                                        <th className="px-6 py-4">Plan</th>
                                        <th className="px-6 py-4">Status</th>
                                        <th className="px-6 py-4">Joined</th>
                                        <th className="px-6 py-4">Action</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
                                    {customersList.map(customer => (
                                        <tr key={customer.id} className="hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
                                            <td className="px-6 py-4">
                                                <p className="font-bold text-slate-900 dark:text-white">{customer.name}</p>
                                                <p className="text-xs text-gray-500">{customer.email}</p>
                                            </td>
                                            <td className="px-6 py-4 text-slate-700 dark:text-slate-300">{customer.plan}</td>
                                            <td className="px-6 py-4">
                                                <span className={`text-xs font-bold px-2 py-1 rounded-full ${
                                                    customer.status === 'Active' ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' :
                                                    customer.status === 'Past Due' ? 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-green-400' :
                                                    'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-400'
                                                }`}>
                                                    {customer.status}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 text-gray-500">{customer.joined}</td>
                                            <td className="px-6 py-4">
                                                <button onClick={navigateToDetail} className="text-primary font-bold hover:underline">View</button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                      )}

                      {currentView === 'billing' && (
                         <div className="bg-white dark:bg-[#1a2632] rounded-xl border border-gray-200 dark:border-gray-700 overflow-hidden overflow-x-auto">
                            <table className="w-full text-left text-sm min-w-[600px]">
                                <thead className="bg-gray-50 dark:bg-gray-800 text-gray-500 dark:text-gray-400 font-bold uppercase tracking-wider text-xs">
                                    <tr>
                                        <th className="px-6 py-4">Customer</th>
                                        <th className="px-6 py-4">Date</th>
                                        <th className="px-6 py-4">Amount</th>
                                        <th className="px-6 py-4">Method</th>
                                        <th className="px-6 py-4">Status</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
                                    {billingList.map(item => (
                                        <tr key={item.id} className="hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
                                            <td className="px-6 py-4 font-bold text-slate-900 dark:text-white">{item.customer}</td>
                                            <td className="px-6 py-4 text-gray-500">{item.date}</td>
                                            <td className="px-6 py-4 font-mono text-slate-700 dark:text-slate-300">₹{item.amount.toLocaleString('en-IN')}</td>
                                            <td className="px-6 py-4 text-gray-500">{item.method}</td>
                                            <td className="px-6 py-4">
                                                <span className={`text-xs font-bold px-2 py-1 rounded-full ${
                                                    item.status === 'Paid' ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' :
                                                    'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
                                                }`}>
                                                    {item.status}
                                                </span>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                      )}
                   </div>
                </main>
             </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AgentPortal;