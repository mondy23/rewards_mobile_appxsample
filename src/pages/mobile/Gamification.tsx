import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Ticket, Sparkles, Gift, X, Trophy } from 'lucide-react';
import { NeuCard, GlassCard } from '../../components/design-system/Primitives';
const WHEEL_SEGMENTS = [
{
  label: '50 pts',
  color: '#14B8B0',
  probability: 30
},
{
  label: '100 pts',
  color: '#2563EB',
  probability: 25
},
{
  label: '250 pts',
  color: '#0B1437',
  probability: 15
},
{
  label: 'Voucher',
  color: '#F59E0B',
  probability: 10
},
{
  label: '500 pts',
  color: '#2DD4BF',
  probability: 10
},
{
  label: 'Try Again',
  color: '#94A3B8',
  probability: 5
},
{
  label: '1000 pts',
  color: '#0D9488',
  probability: 4
},
{
  label: 'JACKPOT',
  color: '#EF4444',
  probability: 1
}];

const SCRATCH_CARDS = [
{
  id: 1,
  prize: '200 pts',
  revealed: false,
  color: 'from-teal-400 to-blue-500'
},
{
  id: 2,
  prize: '50 pts',
  revealed: true,
  color: 'from-amber-400 to-orange-500'
},
{
  id: 3,
  prize: '500 pts',
  revealed: false,
  color: 'from-purple-400 to-pink-500'
}];

export function Gamification() {
  const [activeTab, setActiveTab] = useState<'wheel' | 'scratch'>('wheel');
  const [tickets, setTickets] = useState(3);
  const [spinning, setSpinning] = useState(false);
  const [rotation, setRotation] = useState(0);
  const [reward, setReward] = useState<string | null>(null);
  const handleSpin = () => {
    if (spinning || tickets === 0) return;
    setSpinning(true);
    setTickets((t) => t - 1);
    const spins = 5 + Math.random() * 3;
    const finalAngle = Math.random() * 360;
    const newRotation = rotation + spins * 360 + finalAngle;
    setRotation(newRotation);
    setTimeout(() => {
      setSpinning(false);
      const winningIdx = Math.floor(Math.random() * WHEEL_SEGMENTS.length);
      setReward(WHEEL_SEGMENTS[winningIdx].label);
    }, 4000);
  };
  const segmentAngle = 360 / WHEEL_SEGMENTS.length;
  return (
    <div className="pb-24 bg-gradient-to-br from-navy-900 via-slate-900 to-navy-800 min-h-full text-white">
      {/* Animated background blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{
            rotate: 360,
            scale: [1, 1.2, 1]
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: 'linear'
          }}
          className="absolute -top-20 -right-20 w-72 h-72 rounded-full bg-teal-500/20 blur-3xl" />
        
        <motion.div
          animate={{
            rotate: -360,
            scale: [1, 1.3, 1]
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: 'linear'
          }}
          className="absolute top-1/2 -left-20 w-72 h-72 rounded-full bg-blue-600/20 blur-3xl" />
        
      </div>

      <div className="relative z-10 px-6 pt-14">
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-2xl font-display font-bold">Games & Rewards</h1>
            <p className="text-sm text-slate-400 mt-1">
              Try your luck to win big!
            </p>
          </div>
          <div className="flex items-center bg-white/10 backdrop-blur-md border border-white/20 rounded-full px-3 py-1.5">
            <Ticket className="w-4 h-4 text-amber-400 mr-1.5" />
            <span className="text-sm font-bold font-mono">{tickets}</span>
          </div>
        </div>

        {/* Tab Switcher */}
        <div className="flex bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-1 mb-8">
          <button
            onClick={() => setActiveTab('wheel')}
            className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all ${activeTab === 'wheel' ? 'bg-teal-500 text-white shadow-lg' : 'text-slate-400'}`}>
            
            Spin the Wheel
          </button>
          <button
            onClick={() => setActiveTab('scratch')}
            className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all ${activeTab === 'scratch' ? 'bg-teal-500 text-white shadow-lg' : 'text-slate-400'}`}>
            
            Scratch to Win
          </button>
        </div>

        {activeTab === 'wheel' &&
        <>
            {/* Wheel */}
            <div className="relative flex flex-col items-center mb-8">
              {/* Pointer */}
              <div className="absolute -top-2 left-1/2 -translate-x-1/2 z-20">
                <div className="w-0 h-0 border-l-[12px] border-l-transparent border-r-[12px] border-r-transparent border-t-[20px] border-t-white drop-shadow-lg"></div>
              </div>

              <motion.div
              animate={{
                rotate: rotation
              }}
              transition={{
                duration: 4,
                ease: [0.17, 0.67, 0.21, 1]
              }}
              className="relative w-72 h-72 rounded-full shadow-2xl"
              style={{
                boxShadow:
                '0 0 60px rgba(20, 184, 176, 0.3), inset 0 0 30px rgba(0,0,0,0.3)'
              }}>
              
                <svg viewBox="0 0 200 200" className="w-full h-full">
                  {WHEEL_SEGMENTS.map((seg, i) => {
                  const startAngle = (i * segmentAngle - 90) * (Math.PI / 180);
                  const endAngle =
                  ((i + 1) * segmentAngle - 90) * (Math.PI / 180);
                  const x1 = 100 + 100 * Math.cos(startAngle);
                  const y1 = 100 + 100 * Math.sin(startAngle);
                  const x2 = 100 + 100 * Math.cos(endAngle);
                  const y2 = 100 + 100 * Math.sin(endAngle);
                  const midAngle =
                  ((i + 0.5) * segmentAngle - 90) * (Math.PI / 180);
                  const tx = 100 + 65 * Math.cos(midAngle);
                  const ty = 100 + 65 * Math.sin(midAngle);
                  return (
                    <g key={i}>
                        <path
                        d={`M 100 100 L ${x1} ${y1} A 100 100 0 0 1 ${x2} ${y2} Z`}
                        fill={seg.color}
                        stroke="white"
                        strokeWidth="1" />
                      
                        <text
                        x={tx}
                        y={ty}
                        fill="white"
                        fontSize="8"
                        fontWeight="bold"
                        textAnchor="middle"
                        dominantBaseline="middle"
                        transform={`rotate(${(i + 0.5) * segmentAngle}, ${tx}, ${ty})`}>
                        
                          {seg.label}
                        </text>
                      </g>);

                })}
                </svg>
              </motion.div>

              {/* Center spin button */}
              <button
              onClick={handleSpin}
              disabled={spinning || tickets === 0}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 rounded-full bg-white shadow-2xl flex flex-col items-center justify-center font-bold text-navy-900 z-10 disabled:opacity-60 active:scale-95 transition-transform">
              
                {spinning ?
              <motion.div
                animate={{
                  rotate: 360
                }}
                transition={{
                  duration: 1,
                  repeat: Infinity,
                  ease: 'linear'
                }}>
                
                    <Sparkles className="w-6 h-6 text-teal-500" />
                  </motion.div> :

              <>
                    <span className="text-sm">SPIN</span>
                    <span className="text-[9px] text-slate-500 font-mono">
                      1 TICKET
                    </span>
                  </>
              }
              </button>
            </div>

            {/* Probabilities */}
            <GlassCard dark className="mb-6">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
                Prize Probability
              </h3>
              <div className="grid grid-cols-2 gap-2">
                {WHEEL_SEGMENTS.slice(0, 6).map((seg) =>
              <div
                key={seg.label}
                className="flex items-center justify-between text-xs">
                
                    <div className="flex items-center">
                      <div
                    className="w-2.5 h-2.5 rounded-full mr-2"
                    style={{
                      backgroundColor: seg.color
                    }}>
                  </div>
                      <span className="text-slate-300">{seg.label}</span>
                    </div>
                    <span className="font-mono text-slate-400">
                      {seg.probability}%
                    </span>
                  </div>
              )}
              </div>
            </GlassCard>
          </>
        }

        {activeTab === 'scratch' &&
        <div className="space-y-4">
            <p className="text-sm text-slate-400 mb-4">
              Scratch the cards to reveal your reward.
            </p>
            {SCRATCH_CARDS.map((card) =>
          <motion.div
            key={card.id}
            whileTap={{
              scale: 0.98
            }}
            className="relative h-32 rounded-2xl overflow-hidden shadow-xl">
            
                <div
              className={`absolute inset-0 bg-gradient-to-br ${card.color} flex items-center justify-center`}>
              
                  <div className="text-center">
                    <Trophy className="w-8 h-8 text-white/90 mx-auto mb-1" />
                    <p className="text-2xl font-display font-bold text-white font-mono">
                      {card.prize}
                    </p>
                  </div>
                </div>
                {!card.revealed &&
            <div className="absolute inset-0 bg-gradient-to-br from-slate-700 to-slate-900 flex items-center justify-center">
                    <p className="text-sm font-bold text-white/70 uppercase tracking-widest">
                      Tap to scratch
                    </p>
                  </div>
            }
                {card.revealed &&
            <div className="absolute top-2 right-2 bg-white/20 backdrop-blur-sm rounded-full px-2 py-0.5 text-[10px] font-bold text-white uppercase">
                    Won
                  </div>
            }
              </motion.div>
          )}
          </div>
        }
      </div>

      {/* Reward Reveal Modal */}
      <AnimatePresence>
        {reward &&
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
            onClick={() => setReward(null)}
            className="fixed inset-0 bg-black/70 backdrop-blur-md z-50" />
          
            <motion.div
            initial={{
              scale: 0,
              rotate: -10
            }}
            animate={{
              scale: 1,
              rotate: 0
            }}
            exit={{
              scale: 0
            }}
            transition={{
              type: 'spring',
              damping: 15
            }}
            className="fixed inset-0 z-50 flex items-center justify-center p-6 pointer-events-none">
            
              <div className="bg-white rounded-3xl p-8 w-full max-w-sm text-center pointer-events-auto relative overflow-hidden">
                {/* Confetti */}
                {[...Array(20)].map((_, i) =>
              <motion.div
                key={i}
                initial={{
                  y: -20,
                  x: 0,
                  opacity: 1
                }}
                animate={{
                  y: 400,
                  x: (Math.random() - 0.5) * 200,
                  opacity: 0,
                  rotate: Math.random() * 360
                }}
                transition={{
                  duration: 2,
                  delay: i * 0.05
                }}
                className="absolute top-0 left-1/2 w-2 h-3"
                style={{
                  backgroundColor: [
                  '#14B8B0',
                  '#F59E0B',
                  '#2563EB',
                  '#EF4444'][
                  i % 4]
                }} />

              )}
                <motion.div
                animate={{
                  rotate: [0, 10, -10, 0],
                  scale: [1, 1.1, 1]
                }}
                transition={{
                  duration: 1.5,
                  repeat: Infinity
                }}
                className="w-20 h-20 mx-auto mb-4 rounded-full bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center shadow-xl">
                
                  <Gift className="w-10 h-10 text-white" />
                </motion.div>
                <h2 className="text-2xl font-display font-bold text-slate-900 mb-2">
                  You Won!
                </h2>
                <p className="text-4xl font-display font-bold text-teal-600 font-mono mb-6">
                  {reward}
                </p>
                <button
                onClick={() => setReward(null)}
                className="w-full py-3 rounded-xl bg-navy-900 text-white font-bold shadow-lg">
                
                  Awesome!
                </button>
              </div>
            </motion.div>
          </>
        }
      </AnimatePresence>
    </div>);

}