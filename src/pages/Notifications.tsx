import React, { useState } from 'react';
import { useUser } from '../context/UserContext';

const Notifications = () => {
  const [activeFilter, setActiveFilter] = useState('All');
  const { notifications, markAllNotificationsRead, deleteNotification, loadMoreNotifications } = useUser();
  const [showInsight, setShowInsight] = useState(true);
  const [loadingOld, setLoadingOld] = useState(false);
  const [allLoaded, setAllLoaded] = useState(false);

  const filters = ['All', 'Billing', 'Usage', 'Concierge Suggestions', 'System'];

  const filteredNotifications = activeFilter === 'All' 
    ? notifications 
    : notifications.filter(n => n.category === activeFilter);

  const handleLoadOld = async () => {
      setLoadingOld(true);
      const hasMore = await loadMoreNotifications();
      setLoadingOld(false);
      
      if (!hasMore) {
          setAllLoaded(true);
      }
  };

  return (
    <div className="flex-1 overflow-y-auto bg-background-light dark:bg-background-dark p-4 md:p-8 lg:p-12">
      <div className="max-w-[1000px] mx-auto flex flex-col gap-8">
        <div className="flex flex-wrap justify-between items-end gap-4">
          <div className="flex flex-col gap-2">
            <h1 className="text-[#111418] dark:text-white text-3xl md:text-4xl font-black leading-tight tracking-[-0.033em]">Notifications Center</h1>
            <p className="text-[#617589] dark:text-[#93adc8] text-base font-normal leading-normal">Stay updated with your account activity and personalized suggestions.</p>
          </div>
          <div className="flex items-center gap-2">
            <button onClick={markAllNotificationsRead} className="text-primary text-sm font-bold hover:underline">Mark all as read</button>
          </div>
        </div>

        {/* Filters and Sort */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div className="flex gap-2 flex-wrap">
            {filters.map((filter) => (
                <button 
                  key={filter} 
                  onClick={() => setActiveFilter(filter)}
                  className={`flex h-8 items-center justify-center gap-x-2 rounded-full px-4 transition-colors ${
                    activeFilter === filter
                    ? 'bg-[#111418] dark:bg-white text-white dark:text-[#111418]'
                    : 'bg-white dark:bg-[#1a2632] border border-[#dbe0e6] dark:border-[#22303e] text-[#111418] dark:text-[#93adc8] hover:bg-gray-50 dark:hover:bg-[#22303e]'
                  }`}
                >
                <p className="text-sm font-medium leading-normal">{filter}</p>
              </button>
            ))}
          </div>
          <div className="relative min-w-[160px]">
            <select className="appearance-none w-full bg-white dark:bg-[#1a2632] border border-[#dbe0e6] dark:border-[#22303e] text-[#111418] dark:text-white py-2 pl-3 pr-10 rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-primary cursor-pointer font-medium">
              <option>Newest First</option>
              <option>Priority</option>
              <option>Unread Only</option>
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-[#617589] dark:text-[#93adc8]">
              <span className="material-symbols-outlined text-sm">expand_more</span>
            </div>
          </div>
        </div>

        {/* Featured Concierge Insight Card */}
        {showInsight && (activeFilter === 'All' || activeFilter === 'Concierge Suggestions') && (
          <div className="w-full animate-fade-in">
            <div className="relative overflow-hidden rounded-xl bg-gradient-to-r from-blue-50 to-white dark:from-[#132f4c] dark:to-[#1a2632] border border-blue-100 dark:border-blue-800 shadow-sm p-6 flex flex-col md:flex-row gap-6 items-start md:items-center">
              <span className="material-symbols-outlined absolute -right-6 -bottom-6 text-[140px] text-blue-100 dark:text-blue-900/30 select-none pointer-events-none">assistant</span>
              <div className="flex items-center justify-center size-14 rounded-full bg-white dark:bg-[#137fec] shadow-md shrink-0 text-primary dark:text-white z-10">
                <span className="material-symbols-outlined text-[28px] icon-fill">auto_awesome</span>
              </div>
              <div className="flex-1 z-10">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xs font-bold uppercase tracking-wider text-primary">Concierge Insight</span>
                  <span className="size-2 bg-primary rounded-full"></span>
                </div>
                <h3 className="text-xl font-bold text-[#111418] dark:text-white mb-2">Plan Optimization Available</h3>
                <p className="text-[#617589] dark:text-[#c4d7e8] leading-relaxed max-w-2xl">Based on your usage last month, upgrading to the 'Unlimited Stream' plan could save you approximately <span className="font-bold text-[#111418] dark:text-white">₹300.00/month</span> and prevent data overage fees.</p>
                <div className="flex flex-wrap gap-3 mt-4">
                  <button className="bg-primary hover:bg-blue-600 text-white px-5 py-2 rounded-lg text-sm font-bold transition-colors shadow-sm shadow-blue-200 dark:shadow-none">View Plan Details</button>
                  <button onClick={() => setShowInsight(false)} className="bg-white dark:bg-[#1a2632] hover:bg-gray-50 dark:hover:bg-[#22303e] text-[#111418] dark:text-white border border-[#dbe0e6] dark:border-[#344252] px-5 py-2 rounded-lg text-sm font-medium transition-colors">Dismiss</button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Notifications Feed */}
        <div className="flex flex-col gap-4">
          <p className="text-xs font-bold text-[#617589] dark:text-[#93adc8] uppercase tracking-wider ml-1">Recent Alerts</p>
          
          {filteredNotifications.length === 0 && (
             <div className="text-center py-10 text-gray-500">No notifications found.</div>
          )}

          {filteredNotifications.map((note) => (
             <div key={note.id} className={`group relative flex gap-4 p-4 rounded-xl bg-white dark:bg-[#111a22] border border-l-4 shadow-sm transition-all hover:shadow-md ${
               note.read ? 'opacity-80 hover:opacity-100 border-[#f0f2f4] dark:border-[#22303e]' : 'border-[#f0f2f4] dark:border-[#22303e] ' + (note.type === 'warning' ? 'border-l-amber-400 dark:border-l-amber-500' : (note.type === 'check_circle' ? 'border-l-green-500' : 'border-l-primary'))
             }`}>
              <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${
                 note.type === 'warning' ? 'bg-amber-50 dark:bg-amber-900/20 text-amber-600 dark:text-amber-400' : 
                 note.type === 'build' ? 'bg-gray-100 dark:bg-gray-800 text-gray-500 dark:text-gray-400' :
                 note.type === 'check_circle' ? 'bg-green-100 dark:bg-green-900/20 text-green-600' :
                 'bg-blue-50 dark:bg-blue-900/20 text-primary'
              }`}>
                <span className="material-symbols-outlined">{note.type}</span>
              </div>
              <div className="flex flex-col flex-1 gap-1">
                <div className="flex justify-between items-start">
                  <h3 className={`text-[#111418] dark:text-white text-base ${note.read ? 'font-medium' : 'font-bold'}`}>{note.title}</h3>
                  <span className="text-xs font-medium text-[#617589] dark:text-[#93adc8] whitespace-nowrap ml-2">{note.time}</span>
                </div>
                <p className="text-[#617589] dark:text-[#93adc8] text-sm">{note.desc}</p>
                {!note.read && (
                  <div className="mt-2 flex gap-3">
                    <button className="text-primary text-sm font-bold hover:underline">View Details</button>
                  </div>
                )}
              </div>
              {!note.read && <div className="absolute top-4 right-4 size-2 bg-primary rounded-full"></div>}
              <button onClick={() => deleteNotification(note.id)} className="absolute top-4 right-4 text-gray-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity">
                 <span className="material-symbols-outlined text-sm">close</span>
              </button>
            </div>
          ))}

        </div>
        
        <div className="flex justify-center py-6">
          {!allLoaded ? (
            <button 
               onClick={handleLoadOld}
               disabled={loadingOld}
               className="text-[#617589] dark:text-[#93adc8] text-sm font-medium flex items-center gap-2 hover:text-primary transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
               {loadingOld ? (
                   <>
                       <span className="material-symbols-outlined text-sm animate-spin">progress_activity</span>
                       Loading...
                   </>
               ) : (
                   <>
                       Load older notifications
                       <span className="material-symbols-outlined text-sm">arrow_downward</span>
                   </>
               )}
            </button>
          ) : (
             <p className="text-sm text-gray-400 dark:text-gray-600 font-medium">No more notifications</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Notifications;