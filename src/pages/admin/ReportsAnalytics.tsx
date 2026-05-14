import React from 'react';
import { motion } from 'framer-motion';
import {
  Download,
  FileText,
  FileSpreadsheet,
  Calendar,
  Filter } from
'lucide-react';
import {
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  FunnelChart,
  Funnel,
  LabelList } from
'recharts';
import { NeuCard } from '../../components/design-system/Primitives';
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

const SEGMENT_DATA = [
{
  name: 'High Spenders',
  value: 32,
  count: '4.5k'
},
{
  name: 'Frequent Users',
  value: 28,
  count: '8.2k'
},
{
  name: 'Dormant',
  value: 18,
  count: '12.1k'
},
{
  name: 'New Joiners',
  value: 14,
  count: '6.3k'
},
{
  name: 'Champions',
  value: 8,
  count: '1.8k'
}];

const REFERRAL_FUNNEL = [
{
  value: 100,
  name: 'Invites Sent',
  fill: '#0B1437'
},
{
  value: 68,
  name: 'Link Clicked',
  fill: '#1E3A8A'
},
{
  value: 42,
  name: 'Signed Up',
  fill: '#2563EB'
},
{
  value: 31,
  name: 'Activated',
  fill: '#14B8B0'
},
{
  value: 24,
  name: 'Reward Earned',
  fill: '#2DD4BF'
}];

// Heatmap data (24h x 7d) - random-ish realistic intensity
const HEATMAP_HOURS = Array.from(
  {
    length: 24
  },
  (_, i) => i
);
const HEATMAP_DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const heatmapValue = (d: number, h: number) => {
  const peakDay = d === 5 || d === 6 ? 1.4 : 1;
  const peakHour =
  h >= 11 && h <= 14 ? 1.6 : h >= 18 && h <= 21 ? 1.8 : h < 7 ? 0.2 : 1;
  return Math.min(1, (Math.sin(d * h / 6) * 0.3 + 0.5) * peakDay * peakHour);
};
export function ReportsAnalytics() {
  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-2xl font-display font-bold text-slate-900">
            Reports & Analytics
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Business intelligence and customer insights.
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <button className="bg-white border border-slate-200 text-slate-700 px-3 py-2 rounded-lg text-sm font-medium hover:bg-slate-50 flex items-center shadow-sm">
            <FileText className="w-4 h-4 mr-2 text-red-500" />
            Export PDF
          </button>
          <button className="bg-white border border-slate-200 text-slate-700 px-3 py-2 rounded-lg text-sm font-medium hover:bg-slate-50 flex items-center shadow-sm">
            <FileSpreadsheet className="w-4 h-4 mr-2 text-emerald-500" />
            Export Excel
          </button>
        </div>
      </div>

      {/* Filter Bar */}
      <NeuCard className="p-3 flex items-center justify-between flex-wrap gap-3">
        <div className="flex items-center space-x-3">
          <div className="flex items-center bg-slate-50 border border-slate-200 rounded-lg px-3 py-1.5">
            <Calendar className="w-4 h-4 text-slate-400 mr-2" />
            <select className="bg-transparent border-none text-sm outline-none text-slate-700">
              <option>Last 30 Days</option>
              <option>This Quarter</option>
              <option>Year to Date</option>
              <option>Custom Range</option>
            </select>
          </div>
          <select className="bg-slate-50 border border-slate-200 text-sm rounded-lg px-3 py-1.5 text-slate-700 outline-none">
            <option>All Segments</option>
            <option>High Spenders</option>
            <option>Frequent Users</option>
          </select>
          <select className="bg-slate-50 border border-slate-200 text-sm rounded-lg px-3 py-1.5 text-slate-700 outline-none">
            <option>All Tiers</option>
            <option>Platinum</option>
            <option>Gold</option>
            <option>Silver</option>
            <option>Bronze</option>
          </select>
        </div>
        <button className="bg-teal-500 text-white px-3 py-1.5 rounded-lg text-sm font-medium hover:bg-teal-600 flex items-center">
          <Filter className="w-4 h-4 mr-2" />
          Apply Filters
        </button>
      </NeuCard>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Tier Distribution */}
        <NeuCard className="p-6">
          <div className="flex justify-between items-start mb-6">
            <div>
              <h3 className="text-base font-display font-bold text-slate-900">
                Tier Distribution
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Active members per tier
              </p>
            </div>
            <span className="text-xs font-mono text-slate-400">
              142,800 total
            </span>
          </div>
          <div className="flex items-center">
            <div className="w-48 h-48 relative">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={TIER_DATA}
                    cx="50%"
                    cy="50%"
                    innerRadius={55}
                    outerRadius={85}
                    paddingAngle={3}
                    dataKey="value"
                    stroke="none">
                    
                    {TIER_DATA.map((e, i) =>
                    <Cell key={i} fill={e.color} />
                    )}
                  </Pie>
                  <Tooltip
                    formatter={(v: number) => v.toLocaleString()}
                    contentStyle={{
                      borderRadius: '8px',
                      border: 'none',
                      boxShadow: '0 4px 12px rgba(0,0,0,0.08)'
                    }} />
                  
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="flex-1 space-y-2">
              {TIER_DATA.map((t) =>
              <div key={t.name} className="flex items-center justify-between">
                  <div className="flex items-center text-sm">
                    <div
                    className="w-3 h-3 rounded-full mr-2"
                    style={{
                      backgroundColor: t.color
                    }}>
                  </div>
                    <span className="font-medium text-slate-700">{t.name}</span>
                  </div>
                  <span className="text-sm font-mono font-bold text-slate-900">
                    {t.value.toLocaleString()}
                  </span>
                </div>
              )}
            </div>
          </div>
        </NeuCard>

        {/* Customer Segmentation */}
        <NeuCard className="p-6">
          <h3 className="text-base font-display font-bold text-slate-900 mb-1">
            Customer Segmentation
          </h3>
          <p className="text-xs text-slate-500 mb-6">
            Distribution by behavior cluster
          </p>
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={SEGMENT_DATA}
                layout="vertical"
                margin={{
                  left: 10
                }}>
                
                <CartesianGrid
                  strokeDasharray="3 3"
                  horizontal={false}
                  stroke="#E2E8F0" />
                
                <XAxis
                  type="number"
                  axisLine={false}
                  tickLine={false}
                  tick={{
                    fill: '#64748B',
                    fontSize: 11
                  }} />
                
                <YAxis
                  dataKey="name"
                  type="category"
                  axisLine={false}
                  tickLine={false}
                  tick={{
                    fill: '#475569',
                    fontSize: 12
                  }}
                  width={100} />
                
                <Tooltip
                  cursor={{
                    fill: '#F1F5F9'
                  }}
                  contentStyle={{
                    borderRadius: '8px',
                    border: 'none',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.08)'
                  }} />
                
                <Bar dataKey="value" radius={[0, 6, 6, 0]} barSize={20}>
                  {SEGMENT_DATA.map((e, i) =>
                  <Cell key={i} fill={i === 0 ? '#14B8B0' : '#2563EB'} />
                  )}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </NeuCard>
      </div>

      {/* Referral Funnel + Heatmap */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        <NeuCard className="lg:col-span-2 p-6">
          <h3 className="text-base font-display font-bold text-slate-900 mb-1">
            Referral Funnel
          </h3>
          <p className="text-xs text-slate-500 mb-6">Conversion at each step</p>
          <div className="space-y-3">
            {REFERRAL_FUNNEL.map((step, i) =>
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
                delay: i * 0.08
              }}
              key={step.name}
              className="relative">
              
                <div className="flex justify-between items-center mb-1">
                  <span className="text-sm font-medium text-slate-700">
                    {step.name}
                  </span>
                  <span className="font-mono text-sm font-bold text-slate-900">
                    {step.value}%
                  </span>
                </div>
                <div className="h-8 rounded-lg overflow-hidden bg-slate-100">
                  <motion.div
                  initial={{
                    width: 0
                  }}
                  animate={{
                    width: `${step.value}%`
                  }}
                  transition={{
                    duration: 1,
                    ease: 'easeOut',
                    delay: i * 0.08
                  }}
                  className="h-full flex items-center justify-end pr-3"
                  style={{
                    backgroundColor: step.fill
                  }}>
                  
                    <span className="text-xs font-bold text-white">
                      {(step.value / REFERRAL_FUNNEL[0].value * 100).toFixed(
                      0
                    )}
                      %
                    </span>
                  </motion.div>
                </div>
              </motion.div>
            )}
          </div>
        </NeuCard>

        {/* Engagement Heatmap */}
        <NeuCard className="lg:col-span-3 p-6">
          <div className="flex justify-between items-start mb-1">
            <h3 className="text-base font-display font-bold text-slate-900">
              Engagement Heatmap
            </h3>
            <div className="flex items-center space-x-1 text-[10px] text-slate-500">
              <span>Low</span>
              <div className="flex">
                {[0.1, 0.3, 0.5, 0.7, 0.9].map((v, i) =>
                <div
                  key={i}
                  className="w-3 h-3"
                  style={{
                    backgroundColor: `rgba(20, 184, 176, ${v})`
                  }}>
                </div>
                )}
              </div>
              <span>High</span>
            </div>
          </div>
          <p className="text-xs text-slate-500 mb-6">
            Activity intensity by hour and day of week
          </p>

          <div className="flex">
            <div className="flex flex-col justify-around pr-2">
              {HEATMAP_DAYS.map((d) =>
              <span
                key={d}
                className="text-[10px] font-bold text-slate-400 h-6 flex items-center">
                
                  {d}
                </span>
              )}
            </div>
            <div className="flex-1">
              <div className="space-y-1">
                {HEATMAP_DAYS.map((_, dIdx) =>
                <div key={dIdx} className="flex space-x-1">
                    {HEATMAP_HOURS.map((h) => {
                    const v = heatmapValue(dIdx, h);
                    return (
                      <div
                        key={h}
                        title={`${HEATMAP_DAYS[dIdx]} ${h}:00 — ${(v * 100).toFixed(0)}%`}
                        className="flex-1 h-5 rounded-sm transition-transform hover:scale-110"
                        style={{
                          backgroundColor: `rgba(20, 184, 176, ${Math.max(0.05, v)})`
                        }}>
                      </div>);

                  })}
                  </div>
                )}
              </div>
              <div className="flex space-x-1 mt-1 pl-0">
                {[0, 4, 8, 12, 16, 20].map((h) =>
                <span
                  key={h}
                  className="text-[9px] text-slate-400 font-mono"
                  style={{
                    width: `${100 / 6}%`
                  }}>
                  
                    {h}:00
                  </span>
                )}
              </div>
            </div>
          </div>
        </NeuCard>
      </div>
    </div>);

}