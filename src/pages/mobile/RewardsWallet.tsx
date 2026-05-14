import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowDownRight,
  ArrowUpRight,
  Clock,
  ShieldAlert,
  Filter,
  Search } from
'lucide-react';
import { NeuCard } from '../../components/design-system/Primitives';
const WALLET_STATS = [
{
  label: 'Earned',
  value: '15,200',
  type: 'earn',
  color: 'text-emerald-600',
  bg: 'bg-emerald-50'
},
{
  label: 'Redeemed',
  value: '2,750',
  type: 'redeem',
  color: 'text-blue-600',
  bg: 'bg-blue-50'
},
{
  label: 'Reserved',
  value: '450',
  type: 'reserve',
  color: 'text-amber-600',
  bg: 'bg-amber-50'
},
{
  label: 'Expired',
  value: '0',
  type: 'expire',
  color: 'text-slate-500',
  bg: 'bg-slate-100'
}];

const TXN_HISTORY = [
{
  id: 'TXN-8A9B',
  merchant: 'Starbucks',
  category: 'Food & Beverage',
  date: 'Today, 09:41 AM',
  amount: 45,
  type: 'earn',
  status: 'completed',
  logo: '☕'
},
{
  id: 'TXN-7C2D',
  merchant: 'Uber Rides',
  category: 'Transport',
  date: 'Yesterday, 06:20 PM',
  amount: 120,
  type: 'earn',
  status: 'completed',
  logo: '🚗'
},
{
  id: 'TXN-9F1E',
  merchant: 'Amazon Voucher',
  category: 'Shopping',
  date: 'May 10, 2026',
  amount: -5000,
  type: 'redeem',
  status: 'completed',
  logo: '🛒'
},
{
  id: 'TXN-3B4A',
  merchant: 'Pending Bonus',
  category: 'Campaign',
  date: 'May 09, 2026',
  amount: 500,
  type: 'earn',
  status: 'pending',
  logo: '🎁'
},
{
  id: 'TXN-5D6C',
  merchant: 'Whole Foods',
  category: 'Groceries',
  date: 'May 08, 2026',
  amount: 85,
  type: 'earn',
  status: 'completed',
  logo: '🥑'
},
{
  id: 'TXN-1A2B',
  merchant: 'Points Expired',
  category: 'System',
  date: 'May 01, 2026',
  amount: -150,
  type: 'expire',
  status: 'completed',
  logo: '⚠️'
}];

export function RewardsWallet() {
  const [activeFilter, setActiveFilter] = useState('All');
  const filters = ['All', 'Earned', 'Redeemed', 'Pending'];
  return (
    <div className="pb-24 bg-surface-50 min-h-full flex flex-col">
      {/* Header */}
      <div className="bg-white px-6 pt-14 pb-4 border-b border-slate-200 sticky top-0 z-20">
        <div className="flex justify-between items-center mb-4">
          <h1 className="text-2xl font-display font-bold text-slate-900">
            Wallet
          </h1>
          <button className="w-10 h-10 rounded-full bg-slate-50 border border-slate-200 flex items-center justify-center text-slate-600">
            <Search className="w-5 h-5" />
          </button>
        </div>

        {/* Total Balance Mini */}
        <div className="flex items-center space-x-3 mb-6">
          <div className="w-12 h-12 rounded-2xl bg-navy-900 flex items-center justify-center shadow-lg shadow-navy-900/20">
            <span className="text-xl font-bold text-teal-400">V</span>
          </div>
          <div>
            <p className="text-xs font-medium text-slate-500 uppercase tracking-wider">
              Total Balance
            </p>
            <div className="flex items-baseline space-x-1">
              <span className="text-2xl font-display font-bold text-slate-900 font-mono">
                12,450
              </span>
              <span className="text-sm font-medium text-slate-500">pts</span>
            </div>
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="flex space-x-2 overflow-x-auto no-scrollbar pb-1">
          {filters.map((filter) =>
          <button
            key={filter}
            onClick={() => setActiveFilter(filter)}
            className={`px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-all ${activeFilter === filter ? 'bg-slate-900 text-white shadow-md' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}>
            
              {filter}
            </button>
          )}
        </div>
      </div>

      <div className="px-6 pt-6 flex-1">
        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-3 mb-8">
          {WALLET_STATS.map((stat) =>
          <NeuCard key={stat.label} className="p-3">
              <div className="flex items-center space-x-2 mb-2">
                <div
                className={`w-6 h-6 rounded-md flex items-center justify-center ${stat.bg} ${stat.color}`}>
                
                  {stat.type === 'earn' &&
                <ArrowDownRight className="w-3.5 h-3.5" />
                }
                  {stat.type === 'redeem' &&
                <ArrowUpRight className="w-3.5 h-3.5" />
                }
                  {stat.type === 'reserve' && <Clock className="w-3.5 h-3.5" />}
                  {stat.type === 'expire' &&
                <ShieldAlert className="w-3.5 h-3.5" />
                }
                </div>
                <span className="text-xs font-medium text-slate-500">
                  {stat.label}
                </span>
              </div>
              <span className="text-lg font-display font-bold text-slate-900 font-mono">
                {stat.value}
              </span>
            </NeuCard>
          )}
        </div>

        {/* Ledger Timeline */}
        <div>
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-base font-display font-bold text-slate-900">
              Transaction History
            </h2>
            <button className="text-slate-400 hover:text-slate-600 p-1">
              <Filter className="w-4 h-4" />
            </button>
          </div>

          <div className="space-y-4 relative before:absolute before:inset-0 before:ml-6 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-slate-200 before:to-transparent">
            {TXN_HISTORY.map((txn, idx) =>
            <motion.div
              initial={{
                opacity: 0,
                x: -20
              }}
              animate={{
                opacity: 1,
                x: 0
              }}
              transition={{
                delay: idx * 0.1
              }}
              key={txn.id}
              className="relative flex items-center justify-between bg-white p-4 rounded-2xl shadow-sm border border-slate-100 ml-4">
              
                {/* Timeline Dot */}
                <div
                className={`absolute -left-6 w-3 h-3 rounded-full border-2 border-white shadow-sm ${txn.type === 'earn' ? 'bg-emerald-400' : txn.type === 'redeem' ? 'bg-blue-400' : txn.type === 'pending' ? 'bg-amber-400' : 'bg-slate-400'}`}>
              </div>

                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center text-xl border border-slate-100">
                    {txn.logo}
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-slate-800">
                      {txn.merchant}
                    </h4>
                    <div className="flex items-center space-x-2 mt-0.5">
                      <span className="text-[10px] text-slate-400">
                        {txn.date}
                      </span>
                      {txn.status === 'pending' &&
                    <span className="px-1.5 py-0.5 rounded text-[8px] font-bold uppercase tracking-wider bg-amber-50 text-amber-600 border border-amber-100">
                          Pending
                        </span>
                    }
                    </div>
                  </div>
                </div>

                <div className="text-right">
                  <div
                  className={`font-mono text-sm font-bold ${txn.type === 'earn' ? 'text-emerald-600' : txn.type === 'redeem' ? 'text-slate-800' : txn.type === 'expire' ? 'text-slate-400 line-through' : 'text-slate-800'}`}>
                  
                    {txn.amount > 0 ? '+' : ''}
                    {txn.amount}
                  </div>
                  <div className="text-[9px] font-mono text-slate-400 mt-1">
                    {txn.id}
                  </div>
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </div>);

}