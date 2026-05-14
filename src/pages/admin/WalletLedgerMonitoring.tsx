import React from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  ArrowDownRight,
  Filter,
  RotateCcw,
  AlertTriangle,
  Eye,
  Search,
  Download } from
'lucide-react';
import { NeuCard, StatusChip } from '../../components/design-system/Primitives';
const LEDGER = [
{
  id: 'TXN-2026-0512-8A9B',
  user: 'sarah.j@example.com',
  type: 'earn',
  amount: 450,
  balance: 128950,
  status: 'completed',
  timestamp: '2026-05-12 14:32:11'
},
{
  id: 'TXN-2026-0512-7C2D',
  user: 'm.chen@example.com',
  type: 'redeem',
  amount: 1200,
  balance: 44000,
  status: 'completed',
  timestamp: '2026-05-12 14:28:45'
},
{
  id: 'TXN-2026-0512-9F1E',
  user: 'alex.r@example.com',
  type: 'earn',
  amount: 50,
  balance: 12500,
  status: 'completed',
  timestamp: '2026-05-12 14:25:33'
},
{
  id: 'TXN-2026-0512-3B4A',
  user: 'jess.k@example.com',
  type: 'redeem',
  amount: 5000,
  balance: 8200,
  status: 'flagged',
  timestamp: '2026-05-12 14:18:12'
},
{
  id: 'TXN-2026-0512-5D6C',
  user: 'tom.h@example.com',
  type: 'earn',
  amount: 120,
  balance: 4520,
  status: 'completed',
  timestamp: '2026-05-12 14:12:00'
},
{
  id: 'TXN-2026-0512-1A2B',
  user: 'priya.p@example.com',
  type: 'reversal',
  amount: -200,
  balance: 6800,
  status: 'reversed',
  timestamp: '2026-05-12 14:05:22'
},
{
  id: 'TXN-2026-0512-4D5E',
  user: 'marcus.l@example.com',
  type: 'adjustment',
  amount: 1000,
  balance: 22000,
  status: 'completed',
  timestamp: '2026-05-12 13:58:45'
},
{
  id: 'TXN-2026-0512-6F7G',
  user: 'aisha.p@example.com',
  type: 'expire',
  amount: -150,
  balance: 67800,
  status: 'completed',
  timestamp: '2026-05-12 13:45:33'
}];

const SUSPICIOUS = [
{
  user: 'jess.k@example.com',
  reason: 'Unusual redemption pattern',
  severity: 'high',
  time: '5 min ago'
},
{
  user: 'unknown@temp.com',
  reason: 'Multiple failed auth attempts',
  severity: 'high',
  time: '12 min ago'
},
{
  user: 'david.k@example.com',
  reason: 'Rapid point accumulation',
  severity: 'medium',
  time: '34 min ago'
},
{
  user: 'guest@example.com',
  reason: 'New device + large redeem',
  severity: 'medium',
  time: '1 hr ago'
}];

const TYPE_META: Record<
  string,
  {
    label: string;
    color: string;
    bg: string;
    icon: any;
  }> =
{
  earn: {
    label: 'Earn',
    color: 'text-emerald-700',
    bg: 'bg-emerald-50',
    icon: ArrowDownRight
  },
  redeem: {
    label: 'Redeem',
    color: 'text-blue-700',
    bg: 'bg-blue-50',
    icon: ArrowUpRight
  },
  reversal: {
    label: 'Reversal',
    color: 'text-amber-700',
    bg: 'bg-amber-50',
    icon: RotateCcw
  },
  adjustment: {
    label: 'Adjustment',
    color: 'text-purple-700',
    bg: 'bg-purple-50',
    icon: ArrowDownRight
  },
  expire: {
    label: 'Expire',
    color: 'text-slate-700',
    bg: 'bg-slate-100',
    icon: ArrowUpRight
  }
};
export function WalletLedgerMonitoring() {
  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-2xl font-display font-bold text-slate-900">
            Wallet & Ledger Monitoring
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Financial-style audit trail of all point movements.
          </p>
        </div>
        <div className="flex items-center space-x-3">
          <button className="bg-white border border-slate-200 text-slate-700 px-4 py-2 rounded-lg text-sm font-medium hover:bg-slate-50 flex items-center shadow-sm">
            <Download className="w-4 h-4 mr-2" />
            Export
          </button>
          <button className="bg-navy-900 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-navy-800 shadow-md">
            Run Reconciliation
          </button>
        </div>
      </div>

      {/* KPI strip */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <NeuCard className="p-4">
          <p className="text-xs text-slate-500 mb-1">Reserved Points</p>
          <p className="text-xl font-display font-bold text-slate-900 font-mono">
            1.2M
          </p>
          <p className="text-[10px] text-amber-600 font-medium mt-1">
            Pending settlement
          </p>
        </NeuCard>
        <NeuCard className="p-4">
          <p className="text-xs text-slate-500 mb-1">Burned Points</p>
          <p className="text-xl font-display font-bold text-slate-900 font-mono">
            8.2M
          </p>
          <p className="text-[10px] text-emerald-600 font-medium mt-1">
            ↑ 4.5% this week
          </p>
        </NeuCard>
        <NeuCard className="p-4">
          <p className="text-xs text-slate-500 mb-1">Reversals (24h)</p>
          <p className="text-xl font-display font-bold text-slate-900 font-mono">
            142
          </p>
          <p className="text-[10px] text-slate-500 font-medium mt-1">
            Auto + Manual
          </p>
        </NeuCard>
        <NeuCard className="p-4">
          <p className="text-xs text-slate-500 mb-1">Flagged Activity</p>
          <p className="text-xl font-display font-bold text-red-600 font-mono">
            24
          </p>
          <p className="text-[10px] text-red-600 font-medium mt-1">
            Requires review
          </p>
        </NeuCard>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-4 gap-6">
        {/* Ledger Table */}
        <NeuCard className="xl:col-span-3 p-0 overflow-hidden">
          <div className="p-4 border-b border-slate-100 flex items-center justify-between gap-3 flex-wrap">
            <h3 className="text-base font-display font-bold text-slate-900">
              Transaction Ledger
            </h3>
            <div className="flex items-center space-x-2">
              <div className="bg-slate-100 rounded-lg px-3 py-1.5 flex items-center">
                <Search className="w-4 h-4 text-slate-400 mr-2" />
                <input
                  type="text"
                  placeholder="Search by TXN ID or user..."
                  className="bg-transparent border-none outline-none text-sm w-64 placeholder-slate-400" />
                
              </div>
              <select className="bg-white border border-slate-200 text-sm rounded-lg px-3 py-1.5 outline-none">
                <option>All types</option>
                <option>Earn</option>
                <option>Redeem</option>
                <option>Reversal</option>
                <option>Adjustment</option>
              </select>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-xs uppercase tracking-wider text-slate-500">
                  <th className="px-6 py-3 font-medium">Transaction ID</th>
                  <th className="px-6 py-3 font-medium">User</th>
                  <th className="px-6 py-3 font-medium">Type</th>
                  <th className="px-6 py-3 font-medium text-right">Amount</th>
                  <th className="px-6 py-3 font-medium text-right">Balance</th>
                  <th className="px-6 py-3 font-medium">Status</th>
                  <th className="px-6 py-3 font-medium">Timestamp</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 bg-white">
                {LEDGER.map((row) => {
                  const meta = TYPE_META[row.type];
                  const Icon = meta.icon;
                  return (
                    <tr
                      key={row.id}
                      className="hover:bg-slate-50/80 transition-colors">
                      
                      <td className="px-6 py-3.5 whitespace-nowrap font-mono text-xs text-slate-600">
                        {row.id}
                      </td>
                      <td className="px-6 py-3.5 whitespace-nowrap text-sm text-slate-700">
                        {row.user}
                      </td>
                      <td className="px-6 py-3.5 whitespace-nowrap">
                        <div
                          className={`inline-flex items-center px-2 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider ${meta.bg} ${meta.color}`}>
                          
                          <Icon className="w-3 h-3 mr-1" />
                          {meta.label}
                        </div>
                      </td>
                      <td
                        className={`px-6 py-3.5 whitespace-nowrap text-right font-mono text-sm font-bold ${row.amount > 0 ? 'text-emerald-600' : 'text-slate-800'}`}>
                        
                        {row.amount > 0 ? '+' : ''}
                        {row.amount.toLocaleString()}
                      </td>
                      <td className="px-6 py-3.5 whitespace-nowrap text-right font-mono text-sm text-slate-600">
                        {row.balance.toLocaleString()}
                      </td>
                      <td className="px-6 py-3.5 whitespace-nowrap">
                        <StatusChip
                          status={
                          row.status === 'completed' ?
                          'success' :
                          row.status === 'flagged' ?
                          'danger' :
                          row.status === 'reversed' ?
                          'warning' :
                          'neutral'
                          }
                          label={
                          row.status.charAt(0).toUpperCase() +
                          row.status.slice(1)
                          } />
                        
                      </td>
                      <td className="px-6 py-3.5 whitespace-nowrap font-mono text-[10px] text-slate-400">
                        {row.timestamp}
                      </td>
                    </tr>);

                })}
              </tbody>
            </table>
          </div>
          <div className="bg-slate-50 border-t border-slate-200 px-6 py-3 text-sm text-slate-500">
            Showing 1–8 of 1,283,449 transactions
          </div>
        </NeuCard>

        {/* Suspicious Activity Panel */}
        <NeuCard className="p-0 overflow-hidden">
          <div className="p-4 border-b border-slate-100 flex items-center bg-red-50/50">
            <AlertTriangle className="w-5 h-5 text-red-500 mr-2" />
            <h3 className="text-sm font-display font-bold text-slate-900">
              Suspicious Activity
            </h3>
          </div>
          <div className="p-4 space-y-3">
            {SUSPICIOUS.map((s, idx) =>
            <motion.div
              initial={{
                opacity: 0,
                x: 10
              }}
              animate={{
                opacity: 1,
                x: 0
              }}
              transition={{
                delay: idx * 0.07
              }}
              key={idx}
              className={`p-3 rounded-xl border ${s.severity === 'high' ? 'bg-red-50 border-red-100' : 'bg-amber-50 border-amber-100'}`}>
              
                <div className="flex justify-between items-start mb-1">
                  <p className="text-xs font-bold text-slate-900 truncate">
                    {s.user}
                  </p>
                  <span
                  className={`text-[9px] font-bold uppercase tracking-wider ${s.severity === 'high' ? 'text-red-600' : 'text-amber-600'}`}>
                  
                    {s.severity}
                  </span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed mb-2">
                  {s.reason}
                </p>
                <div className="flex justify-between items-center">
                  <span className="text-[10px] text-slate-400">{s.time}</span>
                  <button className="text-[10px] font-semibold text-blue-600 flex items-center">
                    <Eye className="w-3 h-3 mr-0.5" /> Review
                  </button>
                </div>
              </motion.div>
            )}
          </div>
        </NeuCard>
      </div>
    </div>);

}