import React, { useState, useRef, useEffect } from 'react';
import { Menu, Search, Sun, Moon, Bell, ChevronDown, User, Shield, Landmark, LogOut, X, CheckCircle2, ArrowDownLeft, ShieldAlert } from 'lucide-react';
import { useFinanceStore } from '../../store/useFinanceStore';
import { Input } from '../ui/Input';
import { cn } from '../../utils/cn';

export function Topbar({ onMenuClick, toggleDarkMode, isDarkMode }) {
  const { role, setRole, searchQuery, setSearchQuery } = useFinanceStore();
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const notifRef = useRef(null);

  // Close notifications if clicking outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (notifRef.current && !notifRef.current.contains(event.target)) {
        setIsNotificationsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <>
      <header className="h-16 flex items-center justify-between px-4 lg:px-8 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 shrink-0 shadow-sm z-30">
        <div className="flex items-center gap-4 flex-1">
          <button 
            onClick={onMenuClick}
            className="lg:hidden p-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors"
          >
            <Menu className="w-5 h-5" />
          </button>
          
          <div className="hidden sm:flex relative w-96 max-w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <Input 
              type="text" 
              placeholder="Search transactions..." 
              className="pl-10 h-10 w-full"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        <div className="flex items-center gap-2 sm:gap-4">
          {/* Role Switcher */}
          <div className="relative group">
            <button className="flex items-center gap-2 px-3 py-1.5 text-sm font-medium text-slate-700 bg-slate-100 rounded-lg hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700 transition-colors border border-transparent dark:border-slate-700">
              <span className="capitalize">{role}</span>
              <ChevronDown className="w-4 h-4" />
            </button>
            <div className="absolute right-0 mt-2 w-32 bg-white dark:bg-slate-900 rounded-xl shadow-lg border border-slate-200 dark:border-slate-800 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-50">
              <div className="py-1">
                <button 
                  className={`block w-full text-left px-4 py-2 text-sm ${role === 'viewer' ? 'bg-indigo-50 text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-400' : 'text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'}`}
                  onClick={() => setRole('viewer')}
                >
                  Viewer
                </button>
                <button 
                  className={`block w-full text-left px-4 py-2 text-sm ${role === 'admin' ? 'bg-indigo-50 text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-400' : 'text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'}`}
                  onClick={() => setRole('admin')}
                >
                  Admin
                </button>
              </div>
            </div>
          </div>

          <button 
            onClick={toggleDarkMode}
            className="p-2 text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800 rounded-full transition-colors"
          >
            {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </button>

          {/* Notifications Dropdown Container */}
          <div className="relative hidden sm:block" ref={notifRef}>
            <button 
              onClick={() => setIsNotificationsOpen(!isNotificationsOpen)} 
              className="relative p-2 text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800 rounded-full transition-colors focus:outline-none"
            >
              <Bell className="w-5 h-5" />
              <span className="absolute top-2 right-2 w-2 h-2 bg-rose-500 rounded-full border-2 border-white dark:border-slate-900" />
            </button>

            {/* Notifications Panel */}
            {isNotificationsOpen && (
              <div className="absolute right-0 mt-2 w-80 bg-white dark:bg-slate-900 rounded-2xl shadow-[0_10px_40px_-10px_rgba(0,0,0,0.15)] dark:shadow-[0_10px_40px_-10px_rgba(0,0,0,0.5)] border border-slate-200 dark:border-slate-800 z-50 overflow-hidden transform origin-top-right transition-all">
                <div className="px-5 py-4 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center bg-slate-50 dark:bg-slate-800/20">
                  <h4 className="font-bold text-slate-900 dark:text-white">Notifications</h4>
                  <span className="bg-indigo-100 text-indigo-700 dark:bg-indigo-500/20 dark:text-indigo-400 text-xs font-bold px-2 py-0.5 rounded-full">2 New</span>
                </div>
                
                <div className="max-h-[350px] overflow-y-auto">
                  {/* Item 1 */}
                  <div className="px-5 py-4 border-b border-slate-50 dark:border-slate-800/50 hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-colors cursor-pointer flex gap-4">
                    <div className="w-10 h-10 rounded-full bg-emerald-100 dark:bg-emerald-900/40 flex items-center justify-center shrink-0">
                      <ArrowDownLeft className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                    </div>
                    <div>
                      <h5 className="font-semibold text-slate-900 dark:text-white text-sm mb-0.5">Wire Transfer Received</h5>
                      <p className="text-slate-500 dark:text-slate-400 text-xs mb-1">Incoming transfer of +₹2,450.00 from Elena Rodriguez cleared.</p>
                      <p className="text-slate-400 dark:text-slate-500 text-[10px] font-medium uppercase tracking-wider">10 min ago</p>
                    </div>
                  </div>

                  {/* Item 2 */}
                  <div className="px-5 py-4 border-b border-slate-50 dark:border-slate-800/50 hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-colors cursor-pointer flex gap-4">
                    <div className="w-10 h-10 rounded-full bg-rose-100 dark:bg-rose-900/40 flex items-center justify-center shrink-0">
                      <ShieldAlert className="w-5 h-5 text-rose-600 dark:text-rose-400" />
                    </div>
                    <div>
                      <h5 className="font-semibold text-slate-900 dark:text-white text-sm mb-0.5">Unrecognized Login Attempt</h5>
                      <p className="text-slate-500 dark:text-slate-400 text-xs mb-1">We detected a new login from Berlin, Germany. Was this you?</p>
                      <p className="text-slate-400 dark:text-slate-500 text-[10px] font-medium uppercase tracking-wider">2 hrs ago</p>
                    </div>
                  </div>

                  {/* Item 3 */}
                  <div className="px-5 py-4 hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-colors cursor-pointer flex gap-4 opacity-75">
                    <div className="w-10 h-10 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center shrink-0">
                      <CheckCircle2 className="w-5 h-5 text-slate-500 dark:text-slate-400" />
                    </div>
                    <div>
                      <h5 className="font-semibold text-slate-900 dark:text-white text-sm mb-0.5">System Update</h5>
                      <p className="text-slate-500 dark:text-slate-400 text-xs mb-1">Platform maintenance scheduled for this weekend is complete.</p>
                      <p className="text-slate-400 dark:text-slate-500 text-[10px] font-medium uppercase tracking-wider">Yesterday</p>
                    </div>
                  </div>
                </div>

                <div className="border-t border-slate-100 dark:border-slate-800 p-3">
                  <button className="w-full text-center text-sm font-semibold text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 py-1 transition-colors">
                    Mark all as read
                  </button>
                </div>
              </div>
            )}
          </div>

          <div 
            onClick={() => setIsProfileOpen(true)}
            className="w-8 h-8 rounded-full overflow-hidden shadow-sm ring-2 ring-transparent hover:ring-indigo-500 dark:ring-transparent dark:hover:ring-indigo-400 cursor-pointer transition-shadow"
          >
             <img src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=100&h=100" alt="User Avatar" className="w-full h-full object-cover" />
          </div>
        </div>
      </header>

      {/* Profile Sidebar Overlay */}
      <div 
        className={cn(
          "fixed inset-0 z-[60] bg-slate-900/40 backdrop-blur-sm transition-opacity",
          isProfileOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        )}
        onClick={() => setIsProfileOpen(false)}
      />

      {/* Profile Sidebar Panel */}
      <aside 
        className={cn(
          "fixed inset-y-0 right-0 z-[70] w-80 bg-white dark:bg-slate-900 shadow-2xl border-l border-slate-200 dark:border-slate-800 transform transition-transform duration-300 ease-in-out flex flex-col",
          isProfileOpen ? "translate-x-0" : "translate-x-full"
        )}
      >
        <div className="flex justify-end p-4">
           <button onClick={() => setIsProfileOpen(false)} className="p-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
             <X className="w-5 h-5" />
           </button>
        </div>

        <div className="flex flex-col items-center px-6 pb-6 border-b border-slate-100 dark:border-slate-800/60">
           <div className="relative mb-4">
             <img src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=150&h=150" alt="Shivansh Mishra" className="w-20 h-20 rounded-full object-cover shadow-sm" />
             <div className="absolute bottom-0 right-0 bg-white dark:bg-slate-900 rounded-full border-2 border-white dark:border-slate-900">
               <CheckCircle2 className="w-5 h-5 text-emerald-500 fill-emerald-100 dark:fill-emerald-900" />
             </div>
           </div>
           <h3 className="text-xl font-bold text-slate-900 dark:text-white">Shivansh Mishra</h3>
           <p className="text-sm font-medium text-slate-500 dark:text-slate-400">Senior Portfolio Manager</p>
        </div>

        <div className="flex-1 px-4 py-6 space-y-1">
           <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium bg-indigo-50 text-indigo-700 dark:bg-indigo-500/10 dark:text-indigo-400 transition-colors">
             <User className="w-5 h-5" />
             My Profile
           </button>
           <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium text-slate-600 hover:bg-slate-50 dark:text-slate-400 dark:hover:bg-slate-800/50 transition-colors">
             <Shield className="w-5 h-5" />
             Security
           </button>
           <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium text-slate-600 hover:bg-slate-50 dark:text-slate-400 dark:hover:bg-slate-800/50 transition-colors">
             <Landmark className="w-5 h-5" />
             Bank Accounts
           </button>
           <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium text-slate-600 hover:bg-slate-50 dark:text-slate-400 dark:hover:bg-slate-800/50 transition-colors relative">
             <div className="relative">
               <Bell className="w-5 h-5" />
               <span className="absolute -top-0.5 -right-0.5 w-2 h-2 bg-rose-500 rounded-full border border-white dark:border-slate-900"></span>
             </div>
             Notifications
           </button>
        </div>

        <div className="p-6">
           <button className="w-full flex items-center justify-center gap-2 py-3 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-xl font-semibold transition-colors mb-6">
             <LogOut className="w-4 h-4 text-rose-600 dark:text-rose-500" />
             Logout
           </button>
           <p className="text-center text-[10px] font-bold text-slate-400 uppercase tracking-widest">
             Financial Sanctuary v2.4.0
           </p>
        </div>
      </aside>
    </>
  );
}
