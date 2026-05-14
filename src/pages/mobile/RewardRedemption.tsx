import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  Coffee,
  ShoppingBag,
  Plane,
  Utensils,
  X,
  QrCode,
  CheckCircle2 } from
'lucide-react';
import { NeuCard } from '../../components/design-system/Primitives';
const CATEGORIES = [
{
  id: 'all',
  label: 'All',
  icon: null
},
{
  id: 'food',
  label: 'Food & Drink',
  icon: <Utensils className="w-3.5 h-3.5 mr-1.5" />
},
{
  id: 'shopping',
  label: 'Shopping',
  icon: <ShoppingBag className="w-3.5 h-3.5 mr-1.5" />
},
{
  id: 'travel',
  label: 'Travel',
  icon: <Plane className="w-3.5 h-3.5 mr-1.5" />
}];

const REWARDS = [
{
  id: 1,
  merchant: 'Starbucks',
  title: '$10 Gift Card',
  points: 1500,
  stock: 45,
  totalStock: 100,
  image: '☕',
  color: 'bg-emerald-500'
},
{
  id: 2,
  merchant: 'Amazon',
  title: '$25 Voucher',
  points: 3500,
  stock: 12,
  totalStock: 50,
  image: '📦',
  color: 'bg-slate-800'
},
{
  id: 3,
  merchant: 'Uber',
  title: '$15 Ride Credit',
  points: 2000,
  stock: 8,
  totalStock: 20,
  image: '🚗',
  color: 'bg-black'
},
{
  id: 4,
  merchant: 'Spotify',
  title: '1 Month Premium',
  points: 1200,
  stock: 80,
  totalStock: 100,
  image: '🎵',
  color: 'bg-green-500'
},
{
  id: 5,
  merchant: 'Nike',
  title: '20% Off Storewide',
  points: 5000,
  stock: 5,
  totalStock: 10,
  image: '👟',
  color: 'bg-orange-500'
},
{
  id: 6,
  merchant: 'AMC Theatres',
  title: '2 Movie Tickets',
  points: 2500,
  stock: 30,
  totalStock: 50,
  image: '🍿',
  color: 'bg-red-600'
}];

export function RewardRedemption() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedReward, setSelectedReward] = useState<
    (typeof REWARDS)[0] | null>(
    null);
  const [isRedeeming, setIsRedeeming] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const handleRedeem = () => {
    setIsRedeeming(true);
    setTimeout(() => {
      setIsRedeeming(false);
      setShowSuccess(true);
    }, 1500);
  };
  const closeSheet = () => {
    setSelectedReward(null);
    setShowSuccess(false);
  };
  return (
    <div className="pb-24 bg-surface-50 min-h-full">
      {/* Header */}
      <div className="bg-white px-6 pt-14 pb-4 sticky top-0 z-20 shadow-sm">
        <h1 className="text-2xl font-display font-bold text-slate-900 mb-4">
          Rewards Catalog
        </h1>

        {/* Search */}
        <div className="bg-slate-100 rounded-xl px-4 py-2.5 flex items-center mb-4">
          <Search className="w-5 h-5 text-slate-400 mr-3" />
          <input
            type="text"
            placeholder="Search brands, vouchers..."
            className="bg-transparent border-none outline-none text-sm w-full text-slate-700" />
          
        </div>

        {/* Categories */}
        <div className="flex space-x-2 overflow-x-auto no-scrollbar pb-1">
          {CATEGORIES.map((cat) =>
          <button
            key={cat.id}
            onClick={() => setActiveCategory(cat.id)}
            className={`flex items-center px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all ${activeCategory === cat.id ? 'bg-teal-500 text-white shadow-md shadow-teal-500/20' : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'}`}>
            
              {cat.icon}
              {cat.label}
            </button>
          )}
        </div>
      </div>

      <div className="px-6 pt-6">
        {/* Featured Banner */}
        <motion.div
          whileHover={{
            scale: 1.02
          }}
          className="w-full h-32 rounded-2xl bg-slate-900 p-5 relative overflow-hidden shadow-lg mb-8 flex items-center">
          
          <div className="absolute right-0 top-0 w-40 h-40 bg-teal-500/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/4"></div>
          <div className="relative z-10 w-2/3">
            <span className="inline-block px-2 py-0.5 bg-teal-500/20 text-teal-400 rounded text-[10px] font-bold uppercase tracking-wider mb-2">
              Featured
            </span>
            <h3 className="text-white font-display font-bold text-lg leading-tight mb-1">
              Apple Gift Cards
            </h3>
            <p className="text-slate-400 text-xs">Starting from 5,000 pts</p>
          </div>
          <div className="absolute right-4 bottom-2 text-6xl opacity-80">
            🍎
          </div>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-2 gap-4">
          {REWARDS.map((reward, idx) =>
          <motion.div
            key={reward.id}
            initial={{
              opacity: 0,
              y: 20
            }}
            animate={{
              opacity: 1,
              y: 0
            }}
            transition={{
              delay: idx * 0.05
            }}
            onClick={() => setSelectedReward(reward)}
            className="bg-white rounded-2xl p-4 shadow-sm border border-slate-100 flex flex-col cursor-pointer hover:shadow-md transition-shadow">
            
              <div
              className={`w-12 h-12 rounded-xl ${reward.color} flex items-center justify-center text-2xl mb-3 shadow-inner`}>
              
                {reward.image}
              </div>
              <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-0.5">
                {reward.merchant}
              </h4>
              <h3 className="text-sm font-bold text-slate-900 mb-2 leading-tight flex-1">
                {reward.title}
              </h3>

              <div className="mt-auto">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-mono text-sm font-bold text-teal-600">
                    {reward.points.toLocaleString()}
                  </span>
                  <span className="text-[10px] font-medium text-slate-400">
                    pts
                  </span>
                </div>

                {/* Stock Indicator */}
                <div className="space-y-1">
                  <div className="flex justify-between text-[9px] font-medium text-slate-500">
                    <span>{reward.stock} left</span>
                  </div>
                  <div className="w-full bg-slate-100 rounded-full h-1 overflow-hidden">
                    <div
                    className={`h-full rounded-full ${reward.stock < 10 ? 'bg-red-500' : 'bg-teal-500'}`}
                    style={{
                      width: `${reward.stock / reward.totalStock * 100}%`
                    }} />
                  
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </div>

      {/* Bottom Sheet Modal */}
      <AnimatePresence>
        {selectedReward &&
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
            onClick={closeSheet}
            className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-40" />
          
            <motion.div
            initial={{
              y: '100%'
            }}
            animate={{
              y: 0
            }}
            exit={{
              y: '100%'
            }}
            transition={{
              type: 'spring',
              damping: 25,
              stiffness: 200
            }}
            className="fixed bottom-0 left-0 w-full bg-white rounded-t-[32px] z-50 shadow-2xl flex flex-col max-h-[90vh]">
            
              <div className="w-12 h-1.5 bg-slate-200 rounded-full mx-auto mt-3 mb-2"></div>

              {!showSuccess ?
            <div className="p-6 overflow-y-auto no-scrollbar">
                  <div className="flex justify-between items-start mb-6">
                    <div
                  className={`w-16 h-16 rounded-2xl ${selectedReward.color} flex items-center justify-center text-3xl shadow-lg`}>
                  
                      {selectedReward.image}
                    </div>
                    <button
                  onClick={closeSheet}
                  className="p-2 bg-slate-100 rounded-full text-slate-500">
                  
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  <h2 className="text-2xl font-display font-bold text-slate-900 mb-1">
                    {selectedReward.title}
                  </h2>
                  <p className="text-slate-500 font-medium mb-6">
                    {selectedReward.merchant}
                  </p>

                  <NeuCard className="p-4 mb-6 bg-slate-50 border-none shadow-none">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm text-slate-600">Cost</span>
                      <span className="font-mono text-lg font-bold text-slate-900">
                        {selectedReward.points.toLocaleString()} pts
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-slate-600">
                        Your Balance
                      </span>
                      <span className="font-mono text-sm font-medium text-slate-500">
                        12,450 pts
                      </span>
                    </div>
                    <div className="w-full h-px bg-slate-200 my-3"></div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-bold text-slate-900">
                        Remaining
                      </span>
                      <span className="font-mono text-sm font-bold text-teal-600">
                        {(12450 - selectedReward.points).toLocaleString()} pts
                      </span>
                    </div>
                  </NeuCard>

                  <div className="space-y-4 mb-8">
                    <h4 className="text-sm font-bold text-slate-900">
                      Terms & Conditions
                    </h4>
                    <ul className="text-xs text-slate-500 space-y-2 list-disc pl-4">
                      <li>Valid for 6 months from date of redemption.</li>
                      <li>Cannot be exchanged for cash.</li>
                      <li>Valid at all participating outlets nationwide.</li>
                    </ul>
                  </div>

                  <button
                onClick={handleRedeem}
                disabled={isRedeeming}
                className="w-full py-4 rounded-xl bg-teal-500 text-white font-bold text-lg shadow-lg shadow-teal-500/30 flex justify-center items-center transition-all active:scale-95 disabled:opacity-70">
                
                    {isRedeeming ?
                <motion.div
                  animate={{
                    rotate: 360
                  }}
                  transition={{
                    repeat: Infinity,
                    duration: 1,
                    ease: 'linear'
                  }}
                  className="w-6 h-6 border-2 border-white border-t-transparent rounded-full" /> :


                `Redeem for ${selectedReward.points.toLocaleString()} pts`
                }
                  </button>
                </div> :

            <div className="p-8 flex flex-col items-center text-center">
                  <motion.div
                initial={{
                  scale: 0
                }}
                animate={{
                  scale: 1
                }}
                transition={{
                  type: 'spring',
                  bounce: 0.5
                }}
                className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center mb-6 text-emerald-500">
                
                    <CheckCircle2 className="w-10 h-10" />
                  </motion.div>
                  <h2 className="text-2xl font-display font-bold text-slate-900 mb-2">
                    Redemption Successful!
                  </h2>
                  <p className="text-slate-500 text-sm mb-8">
                    Your {selectedReward.title} is ready to use.
                  </p>

                  <div className="w-full bg-white border-2 border-dashed border-slate-200 rounded-2xl p-6 mb-8 relative overflow-hidden">
                    <div className="absolute top-1/2 -left-3 w-6 h-6 bg-slate-50 rounded-full -translate-y-1/2"></div>
                    <div className="absolute top-1/2 -right-3 w-6 h-6 bg-slate-50 rounded-full -translate-y-1/2"></div>

                    <div className="flex flex-col items-center">
                      <QrCode className="w-32 h-32 text-slate-800 mb-4" />
                      <p className="font-mono text-lg font-bold tracking-widest text-slate-900">
                        VCH-8X92-K4M1
                      </p>
                    </div>
                  </div>

                  <button
                onClick={closeSheet}
                className="w-full py-4 rounded-xl bg-slate-900 text-white font-bold text-lg shadow-lg">
                
                    Done
                  </button>
                </div>
            }
            </motion.div>
          </>
        }
      </AnimatePresence>
    </div>);

}