import React from 'react';
import { motion } from 'framer-motion';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  Legend } from
'recharts';
import {
  Users,
  CreditCard,
  AlertTriangle,
  TrendingUp,
  Activity,
  ArrowUpRight,
  ArrowDownRight } from
'lucide-react';
import {
  StatTile,
  NeuCard,
  StatusChip } from
'../../components/design-system/Primitives';
// Mock Data
const KPI_DATA = [
{
  title: 'Total Points Issued',
  value: '24.5M',
  trend: 'up' as const,
  trendValue: '12%',
  icon: <TrendingUp className="w-5 h-5" />
},
{
  title: 'Active Users',
  value: '142,800',
  trend: 'up' as const,
  trendValue: '4.2%',
  icon: <Users className="w-5 h-5" />
},
{
  title: 'Redemptions',
  value: '8.2M',
  trend: 'up' as const,
  trendValue: '18%',
  icon: <CreditCard className="w-5 h-5" />
},
{
  title: 'Fraud Alerts',
  value: '24',
  trend: 'down' as const,
  trendValue: '2%',
  icon: <AlertTriangle className="w-5 h-5 text-amber-500" />
}];

const CHART_DATA = [
{
  name: 'Jan',
  issued: 4000,
  redeemed: 2400
},
{
  name: 'Feb',
  issued: 3000,
  redeemed: 1398
},
{
  name: 'Mar',
  issued: 2000,
  redeemed: 9800
},
{
  name: 'Apr',
  issued: 2780,
  redeemed: 3908
},
{
  name: 'May',
  issued: 1890,
  redeemed: 4800
},
{
  name: 'Jun',
  issued: 2390,
  redeemed: 3800
},
{
  name: 'Jul',
  issued: 3490,
  redeemed: 4300
}];

const TIER_DATA = [
{
  name: 'Bronze',
  value: 60000,
  color: '#B45309'
},
{
  name: 'Silver',
  value: 45000,
  color: '#94A3B8'
},
{
  name: 'Gold',
  value: 25000,
  color: '#F59E0B'
},
{
  name: 'Platinum',
  value: 12800,
  color: '#14B8B0'
}];

const CAMPAIGN_DATA = [
{
  name: 'Summer Promo',
  engagement: 85
},
{
  name: 'Coffee 2x',
  engagement: 65
},
{
  name: 'Referral Rush',
  engagement: 92
},
{
  name: 'Weekend Dining',
  engagement: 45
}];

const LIVE_TXNS = [
{
  id: 'TXN-2026-0512-8A9B',
  user: 'sarah.j@email.com',
  type: 'earn',
  amount: 450,
  status: 'success',
  time: 'Just now'
},
{
  id: 'TXN-2026-0512-7C2D',
  user: 'mike.w@email.com',
  type: 'redeem',
  amount: 1200,
  status: 'success',
  time: '2m ago'
},
{
  id: 'TXN-2026-0512-9F1E',
  user: 'alex.r@email.com',
  type: 'earn',
  amount: 50,
  status: 'success',
  time: '5m ago'
},
{
  id: 'TXN-2026-0512-3B4A',
  user: 'jess.k@email.com',
  type: 'redeem',
  amount: 5000,
  status: 'warning',
  time: '12m ago'
},
{
  id: 'TXN-2026-0512-5D6C',
  user: 'tom.h@email.com',
  type: 'earn',
  amount: 120,
  status: 'success',
  time: '15m ago'
}];

export function ExecutiveDashboard() {
  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-2xl font-display font-bold text-slate-900">
            Executive Dashboard
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Real-time overview of loyalty program performance.
          </p>
        </div>
        <div className="flex items-center space-x-3">
          <select className="bg-white border border-slate-200 text-sm rounded-lg px-3 py-2 text-slate-700 outline-none focus:border-teal-500 shadow-sm">
            <option>Last 30 Days</option>
            <option>This Quarter</option>
            <option>Year to Date</option>
          </select>
          <button className="bg-navy-900 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-navy-800 transition-colors shadow-md">
            Export Report
          </button>
        </div>
      </div>

      {/* KPI Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {KPI_DATA.map((kpi, idx) =>
        <motion.div
          key={kpi.title}
          initial={{
            opacity: 0,
            y: 20
          }}
          animate={{
            opacity: 1,
            y: 0
          }}
          transition={{
            delay: idx * 0.1
          }}>
          
            <StatTile {...kpi} />
          </motion.div>
        )}
      </div>

      {/* Main Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Area Chart */}
        <NeuCard className="lg:col-span-2 p-6 flex flex-col">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-base font-display font-bold text-slate-900">
              Points Velocity
            </h3>
            <div className="flex items-center space-x-4 text-sm">
              <div className="flex items-center">
                <div className="w-3 h-3 rounded-full bg-teal-500 mr-2"></div>
                Issued
              </div>
              <div className="flex items-center">
                <div className="w-3 h-3 rounded-full bg-navy-800 mr-2"></div>
                Redeemed
              </div>
            </div>
          </div>
          <div className="flex-1 min-h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart
                data={CHART_DATA}
                margin={{
                  top: 10,
                  right: 10,
                  left: -20,
                  bottom: 0
                }}>
                
                <defs>
                  <linearGradient id="colorIssued" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#14B8B0" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#14B8B0" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient
                    id="colorRedeemed"
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="1">
                    
                    <stop offset="5%" stopColor="#0B1437" stopOpacity={0.2} />
                    <stop offset="95%" stopColor="#0B1437" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                  stroke="#E2E8F0" />
                
                <XAxis
                  dataKey="name"
                  axisLine={false}
                  tickLine={false}
                  tick={{
                    fill: '#64748B',
                    fontSize: 12
                  }}
                  dy={10} />
                
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{
                    fill: '#64748B',
                    fontSize: 12
                  }}
                  tickFormatter={(val) => `${val / 1000}k`} />
                
                <Tooltip
                  contentStyle={{
                    borderRadius: '12px',
                    border: 'none',
                    boxShadow: '0 4px 20px rgba(0,0,0,0.08)'
                  }}
                  labelStyle={{
                    fontWeight: 'bold',
                    color: '#0F172A',
                    marginBottom: '4px'
                  }} />
                
                <Area
                  type="monotone"
                  dataKey="issued"
                  stroke="#14B8B0"
                  strokeWidth={3}
                  fillOpacity={1}
                  fill="url(#colorIssued)" />
                
                <Area
                  type="monotone"
                  dataKey="redeemed"
                  stroke="#0B1437"
                  strokeWidth={3}
                  fillOpacity={1}
                  fill="url(#colorRedeemed)" />
                
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </NeuCard>

        {/* Donut Chart */}
        <NeuCard className="p-6 flex flex-col">
          <h3 className="text-base font-display font-bold text-slate-900 mb-2">
            Tier Distribution
          </h3>
          <div className="flex-1 min-h-[240px] relative flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={TIER_DATA}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                  stroke="none">
                  
                  {TIER_DATA.map((entry, index) =>
                  <Cell key={`cell-${index}`} fill={entry.color} />
                  )}
                </Pie>
                <Tooltip
                  formatter={(value: number) => value.toLocaleString()}
                  contentStyle={{
                    borderRadius: '8px',
                    border: 'none',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
                  }} />
                
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <span className="text-2xl font-display font-bold text-slate-900">
                142k
              </span>
              <span className="text-xs text-slate-500">Total Users</span>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-2 mt-4">
            {TIER_DATA.map((tier) =>
            <div key={tier.name} className="flex items-center text-xs">
                <div
                className="w-2.5 h-2.5 rounded-full mr-2"
                style={{
                  backgroundColor: tier.color
                }}>
              </div>
                <span className="text-slate-600 font-medium">{tier.name}</span>
              </div>
            )}
          </div>
        </NeuCard>
      </div>

      {/* Bottom Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Campaign Performance */}
        <NeuCard className="p-6">
          <h3 className="text-base font-display font-bold text-slate-900 mb-6">
            Campaign Engagement
          </h3>
          <div className="h-[250px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={CAMPAIGN_DATA}
                layout="vertical"
                margin={{
                  top: 0,
                  right: 0,
                  left: 0,
                  bottom: 0
                }}>
                
                <CartesianGrid
                  strokeDasharray="3 3"
                  horizontal={true}
                  vertical={false}
                  stroke="#E2E8F0" />
                
                <XAxis type="number" hide />
                <YAxis
                  dataKey="name"
                  type="category"
                  axisLine={false}
                  tickLine={false}
                  tick={{
                    fill: '#475569',
                    fontSize: 12,
                    fontWeight: 500
                  }}
                  width={100} />
                
                <Tooltip
                  cursor={{
                    fill: '#F1F5F9'
                  }}
                  contentStyle={{
                    borderRadius: '8px',
                    border: 'none',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
                  }} />
                
                <Bar
                  dataKey="engagement"
                  fill="#2563EB"
                  radius={[0, 4, 4, 0]}
                  barSize={24}>
                  
                  {CAMPAIGN_DATA.map((entry, index) =>
                  <Cell
                    key={`cell-${index}`}
                    fill={index === 0 ? '#14B8B0' : '#2563EB'} />

                  )}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </NeuCard>

        {/* Live Transaction Feed */}
        <NeuCard className="lg:col-span-2 p-0 overflow-hidden flex flex-col">
          <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-white">
            <div className="flex items-center">
              <Activity className="w-5 h-5 text-teal-500 mr-2" />
              <h3 className="text-base font-display font-bold text-slate-900">
                Live Activity Feed
              </h3>
            </div>
            <button className="text-sm font-medium text-blue-600 hover:text-blue-800">
              View Ledger
            </button>
          </div>
          <div className="flex-1 overflow-auto bg-slate-50/50">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-xs uppercase tracking-wider text-slate-500">
                  <th className="px-6 py-3 font-medium">Transaction ID</th>
                  <th className="px-6 py-3 font-medium">User</th>
                  <th className="px-6 py-3 font-medium">Type</th>
                  <th className="px-6 py-3 font-medium text-right">Amount</th>
                  <th className="px-6 py-3 font-medium text-right">Time</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 bg-white">
                {LIVE_TXNS.map((txn) =>
                <tr
                  key={txn.id}
                  className="hover:bg-slate-50/80 transition-colors group">
                  
                    <td className="px-6 py-3.5 whitespace-nowrap font-mono text-xs text-slate-600 group-hover:text-blue-600 transition-colors">
                      {txn.id}
                    </td>
                    <td className="px-6 py-3.5 whitespace-nowrap text-sm font-medium text-slate-800">
                      {txn.user}
                    </td>
                    <td className="px-6 py-3.5 whitespace-nowrap">
                      <div
                      className={`inline-flex items-center px-2 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider ${txn.type === 'earn' ? 'bg-emerald-50 text-emerald-700' : 'bg-blue-50 text-blue-700'}`}>
                      
                        {txn.type === 'earn' ?
                      <ArrowDownRight className="w-3 h-3 mr-1" /> :

                      <ArrowUpRight className="w-3 h-3 mr-1" />
                      }
                        {txn.type}
                      </div>
                    </td>
                    <td
                    className={`px-6 py-3.5 whitespace-nowrap text-right font-mono text-sm font-bold ${txn.type === 'earn' ? 'text-emerald-600' : 'text-slate-800'}`}>
                    
                      {txn.type === 'earn' ? '+' : '-'}
                      {txn.amount.toLocaleString()}
                    </td>
                    <td className="px-6 py-3.5 whitespace-nowrap text-right text-xs text-slate-400">
                      {txn.time}
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </NeuCard>
      </div>
    </div>);

}