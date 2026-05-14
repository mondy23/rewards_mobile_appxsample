import React, { useEffect, useState, Component } from 'react';
import { motion } from 'framer-motion';
import {
  Gift,
  QrCode,
  UserPlus,
  ShoppingBag,
  Flame,
  ChevronRight,
  ArrowUpRight,
  ArrowDownRight,
  Sparkles,
  Ticket } from
'lucide-react';
import {
  GlassCard,
  NeuCard,
  TierBadge,
  ProgressBar } from
'../../components/design-system/Primitives';
// Mock Data
const MOCK_USER = {
  name: 'Alex',
  points: 12450,
  tickets: 3,
  tier: 'Gold' as const,
  nextTierPoints: 15000,
  streak: 5
};
const MOCK_MISSIONS = [
{
  id: 1,
  title: 'Make 3 Coffee Purchases',
  progress: 2,
  total: 3,
  reward: 150,
  icon: '☕'
},
{
  id: 2,
  title: 'Refer a Friend',
  progress: 0,
  total: 1,
  reward: 500,
  icon: '🤝'
},
{
  id: 3,
  title: 'Use Contactless Pay',
  progress: 4,
  total: 5,
  reward: 100,
  icon: '📱'
}];

const MOCK_TXNS = [
{
  id: 'TXN-001',
  merchant: 'Starbucks',
  date: 'Today, 09:41 AM',
  amount: 45,
  type: 'earn'
},
{
  id: 'TXN-002',
  merchant: 'Uber Rides',
  date: 'Yesterday, 06:20 PM',
  amount: 120,
  type: 'earn'
},
{
  id: 'TXN-003',
  merchant: 'Amazon Voucher',
  date: 'May 10, 2026',
  amount: -5000,
  type: 'redeem'
}];

// Animated Counter Component
function AnimatedCounter({ value }: {value: number;}) {
  const [displayValue, setDisplayValue] = useState(0);
  useEffect(() => {
    let start = 0;
    const end = value;
    const duration = 1500;
    const incrementTime = 30;
    const steps = duration / incrementTime;
    const increment = end / steps;
    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setDisplayValue(end);
        clearInterval(timer);
      } else {
        setDisplayValue(Math.floor(start));
      }
    }, incrementTime);
    return () => clearInterval(timer);
  }, [value]);
  return (
    <span className="font-mono tracking-tight">
      {displayValue.toLocaleString()}
    </span>);

}
export function RewardsDashboard() {
  return (
    <div className="pb-24 bg-surface-50 min-h-full">
      {/* Hero Header */}
      <div className="relative bg-navy-gradient pt-14 pb-8 px-6 rounded-b-[40px] shadow-lg overflow-hidden">
        {/* Decorative background elements */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
          <motion.div
            animate={{
              rotate: 360
            }}
            transition={{
              duration: 100,
              repeat: Infinity,
              ease: 'linear'
            }}
            className="absolute -top-[50%] -right-[20%] w-[300px] h-[300px] rounded-full bg-teal-500/20 blur-[60px]" />
          
          <motion.div
            animate={{
              rotate: -360
            }}
            transition={{
              duration: 80,
              repeat: Infinity,
              ease: 'linear'
            }}
            className="absolute -bottom-[20%] -left-[20%] w-[250px] h-[250px] rounded-full bg-blue-600/20 blur-[50px]" />
          
        </div>

        {/* Floating Sparkles */}
        <motion.div
          animate={{
            y: [0, -10, 0],
            opacity: [0.5, 1, 0.5]
          }}
          transition={{
            duration: 3,
            repeat: Infinity
          }}
          className="absolute top-16 right-8 text-teal-400">
          
          <Sparkles className="w-5 h-5" />
        </motion.div>

        <div className="relative z-10">
          <div className="flex justify-between items-center mb-6">
            <div>
              <p className="text-teal-100/80 text-sm font-medium mb-1">
                Good morning,
              </p>
              <h1 className="text-2xl font-display font-bold text-white">
                {MOCK_USER.name}
              </h1>
            </div>
            <div className="flex flex-col items-end">
              <TierBadge tier={MOCK_USER.tier} />
              <div className="flex items-center mt-2 bg-white/10 rounded-full px-2.5 py-1 backdrop-blur-md border border-white/10">
                <Ticket className="w-3.5 h-3.5 text-teal-400 mr-1.5" />
                <span className="text-xs font-bold text-white">
                  {MOCK_USER.tickets}
                </span>
              </div>
            </div>
          </div>

          <GlassCard dark className="mb-6">
            <p className="text-white/70 text-xs font-medium uppercase tracking-wider mb-1">
              Available Balance
            </p>
            <div className="flex items-baseline space-x-1 mb-4">
              <span className="text-4xl font-display font-bold text-white">
                <AnimatedCounter value={MOCK_USER.points} />
              </span>
              <span className="text-teal-400 font-medium text-sm">pts</span>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between text-xs">
                <span className="text-white/70">Progress to Platinum</span>
                <span className="text-white font-medium font-mono">
                  {MOCK_USER.points.toLocaleString()} /{' '}
                  {MOCK_USER.nextTierPoints.toLocaleString()}
                </span>
              </div>
              <ProgressBar
                progress={MOCK_USER.points / MOCK_USER.nextTierPoints * 100}
                colorClass="bg-gradient-to-r from-teal-400 to-blue-500" />
              
            </div>
          </GlassCard>

          {/* Quick Actions */}
          <div className="grid grid-cols-4 gap-3">
            {[
            {
              icon: Gift,
              label: 'Redeem'
            },
            {
              icon: QrCode,
              label: 'Scan'
            },
            {
              icon: UserPlus,
              label: 'Refer'
            },
            {
              icon: ShoppingBag,
              label: 'Catalog'
            }].
            map((action, i) =>
            <motion.button
              key={action.label}
              whileTap={{
                scale: 0.95
              }}
              className="flex flex-col items-center justify-center space-y-2">
              
                <div className="w-12 h-12 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-white shadow-lg shadow-black/10">
                  <action.icon className="w-5 h-5" />
                </div>
                <span className="text-[10px] font-medium text-white/90">
                  {action.label}
                </span>
              </motion.button>
            )}
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="px-6 pt-6 space-y-6">
        {/* Daily Streak */}
        <NeuCard className="p-4">
          <div className="flex justify-between items-center mb-3">
            <div className="flex items-center space-x-2">
              <div className="bg-orange-100 p-1.5 rounded-lg">
                <Flame className="w-4 h-4 text-orange-500" />
              </div>
              <h3 className="font-semibold text-slate-800 text-sm">
                Daily Streak
              </h3>
            </div>
            <span className="text-xs font-bold text-orange-500 bg-orange-50 px-2 py-1 rounded-md">
              {MOCK_USER.streak} Days
            </span>
          </div>
          <div className="flex justify-between">
            {[1, 2, 3, 4, 5, 6, 7].map((day) => {
              const isPast = day <= MOCK_USER.streak;
              const isToday = day === MOCK_USER.streak;
              return (
                <div
                  key={day}
                  className="flex flex-col items-center space-y-1.5">
                  
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all ${isPast ? 'bg-gradient-to-br from-orange-400 to-orange-500 text-white shadow-md shadow-orange-500/20' : 'bg-slate-100 text-slate-400'} ${isToday ? 'ring-2 ring-orange-500 ring-offset-2 ring-offset-white' : ''}`}>
                    
                    {isPast ? <CheckIcon /> : day}
                  </div>
                  <span className="text-[9px] font-medium text-slate-400">
                    Day {day}
                  </span>
                </div>);

            })}
          </div>
        </NeuCard>

        {/* Promotional Banner */}
        <motion.div
          whileHover={{
            scale: 1.02
          }}
          className="w-full h-28 rounded-2xl bg-gradient-to-r from-blue-600 to-teal-500 p-5 relative overflow-hidden shadow-lg shadow-teal-500/20 flex items-center">
          
          <div className="absolute right-0 top-0 w-32 h-32 bg-white/10 rounded-full blur-2xl -translate-y-1/2 translate-x-1/4"></div>
          <div className="relative z-10 w-2/3">
            <span className="inline-block px-2 py-0.5 bg-white/20 backdrop-blur-md rounded text-[10px] font-bold text-white uppercase tracking-wider mb-1">
              Double Points
            </span>
            <h3 className="text-white font-display font-bold text-sm leading-tight mb-2">
              Earn 2x points on all dining this weekend!
            </h3>
            <button className="text-[10px] font-bold text-blue-900 bg-white px-3 py-1.5 rounded-full shadow-sm">
              Opt In Now
            </button>
          </div>
          <div className="absolute right-2 bottom-0 text-6xl opacity-20 transform rotate-12 translate-y-2">
            🍔
          </div>
        </motion.div>

        {/* Weekly Missions */}
        <div>
          <div className="flex justify-between items-end mb-3">
            <h2 className="text-base font-display font-bold text-slate-900">
              Weekly Missions
            </h2>
            <button className="text-xs font-semibold text-teal-600 flex items-center">
              View All <ChevronRight className="w-3 h-3 ml-0.5" />
            </button>
          </div>
          <div className="space-y-3">
            {MOCK_MISSIONS.map((mission, idx) =>
            <motion.div
              initial={{
                opacity: 0,
                y: 10
              }}
              animate={{
                opacity: 1,
                y: 0
              }}
              transition={{
                delay: idx * 0.1
              }}
              key={mission.id}
              className="bg-white rounded-2xl p-4 shadow-sm border border-slate-100 flex items-center space-x-4">
              
                <div className="w-12 h-12 rounded-xl bg-slate-50 flex items-center justify-center text-2xl flex-shrink-0">
                  {mission.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="text-sm font-semibold text-slate-800 truncate">
                    {mission.title}
                  </h4>
                  <div className="flex items-center justify-between mt-1.5 mb-1.5">
                    <span className="text-[10px] font-medium text-slate-500">
                      {mission.progress} / {mission.total} completed
                    </span>
                    <span className="text-[10px] font-bold text-teal-600">
                      +{mission.reward} pts
                    </span>
                  </div>
                  <ProgressBar
                  progress={mission.progress / mission.total * 100}
                  className="h-1.5" />
                
                </div>
              </motion.div>
            )}
          </div>
        </div>

        {/* Recent Transactions */}
        <div>
          <div className="flex justify-between items-end mb-3">
            <h2 className="text-base font-display font-bold text-slate-900">
              Recent Activity
            </h2>
            <button className="text-xs font-semibold text-teal-600 flex items-center">
              History <ChevronRight className="w-3 h-3 ml-0.5" />
            </button>
          </div>
          <NeuCard className="p-0 overflow-hidden">
            {MOCK_TXNS.map((txn, idx) =>
            <div
              key={txn.id}
              className={`flex items-center justify-between p-4 ${idx !== MOCK_TXNS.length - 1 ? 'border-b border-slate-100' : ''}`}>
              
                <div className="flex items-center space-x-3">
                  <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center ${txn.type === 'earn' ? 'bg-emerald-50 text-emerald-600' : 'bg-slate-100 text-slate-600'}`}>
                  
                    {txn.type === 'earn' ?
                  <ArrowDownRight className="w-5 h-5" /> :

                  <ArrowUpRight className="w-5 h-5" />
                  }
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-slate-800">
                      {txn.merchant}
                    </p>
                    <p className="text-[10px] text-slate-400">{txn.date}</p>
                  </div>
                </div>
                <div
                className={`font-mono text-sm font-bold ${txn.type === 'earn' ? 'text-emerald-600' : 'text-slate-800'}`}>
                
                  {txn.type === 'earn' ? '+' : ''}
                  {txn.amount}
                </div>
              </div>
            )}
          </NeuCard>
        </div>
      </div>
    </div>);

}
function CheckIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="w-4 h-4">
      
      <polyline points="20 6 9 17 4 12"></polyline>
    </svg>);

}