import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Ticket, Plus, Save } from 'lucide-react';
import { NeuCard, StatusChip } from '../../components/design-system/Primitives';
const INITIAL_SEGMENTS = [
{
  id: 1,
  label: '50 pts',
  color: '#14B8B0',
  probability: 30
},
{
  id: 2,
  label: '100 pts',
  color: '#2563EB',
  probability: 25
},
{
  id: 3,
  label: '250 pts',
  color: '#0B1437',
  probability: 15
},
{
  id: 4,
  label: 'Voucher',
  color: '#F59E0B',
  probability: 10
},
{
  id: 5,
  label: '500 pts',
  color: '#2DD4BF',
  probability: 10
},
{
  id: 6,
  label: 'Try Again',
  color: '#94A3B8',
  probability: 5
},
{
  id: 7,
  label: '1000 pts',
  color: '#0D9488',
  probability: 4
},
{
  id: 8,
  label: 'JACKPOT',
  color: '#EF4444',
  probability: 1
}];

const CAMPAIGNS = [
{
  name: 'Summer Spin Festival',
  start: 'May 1, 2026',
  end: 'Jun 30, 2026',
  status: 'active',
  plays: '24,500'
},
{
  name: 'Weekend Bonus Wheel',
  start: 'May 11, 2026',
  end: 'May 13, 2026',
  status: 'active',
  plays: '8,200'
},
{
  name: 'Black Friday Mega Spin',
  start: 'Nov 24, 2026',
  end: 'Nov 28, 2026',
  status: 'scheduled',
  plays: '—'
},
{
  name: 'New Year Jackpot',
  start: 'Jan 1, 2026',
  end: 'Jan 7, 2026',
  status: 'completed',
  plays: '142,800'
}];

export function GamificationManagement() {
  const [segments, setSegments] = useState(INITIAL_SEGMENTS);
  const total = segments.reduce((s, x) => s + x.probability, 0);
  const updateProb = (id: number, val: number) => {
    setSegments(
      segments.map((s) =>
      s.id === id ?
      {
        ...s,
        probability: val
      } :
      s
      )
    );
  };
  const segmentAngle = 360 / segments.length;
  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-2xl font-display font-bold text-slate-900">
            Gamification Management
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Configure wheels, probabilities, and game campaigns.
          </p>
        </div>
        <button className="bg-teal-500 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-teal-600 shadow-md shadow-teal-500/20 flex items-center">
          <Save className="w-4 h-4 mr-2" />
          Save Configuration
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Wheel Preview */}
        <NeuCard className="p-6 flex flex-col items-center">
          <h3 className="text-base font-display font-bold text-slate-900 mb-2">
            Live Preview
          </h3>
          <p className="text-xs text-slate-500 mb-6">
            Wheel of Fortune configurator
          </p>

          <div className="relative w-64 h-64 mb-6">
            <div className="absolute -top-2 left-1/2 -translate-x-1/2 z-20">
              <div className="w-0 h-0 border-l-[10px] border-l-transparent border-r-[10px] border-r-transparent border-t-[16px] border-t-slate-900 drop-shadow"></div>
            </div>
            <svg viewBox="0 0 200 200" className="w-full h-full drop-shadow-xl">
              {segments.map((seg, i) => {
                const startAngle = (i * segmentAngle - 90) * (Math.PI / 180);
                const endAngle = ((i + 1) * segmentAngle - 90) * (Math.PI / 180);
                const x1 = 100 + 100 * Math.cos(startAngle);
                const y1 = 100 + 100 * Math.sin(startAngle);
                const x2 = 100 + 100 * Math.cos(endAngle);
                const y2 = 100 + 100 * Math.sin(endAngle);
                const midAngle =
                ((i + 0.5) * segmentAngle - 90) * (Math.PI / 180);
                const tx = 100 + 65 * Math.cos(midAngle);
                const ty = 100 + 65 * Math.sin(midAngle);
                return (
                  <g key={seg.id}>
                    <path
                      d={`M 100 100 L ${x1} ${y1} A 100 100 0 0 1 ${x2} ${y2} Z`}
                      fill={seg.color}
                      stroke="white"
                      strokeWidth="1" />
                    
                    <text
                      x={tx}
                      y={ty}
                      fill="white"
                      fontSize="7"
                      fontWeight="bold"
                      textAnchor="middle"
                      dominantBaseline="middle"
                      transform={`rotate(${(i + 0.5) * segmentAngle}, ${tx}, ${ty})`}>
                      
                      {seg.label}
                    </text>
                  </g>);

              })}
              <circle cx="100" cy="100" r="20" fill="white" />
              <text
                x="100"
                y="103"
                fill="#0B1437"
                fontSize="10"
                fontWeight="bold"
                textAnchor="middle">
                
                SPIN
              </text>
            </svg>
          </div>

          <div className="w-full pt-4 border-t border-slate-100">
            <p className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-3">
              Ticket Settings
            </p>
            <div className="space-y-3">
              <div>
                <label className="text-xs text-slate-500">
                  Ticket Cost (points)
                </label>
                <input
                  type="number"
                  defaultValue="500"
                  className="w-full mt-1 bg-white border border-slate-200 rounded-lg px-3 py-2 text-sm outline-none font-mono focus:border-teal-500" />
                
              </div>
              <div>
                <label className="text-xs text-slate-500">
                  Daily Free Spins
                </label>
                <input
                  type="number"
                  defaultValue="1"
                  className="w-full mt-1 bg-white border border-slate-200 rounded-lg px-3 py-2 text-sm outline-none font-mono focus:border-teal-500" />
                
              </div>
            </div>
          </div>
        </NeuCard>

        {/* Segment Configuration */}
        <NeuCard className="lg:col-span-2 p-6">
          <div className="flex justify-between items-center mb-2">
            <h3 className="text-base font-display font-bold text-slate-900">
              Segment Probabilities
            </h3>
            <div
              className={`text-sm font-mono font-bold ${total === 100 ? 'text-emerald-600' : 'text-red-600'}`}>
              
              Σ = {total}%
            </div>
          </div>
          <p
            className={`text-xs mb-6 ${total === 100 ? 'text-emerald-600' : 'text-amber-600'}`}>
            
            {total === 100 ?
            '✓ Probabilities sum to 100%' :
            `Adjust segments — probabilities should sum to 100%`}
          </p>

          <div className="space-y-3">
            {segments.map((seg) =>
            <div
              key={seg.id}
              className="bg-slate-50 rounded-xl p-3 border border-slate-100">
              
                <div className="flex items-center mb-2">
                  <div
                  className="w-8 h-8 rounded-lg mr-3"
                  style={{
                    backgroundColor: seg.color
                  }}>
                </div>
                  <input
                  type="text"
                  value={seg.label}
                  onChange={(e) =>
                  setSegments(
                    segments.map((s) =>
                    s.id === seg.id ?
                    {
                      ...s,
                      label: e.target.value
                    } :
                    s
                    )
                  )
                  }
                  className="flex-1 bg-white border border-slate-200 rounded-lg px-3 py-1.5 text-sm outline-none focus:border-teal-500 mr-3" />
                
                  <div className="flex items-center bg-white border border-slate-200 rounded-lg px-3 py-1.5 w-24">
                    <input
                    type="number"
                    value={seg.probability}
                    onChange={(e) =>
                    updateProb(seg.id, parseInt(e.target.value) || 0)
                    }
                    className="w-full outline-none text-sm font-mono font-bold text-right" />
                  
                    <span className="text-xs text-slate-400 ml-1">%</span>
                  </div>
                </div>
                <input
                type="range"
                min="0"
                max="50"
                value={seg.probability}
                onChange={(e) => updateProb(seg.id, parseInt(e.target.value))}
                className="w-full accent-teal-500" />
              
              </div>
            )}
          </div>
        </NeuCard>
      </div>

      {/* Campaigns */}
      <NeuCard className="p-0 overflow-hidden">
        <div className="p-4 border-b border-slate-100 flex justify-between items-center">
          <h3 className="text-base font-display font-bold text-slate-900 flex items-center">
            <Calendar className="w-4 h-4 mr-2 text-teal-500" />
            Campaign Schedule
          </h3>
          <button className="bg-navy-900 text-white px-3 py-1.5 rounded-lg text-sm font-medium hover:bg-navy-800 flex items-center">
            <Plus className="w-4 h-4 mr-1.5" /> New Campaign
          </button>
        </div>
        <table className="w-full text-left">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200 text-xs uppercase tracking-wider text-slate-500">
              <th className="px-6 py-3 font-medium">Campaign</th>
              <th className="px-6 py-3 font-medium">Start Date</th>
              <th className="px-6 py-3 font-medium">End Date</th>
              <th className="px-6 py-3 font-medium text-right">Total Plays</th>
              <th className="px-6 py-3 font-medium">Status</th>
              <th className="px-6 py-3 font-medium"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 bg-white">
            {CAMPAIGNS.map((c) =>
            <tr
              key={c.name}
              className="hover:bg-slate-50/80 transition-colors">
              
                <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-slate-900">
                  {c.name}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-600">
                  {c.start}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-600">
                  {c.end}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-right font-mono text-sm text-slate-700">
                  {c.plays}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <StatusChip
                  status={
                  c.status === 'active' ?
                  'success' :
                  c.status === 'scheduled' ?
                  'info' :
                  'neutral'
                  }
                  label={c.status.charAt(0).toUpperCase() + c.status.slice(1)} />
                
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-right">
                  <button className="text-sm font-medium text-blue-600 hover:text-blue-800">
                    Edit
                  </button>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </NeuCard>
    </div>);

}