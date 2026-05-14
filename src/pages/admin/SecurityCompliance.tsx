import React from 'react';
import { motion } from 'framer-motion';
import {
  Shield,
  AlertTriangle,
  Monitor,
  Smartphone,
  Globe,
  CheckCircle2,
  X,
  Clock,
  MapPin } from
'lucide-react';
import { NeuCard, StatusChip } from '../../components/design-system/Primitives';
const AUDIT_TRAIL = [
{
  actor: 'Sarah Jenkins',
  action: 'Updated reward rule "Coffee 2x Weekend"',
  target: 'rule_id: RUL-2026-0042',
  time: '2 min ago',
  ip: '10.0.4.21'
},
{
  actor: 'System',
  action: 'Auto-reversed suspicious redemption',
  target: 'TXN-2026-0512-3B4A',
  time: '14 min ago',
  ip: '—'
},
{
  actor: 'Michael Chen',
  action: 'Locked user account',
  target: 'usr: emma.w@example.com',
  time: '1 hr ago',
  ip: '10.0.4.22'
},
{
  actor: 'Sarah Jenkins',
  action: 'Approved compliance report',
  target: 'rpt_id: RPT-2026-05-Q2',
  time: '3 hrs ago',
  ip: '10.0.4.21'
},
{
  actor: 'System',
  action: 'Flagged unusual login pattern',
  target: 'usr: unknown@temp.com',
  time: '5 hrs ago',
  ip: '—'
}];

const LOGIN_HISTORY = [
{
  user: 'Sarah Jenkins',
  device: 'desktop',
  os: 'macOS Sonoma',
  location: 'San Francisco, US',
  ip: '74.125.224.72',
  time: 'Just now',
  status: 'success'
},
{
  user: 'Michael Chen',
  device: 'mobile',
  os: 'iOS 18',
  location: 'New York, US',
  ip: '74.125.224.41',
  time: '2 hrs ago',
  status: 'success'
},
{
  user: 'Unknown',
  device: 'desktop',
  os: 'Windows 11',
  location: 'Bucharest, RO',
  ip: '185.220.101.23',
  time: '3 hrs ago',
  status: 'failed'
},
{
  user: 'Aisha Patel',
  device: 'mobile',
  os: 'Android 15',
  location: 'London, UK',
  ip: '82.34.51.99',
  time: '4 hrs ago',
  status: 'success'
}];

const APPROVAL_QUEUE = [
{
  id: 'APP-001',
  type: 'Point Adjustment',
  requester: 'Michael Chen',
  detail:
  'Refund 5,000 pts to usr: jess.k@example.com (support ticket #4421)',
  amount: '+5,000',
  severity: 'normal'
},
{
  id: 'APP-002',
  type: 'Rule Change',
  requester: 'Sarah Jenkins',
  detail: 'Activate new rule "Premier 3x Multiplier" effective May 15',
  amount: '—',
  severity: 'high'
},
{
  id: 'APP-003',
  type: 'Bulk Reversal',
  requester: 'System (Fraud Bot)',
  detail: 'Reverse 142 redemptions linked to flagged device fingerprint',
  amount: '-156,400',
  severity: 'critical'
}];

export function SecurityCompliance() {
  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-2xl font-display font-bold text-slate-900">
            Security & Compliance
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Audit trail, device monitoring, and maker-checker workflows.
          </p>
        </div>
        <div className="flex items-center space-x-3">
          <div className="px-3 py-1.5 bg-emerald-50 text-emerald-700 border border-emerald-200 rounded-lg text-xs font-bold flex items-center">
            <Shield className="w-3.5 h-3.5 mr-1.5" />
            SOC 2 COMPLIANT
          </div>
          <button className="bg-navy-900 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-navy-800 shadow-md">
            Generate Compliance Report
          </button>
        </div>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <NeuCard className="p-4 border-l-4 border-red-500">
          <div className="flex items-center mb-2">
            <AlertTriangle className="w-4 h-4 text-red-500 mr-2" />
            <p className="text-xs font-bold text-red-700 uppercase tracking-wider">
              Critical Alerts
            </p>
          </div>
          <p className="text-2xl font-display font-bold text-slate-900 font-mono">
            7
          </p>
        </NeuCard>
        <NeuCard className="p-4 border-l-4 border-amber-500">
          <div className="flex items-center mb-2">
            <Clock className="w-4 h-4 text-amber-500 mr-2" />
            <p className="text-xs font-bold text-amber-700 uppercase tracking-wider">
              Pending Approvals
            </p>
          </div>
          <p className="text-2xl font-display font-bold text-slate-900 font-mono">
            {APPROVAL_QUEUE.length}
          </p>
        </NeuCard>
        <NeuCard className="p-4 border-l-4 border-emerald-500">
          <div className="flex items-center mb-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-500 mr-2" />
            <p className="text-xs font-bold text-emerald-700 uppercase tracking-wider">
              Compliance Score
            </p>
          </div>
          <p className="text-2xl font-display font-bold text-slate-900 font-mono">
            98.7%
          </p>
        </NeuCard>
        <NeuCard className="p-4 border-l-4 border-blue-500">
          <div className="flex items-center mb-2">
            <Shield className="w-4 h-4 text-blue-500 mr-2" />
            <p className="text-xs font-bold text-blue-700 uppercase tracking-wider">
              MFA Adoption
            </p>
          </div>
          <p className="text-2xl font-display font-bold text-slate-900 font-mono">
            84.2%
          </p>
        </NeuCard>
      </div>

      {/* Maker-Checker Approval Queue */}
      <NeuCard className="p-0 overflow-hidden">
        <div className="p-4 border-b border-slate-100 flex items-center justify-between">
          <div>
            <h3 className="text-base font-display font-bold text-slate-900">
              Maker-Checker Approval Queue
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              High-risk actions requiring dual authorization
            </p>
          </div>
          <span className="text-xs font-mono text-slate-400">
            {APPROVAL_QUEUE.length} pending
          </span>
        </div>
        <div className="p-4 space-y-3">
          {APPROVAL_QUEUE.map((q, idx) =>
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
              delay: idx * 0.08
            }}
            key={q.id}
            className={`rounded-xl p-4 border-l-4 ${q.severity === 'critical' ? 'border-red-500 bg-red-50/40' : q.severity === 'high' ? 'border-amber-500 bg-amber-50/40' : 'border-blue-500 bg-blue-50/30'} bg-white border border-slate-100 flex items-center justify-between`}>
            
              <div className="flex-1 min-w-0">
                <div className="flex items-center space-x-2 mb-1">
                  <span className="font-mono text-[10px] text-slate-400">
                    {q.id}
                  </span>
                  <span className="text-xs font-bold text-slate-900">
                    {q.type}
                  </span>
                  {q.severity === 'critical' &&
                <StatusChip status="danger" label="Critical" />
                }
                  {q.severity === 'high' &&
                <StatusChip status="warning" label="High" />
                }
                  {q.severity === 'normal' &&
                <StatusChip status="info" label="Normal" />
                }
                </div>
                <p className="text-sm text-slate-700 mb-1">{q.detail}</p>
                <p className="text-[11px] text-slate-500">
                  Requested by{' '}
                  <span className="font-semibold">{q.requester}</span> · Amount:{' '}
                  <span className="font-mono">{q.amount}</span>
                </p>
              </div>
              <div className="flex space-x-2 ml-4 flex-shrink-0">
                <button className="px-3 py-1.5 rounded-lg bg-emerald-500 text-white text-sm font-semibold hover:bg-emerald-600 flex items-center shadow-sm">
                  <CheckCircle2 className="w-4 h-4 mr-1.5" /> Approve
                </button>
                <button className="px-3 py-1.5 rounded-lg bg-white border border-red-200 text-red-600 text-sm font-semibold hover:bg-red-50 flex items-center">
                  <X className="w-4 h-4 mr-1.5" /> Reject
                </button>
              </div>
            </motion.div>
          )}
        </div>
      </NeuCard>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Audit Trail */}
        <NeuCard className="p-0 overflow-hidden">
          <div className="p-4 border-b border-slate-100">
            <h3 className="text-base font-display font-bold text-slate-900">
              Audit Trail
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              All system-wide administrative actions
            </p>
          </div>
          <div className="divide-y divide-slate-100">
            {AUDIT_TRAIL.map((log, idx) =>
            <div
              key={idx}
              className="p-4 hover:bg-slate-50/80 transition-colors">
              
                <div className="flex justify-between items-start mb-1">
                  <span className="text-sm font-semibold text-slate-900">
                    {log.actor}
                  </span>
                  <span className="text-[10px] text-slate-400">{log.time}</span>
                </div>
                <p className="text-sm text-slate-600">{log.action}</p>
                <div className="flex items-center justify-between mt-1.5">
                  <span className="font-mono text-[10px] text-slate-400">
                    {log.target}
                  </span>
                  <span className="font-mono text-[10px] text-slate-400">
                    IP: {log.ip}
                  </span>
                </div>
              </div>
            )}
          </div>
        </NeuCard>

        {/* Login History */}
        <NeuCard className="p-0 overflow-hidden">
          <div className="p-4 border-b border-slate-100">
            <h3 className="text-base font-display font-bold text-slate-900">
              Login & Device History
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Recent authentication events
            </p>
          </div>
          <div className="divide-y divide-slate-100">
            {LOGIN_HISTORY.map((l, idx) =>
            <div
              key={idx}
              className="p-4 flex items-center hover:bg-slate-50/80 transition-colors">
              
                <div
                className={`w-10 h-10 rounded-xl flex items-center justify-center mr-3 flex-shrink-0 ${l.status === 'success' ? 'bg-slate-50 text-slate-600' : 'bg-red-50 text-red-600'}`}>
                
                  {l.device === 'mobile' ?
                <Smartphone className="w-5 h-5" /> :

                <Monitor className="w-5 h-5" />
                }
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-0.5">
                    <span className="text-sm font-semibold text-slate-900 truncate">
                      {l.user}
                    </span>
                    {l.status === 'success' ?
                  <StatusChip status="success" label="Success" /> :

                  <StatusChip status="danger" label="Failed" />
                  }
                  </div>
                  <p className="text-xs text-slate-500">{l.os}</p>
                  <div className="flex items-center justify-between mt-1 text-[10px] text-slate-400">
                    <span className="flex items-center">
                      <MapPin className="w-3 h-3 mr-1" />
                      {l.location}
                    </span>
                    <span className="font-mono">
                      {l.ip} · {l.time}
                    </span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </NeuCard>
      </div>
    </div>);

}