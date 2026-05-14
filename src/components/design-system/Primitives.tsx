import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, AlertCircle, Info, AlertTriangle } from 'lucide-react';
export function GlassCard({
  children,
  className = '',
  dark = false,
  ...props


}: React.HTMLAttributes<HTMLDivElement> & {dark?: boolean;}) {
  return (
    <div
      className={`${dark ? 'glass-panel-dark' : 'glass-panel'} rounded-2xl p-5 ${className}`}
      {...props}>
      
      {children}
    </div>);

}
export function NeuCard({
  children,
  className = '',
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={`neu-panel rounded-2xl p-5 ${className}`} {...props}>
      {children}
    </div>);

}
export function TierBadge({
  tier,
  className = ''



}: {tier: 'Bronze' | 'Silver' | 'Gold' | 'Platinum';className?: string;}) {
  const styles = {
    Bronze: 'bg-tier-bronze/10 text-tier-bronze border-tier-bronze/20',
    Silver: 'bg-tier-silver/10 text-slate-600 border-tier-silver/20',
    Gold: 'bg-tier-gold/10 text-tier-gold border-tier-gold/20',
    Platinum: 'bg-tier-platinum text-white border-white/20 shadow-glow'
  };
  return (
    <div
      className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider border ${styles[tier]} ${className}`}>
      
      {tier}
    </div>);

}
export function StatusChip({
  status,
  label,
  className = ''




}: {status: 'success' | 'warning' | 'danger' | 'info' | 'neutral';label: string;className?: string;}) {
  const styles = {
    success: 'bg-emerald-50 text-emerald-600 border-emerald-100',
    warning: 'bg-amber-50 text-amber-600 border-amber-100',
    danger: 'bg-red-50 text-red-600 border-red-100',
    info: 'bg-blue-50 text-blue-600 border-blue-100',
    neutral: 'bg-slate-50 text-slate-600 border-slate-100'
  };
  const icons = {
    success: <CheckCircle2 className="w-3 h-3 mr-1" />,
    warning: <AlertTriangle className="w-3 h-3 mr-1" />,
    danger: <AlertCircle className="w-3 h-3 mr-1" />,
    info: <Info className="w-3 h-3 mr-1" />,
    neutral: null
  };
  return (
    <div
      className={`inline-flex items-center px-2 py-0.5 rounded-md text-xs font-medium border ${styles[status]} ${className}`}>
      
      {icons[status]}
      {label}
    </div>);

}
export function ProgressBar({
  progress,
  colorClass = 'bg-teal-500',
  className = ''




}: {progress: number;colorClass?: string;className?: string;}) {
  return (
    <div
      className={`w-full bg-slate-100 rounded-full h-2 overflow-hidden ${className}`}>
      
      <motion.div
        initial={{
          width: 0
        }}
        animate={{
          width: `${Math.min(100, Math.max(0, progress))}%`
        }}
        transition={{
          duration: 1,
          ease: 'easeOut'
        }}
        className={`h-full rounded-full ${colorClass}`} />
      
    </div>);

}
export function StatTile({
  title,
  value,
  icon,
  trend,
  trendValue,
  className = ''







}: {title: string;value: string | React.ReactNode;icon?: React.ReactNode;trend?: 'up' | 'down' | 'neutral';trendValue?: string;className?: string;}) {
  return (
    <NeuCard className={`flex flex-col ${className}`}>
      <div className="flex justify-between items-start mb-2">
        <span className="text-sm font-medium text-slate-500">{title}</span>
        {icon &&
        <div className="text-slate-400 bg-slate-50 p-1.5 rounded-lg">
            {icon}
          </div>
        }
      </div>
      <div className="text-2xl font-display font-bold text-slate-900 mb-1">
        {value}
      </div>
      {trend && trendValue &&
      <div
        className={`text-xs font-medium flex items-center ${trend === 'up' ? 'text-emerald-600' : trend === 'down' ? 'text-red-600' : 'text-slate-500'}`}>
        
          {trend === 'up' ? '↑' : trend === 'down' ? '↓' : '−'} {trendValue}
        </div>
      }
    </NeuCard>);

}