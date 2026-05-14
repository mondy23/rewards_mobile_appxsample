import React from 'react';
import { motion } from 'framer-motion';
import {
  Gift,
  TrendingUp,
  Clock,
  CheckCircle2,
  ShieldAlert,
  Settings,
  ChevronLeft } from
'lucide-react';
type NotifType = 'reward' | 'tier' | 'expiry' | 'redemption' | 'security';
const NOTIFICATIONS: Array<{
  id: string;
  type: NotifType;
  title: string;
  body: string;
  time: string;
  group: 'today' | 'earlier';
  unread: boolean;
}> = [
{
  id: 'n1',
  type: 'reward',
  title: 'Points Earned',
  body: 'You earned 450 pts from your Starbucks purchase.',
  time: '2 min ago',
  group: 'today',
  unread: true
},
{
  id: 'n2',
  type: 'security',
  title: 'New Device Sign-in',
  body: 'A new device just signed into your account from San Francisco, CA.',
  time: '1 hr ago',
  group: 'today',
  unread: true
},
{
  id: 'n3',
  type: 'tier',
  title: 'Tier Upgrade Available',
  body: "You're 550 pts away from Platinum. Keep spending to unlock!",
  time: '3 hrs ago',
  group: 'today',
  unread: false
},
{
  id: 'n4',
  type: 'redemption',
  title: 'Redemption Successful',
  body: 'Your $25 Amazon voucher is ready in your Wallet.',
  time: 'Yesterday',
  group: 'earlier',
  unread: false
},
{
  id: 'n5',
  type: 'expiry',
  title: 'Points Expiring Soon',
  body: '1,200 pts will expire on May 31, 2026. Use them before they vanish.',
  time: '2 days ago',
  group: 'earlier',
  unread: false
},
{
  id: 'n6',
  type: 'reward',
  title: 'Weekly Mission Complete',
  body: 'You completed "3 Coffee Purchases" and earned 150 bonus pts.',
  time: '3 days ago',
  group: 'earlier',
  unread: false
}];

const TYPE_STYLES: Record<
  NotifType,
  {
    icon: any;
    bg: string;
    text: string;
  }> =
{
  reward: {
    icon: Gift,
    bg: 'bg-teal-50',
    text: 'text-teal-600'
  },
  tier: {
    icon: TrendingUp,
    bg: 'bg-amber-50',
    text: 'text-amber-600'
  },
  expiry: {
    icon: Clock,
    bg: 'bg-orange-50',
    text: 'text-orange-600'
  },
  redemption: {
    icon: CheckCircle2,
    bg: 'bg-emerald-50',
    text: 'text-emerald-600'
  },
  security: {
    icon: ShieldAlert,
    bg: 'bg-red-50',
    text: 'text-red-600'
  }
};
function NotificationRow({
  notif,
  index



}: {notif: (typeof NOTIFICATIONS)[0];index: number;}) {
  const style = TYPE_STYLES[notif.type];
  const Icon = style.icon;
  return (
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
        delay: index * 0.05
      }}
      className="bg-white rounded-2xl p-4 border border-slate-100 shadow-sm flex items-start space-x-3 relative">
      
      {notif.unread &&
      <div className="absolute top-3 right-3 w-2 h-2 rounded-full bg-teal-500"></div>
      }
      <div
        className={`w-10 h-10 rounded-xl ${style.bg} ${style.text} flex items-center justify-center flex-shrink-0`}>
        
        <Icon className="w-5 h-5" />
      </div>
      <div className="flex-1 min-w-0 pr-4">
        <h4
          className={`text-sm ${notif.unread ? 'font-bold text-slate-900' : 'font-semibold text-slate-700'} mb-0.5`}>
          
          {notif.title}
        </h4>
        <p className="text-xs text-slate-500 leading-relaxed mb-1.5">
          {notif.body}
        </p>
        <p className="text-[10px] text-slate-400 font-medium">{notif.time}</p>
      </div>
    </motion.div>);

}
export function NotificationsCenter() {
  const today = NOTIFICATIONS.filter((n) => n.group === 'today');
  const earlier = NOTIFICATIONS.filter((n) => n.group === 'earlier');
  const unreadCount = NOTIFICATIONS.filter((n) => n.unread).length;
  return (
    <div className="pb-24 bg-surface-50 min-h-full">
      {/* Header */}
      <div className="bg-white px-6 pt-14 pb-4 sticky top-0 z-20 border-b border-slate-200">
        <div className="flex items-center justify-between mb-1">
          <div className="flex items-center">
            <button className="w-9 h-9 rounded-full bg-slate-50 border border-slate-200 flex items-center justify-center text-slate-600 mr-3">
              <ChevronLeft className="w-5 h-5" />
            </button>
            <h1 className="text-2xl font-display font-bold text-slate-900">
              Notifications
            </h1>
          </div>
          <button className="w-9 h-9 rounded-full bg-slate-50 border border-slate-200 flex items-center justify-center text-slate-600">
            <Settings className="w-4 h-4" />
          </button>
        </div>
        {unreadCount > 0 &&
        <div className="flex items-center justify-between pl-12 mt-1">
            <span className="text-xs text-slate-500">{unreadCount} unread</span>
            <button className="text-xs font-semibold text-teal-600">
              Mark all as read
            </button>
          </div>
        }
      </div>

      <div className="px-6 pt-6 space-y-6">
        <div>
          <h2 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">
            Today
          </h2>
          <div className="space-y-2.5">
            {today.map((n, i) =>
            <NotificationRow key={n.id} notif={n} index={i} />
            )}
          </div>
        </div>

        <div>
          <h2 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">
            Earlier
          </h2>
          <div className="space-y-2.5">
            {earlier.map((n, i) =>
            <NotificationRow key={n.id} notif={n} index={i} />
            )}
          </div>
        </div>

        <div className="text-center pt-4">
          <button className="text-xs font-semibold text-slate-400 hover:text-slate-600">
            Swipe a notification to dismiss
          </button>
        </div>
      </div>
    </div>);

}