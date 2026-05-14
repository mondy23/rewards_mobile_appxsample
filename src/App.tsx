import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Smartphone, Monitor } from 'lucide-react';
import { MobileFrame, AdminShell } from './components/design-system/Layouts';
// Mobile screens
import { RewardsDashboard } from './pages/mobile/RewardsDashboard';
import { RewardsWallet } from './pages/mobile/RewardsWallet';
import { RewardRedemption } from './pages/mobile/RewardRedemption';
import { Gamification } from './pages/mobile/Gamification';
import { ReferralProgram } from './pages/mobile/ReferralProgram';
import { NotificationsCenter } from './pages/mobile/NotificationsCenter';
// Admin screens
import { ExecutiveDashboard } from './pages/admin/ExecutiveDashboard';
import { UserManagement } from './pages/admin/UserManagement';
import { RewardsRulesEngine } from './pages/admin/RewardsRulesEngine';
import { CatalogManagement } from './pages/admin/CatalogManagement';
import { WalletLedgerMonitoring } from './pages/admin/WalletLedgerMonitoring';
import { GamificationManagement } from './pages/admin/GamificationManagement';
import { ReportsAnalytics } from './pages/admin/ReportsAnalytics';
import { SecurityCompliance } from './pages/admin/SecurityCompliance';
const MOBILE_SCREENS: Array<{
  id: string;
  label: string;
  tabBarId: string;
}> = [
{
  id: 'home',
  label: 'Rewards Dashboard',
  tabBarId: 'home'
},
{
  id: 'wallet',
  label: 'Wallet',
  tabBarId: 'wallet'
},
{
  id: 'redeem',
  label: 'Redemption',
  tabBarId: 'redeem'
},
{
  id: 'games',
  label: 'Games',
  tabBarId: 'games'
},
{
  id: 'referral',
  label: 'Refer & Earn',
  tabBarId: 'profile'
},
{
  id: 'notifications',
  label: 'Notifications',
  tabBarId: 'profile'
}];

const ADMIN_SCREENS = [
{
  id: 'dashboard',
  label: 'Executive Dashboard'
},
{
  id: 'users',
  label: 'User Management'
},
{
  id: 'rules',
  label: 'Rules Engine'
},
{
  id: 'catalog',
  label: 'Catalog Management'
},
{
  id: 'ledger',
  label: 'Wallet & Ledger'
},
{
  id: 'gamification',
  label: 'Gamification'
},
{
  id: 'reports',
  label: 'Reports & Analytics'
},
{
  id: 'security',
  label: 'Security & Compliance'
}];

export function App() {
  const [mode, setMode] = useState<'mobile' | 'admin'>('mobile');
  const [mobileScreen, setMobileScreen] = useState('home');
  const [adminRoute, setAdminRoute] = useState('dashboard');
  const currentMobile =
  MOBILE_SCREENS.find((s) => s.id === mobileScreen) || MOBILE_SCREENS[0];
  // When user taps a bottom tab, find a matching screen
  const handleTabChange = (tabBarId: string) => {
    const match = MOBILE_SCREENS.find((s) => s.tabBarId === tabBarId);
    if (match) setMobileScreen(match.id);
  };
  return (
    <div className="min-h-screen w-full bg-slate-900 flex flex-col font-sans">
      {/* Top Level Switcher */}
      <div className="h-14 bg-slate-950 border-b border-white/10 flex items-center justify-center px-4 z-50 flex-shrink-0">
        <div className="bg-slate-900 p-1 rounded-xl border border-white/5 flex space-x-1">
          <button
            onClick={() => setMode('mobile')}
            className={`flex items-center px-4 py-1.5 rounded-lg text-sm font-medium transition-all ${mode === 'mobile' ? 'bg-teal-500 text-white shadow-lg shadow-teal-500/20' : 'text-slate-400 hover:text-slate-200 hover:bg-white/5'}`}>
            
            <Smartphone className="w-4 h-4 mr-2" />
            Mobile App
          </button>
          <button
            onClick={() => setMode('admin')}
            className={`flex items-center px-4 py-1.5 rounded-lg text-sm font-medium transition-all ${mode === 'admin' ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/20' : 'text-slate-400 hover:text-slate-200 hover:bg-white/5'}`}>
            
            <Monitor className="w-4 h-4 mr-2" />
            Admin Dashboard
          </button>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 relative overflow-hidden flex items-center justify-center">
        <AnimatePresence mode="wait">
          {mode === 'mobile' ?
          <motion.div
            key="mobile-view"
            initial={{
              opacity: 0,
              scale: 0.95
            }}
            animate={{
              opacity: 1,
              scale: 1
            }}
            exit={{
              opacity: 0,
              scale: 0.95
            }}
            transition={{
              duration: 0.3
            }}
            className="w-full h-full flex items-center justify-center bg-gradient-to-br from-slate-900 via-navy-900 to-slate-900 p-8 overflow-auto">
            
              <div className="flex items-start space-x-12">
                {/* Side Nav */}
                <div className="hidden lg:flex flex-col space-y-1 w-56 pt-12 flex-shrink-0">
                  <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3 px-3">
                    Mobile Screens
                  </h3>
                  {MOBILE_SCREENS.map((s) =>
                <button
                  key={s.id}
                  onClick={() => setMobileScreen(s.id)}
                  className={`text-left px-3 py-2 rounded-lg text-sm font-medium transition-colors ${mobileScreen === s.id ? 'bg-white/10 text-white' : 'text-slate-400 hover:text-slate-200 hover:bg-white/5'}`}>
                  
                      {s.label}
                    </button>
                )}
                </div>

                <MobileFrame
                currentTab={currentMobile.tabBarId}
                onTabChange={handleTabChange}>
                
                  <AnimatePresence mode="wait">
                    <motion.div
                    key={mobileScreen}
                    initial={{
                      opacity: 0,
                      y: 8
                    }}
                    animate={{
                      opacity: 1,
                      y: 0
                    }}
                    exit={{
                      opacity: 0,
                      y: -8
                    }}
                    transition={{
                      duration: 0.2
                    }}
                    className="h-full">
                    
                      {mobileScreen === 'home' && <RewardsDashboard />}
                      {mobileScreen === 'wallet' && <RewardsWallet />}
                      {mobileScreen === 'redeem' && <RewardRedemption />}
                      {mobileScreen === 'games' && <Gamification />}
                      {mobileScreen === 'referral' && <ReferralProgram />}
                      {mobileScreen === 'notifications' &&
                    <NotificationsCenter />
                    }
                    </motion.div>
                  </AnimatePresence>
                </MobileFrame>
              </div>
            </motion.div> :

          <motion.div
            key="admin-view"
            initial={{
              opacity: 0,
              y: 20
            }}
            animate={{
              opacity: 1,
              y: 0
            }}
            exit={{
              opacity: 0,
              y: 20
            }}
            transition={{
              duration: 0.3
            }}
            className="w-full h-full bg-white">
            
              <AdminShell
              currentRoute={adminRoute}
              onRouteSelect={setAdminRoute}>
              
                <AnimatePresence mode="wait">
                  <motion.div
                  key={adminRoute}
                  initial={{
                    opacity: 0,
                    y: 8
                  }}
                  animate={{
                    opacity: 1,
                    y: 0
                  }}
                  exit={{
                    opacity: 0,
                    y: -8
                  }}
                  transition={{
                    duration: 0.2
                  }}>
                  
                    {adminRoute === 'dashboard' && <ExecutiveDashboard />}
                    {adminRoute === 'users' && <UserManagement />}
                    {adminRoute === 'rules' && <RewardsRulesEngine />}
                    {adminRoute === 'catalog' && <CatalogManagement />}
                    {adminRoute === 'ledger' && <WalletLedgerMonitoring />}
                    {adminRoute === 'gamification' &&
                  <GamificationManagement />
                  }
                    {adminRoute === 'reports' && <ReportsAnalytics />}
                    {adminRoute === 'security' && <SecurityCompliance />}
                  </motion.div>
                </AnimatePresence>
              </AdminShell>
            </motion.div>
          }
        </AnimatePresence>
      </div>
    </div>);

}