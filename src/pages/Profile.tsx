import React, { useState, useEffect, useRef } from 'react';
import { useUser } from '../context/UserContext';

const Profile = () => {
  const { user, updateUser } = useUser();
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  // State for form fields
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    displayName: '',
    phone: '',
    email: '',
    avatar: ''
  });

  const [preferences, setPreferences] = useState({
    email: true,
    sms: false,
    marketing: false
  });

  const [isSaving, setIsSaving] = useState(false);
  const [showToast, setShowToast] = useState<{message: string, type: 'success' | 'error'} | null>(null);

  // Initialize state from Context on mount
  useEffect(() => {
    const names = user.name.split(' ');
    setFormData({
      firstName: names[0] || '',
      lastName: names.slice(1).join(' ') || '',
      displayName: user.displayName || user.name,
      phone: user.phone || '',
      email: user.email,
      avatar: user.avatar
    });
  }, [user]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handlePrefChange = (key: keyof typeof preferences) => {
    setPreferences(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const handleAvatarClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
        // Create a fake local URL to simulate upload
        const url = URL.createObjectURL(e.target.files[0]);
        setFormData(prev => ({ ...prev, avatar: url }));
        setShowToast({ message: "Photo updated! Click Save to apply.", type: 'success' });
        setTimeout(() => setShowToast(null), 3000);
    }
  };

  const handleSave = () => {
    setIsSaving(true);
    
    // Simulate API delay
    setTimeout(() => {
        updateUser({
            name: `${formData.firstName} ${formData.lastName}`.trim(),
            displayName: formData.displayName,
            phone: formData.phone,
            email: formData.email,
            avatar: formData.avatar
        });
        
        setIsSaving(false);
        setShowToast({ message: "Profile updated successfully.", type: 'success' });
        setTimeout(() => setShowToast(null), 3000);
    }, 800);
  };

  const handleCancel = () => {
    // Reset to context values
    const names = user.name.split(' ');
    setFormData({
      firstName: names[0] || '',
      lastName: names.slice(1).join(' ') || '',
      displayName: user.displayName || user.name,
      phone: user.phone || '',
      email: user.email,
      avatar: user.avatar
    });
    setShowToast({ message: "Changes discarded.", type: 'error' });
    setTimeout(() => setShowToast(null), 3000);
  };

  return (
    <div className="px-4 md:px-12 py-8 w-full max-w-5xl mx-auto flex flex-col gap-8 relative">
      
      {/* Toast Notification */}
      {showToast && (
        <div className="fixed top-24 left-1/2 -translate-x-1/2 z-[70] bg-slate-900 text-white px-6 py-3 rounded-full shadow-xl flex items-center gap-3 animate-fade-in border border-slate-700">
            <span className={`material-symbols-outlined ${showToast.type === 'success' ? 'text-green-400' : 'text-slate-400'}`}>
                {showToast.type === 'success' ? 'check_circle' : 'undo'}
            </span>
            <span className="font-bold text-sm">{showToast.message}</span>
        </div>
      )}

      {/* Page Heading */}
      <div className="flex flex-col gap-2">
        <h1 className="text-[#111418] dark:text-white text-3xl md:text-4xl font-black leading-tight tracking-[-0.033em]">Profile & Preferences</h1>
        <p className="text-[#617589] dark:text-gray-400 text-base font-normal leading-normal">Manage your personal information and assistant settings.</p>
      </div>

      {/* Profile Header Card */}
      <div className="bg-white dark:bg-gray-900 rounded-xl shadow-sm border border-[#f0f2f4] dark:border-gray-800 p-6 flex flex-col sm:flex-row items-center sm:items-start gap-6 relative overflow-hidden transition-colors">
        <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-bl-full -mr-8 -mt-8 pointer-events-none"></div>
        <div className="relative group cursor-pointer" onClick={handleAvatarClick}>
          <div className="bg-center bg-no-repeat aspect-square bg-cover rounded-full h-24 w-24 ring-4 ring-white dark:ring-gray-800 shadow-lg group-hover:opacity-90 transition-opacity" 
               style={{backgroundImage: `url("${formData.avatar}")`}}></div>
          <button className="absolute bottom-0 right-0 p-1.5 bg-primary text-white rounded-full hover:bg-blue-600 transition shadow-sm border-2 border-white dark:border-gray-900">
            <span className="material-symbols-outlined text-[16px] leading-none block">edit</span>
          </button>
          <input type="file" ref={fileInputRef} onChange={handleFileChange} className="hidden" accept="image/*" />
        </div>
        <div className="flex flex-col items-center sm:items-start flex-1 text-center sm:text-left pt-2">
          <div className="flex items-center gap-2 flex-wrap justify-center sm:justify-start">
            <h3 className="text-[#111418] dark:text-white text-2xl font-bold leading-tight">{formData.firstName} {formData.lastName}</h3>
            <span className="material-symbols-outlined text-primary text-[20px]" title="Verified Account">verified</span>
          </div>
          <p className="text-[#617589] dark:text-gray-400 text-sm mb-1">{formData.email}</p>
          <div className="flex gap-2 mt-2">
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-primary/10 text-primary border border-primary/10">
              {user.tier}
            </span>
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400 border border-green-200 dark:border-green-900">
              Active
            </span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
        {/* Personal Info */}
        <div className="flex flex-col gap-4 bg-white dark:bg-gray-900 rounded-xl shadow-sm border border-[#f0f2f4] dark:border-gray-800 p-6">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-[#111418] dark:text-white text-lg font-bold">Personal Information</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <label className="flex flex-col gap-1.5">
              <span className="text-sm font-medium text-[#111418] dark:text-gray-300">First Name</span>
              <input 
                name="firstName"
                value={formData.firstName}
                onChange={handleInputChange}
                className="w-full rounded-lg bg-[#f0f2f4] dark:bg-gray-800 border-none text-[#111418] dark:text-white px-4 h-10 focus:ring-2 focus:ring-primary/50 transition-all" 
                type="text" 
              />
            </label>
            <label className="flex flex-col gap-1.5">
              <span className="text-sm font-medium text-[#111418] dark:text-gray-300">Last Name</span>
              <input 
                name="lastName"
                value={formData.lastName}
                onChange={handleInputChange}
                className="w-full rounded-lg bg-[#f0f2f4] dark:bg-gray-800 border-none text-[#111418] dark:text-white px-4 h-10 focus:ring-2 focus:ring-primary/50 transition-all" 
                type="text" 
              />
            </label>
            <label className="flex flex-col gap-1.5 md:col-span-2">
              <span className="text-sm font-medium text-[#111418] dark:text-gray-300">Display Name</span>
              <input 
                name="displayName"
                value={formData.displayName}
                onChange={handleInputChange}
                className="w-full rounded-lg bg-[#f0f2f4] dark:bg-gray-800 border-none text-[#111418] dark:text-white px-4 h-10 focus:ring-2 focus:ring-primary/50 transition-all" 
                type="text" 
              />
            </label>
            <label className="flex flex-col gap-1.5 md:col-span-2">
              <span className="text-sm font-medium text-[#111418] dark:text-gray-300">Phone Number</span>
              <input 
                name="phone"
                value={formData.phone}
                onChange={handleInputChange}
                className="w-full rounded-lg bg-[#f0f2f4] dark:bg-gray-800 border-none text-[#111418] dark:text-white px-4 h-10 focus:ring-2 focus:ring-primary/50 transition-all" 
                type="tel" 
              />
            </label>
            <label className="flex flex-col gap-1.5 md:col-span-2">
              <span className="text-sm font-medium text-[#111418] dark:text-gray-300">Email Address</span>
              <input 
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                className="w-full rounded-lg bg-[#f0f2f4] dark:bg-gray-800 border-none text-[#111418] dark:text-white px-4 h-10 focus:ring-2 focus:ring-primary/50 transition-all" 
                type="email" 
              />
            </label>
          </div>
        </div>

        {/* Communication Preferences */}
        <div className="flex flex-col gap-4 bg-white dark:bg-gray-900 rounded-xl shadow-sm border border-[#f0f2f4] dark:border-gray-800 p-6">
          <h3 className="text-[#111418] dark:text-white text-lg font-bold mb-2">Communication Preferences</h3>
          <div className="flex flex-col gap-4">
            {[
                { key: 'email', title: "Email Notifications", desc: "Receive updates via email" },
                { key: 'sms', title: "SMS Alerts", desc: "Urgent concierge updates only" },
                { key: 'marketing', title: "Marketing Offers", desc: "Partner deals and promotions" }
            ].map((pref) => (
                <div key={pref.key} className="flex items-center justify-between py-2 border-b border-[#f0f2f4] dark:border-gray-800 last:border-0">
                    <div className="flex flex-col">
                        <p className="text-[#111418] dark:text-white font-medium">{pref.title}</p>
                        <p className="text-sm text-[#617589] dark:text-gray-400">{pref.desc}</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                        <input 
                            type="checkbox" 
                            checked={preferences[pref.key as keyof typeof preferences]} 
                            onChange={() => handlePrefChange(pref.key as keyof typeof preferences)}
                            className="sr-only peer" 
                        />
                        <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                    </label>
                </div>
            ))}
            <div className="mt-2 p-3 bg-blue-50 dark:bg-blue-900/10 rounded-lg flex gap-3 items-start border border-blue-100 dark:border-blue-900/30">
              <span className="material-symbols-outlined text-primary text-[20px] mt-0.5">info</span>
              <p className="text-sm text-[#111418] dark:text-white">You will always receive critical account security notifications regardless of settings.</p>
            </div>
          </div>
        </div>

        {/* Assistant Customization */}
        <div className="flex flex-col gap-4 bg-white dark:bg-gray-900 rounded-xl shadow-sm border border-[#f0f2f4] dark:border-gray-800 p-6">
          <h3 className="text-[#111418] dark:text-white text-lg font-bold mb-2">Assistant Customization</h3>
          <div className="flex flex-col gap-4">
            <label className="flex flex-col gap-1.5">
              <span className="text-sm font-medium text-[#111418] dark:text-gray-300">Address me as</span>
              <div className="relative">
                <select className="w-full appearance-none rounded-lg bg-[#f0f2f4] dark:bg-gray-800 border-none text-[#111418] dark:text-white px-4 h-10 focus:ring-2 focus:ring-primary/50 cursor-pointer">
                  <option>First Name ({formData.firstName || 'Leo'})</option>
                  <option>Formal (Mr. {formData.lastName || 'Stephen'})</option>
                  <option>Nickname</option>
                </select>
                <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-[#617589]">expand_more</span>
              </div>
            </label>
            <label className="flex flex-col gap-1.5">
                <span className="text-sm font-medium text-[#111418] dark:text-gray-300">Language</span>
                <div className="relative">
                    <select className="w-full appearance-none rounded-lg bg-[#f0f2f4] dark:bg-gray-800 border-none text-[#111418] dark:text-white px-4 h-10 focus:ring-2 focus:ring-primary/50 cursor-pointer">
                    <option>English (US)</option>
                    <option>Hindi</option>
                    <option>Spanish</option>
                    <option>French</option>
                    </select>
                    <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-[#617589]">expand_more</span>
                </div>
            </label>
          </div>
        </div>

        {/* Security */}
        <div className="flex flex-col gap-4 bg-white dark:bg-gray-900 rounded-xl shadow-sm border border-[#f0f2f4] dark:border-gray-800 p-6">
            <h3 className="text-[#111418] dark:text-white text-lg font-bold mb-2">Security</h3>
            <div className="flex flex-col gap-4">
            <button className="flex items-center justify-between w-full p-3 rounded-lg border border-[#f0f2f4] dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 transition text-left group">
                <div className="flex items-center gap-3">
                <div className="bg-gray-100 dark:bg-gray-700 p-2 rounded-lg text-gray-600 dark:text-gray-300">
                    <span className="material-symbols-outlined text-[20px]">key</span>
                </div>
                <div>
                    <p className="text-sm font-bold text-[#111418] dark:text-white">Change Password</p>
                    <p className="text-xs text-[#617589] dark:text-gray-400">Last changed 30 days ago</p>
                </div>
                </div>
                <span className="material-symbols-outlined text-[#617589] group-hover:text-primary">chevron_right</span>
            </button>
            <div className="flex items-center justify-between py-2">
                <div className="flex flex-col">
                <p className="text-[#111418] dark:text-white font-medium">Two-Factor Authentication</p>
                <p className="text-sm text-[#617589] dark:text-gray-400">Add an extra layer of security</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" defaultChecked className="sr-only peer" />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                </label>
            </div>
            </div>
        </div>
      </div>

      {/* Action Bar */}
      <div className="sticky bottom-4 z-10 flex justify-end gap-3 mt-4 bg-white/90 dark:bg-gray-900/90 backdrop-blur-md p-4 rounded-xl border border-[#f0f2f4] dark:border-gray-800 shadow-2xl animate-fade-in">
        <button 
            onClick={handleCancel}
            disabled={isSaving}
            className="px-6 py-2.5 rounded-lg border border-[#f0f2f4] dark:border-gray-700 bg-white dark:bg-gray-800 text-[#111418] dark:text-white font-bold text-sm hover:bg-gray-50 dark:hover:bg-gray-700 transition disabled:opacity-50"
        >
          Cancel
        </button>
        <button 
            onClick={handleSave}
            disabled={isSaving}
            className="px-6 py-2.5 rounded-lg bg-primary text-white font-bold text-sm hover:bg-blue-600 shadow-md shadow-blue-500/20 transition flex items-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed min-w-[140px] justify-center"
        >
          {isSaving ? (
             <>
               <span className="material-symbols-outlined text-[18px] animate-spin">progress_activity</span>
               Saving...
             </>
          ) : (
             <>
               <span className="material-symbols-outlined text-[18px]">save</span>
               Save Changes
             </>
          )}
        </button>
      </div>
    </div>
  );
};

export default Profile;