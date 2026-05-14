import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Plus,
  Edit3,
  Trash2,
  MoreVertical,
  X,
  Search,
  Filter,
  Store } from
'lucide-react';
import { NeuCard, StatusChip } from '../../components/design-system/Primitives';
const REWARDS = [
{
  id: 'R-001',
  name: '$10 Starbucks Gift Card',
  merchant: 'Starbucks',
  category: 'Food & Drink',
  points: 1500,
  stock: 45,
  total: 100,
  status: 'active',
  image: '☕',
  color: 'bg-emerald-500'
},
{
  id: 'R-002',
  name: '$25 Amazon Voucher',
  merchant: 'Amazon',
  category: 'Shopping',
  points: 3500,
  stock: 12,
  total: 50,
  status: 'active',
  image: '📦',
  color: 'bg-slate-800'
},
{
  id: 'R-003',
  name: '$15 Uber Ride Credit',
  merchant: 'Uber',
  category: 'Transport',
  points: 2000,
  stock: 8,
  total: 20,
  status: 'low_stock',
  image: '🚗',
  color: 'bg-black'
},
{
  id: 'R-004',
  name: '1 Month Spotify Premium',
  merchant: 'Spotify',
  category: 'Entertainment',
  points: 1200,
  stock: 80,
  total: 100,
  status: 'active',
  image: '🎵',
  color: 'bg-green-500'
},
{
  id: 'R-005',
  name: '20% Off Nike Storewide',
  merchant: 'Nike',
  category: 'Shopping',
  points: 5000,
  stock: 0,
  total: 10,
  status: 'out_of_stock',
  image: '👟',
  color: 'bg-orange-500'
},
{
  id: 'R-006',
  name: '2 Movie Tickets',
  merchant: 'AMC Theatres',
  category: 'Entertainment',
  points: 2500,
  stock: 30,
  total: 50,
  status: 'active',
  image: '🍿',
  color: 'bg-red-600'
}];

const MERCHANTS = [
{
  name: 'Starbucks',
  logo: '☕',
  color: 'bg-emerald-500',
  rewards: 8,
  status: 'active'
},
{
  name: 'Amazon',
  logo: '📦',
  color: 'bg-slate-800',
  rewards: 12,
  status: 'active'
},
{
  name: 'Uber',
  logo: '🚗',
  color: 'bg-black',
  rewards: 4,
  status: 'active'
},
{
  name: 'Spotify',
  logo: '🎵',
  color: 'bg-green-500',
  rewards: 3,
  status: 'active'
},
{
  name: 'Nike',
  logo: '👟',
  color: 'bg-orange-500',
  rewards: 6,
  status: 'paused'
}];

export function CatalogManagement() {
  const [activeTab, setActiveTab] = useState<'rewards' | 'merchants'>('rewards');
  const [showModal, setShowModal] = useState(false);
  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-2xl font-display font-bold text-slate-900">
            Catalog Management
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Manage rewards, merchants, and inventory.
          </p>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="bg-teal-500 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-teal-600 transition-colors shadow-md shadow-teal-500/20 flex items-center">
          
          <Plus className="w-4 h-4 mr-2" />
          Create Reward
        </button>
      </div>

      {/* Tabs */}
      <div className="flex space-x-1 bg-slate-100 p-1 rounded-xl w-fit">
        <button
          onClick={() => setActiveTab('rewards')}
          className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-all ${activeTab === 'rewards' ? 'bg-white shadow-sm text-slate-900' : 'text-slate-500 hover:text-slate-700'}`}>
          
          Rewards ({REWARDS.length})
        </button>
        <button
          onClick={() => setActiveTab('merchants')}
          className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-all ${activeTab === 'merchants' ? 'bg-white shadow-sm text-slate-900' : 'text-slate-500 hover:text-slate-700'}`}>
          
          Merchants ({MERCHANTS.length})
        </button>
      </div>

      {/* Search Bar */}
      <NeuCard className="p-2 flex items-center">
        <div className="flex-1 flex items-center px-3">
          <Search className="w-5 h-5 text-slate-400 mr-3" />
          <input
            type="text"
            placeholder={`Search ${activeTab}...`}
            className="w-full bg-transparent border-none outline-none text-sm text-slate-700 placeholder-slate-400" />
          
        </div>
        <button className="bg-white border border-slate-200 text-slate-700 px-3 py-1.5 rounded-lg text-sm font-medium hover:bg-slate-50 transition-colors flex items-center">
          <Filter className="w-4 h-4 mr-2" />
          Filters
        </button>
      </NeuCard>

      {activeTab === 'rewards' &&
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {REWARDS.map((r, idx) =>
        <motion.div
          key={r.id}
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
          className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden hover:shadow-md transition-shadow">
          
              <div
            className={`h-32 ${r.color} relative flex items-center justify-center`}>
            
                <span className="text-6xl">{r.image}</span>
                <div className="absolute top-3 right-3">
                  <button className="w-8 h-8 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white">
                    <MoreVertical className="w-4 h-4" />
                  </button>
                </div>
                <div className="absolute top-3 left-3">
                  {r.status === 'active' &&
              <StatusChip status="success" label="Active" />
              }
                  {r.status === 'low_stock' &&
              <StatusChip status="warning" label="Low Stock" />
              }
                  {r.status === 'out_of_stock' &&
              <StatusChip status="danger" label="Out of Stock" />
              }
                </div>
              </div>
              <div className="p-4">
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">
                  {r.merchant} · {r.category}
                </p>
                <h3 className="text-sm font-bold text-slate-900 mb-1 leading-tight">
                  {r.name}
                </h3>
                <p className="text-xs font-mono text-slate-400 mb-3">{r.id}</p>

                <div className="flex justify-between items-baseline mb-2">
                  <span className="text-lg font-display font-bold text-teal-600 font-mono">
                    {r.points.toLocaleString()}
                  </span>
                  <span className="text-xs text-slate-400">pts</span>
                </div>

                <div className="space-y-1 mb-3">
                  <div className="flex justify-between text-[10px] font-medium text-slate-500">
                    <span>Inventory</span>
                    <span className="font-mono">
                      {r.stock} / {r.total}
                    </span>
                  </div>
                  <div className="w-full bg-slate-100 rounded-full h-1.5 overflow-hidden">
                    <div
                  className={`h-full rounded-full ${r.stock === 0 ? 'bg-red-500' : r.stock < 15 ? 'bg-amber-500' : 'bg-teal-500'}`}
                  style={{
                    width: `${r.stock / r.total * 100}%`
                  }} />
                
                  </div>
                </div>

                <div className="flex space-x-2 pt-3 border-t border-slate-100">
                  <button className="flex-1 px-2 py-1.5 rounded-lg text-xs font-medium bg-slate-50 text-slate-600 hover:bg-slate-100 flex items-center justify-center">
                    <Edit3 className="w-3 h-3 mr-1" /> Edit
                  </button>
                  <button className="flex-1 px-2 py-1.5 rounded-lg text-xs font-medium bg-red-50 text-red-600 hover:bg-red-100 flex items-center justify-center">
                    <Trash2 className="w-3 h-3 mr-1" /> Delete
                  </button>
                </div>
              </div>
            </motion.div>
        )}
        </div>
      }

      {activeTab === 'merchants' &&
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {MERCHANTS.map((m, idx) =>
        <motion.div
          key={m.name}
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
          className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5 flex items-center">
          
              <div
            className={`w-14 h-14 rounded-2xl ${m.color} flex items-center justify-center text-3xl shadow-inner`}>
            
                {m.logo}
              </div>
              <div className="ml-4 flex-1">
                <h3 className="text-base font-display font-bold text-slate-900">
                  {m.name}
                </h3>
                <p className="text-xs text-slate-500">
                  {m.rewards} active rewards
                </p>
              </div>
              <StatusChip
            status={m.status === 'active' ? 'success' : 'warning'}
            label={m.status.charAt(0).toUpperCase() + m.status.slice(1)} />
          
            </motion.div>
        )}
        </div>
      }

      {/* Create Reward Modal */}
      <AnimatePresence>
        {showModal &&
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
            onClick={() => setShowModal(false)}
            className="fixed inset-0 bg-slate-900/30 backdrop-blur-sm z-50" />
          
            <motion.div
            initial={{
              opacity: 0,
              scale: 0.95
            }}
            animate={{
              opacity: 1,
              scale: 1
            }}
            exit={{
              opacity: 0,
              scale: 0.95
            }}
            className="fixed inset-0 z-50 flex items-center justify-center p-6 pointer-events-none">
            
              <div className="bg-white rounded-2xl w-full max-w-lg pointer-events-auto shadow-2xl">
                <div className="p-6 border-b border-slate-100 flex justify-between items-center">
                  <h2 className="text-lg font-display font-bold text-slate-900">
                    Create New Reward
                  </h2>
                  <button
                  onClick={() => setShowModal(false)}
                  className="p-2 rounded-lg hover:bg-slate-100 text-slate-400">
                  
                    <X className="w-5 h-5" />
                  </button>
                </div>
                <div className="p-6 space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                      Reward Name
                    </label>
                    <input
                    type="text"
                    placeholder="e.g. $10 Gift Card"
                    className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-teal-500 focus:ring-1 focus:ring-teal-500" />
                  
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                        Merchant
                      </label>
                      <select className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-sm outline-none">
                        <option>Starbucks</option>
                        <option>Amazon</option>
                        <option>Uber</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                        Category
                      </label>
                      <select className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-sm outline-none">
                        <option>Food & Drink</option>
                        <option>Shopping</option>
                        <option>Transport</option>
                      </select>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                        Points Cost
                      </label>
                      <input
                      type="number"
                      placeholder="1500"
                      className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-sm outline-none font-mono" />
                    
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                        Initial Stock
                      </label>
                      <input
                      type="number"
                      placeholder="100"
                      className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-sm outline-none font-mono" />
                    
                    </div>
                  </div>
                  <div>
                    <label className="flex items-center space-x-2 cursor-pointer">
                      <input
                      type="checkbox"
                      defaultChecked
                      className="rounded text-teal-500 focus:ring-teal-500 w-4 h-4" />
                    
                      <span className="text-sm font-medium text-slate-700">
                        Activate immediately upon creation
                      </span>
                    </label>
                  </div>
                </div>
                <div className="p-6 border-t border-slate-100 flex justify-end space-x-3 bg-slate-50/50">
                  <button
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 rounded-lg text-sm font-medium text-slate-600 hover:bg-slate-100">
                  
                    Cancel
                  </button>
                  <button
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 rounded-lg text-sm font-medium bg-teal-500 text-white hover:bg-teal-600 shadow-md shadow-teal-500/20">
                  
                    Create Reward
                  </button>
                </div>
              </div>
            </motion.div>
          </>
        }
      </AnimatePresence>
    </div>);

}