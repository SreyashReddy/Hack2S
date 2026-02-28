import React, { useState } from 'react';
import { useUser } from '../context/UserContext';

const Support = () => {
  const { user, services } = useUser();
  const [searchQuery, setSearchQuery] = useState('');
  
  // Speed Test State
  const [speedModalOpen, setSpeedModalOpen] = useState(false);
  const [speedTestState, setSpeedTestState] = useState<'idle' | 'running' | 'complete'>('idle');
  const [speedResult, setSpeedResult] = useState(0);

  // Payment State
  const [paymentModalOpen, setPaymentModalOpen] = useState(false);
  const [isPaying, setIsPaying] = useState(false);

  // Callback State
  const [callbackScheduled, setCallbackScheduled] = useState(false);

  // FAQs Data
  const allFaqs = [
    { q: "How do I reset my Wi-Fi password?", a: "To reset your password, log in to the Concierge app, go to Internet settings, and select 'Change Wi-Fi Password'. You will need to reconnect all devices after this change." },
    { q: "Why is my internet speed slow?", a: "Slow speeds can be caused by network congestion, router placement, or outdated devices. Try running a speed test from Quick Actions to diagnose the issue." },
    { q: "How can I lower my monthly bill?", a: "Check our 'Deals & Offers' page in your Account settings for loyalty discounts. You can also chat with our Concierge to find a plan that better fits your budget." },
    { q: "Setting up auto-pay", a: "Go to the Billing section, select 'Payment Methods,' and toggle on Auto-Pay. This ensures you never miss a due date and avoids late fees." },
    { q: "My internet is down", a: "First, check for local outages using the 'Check Outages' tool. If no outages are reported, try restarting your router by unplugging it for 30 seconds." },
    { q: "Upgrade my router", a: "Platinum members are eligible for a router upgrade every 2 years. Check your status in the Rewards tab." }
  ];

  const filteredFaqs = allFaqs.filter(faq => 
    faq.q.toLowerCase().includes(searchQuery.toLowerCase()) || 
    faq.a.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (filteredFaqs.length > 0) {
      document.getElementById('faq-section')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleRunSpeedTest = () => {
    setSpeedModalOpen(true);
    setSpeedTestState('running');
    setSpeedResult(0);
    
    // Simulate test with interval
    let currentSpeed = 0;
    const interval = setInterval(() => {
       currentSpeed += Math.floor(Math.random() * 150);
       // Cap visual speed during animation
       if (currentSpeed > 950) currentSpeed = 850 + Math.floor(Math.random() * 100);
       setSpeedResult(currentSpeed);
    }, 150);

    setTimeout(() => {
        clearInterval(interval);
        // Final result
        setSpeedResult(920 + Math.floor(Math.random() * 50)); 
        setSpeedTestState('complete');
    }, 3000);
  };

  const handleCheckOutages = () => {
    alert("System Status Check:\n\nLocation: Mumbai, MH\nStatus: All systems operational.\n\nNo reported outages in your area.");
  };

  const totalBill = services.reduce((acc, s) => acc + s.price, 0);

  const handlePayBill = () => {
    setPaymentModalOpen(true);
  };

  const confirmPayment = () => {
    setIsPaying(true);
    setTimeout(() => {
        setIsPaying(false);
        setPaymentModalOpen(false);
        alert(`Payment of ₹${totalBill.toLocaleString('en-IN')} successful! A receipt has been sent to ${user.email}.`);
    }, 2000);
  };

  const handleLiveChat = () => {
    // Dispatch custom event to open the Concierge Widget
    window.dispatchEvent(new CustomEvent('open-concierge'));
  };

  const handleCallback = () => {
    setCallbackScheduled(true);
    setTimeout(() => setCallbackScheduled(false), 4000); // Hide message after 4s
  };

  return (
    <div className="w-full bg-surface-light dark:bg-surface-dark min-h-full pb-20">
      
      {/* --- MODALS --- */}

      {/* Speed Test Modal */}
      {speedModalOpen && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => !isPaying && setSpeedModalOpen(false)}></div>
            <div className="relative bg-white dark:bg-[#1a2632] rounded-2xl shadow-2xl max-w-md w-full p-8 animate-fade-in border border-slate-200 dark:border-slate-700 flex flex-col items-center text-center">
                <button 
                  onClick={() => setSpeedModalOpen(false)}
                  className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
                >
                    <span className="material-symbols-outlined">close</span>
                </button>
                
                <h3 className="text-2xl font-black text-slate-900 dark:text-white mb-6">Network Speed Test</h3>
                
                <div className="relative size-48 flex items-center justify-center mb-6">
                    {/* Background Circle */}
                    <svg className="absolute inset-0 size-full transform -rotate-90" viewBox="0 0 100 100">
                        <circle cx="50" cy="50" r="45" fill="none" stroke="currentColor" strokeWidth="8" className="text-gray-100 dark:text-gray-800" />
                        {speedTestState !== 'idle' && (
                            <circle cx="50" cy="50" r="45" fill="none" stroke="currentColor" strokeWidth="8" className="text-primary animate-[dash_2s_ease-in-out_infinite]" strokeDasharray="283" strokeDashoffset="100" strokeLinecap="round" />
                        )}
                    </svg>
                    <div className="flex flex-col items-center">
                        <span className="text-5xl font-black text-slate-900 dark:text-white tracking-tighter tabular-nums">{speedResult}</span>
                        <span className="text-sm font-bold text-gray-400 uppercase tracking-widest mt-1">Mbps</span>
                    </div>
                </div>

                {speedTestState === 'running' && (
                    <div className="flex flex-col gap-2 animate-pulse">
                        <p className="text-primary font-bold">Testing Download Speed...</p>
                        <p className="text-xs text-gray-500">Connecting to Mumbai Server...</p>
                    </div>
                )}
                {speedTestState === 'complete' && (
                    <div className="flex flex-col gap-4 w-full">
                        <div className="bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400 p-3 rounded-lg text-sm font-bold">
                            Your connection is Excellent!
                        </div>
                        <p className="text-sm text-gray-500">
                            You can stream 4K video on multiple devices simultaneously.
                        </p>
                        <button onClick={() => setSpeedModalOpen(false)} className="bg-slate-900 dark:bg-white text-white dark:text-slate-900 py-3 rounded-xl font-bold hover:opacity-90">Done</button>
                    </div>
                )}
            </div>
        </div>
      )}

      {/* Payment Modal */}
      {paymentModalOpen && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => !isPaying && setPaymentModalOpen(false)}></div>
            <div className="relative bg-white dark:bg-[#1a2632] rounded-2xl shadow-2xl max-w-sm w-full p-6 animate-fade-in border border-slate-200 dark:border-slate-700">
                <div className="flex justify-between items-center mb-6">
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white">Pay Bill</h3>
                    <button onClick={() => !isPaying && setPaymentModalOpen(false)} className="text-gray-400 hover:text-gray-600">
                        <span className="material-symbols-outlined">close</span>
                    </button>
                </div>

                <div className="flex flex-col gap-4 mb-6">
                    <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-xl flex justify-between items-center">
                        <span className="text-sm font-medium text-gray-500 dark:text-gray-400">Total Amount Due</span>
                        <span className="text-2xl font-black text-slate-900 dark:text-white">₹{totalBill.toLocaleString('en-IN')}</span>
                    </div>
                    <div className="border border-gray-200 dark:border-gray-700 rounded-xl p-4 flex items-center gap-3 cursor-pointer hover:border-primary transition-colors">
                        <span className="material-symbols-outlined text-gray-400">credit_card</span>
                        <div className="flex-1">
                            <p className="text-sm font-bold text-slate-900 dark:text-white">Visa ending in 4242</p>
                            <p className="text-xs text-gray-500">Expires 12/25</p>
                        </div>
                        <span className="material-symbols-outlined text-primary">check_circle</span>
                    </div>
                </div>

                <button 
                    onClick={confirmPayment}
                    disabled={isPaying}
                    className="w-full bg-primary hover:bg-blue-600 text-white font-bold py-3.5 rounded-xl shadow-lg transition-all flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
                >
                    {isPaying ? (
                        <>
                           <span className="material-symbols-outlined animate-spin text-[20px]">progress_activity</span>
                           Processing...
                        </>
                    ) : (
                        <>
                           <span className="material-symbols-outlined text-[20px]">lock</span>
                           Pay ₹{totalBill.toLocaleString('en-IN')}
                        </>
                    )}
                </button>
            </div>
        </div>
      )}

      {/* Success Notification Toast */}
      {callbackScheduled && (
         <div className="fixed top-24 left-1/2 -translate-x-1/2 z-[70] bg-slate-900 text-white px-6 py-3 rounded-full shadow-xl flex items-center gap-3 animate-fade-in">
            <span className="material-symbols-outlined text-green-400">check_circle</span>
            <span className="font-bold text-sm">Callback scheduled! We'll call you in ~15 mins.</span>
         </div>
      )}

      {/* Hero Section */}
      <div className="px-4 md:px-10 lg:px-40 py-8 flex justify-center">
        <div className="w-full max-w-[960px]">
          {/* Status Bar */}
          <div className="flex items-center gap-2 mb-6 bg-green-50 dark:bg-green-900/20 w-fit px-3 py-1 rounded-full border border-green-100 dark:border-green-800">
            <div className="size-2 rounded-full bg-green-500 animate-pulse"></div>
            <span className="text-xs font-bold text-green-700 dark:text-green-300">All Systems Operational</span>
          </div>
          
          <div className="relative flex flex-col gap-6 bg-cover bg-center bg-no-repeat rounded-xl overflow-hidden p-8 md:p-12 min-h-[400px] items-center justify-center shadow-lg" 
               style={{backgroundImage: 'linear-gradient(rgba(19, 127, 236, 0.85) 0%, rgba(16, 25, 34, 0.9) 100%), url("https://lh3.googleusercontent.com/aida-public/AB6AXuAIEbMRg1V74xZBN2kHnbvJO9wnkF47dzFHGXQItWc-3lR8FYQIfefr_95giHk4hxvYvB92K-AHsfr9uuJ3sl3hC9S14eCZDmcXEDB0St_aqw-3SvrFAR3z0ngzrd0ONO2IpKm8JCaSw3veISQmJRFk2kvp9gcPXw7NSlLZrRq0OIYqi-b7Qns5_IMnrl6W-qy8Eq9cEDZQH-nOV3fAgcPxMLBfoT03J7SAc2VH_WIOWHXonVBBDaL3l_Ecdxy4XlbGT4-KBtWBnlJN")'}}>
            <div className="flex flex-col gap-3 text-center z-10 max-w-[700px]">
              <h1 className="text-white text-3xl md:text-5xl font-black leading-tight tracking-tight">
                Welcome, {user.name.split(' ')[0]}. <br /> How can we help today?
              </h1>
              <p className="text-blue-100 text-base md:text-lg font-medium">
                Search our knowledge base or select a topic below to get started.
              </p>
            </div>
            <form onSubmit={handleSearchSubmit} className="relative flex flex-col w-full max-w-[560px] z-10 mt-4 group">
              <div className="flex w-full items-center rounded-lg h-14 bg-white shadow-lg overflow-hidden focus-within:ring-2 focus-within:ring-blue-300 transition-all">
                <div className="flex items-center justify-center pl-4 text-gray-400">
                  <span className="material-symbols-outlined">search</span>
                </div>
                <input 
                    value={searchQuery}
                    onChange={handleSearchChange}
                    className="w-full h-full border-none bg-transparent px-4 text-gray-900 placeholder:text-gray-400 focus:ring-0 text-base" 
                    placeholder="Search for issues (e.g. 'Slow Internet', 'Pay Bill')" 
                />
                <button type="submit" className="h-full px-6 bg-primary hover:bg-blue-600 text-white text-sm font-bold transition-colors">
                  Search
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>

      {/* Quick Actions Section */}
      <div className="w-full">
        <div className="px-4 md:px-10 lg:px-40 pb-8 flex justify-center">
          <div className="w-full max-w-[960px] flex flex-col">
            <h2 className="text-text-main dark:text-white text-xl font-bold leading-tight px-1 pb-4 pt-2">Quick Actions</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <button onClick={handleRunSpeedTest} className="flex items-start gap-4 rounded-xl border border-[#dbe0e6] dark:border-gray-700 bg-white dark:bg-surface-dark p-5 hover:border-primary/50 hover:shadow-md transition-all text-left group">
                    <div className="p-3 rounded-lg bg-blue-50 dark:bg-blue-900/20 text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                    <span className="material-symbols-outlined">speed</span>
                    </div>
                    <div className="flex flex-col gap-1">
                    <h3 className="text-text-main dark:text-white text-base font-bold">Run Speed Test</h3>
                    <p className="text-text-subtle dark:text-gray-400 text-sm">Check your current upload and download speeds.</p>
                    </div>
              </button>
              <button onClick={handleCheckOutages} className="flex items-start gap-4 rounded-xl border border-[#dbe0e6] dark:border-gray-700 bg-white dark:bg-surface-dark p-5 hover:border-primary/50 hover:shadow-md transition-all text-left group">
                    <div className="p-3 rounded-lg bg-blue-50 dark:bg-blue-900/20 text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                    <span className="material-symbols-outlined">map</span>
                    </div>
                    <div className="flex flex-col gap-1">
                    <h3 className="text-text-main dark:text-white text-base font-bold">Check Outages</h3>
                    <p className="text-text-subtle dark:text-gray-400 text-sm">See reported service disruptions in your area.</p>
                    </div>
              </button>
              <button onClick={handlePayBill} className="flex items-start gap-4 rounded-xl border border-[#dbe0e6] dark:border-gray-700 bg-white dark:bg-surface-dark p-5 hover:border-primary/50 hover:shadow-md transition-all text-left group">
                    <div className="p-3 rounded-lg bg-blue-50 dark:bg-blue-900/20 text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                    <span className="material-symbols-outlined">payments</span>
                    </div>
                    <div className="flex flex-col gap-1">
                    <h3 className="text-text-main dark:text-white text-base font-bold">Pay Bill</h3>
                    <p className="text-text-subtle dark:text-gray-400 text-sm">View your latest statement and make a payment.</p>
                    </div>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* FAQ Section */}
      <div id="faq-section" className="w-full">
        <div className="px-4 md:px-10 lg:px-40 py-8 flex justify-center">
          <div className="w-full max-w-[960px] flex flex-col md:flex-row gap-8">
            <div className="flex-1 flex flex-col gap-6">
              <div className="flex flex-col gap-2">
                <h2 className="text-text-main dark:text-white text-2xl font-bold">
                    {searchQuery ? `Search Results (${filteredFaqs.length})` : 'Top Questions'}
                </h2>
                <p className="text-text-subtle dark:text-gray-400 text-sm">
                    {searchQuery ? `Showing results for "${searchQuery}"` : 'Most frequent solutions for our customers.'}
                </p>
              </div>
              <div className="flex flex-col gap-2">
                {filteredFaqs.length > 0 ? filteredFaqs.map((faq, i) => (
                    <details key={i} open={!!searchQuery} className="group rounded-lg border border-[#dbe0e6] dark:border-gray-700 bg-white dark:bg-surface-dark open:shadow-sm">
                        <summary className="flex cursor-pointer list-none items-center justify-between p-4 font-bold text-text-main dark:text-white">
                        <span>{faq.q}</span>
                        <span className="transition group-open:rotate-180 material-symbols-outlined">expand_more</span>
                        </summary>
                        <div className="px-4 pb-4 text-text-subtle dark:text-gray-400 text-sm leading-relaxed">
                            {faq.a}
                        </div>
                    </details>
                )) : (
                    <div className="text-center py-10 bg-gray-50 dark:bg-gray-800 rounded-xl">
                        <span className="material-symbols-outlined text-4xl text-gray-400 mb-2">search_off</span>
                        <p className="text-gray-500 font-medium">No answers found for your query.</p>
                        <button onClick={() => setSearchQuery('')} className="text-primary font-bold text-sm mt-2 hover:underline">Clear Search</button>
                    </div>
                )}
              </div>
              {!searchQuery && (
                <button className="text-primary font-bold text-sm self-start hover:underline flex items-center gap-1 mt-2">
                    View all help articles <span className="material-symbols-outlined text-sm">arrow_forward</span>
                </button>
              )}
            </div>

            {/* Support Widget */}
            <div className="w-full md:w-[320px] shrink-0">
              <div className="sticky top-6 rounded-xl bg-[#F0F7FF] dark:bg-gray-800 p-6 flex flex-col gap-6 border border-blue-100 dark:border-gray-700">
                <div className="flex flex-col gap-2">
                  <h3 className="text-lg font-bold text-text-main dark:text-white">Still need help?</h3>
                  <p className="text-sm text-text-subtle dark:text-gray-400">Our concierge team is ready to assist you personally.</p>
                </div>
                <div className="flex flex-col gap-3">
                  <div className="flex items-center justify-between text-xs font-semibold text-green-600 dark:text-green-400">
                    <span className="flex items-center gap-1"><span className="size-2 bg-green-500 rounded-full"></span> Online</span>
                    <span>Wait time: &lt; 1 min</span>
                  </div>
                  <button onClick={handleLiveChat} className="w-full py-3 bg-primary hover:bg-blue-600 text-white font-bold rounded-lg shadow-sm transition-all flex items-center justify-center gap-2">
                    <span className="material-symbols-outlined text-[20px]">chat</span>
                    Start Live Chat
                  </button>
                </div>
                <div className="w-full h-px bg-blue-200 dark:bg-gray-700"></div>
                <div className="flex flex-col gap-3">
                  <button onClick={handleCallback} className="w-full py-3 bg-white dark:bg-surface-dark border border-blue-200 dark:border-gray-600 hover:border-primary text-text-main dark:text-white font-bold rounded-lg transition-all flex items-center justify-center gap-2">
                    <span className="material-symbols-outlined text-[20px]">phone_callback</span>
                    Schedule Callback
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Support;