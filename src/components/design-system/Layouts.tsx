import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Home,
  Wallet,
  Gift,
  Gamepad2,
  User,
  LayoutDashboard,
  Users,
  Settings,
  List,
  Activity,
  Shield,
  Menu,
  Bell,
  Search,
  ChevronLeft,
  BarChart3 } from
'lucide-react';
// --- MOBILE SHELL ---
export function MobileFrame({
  children,
  currentTab,
  onTabChange




}: {children: React.ReactNode;currentTab: string;onTabChange: (tab: string) => void;}) {
  const tabs = [
  {
    id: 'home',
    icon: Home,
    label: 'Home'
  },
  {
    id: 'wallet',
    icon: Wallet,
    label: 'Wallet'
  },
  {
    id: 'redeem',
    icon: Gift,
    label: 'Redeem'
  },
  {
    id: 'games',
    icon: Gamepad2,
    label: 'Games'
  },
  {
    id: 'profile',
    icon: User,
    label: 'Profile'
  }];

  return (
    <div className="relative w-[390px] h-[844px] bg-slate-50 rounded-[44px] overflow-hidden shadow-2xl border-[8px] border-slate-900 flex flex-col">
      {/* Status Bar Mock */}
      <div className="absolute top-0 w-full h-12 z-50 flex justify-between items-center px-6 pointer-events-none">
        <span className="text-xs font-medium text-slate-900 dark:text-white mix-blend-difference">
          9:41
        </span>
        <div className="flex space-x-1.5 items-center mix-blend-difference">
          <div className="w-4 h-3 bg-slate-900 dark:bg-white rounded-sm"></div>
          <div className="w-3 h-3 bg-slate-900 dark:bg-white rounded-full"></div>
          <div className="w-5 h-3 bg-slate-900 dark:bg-white rounded-sm"></div>
        </div>
      </div>

      {/* Dynamic Island Mock */}
      <div className="absolute top-2 left-1/2 -translate-x-1/2 w-[120px] h-[32px] bg-black rounded-full z-50 pointer-events-none"></div>

      {/* Content Area */}
      <div className="flex-1 overflow-y-auto no-scrollbar bg-slate-50 relative">
        {children}
      </div>

      {/* Bottom Tab Bar */}
      <div className="h-[88px] bg-white/80 backdrop-blur-xl border-t border-slate-200/50 flex justify-around items-start pt-4 px-2 pb-8 z-40">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = currentTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className="flex flex-col items-center justify-center w-16 relative">
              
              {isActive &&
              <motion.div
                layoutId="mobile-tab-indicator"
                className="absolute -top-4 w-8 h-1 bg-teal-500 rounded-b-full" />

              }
              <Icon
                className={`w-6 h-6 mb-1 transition-colors ${isActive ? 'text-teal-600' : 'text-slate-400'}`} />
              
              <span
                className={`text-[10px] font-medium transition-colors ${isActive ? 'text-teal-600' : 'text-slate-400'}`}>
                
                {tab.label}
              </span>
            </button>);

        })}
      </div>
    </div>);

}
// --- ADMIN SHELL ---
export function AdminShell({
  children,
  currentRoute,
  onRouteSelect




}: {children: React.ReactNode;currentRoute: string;onRouteSelect: (route: string) => void;}) {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const navItems = [
  {
    id: 'dashboard',
    icon: LayoutDashboard,
    label: 'Executive Dashboard'
  },
  {
    id: 'users',
    icon: Users,
    label: 'User Management'
  },
  {
    id: 'rules',
    icon: Settings,
    label: 'Rewards Rules Engine'
  },
  {
    id: 'catalog',
    icon: List,
    label: 'Catalog Management'
  },
  {
    id: 'ledger',
    icon: Activity,
    label: 'Wallet & Ledger'
  },
  {
    id: 'gamification',
    icon: Gamepad2,
    label: 'Gamification'
  },
  {
    id: 'reports',
    icon: BarChart3,
    label: 'Reports & Analytics'
  },
  {
    id: 'security',
    icon: Shield,
    label: 'Security & Compliance'
  }];

  return (
    <div className="flex h-screen w-full bg-surface-50 overflow-hidden font-sans">
      {/* Sidebar */}
      <motion.aside
        animate={{
          width: sidebarOpen ? 260 : 80
        }}
        className="h-full bg-navy-900 text-white flex flex-col border-r border-navy-800 relative z-20">
        
        <div className="h-16 flex items-center px-4 border-b border-white/10">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-teal-400 to-teal-600 flex items-center justify-center flex-shrink-0">
            <span className="font-display font-bold text-white text-lg">V</span>
          </div>
          <AnimatePresence>
            {sidebarOpen &&
            <motion.span
              initial={{
                opacity: 0,
                x: -10
              }}
              animate={{
                opacity: 1,
                x: 0
              }}
              exit={{
                opacity: 0,
                x: -10
              }}
              className="ml-3 font-display font-bold text-lg tracking-tight whitespace-nowrap">
              
                VaultRewards
              </motion.span>
            }
          </AnimatePresence>
        </div>

        <div className="flex-1 overflow-y-auto py-6 px-3 space-y-1 no-scrollbar">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentRoute === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onRouteSelect(item.id)}
                className={`w-full flex items-center px-3 py-2.5 rounded-xl transition-all ${isActive ? 'bg-teal-500/10 text-teal-400' : 'text-slate-400 hover:bg-white/5 hover:text-white'}`}
                title={!sidebarOpen ? item.label : undefined}>
                
                <Icon
                  className={`w-5 h-5 flex-shrink-0 ${isActive ? 'text-teal-400' : ''}`} />
                
                <AnimatePresence>
                  {sidebarOpen &&
                  <motion.span
                    initial={{
                      opacity: 0,
                      width: 0
                    }}
                    animate={{
                      opacity: 1,
                      width: 'auto'
                    }}
                    exit={{
                      opacity: 0,
                      width: 0
                    }}
                    className="ml-3 text-sm font-medium whitespace-nowrap overflow-hidden text-left">
                    
                      {item.label}
                    </motion.span>
                  }
                </AnimatePresence>
              </button>);

          })}
        </div>

        <div className="p-4 border-t border-white/10">
          <div className="flex items-center">
            <div className="w-8 h-8 rounded-full bg-slate-700 flex-shrink-0 border border-white/20 overflow-hidden">
              <img
                src="https://i.pravatar.cc/150?u=admin"
                alt="Admin"
                className="w-full h-full object-cover" />
              
            </div>
            <AnimatePresence>
              {sidebarOpen &&
              <motion.div
                initial={{
                  opacity: 0
                }}
                animate={{
                  opacity: 1
                }}
                exit={{
                  opacity: 0
                }}
                className="ml-3 overflow-hidden whitespace-nowrap">
                
                  <p className="text-sm font-medium text-white">
                    Sarah Jenkins
                  </p>
                  <p className="text-xs text-slate-400">Super Admin</p>
                </motion.div>
              }
            </AnimatePresence>
          </div>
        </div>
      </motion.aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Topbar */}
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-6 z-10">
          <div className="flex items-center">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="p-2 -ml-2 mr-4 text-slate-500 hover:bg-slate-100 rounded-lg transition-colors">
              
              <Menu className="w-5 h-5" />
            </button>

            <div className="hidden md:flex items-center bg-slate-100 rounded-lg px-3 py-1.5 w-64 border border-slate-200 focus-within:border-teal-500 focus-within:ring-1 focus-within:ring-teal-500 transition-all">
              <Search className="w-4 h-4 text-slate-400 mr-2" />
              <input
                type="text"
                placeholder="Search users, txns..."
                className="bg-transparent border-none outline-none text-sm w-full text-slate-700 placeholder-slate-400" />
              
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <div className="px-2.5 py-1 bg-emerald-50 text-emerald-600 border border-emerald-200 rounded-full text-xs font-semibold tracking-wide uppercase flex items-center">
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 mr-1.5 animate-pulse"></div>
              Production
            </div>
            <button className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-full relative transition-colors">
              <Bell className="w-5 h-5" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border border-white"></span>
            </button>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto bg-surface-50 p-6">
          {children}
        </main>
      </div>
    </div>);

}