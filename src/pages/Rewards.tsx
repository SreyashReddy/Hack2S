import React, { useState } from 'react';
import { useUser } from '../context/UserContext';

// Mock History Data
const MOCK_HISTORY = [
    { id: 1, date: "Oct 05, 2023", activity: "Bill Payment", type: 'earn', points: 150 },
    { id: 2, date: "Sep 28, 2023", activity: "Referral Bonus", type: 'earn', points: 500 },
    { id: 3, date: "Sep 15, 2023", activity: "Data Booster Redemption", type: 'burn', points: 300 },
    { id: 4, date: "Aug 01, 2023", activity: "Monthly Bill Payment", type: 'earn', points: 150 },
];

const Rewards = () => {
  const { points, redeemPoints, user } = useUser();
  const [redeemedItems, setRedeemedItems] = useState<number[]>([]);
  
  // Modal States
  const [showHistory, setShowHistory] = useState(false);
  const [showRules, setShowRules] = useState(false);
  
  // Interaction States
  const [isOfferActive, setIsOfferActive] = useState(false);
  const [showToast, setShowToast] = useState<{message: string, type: 'success' | 'info'} | null>(null);

  const showNotification = (msg: string, type: 'success' | 'info' = 'success') => {
      setShowToast({ message: msg, type });
      setTimeout(() => setShowToast(null), 3000);
  };

  const handleRedeem = (id: number, cost: number, name: string) => {
    // Determine redemption
    if (confirm(`Are you sure you want to redeem ${cost} points for ${name}?`)) {
      const success = redeemPoints(cost);
      if (success) {
        setRedeemedItems([...redeemedItems, id]);
        showNotification(`Successfully redeemed ${name}!`);
      } else {
        alert("Not enough points!");
      }
    }
  };

  const handleActivateOffer = () => {
      setIsOfferActive(true);
      showNotification("Double Points Offer Activated! Valid for 48 hours.");
  };

  const handleCopyReferral = () => {
      const link = `https://concierge.app/ref/${user.name.split(' ')[0].toLowerCase()}123`;
      navigator.clipboard.writeText(link);
      showNotification("Referral link copied to clipboard!");
  };

  const isRedeemed = (id: number) => redeemedItems.includes(id);

  return (
    <div className="max-w-6xl mx-auto space-y-8 p-6 lg:p-10 relative">
      
      {/* Toast Notification */}
      {showToast && (
        <div className="fixed top-24 left-1/2 -translate-x-1/2 z-[70] bg-slate-900 text-white px-6 py-3 rounded-full shadow-xl flex items-center gap-3 animate-fade-in border border-slate-700">
            <span className="material-symbols-outlined text-green-400">check_circle</span>
            <span className="font-bold text-sm">{showToast.message}</span>
        </div>
      )}

      {/* History Modal */}
      {showHistory && (
            <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setShowHistory(false)}></div>
            <div className="relative bg-white dark:bg-[#1a2632] rounded-2xl shadow-2xl max-w-lg w-full p-6 animate-fade-in border border-slate-200 dark:border-slate-700">
                <div className="flex justify-between items-center mb-6">
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white">Points History</h3>
                    <button onClick={() => setShowHistory(false)} className="text-gray-400 hover:text-gray-600">
                        <span className="material-symbols-outlined">close</span>
                    </button>
                </div>
                <div className="flex flex-col gap-0 border rounded-xl border-gray-200 dark:border-gray-700 overflow-hidden">
                    {MOCK_HISTORY.map((item, idx) => (
                        <div key={item.id} className={`flex items-center justify-between p-4 ${idx !== MOCK_HISTORY.length - 1 ? 'border-b border-gray-100 dark:border-gray-800' : ''} hover:bg-gray-50 dark:hover:bg-gray-800/50`}>
                            <div>
                                <p className="font-bold text-slate-900 dark:text-white text-sm">{item.activity}</p>
                                <p className="text-xs text-slate-500 dark:text-slate-400">{item.date}</p>
                            </div>
                            <span className={`font-mono font-bold ${item.type === 'earn' ? 'text-green-600' : 'text-slate-500'}`}>
                                {item.type === 'earn' ? '+' : '-'}{item.points}
                            </span>
                        </div>
                    ))}
                    {redeemedItems.length > 0 && (
                        <div className="p-3 bg-gray-50 dark:bg-gray-800 text-center text-xs text-gray-500 border-t border-gray-200 dark:border-gray-700">
                            + {redeemedItems.length} recent redemptions
                        </div>
                    )}
                </div>
            </div>
            </div>
      )}

      {/* Rules Modal */}
      {showRules && (
            <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setShowRules(false)}></div>
            <div className="relative bg-white dark:bg-[#1a2632] rounded-2xl shadow-2xl max-w-lg w-full p-6 animate-fade-in border border-slate-200 dark:border-slate-700">
                <div className="flex justify-between items-center mb-6">
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white">Program Rules & FAQ</h3>
                    <button onClick={() => setShowRules(false)} className="text-gray-400 hover:text-gray-600">
                        <span className="material-symbols-outlined">close</span>
                    </button>
                </div>
                <div className="space-y-6 max-h-[60vh] overflow-y-auto pr-2">
                    <div>
                        <div className="flex items-center gap-2 mb-2">
                             <span className="material-symbols-outlined text-primary">monetization_on</span>
                             <h4 className="font-bold text-slate-900 dark:text-white text-base">Earning Points</h4>
                        </div>
                        <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed bg-gray-50 dark:bg-gray-800/50 p-3 rounded-lg">
                            You earn <span className="font-bold">1 point for every ₹10</span> spent on bill payments. Bonus points are awarded for anniversaries (500 pts), referrals (500 pts), and participating in special promotional events.
                        </p>
                    </div>
                    <div>
                         <div className="flex items-center gap-2 mb-2">
                             <span className="material-symbols-outlined text-orange-500">history</span>
                             <h4 className="font-bold text-slate-900 dark:text-white text-base">Expiration Policy</h4>
                        </div>
                        <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed bg-gray-50 dark:bg-gray-800/50 p-3 rounded-lg">
                            Points expire after <span className="font-bold">12 months of inactivity</span>. Making a redemption or earning at least 1 point resets the expiration timer for your entire balance.
                        </p>
                    </div>
                    <div>
                         <div className="flex items-center gap-2 mb-2">
                             <span className="material-symbols-outlined text-yellow-500">star</span>
                             <h4 className="font-bold text-slate-900 dark:text-white text-base">Platinum Status</h4>
                        </div>
                        <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed bg-gray-50 dark:bg-gray-800/50 p-3 rounded-lg">
                            Reach <span className="font-bold">1,500 points</span> in a calendar year to unlock Platinum status. Benefits include 1.5x point earning rate, 24/7 priority support, and free equipment upgrades every 2 years.
                        </p>
                    </div>
                </div>
            </div>
            </div>
      )}


      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl md:text-4xl font-black text-slate-900 dark:text-white tracking-tight mb-2">Rewards & Loyalty</h1>
          <p className="text-slate-500 dark:text-slate-400 text-lg">Manage your points, redeem exclusive rewards, and view your tier status.</p>
        </div>
        <div className="flex gap-3">
          <button onClick={() => setShowHistory(true)} className="px-4 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-sm font-bold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors">
            History
          </button>
          <button onClick={() => setShowRules(true)} className="px-4 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-sm font-bold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors">
            Rules & FAQ
          </button>
        </div>
      </div>

      {/* Hero Status Card */}
      <div className="bg-white dark:bg-[#1A2633] rounded-xl p-6 md:p-8 shadow-sm border border-slate-100 dark:border-slate-800 relative overflow-hidden group">
        <div className="absolute -right-20 -top-20 w-64 h-64 bg-primary/5 rounded-full blur-3xl group-hover:bg-primary/10 transition-colors duration-500"></div>
        <div className="relative z-10 flex flex-col md:flex-row gap-8 items-start md:items-center justify-between">
          <div className="flex-1 space-y-6 w-full">
            <div className="flex items-center gap-3">
              <span className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400 text-xs font-bold px-2 py-1 rounded uppercase tracking-wide border border-yellow-200 dark:border-yellow-800">{user.tier}</span>
              <span className="text-slate-400 dark:text-slate-500 text-sm">Member since 2021</span>
            </div>
            <div>
              <p className="text-slate-500 dark:text-slate-400 font-medium mb-1">Available Points Balance</p>
              <div className="flex items-baseline gap-2">
                <h2 className="text-5xl font-black text-slate-900 dark:text-white tracking-tighter">{points.toLocaleString()}</h2>
                <span className="text-primary font-bold text-lg">PTS</span>
              </div>
            </div>
            <div className="w-full max-w-xl">
              <div className="flex justify-between text-sm font-medium mb-2">
                <span className="text-slate-700 dark:text-slate-300">Progress to Platinum</span>
                <span className="text-slate-500 dark:text-slate-400">{points.toLocaleString()} / 1,500</span>
              </div>
              <div className="w-full bg-slate-100 dark:bg-slate-700 rounded-full h-3 overflow-hidden">
                <div className="bg-primary h-full rounded-full transition-all duration-1000 ease-out" style={{width: `${Math.min((points/1500)*100, 100)}%`}}></div>
              </div>
              <p className="text-sm text-slate-500 dark:text-slate-400 mt-2">
                Earn <span className="text-slate-900 dark:text-white font-bold">{Math.max(1500 - points, 0)} more points</span> to unlock Platinum tier benefits like 24/7 priority support.
              </p>
            </div>
          </div>
          <div className="flex flex-col gap-3 w-full md:w-auto min-w-[200px]">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider mb-1">Current Benefits</h3>
            {['1.5x Point Earning', 'Priority Email Support', 'Birthday Bonus'].map((benefit) => (
                <div key={benefit} className="flex items-center gap-2 text-slate-600 dark:text-slate-300 text-sm">
                    <span className="material-symbols-outlined text-green-500 text-[20px]">check_circle</span>
                    {benefit}
                </div>
            ))}
          </div>
        </div>
      </div>

      {/* Personalized Offers */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl font-bold text-slate-900 dark:text-white">Personalized For You</h3>
          <a className="text-primary text-sm font-bold hover:underline" href="#">View All Offers</a>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-gradient-to-r from-primary to-blue-600 rounded-xl p-6 text-white relative overflow-hidden flex flex-col justify-between min-h-[160px]">
            <div className="absolute top-0 right-0 p-4 opacity-10">
              <span className="material-symbols-outlined text-9xl">call</span>
            </div>
            <div className="relative z-10">
              <span className="bg-white/20 text-white text-xs font-bold px-2 py-1 rounded mb-3 inline-block">Limited Time</span>
              <h4 className="text-2xl font-bold mb-1">Double Points Weekend</h4>
              <p className="text-blue-100 text-sm mb-4">Earn 2x points on all bill payments made this Saturday & Sunday.</p>
            </div>
            <button 
                onClick={handleActivateOffer}
                disabled={isOfferActive}
                className={`w-fit px-4 py-2 rounded-lg text-sm font-bold transition-colors relative z-10 ${
                    isOfferActive 
                    ? 'bg-green-500 text-white cursor-default' 
                    : 'bg-white text-primary hover:bg-blue-50'
                }`}
            >
              {isOfferActive ? 'Activated' : 'Activate Offer'}
            </button>
          </div>
          <div className="bg-white dark:bg-[#1A2633] border border-slate-200 dark:border-slate-800 rounded-xl p-6 relative flex flex-col justify-between min-h-[160px]">
            <div>
              <div className="flex items-start justify-between">
                <h4 className="text-lg font-bold text-slate-900 dark:text-white mb-1">Refer a Friend</h4>
                <span className="material-symbols-outlined text-primary bg-primary/10 p-2 rounded-lg">group_add</span>
              </div>
              <p className="text-slate-500 dark:text-slate-400 text-sm mb-4">Get 500 bonus points for every friend who joins Concierge Assistant.</p>
            </div>
            <button onClick={handleCopyReferral} className="text-primary font-bold text-sm text-left hover:underline flex items-center gap-1 w-fit">
              Copy Referral Link <span className="material-symbols-outlined text-[16px]">content_copy</span>
            </button>
          </div>
        </div>
      </div>

      {/* Redeem Marketplace */}
      <div>
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-bold text-slate-900 dark:text-white">Redeem Rewards</h3>
          <div className="flex gap-2">
            <span className="text-sm font-medium text-slate-500 dark:text-slate-400 self-center mr-2">Sort by:</span>
            <select className="bg-transparent border-none text-sm font-bold text-slate-900 dark:text-white focus:ring-0 cursor-pointer">
              <option>Recommended</option>
              <option>Lowest Points</option>
              <option>Highest Points</option>
            </select>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { id: 1, name: "₹500 Bill Credit", cost: 500, desc: "Apply directly to your next statement.", icon: "credit_card" },
            { id: 2, name: "Data Booster (5GB)", cost: 300, desc: "Extra high-speed data for the month.", icon: "wifi" },
            { id: 3, name: "Streaming Pass", cost: 800, desc: "1 month of premium streaming service.", icon: "movie" },
            { id: 4, name: "Router Upgrade", cost: 2500, desc: "50% off next-gen Wi-Fi 6 router.", icon: "router" },
          ].map((item) => (
            <div key={item.id} className={`bg-white dark:bg-[#1A2633] rounded-xl border p-5 flex flex-col transition-all ${
              isRedeemed(item.id) ? 'border-green-200 dark:border-green-900 opacity-80' : 'border-slate-200 dark:border-slate-800 hover:shadow-lg hover:border-primary/50'
            }`}>
              <div className="size-12 rounded-full bg-gray-50 dark:bg-gray-800 flex items-center justify-center text-primary mb-4">
                <span className="material-symbols-outlined text-2xl">{item.icon}</span>
              </div>
              <h4 className="font-bold text-lg text-slate-900 dark:text-white mb-1">{item.name}</h4>
              <p className="text-sm text-slate-500 dark:text-slate-400 mb-4 leading-relaxed flex-1">{item.desc}</p>
              <div className="mt-auto">
                {isRedeemed(item.id) ? (
                  <div className="w-full py-2 bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400 text-sm font-bold rounded-lg flex items-center justify-center gap-2">
                    <span className="material-symbols-outlined text-[18px]">check_circle</span> Redeemed
                  </div>
                ) : (
                  <button 
                    onClick={() => handleRedeem(item.id, item.cost, item.name)}
                    disabled={points < item.cost}
                    className="w-full py-2 bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-sm font-bold rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:opacity-90 transition-opacity flex justify-between px-4"
                  >
                    <span>Redeem</span>
                    <span className="opacity-80">{item.cost} pts</span>
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Rewards;