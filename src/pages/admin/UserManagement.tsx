import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  Filter,
  MoreVertical,
  ShieldCheck,
  ShieldAlert,
  X,
  Activity,
  Lock,
  Unlock,
  Mail,
  Phone,
  MapPin } from
'lucide-react';
import {
  NeuCard,
  TierBadge,
  StatusChip } from
'../../components/design-system/Primitives';
// Mock Data
const USERS = [
{
  id: 'USR-001',
  name: 'Sarah Jenkins',
  email: 'sarah.j@example.com',
  tier: 'Platinum' as const,
  points: 128500,
  mfa: true,
  status: 'active',
  lastActive: '2 mins ago',
  avatar: 'https://i.pravatar.cc/150?u=1'
},
{
  id: 'USR-002',
  name: 'Michael Chen',
  email: 'm.chen@example.com',
  tier: 'Gold' as const,
  points: 45200,
  mfa: true,
  status: 'active',
  lastActive: '1 hr ago',
  avatar: 'https://i.pravatar.cc/150?u=2'
},
{
  id: 'USR-003',
  name: 'Emma Watson',
  email: 'emma.w@example.com',
  tier: 'Silver' as const,
  points: 12400,
  mfa: false,
  status: 'locked',
  lastActive: '2 days ago',
  avatar: 'https://i.pravatar.cc/150?u=3'
},
{
  id: 'USR-004',
  name: 'James Rodriguez',
  email: 'j.rod@example.com',
  tier: 'Bronze' as const,
  points: 2100,
  mfa: true,
  status: 'active',
  lastActive: '5 mins ago',
  avatar: 'https://i.pravatar.cc/150?u=4'
},
{
  id: 'USR-005',
  name: 'Aisha Patel',
  email: 'apatel@example.com',
  tier: 'Gold' as const,
  points: 67800,
  mfa: true,
  status: 'active',
  lastActive: 'Just now',
  avatar: 'https://i.pravatar.cc/150?u=5'
},
{
  id: 'USR-006',
  name: 'David Kim',
  email: 'dkim@example.com',
  tier: 'Silver' as const,
  points: 18900,
  mfa: false,
  status: 'active',
  lastActive: '3 hrs ago',
  avatar: 'https://i.pravatar.cc/150?u=6'
}];

const AUDIT_LOGS = [
{
  action: 'Redeemed Amazon Voucher',
  points: -5000,
  date: 'May 12, 2026 14:30',
  ip: '192.168.1.1'
},
{
  action: 'Earned Purchase Bonus',
  points: 450,
  date: 'May 11, 2026 09:15',
  ip: '192.168.1.1'
},
{
  action: 'Logged In (Mobile)',
  points: null,
  date: 'May 11, 2026 08:00',
  ip: '10.0.0.5'
},
{
  action: 'Tier Upgraded to Gold',
  points: null,
  date: 'May 01, 2026 10:00',
  ip: 'System'
}];

export function UserManagement() {
  const [selectedUser, setSelectedUser] = useState<(typeof USERS)[0] | null>(
    null
  );
  return (
    <div className="space-y-6 max-w-7xl mx-auto relative h-full flex flex-col">
      {/* Header & Actions */}
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-2xl font-display font-bold text-slate-900">
            User Management
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Manage customer accounts, tiers, and security settings.
          </p>
        </div>
        <div className="flex items-center space-x-3">
          <button className="bg-white border border-slate-200 text-slate-700 px-4 py-2 rounded-lg text-sm font-medium hover:bg-slate-50 transition-colors shadow-sm flex items-center">
            <Filter className="w-4 h-4 mr-2" />
            Filters
          </button>
          <button className="bg-teal-500 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-teal-600 transition-colors shadow-md shadow-teal-500/20">
            Export Users
          </button>
        </div>
      </div>

      {/* Search Bar */}
      <NeuCard className="p-2 flex items-center">
        <div className="flex-1 flex items-center px-3">
          <Search className="w-5 h-5 text-slate-400 mr-3" />
          <input
            type="text"
            placeholder="Search by name, email, or user ID..."
            className="w-full bg-transparent border-none outline-none text-sm text-slate-700 placeholder-slate-400" />
          
        </div>
        <div className="h-6 w-px bg-slate-200 mx-2"></div>
        <select className="bg-transparent border-none text-sm text-slate-600 outline-none px-3 cursor-pointer">
          <option>All Tiers</option>
          <option>Platinum</option>
          <option>Gold</option>
          <option>Silver</option>
          <option>Bronze</option>
        </select>
        <div className="h-6 w-px bg-slate-200 mx-2"></div>
        <select className="bg-transparent border-none text-sm text-slate-600 outline-none px-3 cursor-pointer">
          <option>All Statuses</option>
          <option>Active</option>
          <option>Locked</option>
        </select>
      </NeuCard>

      {/* Data Table */}
      <NeuCard className="p-0 overflow-hidden flex-1 flex flex-col">
        <div className="overflow-x-auto flex-1">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-xs uppercase tracking-wider text-slate-500">
                <th className="px-6 py-4 font-medium">User</th>
                <th className="px-6 py-4 font-medium">Tier</th>
                <th className="px-6 py-4 font-medium text-right">
                  Points Balance
                </th>
                <th className="px-6 py-4 font-medium text-center">Security</th>
                <th className="px-6 py-4 font-medium">Status</th>
                <th className="px-6 py-4 font-medium">Last Active</th>
                <th className="px-6 py-4 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 bg-white">
              {USERS.map((user) =>
              <tr
                key={user.id}
                onClick={() => setSelectedUser(user)}
                className="hover:bg-slate-50/80 transition-colors cursor-pointer group">
                
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <img
                      src={user.avatar}
                      alt=""
                      className="w-10 h-10 rounded-full border border-slate-200" />
                    
                      <div className="ml-4">
                        <div className="text-sm font-semibold text-slate-900">
                          {user.name}
                        </div>
                        <div className="text-xs text-slate-500">
                          {user.email}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <TierBadge tier={user.tier} />
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right">
                    <div className="font-mono text-sm font-bold text-slate-900">
                      {user.points.toLocaleString()}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-center">
                    {user.mfa ?
                  <div
                    className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-emerald-50 text-emerald-600"
                    title="MFA Enabled">
                    
                        <ShieldCheck className="w-4 h-4" />
                      </div> :

                  <div
                    className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-slate-100 text-slate-400"
                    title="MFA Disabled">
                    
                        <ShieldAlert className="w-4 h-4" />
                      </div>
                  }
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <StatusChip
                    status={user.status === 'active' ? 'success' : 'danger'}
                    label={
                    user.status.charAt(0).toUpperCase() +
                    user.status.slice(1)
                    } />
                  
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">
                    {user.lastActive}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <button
                    className="text-slate-400 hover:text-slate-600 p-2 rounded-lg hover:bg-slate-100 transition-colors"
                    onClick={(e) => e.stopPropagation()}>
                    
                      <MoreVertical className="w-5 h-5" />
                    </button>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        <div className="bg-slate-50 border-t border-slate-200 px-6 py-3 flex items-center justify-between">
          <span className="text-sm text-slate-500">
            Showing 1 to 6 of 142,800 entries
          </span>
          <div className="flex space-x-1">
            <button
              className="px-3 py-1 border border-slate-200 rounded text-sm text-slate-600 bg-white disabled:opacity-50"
              disabled>
              
              Prev
            </button>
            <button className="px-3 py-1 border border-teal-500 rounded text-sm text-white bg-teal-500">
              1
            </button>
            <button className="px-3 py-1 border border-slate-200 rounded text-sm text-slate-600 bg-white">
              2
            </button>
            <button className="px-3 py-1 border border-slate-200 rounded text-sm text-slate-600 bg-white">
              3
            </button>
            <button className="px-3 py-1 border border-slate-200 rounded text-sm text-slate-600 bg-white">
              Next
            </button>
          </div>
        </div>
      </NeuCard>

      {/* Audit Drawer */}
      <AnimatePresence>
        {selectedUser &&
        <>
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
            onClick={() => setSelectedUser(null)}
            className="fixed inset-0 bg-slate-900/20 backdrop-blur-sm z-40" />
          
            <motion.div
            initial={{
              x: '100%'
            }}
            animate={{
              x: 0
            }}
            exit={{
              x: '100%'
            }}
            transition={{
              type: 'spring',
              damping: 25,
              stiffness: 200
            }}
            className="fixed top-0 right-0 h-full w-[400px] bg-white shadow-2xl z-50 flex flex-col border-l border-slate-200">
            
              {/* Drawer Header */}
              <div className="p-6 border-b border-slate-100 flex justify-between items-start bg-slate-50/50">
                <div className="flex items-center space-x-4">
                  <img
                  src={selectedUser.avatar}
                  alt=""
                  className="w-16 h-16 rounded-full border-2 border-white shadow-sm" />
                
                  <div>
                    <h2 className="text-xl font-display font-bold text-slate-900">
                      {selectedUser.name}
                    </h2>
                    <p className="text-sm text-slate-500 font-mono mt-0.5">
                      {selectedUser.id}
                    </p>
                  </div>
                </div>
                <button
                onClick={() => setSelectedUser(null)}
                className="p-2 text-slate-400 hover:bg-slate-100 rounded-full transition-colors">
                
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Drawer Content */}
              <div className="flex-1 overflow-y-auto p-6 space-y-8">
                {/* Quick Stats */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                    <p className="text-xs text-slate-500 uppercase tracking-wider mb-1">
                      Current Balance
                    </p>
                    <p className="text-xl font-mono font-bold text-slate-900">
                      {selectedUser.points.toLocaleString()}
                    </p>
                  </div>
                  <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                    <p className="text-xs text-slate-500 uppercase tracking-wider mb-1">
                      Tier Status
                    </p>
                    <TierBadge tier={selectedUser.tier} />
                  </div>
                </div>

                {/* Contact Info */}
                <div>
                  <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-3">
                    Contact Information
                  </h3>
                  <div className="space-y-3">
                    <div className="flex items-center text-sm text-slate-600">
                      <Mail className="w-4 h-4 mr-3 text-slate-400" />{' '}
                      {selectedUser.email}
                    </div>
                    <div className="flex items-center text-sm text-slate-600">
                      <Phone className="w-4 h-4 mr-3 text-slate-400" /> +1 (555)
                      123-4567
                    </div>
                    <div className="flex items-center text-sm text-slate-600">
                      <MapPin className="w-4 h-4 mr-3 text-slate-400" /> San
                      Francisco, CA
                    </div>
                  </div>
                </div>

                {/* Security Actions */}
                <div>
                  <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-3">
                    Security & Access
                  </h3>
                  <div className="flex space-x-3">
                    {selectedUser.status === 'active' ?
                  <button className="flex-1 bg-white border border-red-200 text-red-600 px-4 py-2 rounded-lg text-sm font-medium hover:bg-red-50 transition-colors flex items-center justify-center">
                        <Lock className="w-4 h-4 mr-2" /> Lock Account
                      </button> :

                  <button className="flex-1 bg-emerald-50 border border-emerald-200 text-emerald-600 px-4 py-2 rounded-lg text-sm font-medium hover:bg-emerald-100 transition-colors flex items-center justify-center">
                        <Unlock className="w-4 h-4 mr-2" /> Unlock Account
                      </button>
                  }
                    <button className="flex-1 bg-white border border-slate-200 text-slate-700 px-4 py-2 rounded-lg text-sm font-medium hover:bg-slate-50 transition-colors">
                      Reset Password
                    </button>
                  </div>
                </div>

                {/* Audit Timeline */}
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider">
                      Recent Activity
                    </h3>
                    <button className="text-xs text-teal-600 font-medium">
                      View Full Log
                    </button>
                  </div>
                  <div className="space-y-4 relative before:absolute before:inset-0 before:ml-2 before:-translate-x-px before:h-full before:w-0.5 before:bg-slate-200">
                    {AUDIT_LOGS.map((log, idx) =>
                  <div key={idx} className="relative flex items-start pl-6">
                        <div className="absolute left-0 w-4 h-4 rounded-full border-2 border-white bg-slate-300 shadow-sm mt-0.5"></div>
                        <div className="bg-white border border-slate-100 p-3 rounded-lg shadow-sm w-full">
                          <div className="flex justify-between items-start mb-1">
                            <p className="text-sm font-medium text-slate-800">
                              {log.action}
                            </p>
                            {log.points &&
                        <span
                          className={`font-mono text-xs font-bold ${log.points > 0 ? 'text-emerald-600' : 'text-slate-800'}`}>
                          
                                {log.points > 0 ? '+' : ''}
                                {log.points}
                              </span>
                        }
                          </div>
                          <div className="flex justify-between items-center text-[10px] text-slate-400">
                            <span>{log.date}</span>
                            <span className="font-mono">{log.ip}</span>
                          </div>
                        </div>
                      </div>
                  )}
                  </div>
                </div>
              </div>
            </motion.div>
          </>
        }
      </AnimatePresence>
    </div>);

}