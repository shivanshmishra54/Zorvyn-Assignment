import React, { useState } from 'react';
import { User, Shield, Bell, SlidersHorizontal, Camera, CheckCircle2, LogOut, Sun, Moon, Mail, Zap, Lock } from 'lucide-react';
import { Card, CardContent } from '../components/ui/Card';

const navItems = [
  { id: 'profile', label: 'Profile', icon: User },
  { id: 'security', label: 'Security', icon: Shield },
  { id: 'notifications', label: 'Notifications', icon: Bell },
  { id: 'preferences', label: 'Preferences', icon: SlidersHorizontal },
];

export function Settings() {
  const [activeTab, setActiveTab] = useState('profile');
  const [theme, setTheme] = useState('light');
  const [digestEnabled, setDigestEnabled] = useState(true);
  const [alertsEnabled, setAlertsEnabled] = useState(false);

  return (
    <div className="max-w-6xl mx-auto pb-12">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white mb-2 tracking-tight">Account Sanctuary</h1>
        <p className="text-slate-500 dark:text-slate-400 max-w-2xl text-base">
          Customize your financial environment. Manage security protocols, notification preferences, and visual aesthetics to suit your management style.
        </p>
      </div>

      <div className="flex flex-col md:flex-row gap-8 items-start">
        {/* Left Navigation */}
        <aside className="w-full md:w-64 shrink-0 space-y-1">
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-colors ${
                  isActive 
                    ? 'bg-indigo-50 text-indigo-700 dark:bg-indigo-500/10 dark:text-indigo-400' 
                    : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800/50 dark:hover:text-slate-200'
                }`}
              >
                <item.icon className="w-5 h-5" />
                {item.label}
              </button>
            );
          })}
        </aside>

        {/* Right Content Area */}
        <div className="flex-1 space-y-6 w-full">
          
          {/* Profile Card */}
          <Card className="rounded-3xl border-slate-100 dark:border-slate-800 shadow-sm overflow-visible">
            <CardContent className="p-8">
              
              <div className="flex items-center gap-6 mb-10">
                <div className="relative">
                  <div className="w-24 h-24 rounded-3xl overflow-hidden shadow-md">
                    <img src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=200&h=200" alt="Avatar" className="w-full h-full object-cover" />
                  </div>
                  <button className="absolute -bottom-2 -right-2 bg-indigo-700 text-white p-2 rounded-xl border-4 border-white dark:border-slate-900 shadow-sm hover:bg-indigo-800 transition-colors">
                    <Camera className="w-4 h-4" />
                  </button>
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Shivansh Mishra</h2>
                  <p className="text-slate-500 font-medium">Wealth Executive • Indore, India</p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Full Name</label>
                  <input type="text" defaultValue="Shivansh Mishra" className="w-full bg-slate-50 dark:bg-slate-800 border-none rounded-xl px-4 py-3 text-slate-900 dark:text-white focus:ring-2 focus:ring-indigo-500 transition-shadow" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Email Address</label>
                  <input type="email" defaultValue="shivansh54mishra@gmail.com" className="w-full bg-slate-50 dark:bg-slate-800 border-none rounded-xl px-4 py-3 text-slate-900 dark:text-white focus:ring-2 focus:ring-indigo-500 transition-shadow" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Position</label>
                  <input type="text" defaultValue="Senior Portfolio Manager" className="w-full bg-slate-50 dark:bg-slate-800 border-none rounded-xl px-4 py-3 text-slate-900 dark:text-white focus:ring-2 focus:ring-indigo-500 transition-shadow" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Timezone</label>
                  <select className="w-full bg-slate-50 dark:bg-slate-800 border-none rounded-xl px-4 py-3 text-slate-900 dark:text-white focus:ring-2 focus:ring-indigo-500 appearance-none transition-shadow">
                    <option>GMT (UTC +0:00)</option>
                    <option>EST (UTC -5:00)</option>
                    <option>PST (UTC -8:00)</option>
                  </select>
                </div>
              </div>

              <div className="flex justify-end">
                <button className="bg-indigo-700 hover:bg-indigo-800 text-white px-8 py-3 rounded-xl font-semibold transition-colors">
                  Save Changes
                </button>
              </div>

            </CardContent>
          </Card>

          {/* Interface Preferences Card */}
          <Card className="rounded-3xl border-slate-100 dark:border-slate-800 shadow-sm relative overflow-hidden">
            <CardContent className="p-8">
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-8">Interface Preferences</h3>
              
              <div className="flex items-center justify-between gap-4 mb-8">
                <div>
                  <h4 className="font-semibold text-slate-900 dark:text-white">Visual Theme</h4>
                  <p className="text-sm text-slate-500 dark:text-slate-400">Switch between clinical light and focused dark modes.</p>
                </div>
                
                <div className="flex p-1 bg-slate-50 dark:bg-slate-800 rounded-xl shrink-0">
                  <button 
                    onClick={() => setTheme('light')}
                    className={`flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg transition-colors ${theme === 'light' ? 'bg-white dark:bg-slate-700 text-indigo-600 dark:text-indigo-400 shadow-sm' : 'text-slate-500'}`}
                  >
                    <Sun className="w-4 h-4" /> Light
                  </button>
                  <button 
                    onClick={() => setTheme('dark')}
                    className={`flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg transition-colors ${theme === 'dark' ? 'bg-white dark:bg-slate-700 text-indigo-600 dark:text-indigo-400 shadow-sm' : 'text-slate-500'}`}
                  >
                    <Moon className="w-4 h-4" /> Dark
                  </button>
                </div>
              </div>

              <div className="space-y-4">
                <div className="bg-slate-50 dark:bg-slate-800/50 rounded-2xl p-4 flex items-center justify-between gap-4 border border-transparent hover:border-slate-200 dark:hover:border-slate-700 transition-colors">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center shrink-0">
                      <Mail className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-slate-900 dark:text-white text-sm">Email Digest</h4>
                      <p className="text-xs text-slate-500 dark:text-slate-400">Weekly performance and asset insights.</p>
                    </div>
                  </div>
                  <button 
                    onClick={() => setDigestEnabled(!digestEnabled)}
                    className={`w-12 h-6 rounded-full p-1 transition-colors relative ${digestEnabled ? 'bg-emerald-600' : 'bg-slate-200 dark:bg-slate-700'}`}
                  >
                    <div className={`w-4 h-4 bg-white rounded-full transition-transform ${digestEnabled ? 'translate-x-6' : 'translate-x-0'}`}></div>
                  </button>
                </div>

                <div className="bg-slate-50 dark:bg-slate-800/50 rounded-2xl p-4 flex items-center justify-between gap-4 border border-transparent hover:border-slate-200 dark:hover:border-slate-700 transition-colors">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl bg-rose-100 dark:bg-rose-900/30 flex items-center justify-center shrink-0">
                      <Zap className="w-5 h-5 text-rose-600 dark:text-rose-400" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-slate-900 dark:text-white text-sm">Real-time Alerts</h4>
                      <p className="text-xs text-slate-500 dark:text-slate-400">Instant push notifications for market shifts.</p>
                    </div>
                  </div>
                  <button 
                    onClick={() => setAlertsEnabled(!alertsEnabled)}
                    className={`w-12 h-6 rounded-full p-1 transition-colors relative ${alertsEnabled ? 'bg-indigo-600' : 'bg-slate-200 dark:bg-slate-700'}`}
                  >
                    <div className={`w-4 h-4 bg-white rounded-full transition-transform ${alertsEnabled ? 'translate-x-6' : 'translate-x-0'}`}></div>
                  </button>
                </div>
              </div>
              
            </CardContent>
          </Card>

          {/* Security Status Card */}
          <Card className="rounded-3xl border-slate-100 dark:border-slate-800 shadow-sm relative overflow-hidden">
            <div className="absolute right-8 top-12 opacity-[0.03] dark:opacity-[0.05] pointer-events-none">
              <Lock className="w-48 h-48" />
            </div>
            <CardContent className="p-8 relative z-10">
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Security Status</h3>
              <p className="text-slate-500 dark:text-slate-400 mb-8 font-medium">Your account security is currently at <span className="text-emerald-600 dark:text-emerald-400 font-bold">Excellent</span>.</p>
              
              <div className="space-y-4 mb-8">
                
                <div className="bg-slate-50 dark:bg-slate-800/50 rounded-2xl p-5 flex items-center justify-between border-l-4 border-l-emerald-500 border-t border-r border-b border-t-transparent border-r-transparent border-b-transparent shadow-sm">
                   <div>
                     <h4 className="font-bold text-slate-900 dark:text-white text-sm">Two-Factor Authentication</h4>
                     <p className="text-xs text-slate-500 mt-1">Active via Zorvyn Authenticator App</p>
                   </div>
                   <button className="text-xs font-bold text-indigo-600 hover:text-indigo-800 uppercase tracking-wider">
                     Configure
                   </button>
                </div>

                <div className="bg-slate-50 dark:bg-slate-800/50 rounded-2xl p-5 flex items-center justify-between border border-slate-100 dark:border-slate-800/50">
                   <div>
                     <h4 className="font-semibold text-slate-900 dark:text-white text-sm">Last Login Attempt</h4>
                     <p className="text-xs text-slate-500 mt-1">Oct 24, 2023 from London, UK (Recognized)</p>
                   </div>
                   <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                </div>

              </div>

              <button className="flex items-center gap-3 text-rose-600 hover:text-rose-700 font-bold transition-colors">
                <LogOut className="w-5 h-5" />
                Log out from all other devices
              </button>

            </CardContent>
          </Card>

        </div>
      </div>
    </div>
  );
}
