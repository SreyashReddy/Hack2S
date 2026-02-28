import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useUser } from '../context/UserContext';

const PLANS = [
  {
    id: 'pro',
    name: "Pro Fiber",
    price: 899,
    details: "Speed: 500 Mbps",
    type: "internet" as const,
    color: "bg-primary"
  },
  {
    id: 'essential',
    name: "Essential Internet",
    price: 599,
    details: "Speed: 300 Mbps",
    type: "internet" as const,
    color: "bg-blue-400"
  }
];

const NewService = () => {
  const [step, setStep] = useState(2);
  const [selectedCategory, setSelectedCategory] = useState('Internet');
  const [selectedPlan, setSelectedPlan] = useState<typeof PLANS[0]>(PLANS[0]);
  const [isProcessing, setIsProcessing] = useState(false);
  
  const navigate = useNavigate();
  const { addService } = useUser();
  
  const handleNext = () => setStep(prev => Math.min(prev + 1, 3));
  const handlePrev = () => setStep(prev => Math.max(prev - 1, 1));
  const handleStepClick = (s: number) => setStep(s);

  const selectPlan = (plan: typeof PLANS[0]) => {
      setSelectedPlan(plan);
      handleNext();
  };

  const handleConfirm = () => {
    setIsProcessing(true);

    // Determine a fake renewal date (e.g., 30 days from now)
    const renewalDate = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000)
        .toLocaleDateString('en-US', { month: 'short', day: 'numeric' });

    // Simulate API delay
    setTimeout(() => {
        addService({
            name: selectedPlan.name,
            price: selectedPlan.price,
            status: "Active",
            renewal: renewalDate,
            details: selectedPlan.details,
            type: selectedPlan.type,
            color: selectedPlan.color
        });
        
        navigate('/');
    }, 1500);
  };

  return (
    <div className="max-w-7xl mx-auto w-full px-4 md:px-6 py-8">
      <div className="flex items-center gap-2 mb-6 text-sm text-[#617589] dark:text-gray-400">
        <a className="hover:text-primary" href="#">Home</a>
        <span className="material-symbols-outlined text-[16px]">chevron_right</span>
        <a className="hover:text-primary" href="#">My Services</a>
        <span className="material-symbols-outlined text-[16px]">chevron_right</span>
        <span className="text-[#111418] dark:text-white font-medium">Configure New Service</span>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 relative">
        <div className="lg:col-span-8 flex flex-col gap-8">
          <div className="space-y-2">
            <h1 className="text-3xl md:text-4xl font-black text-[#111418] dark:text-white tracking-tight">Let's upgrade your connectivity.</h1>
            <p className="text-lg text-[#617589] dark:text-gray-400">Customize a plan that fits your lifestyle. Use our wizard to find your perfect match.</p>
          </div>
          
          {/* Stepper */}
          <div className="w-full bg-white dark:bg-[#1a2632] rounded-xl p-6 shadow-sm border border-[#f0f2f4] dark:border-gray-700">
            <div className="flex items-center justify-between relative">
              <div className="absolute top-1/2 left-0 w-full h-1 bg-gray-100 dark:bg-gray-700 -z-10 -translate-y-1/2 rounded-full">
                <div 
                  className="h-full bg-primary transition-all duration-300"
                  style={{ width: `${((step - 1) / 2) * 100}%` }}
                ></div>
              </div>
              
              {[
                { num: 1, label: 'Category' },
                { num: 2, label: 'Wizard & Plans' },
                { num: 3, label: 'Review' }
              ].map((s) => (
                <div key={s.num} onClick={() => !isProcessing && handleStepClick(s.num)} className={`flex flex-col items-center gap-2 bg-white dark:bg-[#1a2632] px-2 z-10 cursor-pointer group ${isProcessing ? 'pointer-events-none opacity-50' : ''}`}>
                  <div className={`size-8 rounded-full flex items-center justify-center font-bold text-sm shadow-lg ring-4 ring-white dark:ring-[#1a2632] transition-colors ${
                    step >= s.num ? 'bg-primary text-white' : 'bg-gray-200 dark:bg-gray-700 text-gray-500'
                  }`}>
                    {step > s.num ? <span className="material-symbols-outlined text-sm">check</span> : s.num}
                  </div>
                  <span className={`text-xs font-bold transition-colors ${step >= s.num ? 'text-primary' : 'text-gray-500 dark:text-gray-400'}`}>{s.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Step 1 Content: Category Selection */}
          {step === 1 && (
            <section className="animate-fade-in space-y-6">
              <h3 className="text-xl font-bold text-[#111418] dark:text-white">Select a Service Type</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  { id: 'Internet', icon: 'router', desc: 'High-speed fiber for home' },
                  { id: 'Mobile', icon: 'smartphone', desc: '5G plans for everyone' },
                  { id: 'TV', icon: 'tv', desc: 'Live channels & streaming' },
                  { id: 'Smart Home', icon: 'home_iot', desc: 'Security & automation' },
                ].map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => { setSelectedCategory(cat.id); handleNext(); }}
                    className={`flex flex-col items-center p-6 rounded-xl border-2 transition-all hover:shadow-md ${
                      selectedCategory === cat.id 
                      ? 'border-primary bg-blue-50 dark:bg-blue-900/20' 
                      : 'border-gray-200 dark:border-gray-700 bg-white dark:bg-[#1a2632] hover:border-blue-300'
                    }`}
                  >
                    <div className={`size-14 rounded-full flex items-center justify-center mb-4 ${
                       selectedCategory === cat.id ? 'bg-primary text-white' : 'bg-gray-100 dark:bg-gray-800 text-gray-500'
                    }`}>
                      <span className="material-symbols-outlined text-2xl">{cat.icon}</span>
                    </div>
                    <span className="font-bold text-lg text-[#111418] dark:text-white">{cat.id}</span>
                    <span className="text-sm text-gray-500 dark:text-gray-400">{cat.desc}</span>
                  </button>
                ))}
              </div>
            </section>
          )}

          {/* Step 2 Content: Wizard & Plans */}
          {step === 2 && (
            <div className="space-y-8 animate-fade-in">
              <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-100 dark:border-blue-800/30 rounded-xl p-5 flex flex-col sm:flex-row gap-5 items-start sm:items-center">
                <div className="p-3 bg-blue-100 dark:bg-blue-800/40 rounded-full text-primary">
                  <span className="material-symbols-outlined text-2xl">insights</span>
                </div>
                <div className="flex-1">
                  <h4 className="font-bold text-[#111418] dark:text-white text-base">Usage Insight</h4>
                  <p className="text-sm text-[#617589] dark:text-gray-300 mt-1">You averaged <span className="font-bold text-[#111418] dark:text-white">480GB</span> of data per month over the last quarter. We recommend plans with at least <span className="font-bold text-[#111418] dark:text-white">500 Mbps</span> speed for optimal performance.</p>
                </div>
              </div>
              
              <section className="space-y-8">
                <div className="bg-white dark:bg-[#1a2632] rounded-xl border border-[#e5e7eb] dark:border-gray-700 shadow-sm overflow-hidden">
                  <div className="bg-gray-50/50 dark:bg-gray-800/50 p-4 border-b border-[#e5e7eb] dark:border-gray-700 flex items-center gap-3">
                    <div className="size-10 rounded-full bg-primary/10 text-primary flex items-center justify-center shrink-0">
                      <span className="material-symbols-outlined text-xl">auto_fix_high</span>
                    </div>
                    <div>
                      <h3 className="font-bold text-[#111418] dark:text-white text-base leading-tight">Help us recommend the perfect plan</h3>
                      <p className="text-sm text-gray-500 dark:text-gray-400">Answer 3 quick questions to instantly filter your options.</p>
                    </div>
                  </div>
                  <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div>
                      <label className="block text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wide mb-2">How many people?</label>
                      <div className="relative">
                        <span className="absolute left-3 top-1/2 -translate-y-1/2 material-symbols-outlined text-gray-400 text-[20px]">group</span>
                        <select className="w-full pl-10 pr-4 py-3 bg-white dark:bg-[#101922] border border-gray-200 dark:border-gray-700 text-[#111418] dark:text-white text-sm font-medium rounded-lg focus:ring-2 focus:ring-primary focus:border-primary block outline-none transition-all cursor-pointer">
                          <option>1-2 People</option>
                          <option>3-4 People</option>
                          <option>5+ People</option>
                        </select>
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wide mb-2">Do you game?</label>
                      <div className="flex rounded-lg shadow-sm" role="group">
                        <button className="flex-1 px-4 py-2.5 text-sm font-bold text-primary bg-primary/10 border border-primary rounded-l-lg hover:bg-primary/20 focus:z-10 focus:ring-2 focus:ring-primary transition-all" type="button">
                          Yes
                        </button>
                        <button className="flex-1 px-4 py-2.5 text-sm font-medium text-gray-500 bg-white border-t border-b border-r border-gray-200 rounded-r-lg hover:bg-gray-50 hover:text-gray-700 focus:z-10 focus:ring-2 focus:ring-primary dark:bg-[#101922] dark:border-gray-700 dark:text-gray-400 dark:hover:text-white dark:hover:bg-gray-700 transition-all" type="button">
                          No
                        </button>
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wide mb-2">What's your budget?</label>
                      <div className="relative">
                        <span className="absolute left-3 top-1/2 -translate-y-1/2 material-symbols-outlined text-gray-400 text-[20px]">attach_money</span>
                        <select className="w-full pl-10 pr-4 py-3 bg-white dark:bg-[#101922] border border-gray-200 dark:border-gray-700 text-[#111418] dark:text-white text-sm font-medium rounded-lg focus:ring-2 focus:ring-primary focus:border-primary block outline-none transition-all cursor-pointer">
                          <option>Under ₹500</option>
                          <option>₹500 - ₹1000</option>
                          <option>₹1000+</option>
                        </select>
                      </div>
                    </div>
                  </div>
                </div>
                <div>
                  <div className="flex items-end justify-between mb-4">
                    <h3 className="text-xl font-bold text-[#111418] dark:text-white">Our Top Recommendations</h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400 hidden sm:block">Based on your gaming & household needs</p>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Pro Fiber Card */}
                    <div className={`relative flex flex-col rounded-xl border-2 transition-all shadow-lg overflow-hidden transform md:-translate-y-2 ${
                        selectedPlan.id === 'pro' 
                        ? 'border-primary ring-2 ring-primary ring-opacity-50' 
                        : 'border-primary bg-white dark:bg-[#1a2632]'
                    }`}>
                      <div className="bg-primary text-white text-xs font-bold px-5 py-2.5 flex justify-between items-center shadow-sm">
                        <span className="flex items-center gap-1.5 tracking-wide uppercase"><span className="material-symbols-outlined text-[18px]">thumb_up</span> Best Match</span>
                        <span className="opacity-90 font-medium bg-white/20 px-2 py-0.5 rounded text-[11px]">For Gamers</span>
                      </div>
                      <div className="p-6 flex flex-col h-full bg-blue-50/20 dark:bg-blue-900/10">
                        <div className="flex justify-between items-start mb-4">
                          <div>
                            <h4 className="text-2xl font-bold text-primary">Pro Fiber</h4>
                            <div className="flex items-center gap-2 mt-1">
                              <span className="inline-flex items-center rounded-md bg-green-50 dark:bg-green-900/30 px-2 py-1 text-xs font-medium text-green-700 dark:text-green-300 ring-1 ring-inset ring-green-600/20">500 Mbps</span>
                            </div>
                          </div>
                          <div className="text-right">
                            <span className="block text-3xl font-black text-[#111418] dark:text-white">₹899</span>
                            <span className="text-xs text-gray-500">/mo</span>
                          </div>
                        </div>
                        <div className="space-y-4 mb-8 flex-1">
                          <div className="flex items-center gap-3 text-sm font-medium text-[#111418] dark:text-white">
                            <div className="size-8 rounded-full bg-blue-100 dark:bg-blue-800/40 text-primary flex items-center justify-center shrink-0">
                              <span className="material-symbols-outlined text-[18px]">speed</span>
                            </div>
                            <span>500 Mbps Upload & Download</span>
                          </div>
                          <div className="flex items-center gap-3 text-sm font-medium text-[#111418] dark:text-white">
                            <div className="size-8 rounded-full bg-blue-100 dark:bg-blue-800/40 text-primary flex items-center justify-center shrink-0">
                              <span className="material-symbols-outlined text-[18px]">videogame_asset</span>
                            </div>
                            <span>Low Latency Gaming Mode</span>
                          </div>
                          <div className="flex items-center gap-3 text-sm font-medium text-[#111418] dark:text-white">
                            <div className="size-8 rounded-full bg-blue-100 dark:bg-blue-800/40 text-primary flex items-center justify-center shrink-0">
                              <span className="material-symbols-outlined text-[18px]">router</span>
                            </div>
                            <span>Advanced Wi-Fi 6 Gateway</span>
                          </div>
                        </div>
                        <button onClick={() => selectPlan(PLANS[0])} className="w-full py-3.5 rounded-lg bg-primary text-white text-sm font-bold shadow-md hover:bg-blue-600 transition-colors flex items-center justify-center gap-2 ring-2 ring-primary ring-offset-2 ring-offset-white dark:ring-offset-[#1a2632]">
                          <span className="material-symbols-outlined text-[20px]">check_circle</span> Select Best Match
                        </button>
                      </div>
                    </div>
                    
                    {/* Essential Card */}
                    <div className={`relative flex flex-col rounded-xl border transition-all shadow-sm hover:shadow-md ${
                        selectedPlan.id === 'essential'
                        ? 'border-primary ring-2 ring-primary ring-opacity-50 bg-blue-50/30'
                        : 'border-gray-200 dark:border-gray-700 bg-white dark:bg-[#1a2632]'
                    }`}>
                      <div className="bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 text-xs font-bold px-5 py-2.5 flex justify-between items-center border-b border-gray-200 dark:border-gray-700">
                        <span className="flex items-center gap-1.5 tracking-wide uppercase"><span className="material-symbols-outlined text-[18px]">savings</span> Budget Pick</span>
                      </div>
                      <div className="p-6 flex flex-col h-full">
                        <div className="flex justify-between items-start mb-4">
                          <div>
                            <h4 className="text-2xl font-bold text-[#111418] dark:text-white">Essential</h4>
                            <div className="flex items-center gap-2 mt-1">
                              <span className="inline-flex items-center rounded-md bg-gray-50 dark:bg-gray-700/50 px-2 py-1 text-xs font-medium text-gray-600 dark:text-gray-400 ring-1 ring-inset ring-gray-500/10 dark:ring-gray-600/20">300 Mbps</span>
                            </div>
                          </div>
                          <div className="text-right">
                            <span className="block text-3xl font-black text-[#111418] dark:text-white">₹599</span>
                            <span className="text-xs text-gray-500">/mo</span>
                          </div>
                        </div>
                        <div className="space-y-4 mb-8 flex-1">
                          <div className="flex items-center gap-3 text-sm text-gray-600 dark:text-gray-400">
                            <div className="size-8 rounded-full bg-gray-50 dark:bg-gray-800 flex items-center justify-center shrink-0">
                              <span className="material-symbols-outlined text-[18px]">speed</span>
                            </div>
                            <span>300 Mbps Speed</span>
                          </div>
                          <div className="flex items-center gap-3 text-sm text-gray-600 dark:text-gray-400">
                            <div className="size-8 rounded-full bg-gray-50 dark:bg-gray-800 flex items-center justify-center shrink-0">
                              <span className="material-symbols-outlined text-[18px]">devices</span>
                            </div>
                            <span>Good for 1-2 devices</span>
                          </div>
                        </div>
                        <button onClick={() => selectPlan(PLANS[1])} className="w-full py-3.5 rounded-lg border border-gray-200 dark:border-gray-600 text-[#111418] dark:text-white text-sm font-bold hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
                          Select Budget Plan
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </section>
            </div>
          )}

          {/* Step 3 Content: Review & Confirm */}
          {step === 3 && (
            <section className="animate-fade-in space-y-6">
              <div className="bg-white dark:bg-[#1a2632] rounded-xl border border-[#e5e7eb] dark:border-gray-700 p-8 flex flex-col items-center text-center">
                <div className="size-16 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center text-green-600 dark:text-green-400 mb-4">
                  <span className="material-symbols-outlined text-3xl">check</span>
                </div>
                <h2 className="text-2xl font-black text-[#111418] dark:text-white mb-2">Almost There!</h2>
                <p className="text-gray-600 dark:text-gray-300 max-w-md mb-8">
                  Review your selection on the right. Once you confirm, your new <strong>{selectedPlan.name}</strong> plan will be activated within 24 hours.
                </p>
                <div className="w-full max-w-md bg-gray-50 dark:bg-gray-800 rounded-lg p-4 text-left mb-6">
                  <h4 className="font-bold mb-2">Service Terms</h4>
                  <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-2 list-disc pl-5">
                    <li>1-year contract agreement</li>
                    <li>Equipment must be returned upon cancellation</li>
                    <li>Early termination fees may apply</li>
                  </ul>
                </div>
                <button 
                    id="confirm-btn" 
                    onClick={handleConfirm} 
                    disabled={isProcessing}
                    className="w-full max-w-md bg-primary hover:bg-blue-600 disabled:bg-primary/70 disabled:cursor-wait text-white font-bold py-4 rounded-xl shadow-lg transition-all transform active:scale-95 flex items-center justify-center gap-2"
                >
                  {isProcessing ? (
                    <>
                        <span className="material-symbols-outlined animate-spin text-[20px]">progress_activity</span> 
                        Activting Service...
                    </>
                  ) : (
                    <>
                        Confirm & Activate Service
                    </>
                  )}
                </button>
                <button onClick={handlePrev} disabled={isProcessing} className="mt-4 text-gray-500 hover:text-gray-700 text-sm font-bold disabled:opacity-50">
                  Go Back
                </button>
              </div>
            </section>
          )}
        </div>

        {/* Sidebar Summary */}
        <div className="lg:col-span-4">
          <div className="sticky top-24 space-y-6">
            <div className="bg-white dark:bg-[#1a2632] rounded-xl shadow-lg border border-[#e5e7eb] dark:border-gray-700 overflow-hidden">
              <div className="bg-gray-50 dark:bg-gray-800 p-4 border-b border-[#e5e7eb] dark:border-gray-700 flex justify-between items-center">
                <h3 className="font-bold text-[#111418] dark:text-white text-lg">Estimated Summary</h3>
                <span className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Monthly</span>
              </div>
              <div className="p-5 space-y-4">
                <div className="flex justify-between items-center text-sm text-gray-500 dark:text-gray-400 pb-4 border-b border-dashed border-gray-200 dark:border-gray-700">
                  <span>Current Bill</span>
                  <span className="line-through">₹1,498</span>
                </div>
                <div className="space-y-3">
                  <div className="flex justify-between items-start">
                    <div className="flex flex-col">
                      <span className="text-sm font-bold text-[#111418] dark:text-white">{selectedPlan.name}</span>
                      <span className="text-xs text-primary cursor-pointer hover:underline" onClick={() => !isProcessing && setStep(2)}>Edit</span>
                    </div>
                    <span className="text-sm font-bold text-[#111418] dark:text-white">₹{selectedPlan.price.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between items-start">
                    <div className="flex flex-col">
                      <span className="text-sm font-medium text-[#111418] dark:text-white">Wi-Fi Extender Pack</span>
                      <span className="text-xs text-gray-500">Hardware add-on</span>
                    </div>
                    <span className="text-sm font-medium text-[#111418] dark:text-white">₹149.00</span>
                  </div>
                  <div className="flex justify-between items-start text-green-600 dark:text-green-400">
                    <div className="flex flex-col">
                      <span className="text-sm font-medium">Bundle Discount</span>
                      <span className="text-xs opacity-80">Loyalty Bonus</span>
                    </div>
                    <span className="text-sm font-medium">-₹100.00</span>
                  </div>
                </div>
                <div className="h-px bg-gray-200 dark:bg-gray-700 w-full my-4"></div>
                <div className="flex justify-between items-end">
                  <div className="flex flex-col">
                    <span className="text-sm text-gray-500 dark:text-gray-400">New Monthly Total</span>
                    <span className="text-xs text-gray-400">Plus taxes & fees</span>
                  </div>
                  <span className="text-3xl font-black text-[#111418] dark:text-white">₹{(selectedPlan.price + 149 - 100).toFixed(2)}</span>
                </div>
                <div className="bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300 text-xs p-3 rounded-lg text-center">
                  This helps you save <strong>₹{(1498 - (selectedPlan.price + 149 - 100)).toFixed(2)}</strong> from your current plan.
                </div>
                {step < 3 && (
                   <button onClick={handleNext} className="w-full bg-primary hover:bg-blue-600 text-white font-bold py-3.5 rounded-lg shadow-md transition-all transform active:scale-[0.98] flex items-center justify-center gap-2">
                    Review & Checkout
                    <span className="material-symbols-outlined text-sm">arrow_forward</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NewService;