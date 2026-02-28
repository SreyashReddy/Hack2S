import React, { useState } from 'react';
import { useUser } from '../context/UserContext';

const Billing = () => {
  const { user, services, invoices, paymentMethods, setDefaultPaymentMethod, removePaymentMethod } = useUser();
  const [activeTab, setActiveTab] = useState<'overview' | 'invoices' | 'methods'>('overview');
  const [showAddCard, setShowAddCard] = useState(false);
  const [showPayModal, setShowPayModal] = useState(false);
  const [isPaying, setIsPaying] = useState(false);
  const [showToast, setShowToast] = useState<{message: string, type: 'success' | 'error'} | null>(null);

  const totalMonthly = services.reduce((acc, s) => acc + s.price, 0);
  const pendingInvoice = invoices.find(inv => inv.status === 'Pending');
  const defaultMethod = paymentMethods.find(m => m.isDefault);

  const showNotification = (msg: string, type: 'success' | 'error' = 'success') => {
    setShowToast({ message: msg, type });
    setTimeout(() => setShowToast(null), 3000);
  };

  const handlePayNow = () => {
    setShowPayModal(true);
  };

  const confirmPayment = () => {
    setIsPaying(true);
    setTimeout(() => {
      setIsPaying(false);
      setShowPayModal(false);
      showNotification(`Payment of ₹${pendingInvoice?.amount.toLocaleString('en-IN') || totalMonthly.toLocaleString('en-IN')} successful!`);
    }, 2000);
  };

  const handleSetDefault = (id: number) => {
    setDefaultPaymentMethod(id);
    showNotification('Default payment method updated');
  };

  const handleRemoveMethod = (id: number) => {
    if (confirm('Are you sure you want to remove this payment method?')) {
      removePaymentMethod(id);
      showNotification('Payment method removed');
    }
  };

  const getCardIcon = (type: string) => {
    switch (type) {
      case 'visa': return '💳';
      case 'mastercard': return '💳';
      case 'amex': return '💳';
      case 'bank': return '🏦';
      default: return '💳';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Paid': return 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400';
      case 'Pending': return 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400';
      case 'Failed': return 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 md:px-8 py-8 space-y-8">
      {/* Toast Notification */}
      {showToast && (
        <div className="fixed top-24 left-1/2 -translate-x-1/2 z-[70] bg-slate-900 text-white px-6 py-3 rounded-full shadow-xl flex items-center gap-3 animate-fade-in border border-slate-700">
          <span className={`material-symbols-outlined ${showToast.type === 'success' ? 'text-green-400' : 'text-red-400'}`}>
            {showToast.type === 'success' ? 'check_circle' : 'error'}
          </span>
          <span className="font-bold text-sm">{showToast.message}</span>
        </div>
      )}

      {/* Pay Modal */}
      {showPayModal && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => !isPaying && setShowPayModal(false)}></div>
          <div className="relative bg-white dark:bg-[#1a2632] rounded-2xl shadow-2xl max-w-sm w-full p-6 animate-fade-in border border-slate-200 dark:border-slate-700">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">Confirm Payment</h3>
              <button onClick={() => !isPaying && setShowPayModal(false)} className="text-gray-400 hover:text-gray-600">
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>

            <div className="flex flex-col gap-4 mb-6">
              <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-xl flex justify-between items-center">
                <span className="text-sm font-medium text-gray-500 dark:text-gray-400">Amount Due</span>
                <span className="text-2xl font-black text-slate-900 dark:text-white">₹{pendingInvoice?.amount.toLocaleString('en-IN') || totalMonthly.toLocaleString('en-IN')}</span>
              </div>
              {defaultMethod && (
                <div className="border border-gray-200 dark:border-gray-700 rounded-xl p-4 flex items-center gap-3">
                  <span className="text-2xl">{getCardIcon(defaultMethod.type)}</span>
                  <div className="flex-1">
                    <p className="text-sm font-bold text-slate-900 dark:text-white capitalize">{defaultMethod.type} ending in {defaultMethod.last4}</p>
                    <p className="text-xs text-gray-500">Expires {defaultMethod.expiry}</p>
                  </div>
                  <span className="material-symbols-outlined text-primary">check_circle</span>
                </div>
              )}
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
                  Pay Now
                </>
              )}
            </button>
          </div>
        </div>
      )}

      {/* Header */}
      <div className="flex flex-col gap-2">
        <h1 className="text-[#111418] dark:text-white text-3xl md:text-4xl font-black leading-tight tracking-[-0.033em]">Billing & Payments</h1>
        <p className="text-[#617589] dark:text-gray-400 text-base font-normal">Manage your billing, view invoices, and update payment methods.</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white dark:bg-[#1A2632] rounded-xl p-6 shadow-sm border border-slate-200 dark:border-slate-700">
          <div className="flex items-center gap-3 mb-4">
            <div className="size-12 bg-primary/10 rounded-full flex items-center justify-center text-primary">
              <span className="material-symbols-outlined text-xl">receipt_long</span>
            </div>
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">Current Bill</p>
              <p className="text-2xl font-black text-slate-900 dark:text-white">₹{totalMonthly.toLocaleString('en-IN')}</p>
            </div>
          </div>
          <p className="text-xs text-gray-500 dark:text-gray-400">Due on November 15, 2023</p>
        </div>

        <div className="bg-white dark:bg-[#1A2632] rounded-xl p-6 shadow-sm border border-slate-200 dark:border-slate-700">
          <div className="flex items-center gap-3 mb-4">
            <div className="size-12 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center text-green-600 dark:text-green-400">
              <span className="material-symbols-outlined text-xl">check_circle</span>
            </div>
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">Autopay Status</p>
              <p className="text-lg font-bold text-green-600 dark:text-green-400">Enabled</p>
            </div>
          </div>
          <p className="text-xs text-gray-500 dark:text-gray-400">Using {defaultMethod?.type} •••• {defaultMethod?.last4}</p>
        </div>

        <div className="bg-white dark:bg-[#1A2632] rounded-xl p-6 shadow-sm border border-slate-200 dark:border-slate-700">
          <div className="flex items-center gap-3 mb-4">
            <div className="size-12 bg-purple-100 dark:bg-purple-900/30 rounded-full flex items-center justify-center text-purple-600 dark:text-purple-400">
              <span className="material-symbols-outlined text-xl">savings</span>
            </div>
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">This Year</p>
              <p className="text-2xl font-black text-slate-900 dark:text-white">₹14,980</p>
            </div>
          </div>
          <p className="text-xs text-gray-500 dark:text-gray-400">Total paid in 2023</p>
        </div>
      </div>

      {/* Quick Actions */}
      {pendingInvoice && (
        <div className="bg-gradient-to-r from-orange-50 to-amber-50 dark:from-orange-900/20 dark:to-amber-900/20 border border-orange-200 dark:border-orange-800 rounded-xl p-6 flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="size-12 bg-orange-100 dark:bg-orange-900/40 rounded-full flex items-center justify-center text-orange-600 dark:text-orange-400">
              <span className="material-symbols-outlined text-xl">warning</span>
            </div>
            <div>
              <h3 className="font-bold text-slate-900 dark:text-white">Payment Due</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">Your November bill of ₹{pendingInvoice.amount.toLocaleString('en-IN')} is pending</p>
            </div>
          </div>
          <button
            onClick={handlePayNow}
            className="bg-primary hover:bg-blue-600 text-white font-bold px-6 py-3 rounded-xl shadow-md transition-colors flex items-center gap-2"
          >
            <span className="material-symbols-outlined text-[20px]">payments</span>
            Pay Now
          </button>
        </div>
      )}

      {/* Tabs */}
      <div className="flex gap-2 border-b border-slate-200 dark:border-slate-700">
        {[
          { id: 'overview', label: 'Overview', icon: 'dashboard' },
          { id: 'invoices', label: 'Invoices', icon: 'receipt' },
          { id: 'methods', label: 'Payment Methods', icon: 'credit_card' }
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 transition-colors ${
              activeTab === tab.id
                ? 'border-primary text-primary'
                : 'border-transparent text-gray-500 hover:text-gray-700 dark:hover:text-gray-300'
            }`}
          >
            <span className="material-symbols-outlined text-[18px]">{tab.icon}</span>
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      {activeTab === 'overview' && (
        <div className="space-y-6 animate-fade-in">
          <div className="bg-white dark:bg-[#1A2632] rounded-xl p-6 shadow-sm border border-slate-200 dark:border-slate-700">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4">Active Services</h3>
            <div className="space-y-3">
              {services.map(service => (
                <div key={service.id} className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-800/50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className={`size-10 ${service.color} rounded-full flex items-center justify-center text-white`}>
                      <span className="material-symbols-outlined text-[18px]">
                        {service.type === 'internet' ? 'wifi' : service.type === 'mobile' ? 'smartphone' : 'tv'}
                      </span>
                    </div>
                    <div>
                      <p className="font-bold text-slate-900 dark:text-white text-sm">{service.name}</p>
                      <p className="text-xs text-gray-500">{service.details}</p>
                    </div>
                  </div>
                  <p className="font-bold text-slate-900 dark:text-white">₹{service.price}/mo</p>
                </div>
              ))}
            </div>
            <div className="flex justify-between items-center mt-4 pt-4 border-t border-slate-200 dark:border-slate-700">
              <span className="text-sm font-medium text-gray-500">Total Monthly</span>
              <span className="text-xl font-black text-slate-900 dark:text-white">₹{totalMonthly.toLocaleString('en-IN')}</span>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'invoices' && (
        <div className="space-y-4 animate-fade-in">
          <div className="bg-white dark:bg-[#1A2632] rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden">
            <div className="p-4 border-b border-slate-200 dark:border-slate-700 flex items-center justify-between">
              <h3 className="font-bold text-slate-900 dark:text-white">Invoice History</h3>
              <button className="text-primary text-sm font-medium hover:underline flex items-center gap-1">
                <span className="material-symbols-outlined text-[16px]">download</span>
                Download All
              </button>
            </div>
            <div className="divide-y divide-slate-100 dark:divide-slate-700">
              {invoices.map(invoice => (
                <div key={invoice.id} className="flex items-center justify-between p-4 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                  <div className="flex items-center gap-4">
                    <div className="size-10 bg-slate-100 dark:bg-slate-800 rounded-lg flex items-center justify-center text-slate-500">
                      <span className="material-symbols-outlined text-[18px]">description</span>
                    </div>
                    <div>
                      <p className="font-medium text-slate-900 dark:text-white text-sm">{invoice.description}</p>
                      <p className="text-xs text-gray-500">{new Date(invoice.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${getStatusColor(invoice.status)}`}>
                      {invoice.status}
                    </span>
                    <span className="font-bold text-slate-900 dark:text-white">₹{invoice.amount.toLocaleString('en-IN')}</span>
                    <button className="text-gray-400 hover:text-primary transition-colors">
                      <span className="material-symbols-outlined text-[20px]">download</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {activeTab === 'methods' && (
        <div className="space-y-4 animate-fade-in">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {paymentMethods.map(method => (
              <div key={method.id} className={`bg-white dark:bg-[#1A2632] rounded-xl p-5 shadow-sm border-2 transition-all ${
                method.isDefault ? 'border-primary' : 'border-slate-200 dark:border-slate-700'
              }`}>
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <span className="text-3xl">{getCardIcon(method.type)}</span>
                    <div>
                      <p className="font-bold text-slate-900 dark:text-white capitalize">{method.type}</p>
                      <p className="text-sm text-gray-500">•••• •••• •••• {method.last4}</p>
                    </div>
                  </div>
                  {method.isDefault && (
                    <span className="bg-primary/10 text-primary text-xs font-bold px-2 py-1 rounded-full">Default</span>
                  )}
                </div>
                <p className="text-xs text-gray-500 mb-4">Expires {method.expiry}</p>
                <div className="flex gap-2">
                  {!method.isDefault && (
                    <button
                      onClick={() => handleSetDefault(method.id)}
                      className="flex-1 py-2 text-sm font-medium text-primary bg-primary/10 rounded-lg hover:bg-primary/20 transition-colors"
                    >
                      Set as Default
                    </button>
                  )}
                  <button
                    onClick={() => handleRemoveMethod(method.id)}
                    className="py-2 px-4 text-sm font-medium text-red-600 bg-red-50 dark:bg-red-900/20 rounded-lg hover:bg-red-100 dark:hover:bg-red-900/30 transition-colors"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}

            {/* Add New Card */}
            <button
              onClick={() => setShowAddCard(true)}
              className="bg-slate-50 dark:bg-slate-800/50 border-2 border-dashed border-slate-300 dark:border-slate-600 rounded-xl p-8 flex flex-col items-center justify-center gap-3 hover:border-primary hover:bg-primary/5 transition-all group"
            >
              <div className="size-12 bg-slate-200 dark:bg-slate-700 rounded-full flex items-center justify-center text-slate-500 group-hover:bg-primary group-hover:text-white transition-colors">
                <span className="material-symbols-outlined text-xl">add</span>
              </div>
              <span className="font-medium text-slate-600 dark:text-slate-400 group-hover:text-primary">Add Payment Method</span>
            </button>
          </div>

          {/* Billing Address */}
          <div className="bg-white dark:bg-[#1A2632] rounded-xl p-6 shadow-sm border border-slate-200 dark:border-slate-700">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-slate-900 dark:text-white">Billing Address</h3>
              <button className="text-primary text-sm font-medium hover:underline">Edit</button>
            </div>
            <div className="flex items-start gap-3">
              <span className="material-symbols-outlined text-gray-400">location_on</span>
              <div>
                <p className="text-slate-900 dark:text-white font-medium">{user.name}</p>
                <p className="text-sm text-gray-500">123 Marine Drive, Apartment 4B</p>
                <p className="text-sm text-gray-500">Mumbai, Maharashtra 400001</p>
                <p className="text-sm text-gray-500">India</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Billing;
