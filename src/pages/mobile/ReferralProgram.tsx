import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Copy,
  Check,
  MessageCircle,
  Mail,
  Share2,
  Users,
  Gift,
  ChevronRight } from
'lucide-react';
import {
  NeuCard,
  GlassCard,
  ProgressBar,
  StatusChip } from
'../../components/design-system/Primitives';
const FRIENDS = [
{
  name: 'Alex Morgan',
  avatar: 'https://i.pravatar.cc/150?u=10',
  status: 'completed',
  reward: 500,
  date: 'May 10'
},
{
  name: 'Jamie Chen',
  avatar: 'https://i.pravatar.cc/150?u=11',
  status: 'completed',
  reward: 500,
  date: 'May 8'
},
{
  name: 'Priya Patel',
  avatar: 'https://i.pravatar.cc/150?u=12',
  status: 'pending',
  reward: 0,
  date: 'May 5'
},
{
  name: 'Marcus Lee',
  avatar: 'https://i.pravatar.cc/150?u=13',
  status: 'signed_up',
  reward: 100,
  date: 'May 3'
}];

const MILESTONES = [
{
  count: 3,
  reward: '500 pts',
  achieved: true
},
{
  count: 5,
  reward: '1,500 pts',
  achieved: false
},
{
  count: 10,
  reward: '$50 Voucher',
  achieved: false
}];

export function ReferralProgram() {
  const [copied, setCopied] = useState(false);
  const inviteCount = 3;
  const referralCode = 'ALEX2026';
  const handleCopy = () => {
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  return (
    <div className="pb-24 bg-surface-50 min-h-full">
      {/* Hero */}
      <div className="bg-gradient-to-br from-navy-900 via-blue-800 to-teal-600 px-6 pt-14 pb-8 rounded-b-[40px] relative overflow-hidden">
        <motion.div
          animate={{
            rotate: 360
          }}
          transition={{
            duration: 80,
            repeat: Infinity,
            ease: 'linear'
          }}
          className="absolute -top-20 -right-20 w-64 h-64 rounded-full bg-white/10 blur-2xl" />
        
        <div className="relative z-10">
          <h1 className="text-2xl font-display font-bold text-white mb-1">
            Refer & Earn
          </h1>
          <p className="text-sm text-teal-100/80 mb-6">
            Earn 500 pts for every friend who joins
          </p>

          {/* Referral Code Card */}
          <GlassCard dark className="mb-4">
            <p className="text-xs uppercase tracking-wider text-white/60 mb-2 font-medium">
              Your Referral Code
            </p>
            <div className="flex items-center justify-between mb-4">
              <span className="text-3xl font-display font-bold text-white font-mono tracking-wider">
                {referralCode}
              </span>
              <motion.button
                whileTap={{
                  scale: 0.9
                }}
                onClick={handleCopy}
                className="w-10 h-10 rounded-xl bg-white/20 backdrop-blur-md border border-white/30 flex items-center justify-center text-white">
                
                {copied ?
                <Check className="w-5 h-5 text-emerald-300" /> :

                <Copy className="w-5 h-5" />
                }
              </motion.button>
            </div>

            <div className="grid grid-cols-3 gap-2">
              <button className="bg-emerald-500/90 hover:bg-emerald-500 transition-colors rounded-lg py-2.5 flex flex-col items-center text-white">
                <MessageCircle className="w-4 h-4 mb-1" />
                <span className="text-[10px] font-semibold">WhatsApp</span>
              </button>
              <button className="bg-blue-500/90 hover:bg-blue-500 transition-colors rounded-lg py-2.5 flex flex-col items-center text-white">
                <Mail className="w-4 h-4 mb-1" />
                <span className="text-[10px] font-semibold">Email</span>
              </button>
              <button className="bg-white/20 backdrop-blur-md hover:bg-white/30 transition-colors rounded-lg py-2.5 flex flex-col items-center text-white">
                <Share2 className="w-4 h-4 mb-1" />
                <span className="text-[10px] font-semibold">More</span>
              </button>
            </div>
          </GlassCard>
        </div>
      </div>

      <div className="px-6 pt-6 space-y-6">
        {/* Milestone Progress */}
        <NeuCard>
          <div className="flex justify-between items-end mb-4">
            <div>
              <h3 className="font-display font-bold text-slate-900">
                Invite Progress
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Unlock bigger rewards as you invite more
              </p>
            </div>
            <span className="text-2xl font-display font-bold text-teal-600 font-mono">
              {inviteCount}
              <span className="text-sm text-slate-400">/10</span>
            </span>
          </div>

          <ProgressBar
            progress={inviteCount / 10 * 100}
            colorClass="bg-gradient-to-r from-teal-400 to-blue-500"
            className="mb-4" />
          

          <div className="grid grid-cols-3 gap-2">
            {MILESTONES.map((m) =>
            <div
              key={m.count}
              className={`p-3 rounded-xl border text-center ${m.achieved ? 'bg-teal-50 border-teal-200' : 'bg-slate-50 border-slate-100'}`}>
              
                <div
                className={`text-xs font-bold ${m.achieved ? 'text-teal-700' : 'text-slate-500'}`}>
                
                  {m.count} Friends
                </div>
                <div
                className={`text-sm font-display font-bold mt-1 ${m.achieved ? 'text-teal-900' : 'text-slate-700'}`}>
                
                  {m.reward}
                </div>
                {m.achieved &&
              <div className="mt-1.5 inline-flex items-center bg-emerald-100 text-emerald-700 text-[9px] font-bold px-1.5 py-0.5 rounded uppercase">
                    <Check className="w-2.5 h-2.5 mr-0.5" /> Done
                  </div>
              }
              </div>
            )}
          </div>
        </NeuCard>

        {/* Reward breakdown */}
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-white rounded-2xl p-4 border border-slate-100 shadow-sm">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 flex items-center justify-center mb-3">
              <Users className="w-5 h-5 text-emerald-600" />
            </div>
            <p className="text-xs text-slate-500 mb-1">Friends Joined</p>
            <p className="text-xl font-display font-bold text-slate-900 font-mono">
              {inviteCount}
            </p>
          </div>
          <div className="bg-white rounded-2xl p-4 border border-slate-100 shadow-sm">
            <div className="w-10 h-10 rounded-xl bg-teal-50 flex items-center justify-center mb-3">
              <Gift className="w-5 h-5 text-teal-600" />
            </div>
            <p className="text-xs text-slate-500 mb-1">Total Earned</p>
            <p className="text-xl font-display font-bold text-slate-900 font-mono">
              1,100
            </p>
          </div>
        </div>

        {/* Friend Activity */}
        <div>
          <div className="flex justify-between items-end mb-3">
            <h2 className="text-base font-display font-bold text-slate-900">
              Friend Activity
            </h2>
            <button className="text-xs font-semibold text-teal-600 flex items-center">
              View All <ChevronRight className="w-3 h-3 ml-0.5" />
            </button>
          </div>
          <div className="space-y-2">
            {FRIENDS.map((friend, idx) =>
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
              key={friend.name}
              className="bg-white rounded-2xl p-3.5 border border-slate-100 shadow-sm flex items-center">
              
                <img
                src={friend.avatar}
                alt=""
                className="w-10 h-10 rounded-full border border-slate-200" />
              
                <div className="flex-1 ml-3 min-w-0">
                  <p className="text-sm font-semibold text-slate-900 truncate">
                    {friend.name}
                  </p>
                  <p className="text-[10px] text-slate-400 mt-0.5">
                    {friend.date}
                  </p>
                </div>
                <div className="text-right">
                  {friend.status === 'completed' &&
                <StatusChip status="success" label="Completed" />
                }
                  {friend.status === 'signed_up' &&
                <StatusChip status="info" label="Signed Up" />
                }
                  {friend.status === 'pending' &&
                <StatusChip status="warning" label="Pending" />
                }
                  {friend.reward > 0 &&
                <p className="font-mono text-xs font-bold text-emerald-600 mt-1">
                      +{friend.reward}
                    </p>
                }
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </div>);

}