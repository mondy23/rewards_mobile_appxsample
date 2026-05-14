import React, { Component } from 'react';
import { motion } from 'framer-motion';
import {
  Settings,
  Zap,
  Target,
  Gift,
  Plus,
  ArrowRight,
  Save,
  Play,
  Copy,
  Trash2,
  CheckCircle2 } from
'lucide-react';
import { NeuCard } from '../../components/design-system/Primitives';
export function RewardsRulesEngine() {
  return (
    <div className="h-full flex flex-col max-w-[1600px] mx-auto">
      {/* Header */}
      <div className="flex justify-between items-end mb-6 flex-shrink-0">
        <div>
          <h1 className="text-2xl font-display font-bold text-slate-900">
            Rewards Rules Engine
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Configure automated triggers, conditions, and point allocations.
          </p>
        </div>
        <div className="flex items-center space-x-3">
          <button className="bg-white border border-slate-200 text-slate-700 px-4 py-2 rounded-lg text-sm font-medium hover:bg-slate-50 transition-colors shadow-sm flex items-center">
            <Play className="w-4 h-4 mr-2 text-emerald-500" />
            Test Rule
          </button>
          <button className="bg-teal-500 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-teal-600 transition-colors shadow-md shadow-teal-500/20 flex items-center">
            <Save className="w-4 h-4 mr-2" />
            Save & Publish
          </button>
        </div>
      </div>

      {/* Main Workspace */}
      <div className="flex-1 flex gap-6 min-h-0">
        {/* Left Palette */}
        <NeuCard className="w-64 p-4 flex flex-col flex-shrink-0 overflow-y-auto">
          <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-4">
            Components
          </h3>

          <div className="space-y-6">
            <div>
              <h4 className="text-sm font-medium text-slate-900 mb-2 flex items-center">
                <Zap className="w-4 h-4 mr-2 text-amber-500" /> Triggers
              </h4>
              <div className="space-y-2">
                <div className="p-3 bg-white border border-slate-200 rounded-lg text-sm text-slate-700 cursor-grab hover:border-amber-400 hover:shadow-sm transition-all flex items-center">
                  <div className="w-2 h-2 rounded-full bg-amber-400 mr-2"></div>{' '}
                  Transaction Completed
                </div>
                <div className="p-3 bg-white border border-slate-200 rounded-lg text-sm text-slate-700 cursor-grab hover:border-amber-400 hover:shadow-sm transition-all flex items-center">
                  <div className="w-2 h-2 rounded-full bg-amber-400 mr-2"></div>{' '}
                  Account Created
                </div>
                <div className="p-3 bg-white border border-slate-200 rounded-lg text-sm text-slate-700 cursor-grab hover:border-amber-400 hover:shadow-sm transition-all flex items-center">
                  <div className="w-2 h-2 rounded-full bg-amber-400 mr-2"></div>{' '}
                  Profile Updated
                </div>
              </div>
            </div>

            <div>
              <h4 className="text-sm font-medium text-slate-900 mb-2 flex items-center">
                <Target className="w-4 h-4 mr-2 text-blue-500" /> Conditions
              </h4>
              <div className="space-y-2">
                <div className="p-3 bg-white border border-slate-200 rounded-lg text-sm text-slate-700 cursor-grab hover:border-blue-400 hover:shadow-sm transition-all flex items-center">
                  <div className="w-2 h-2 rounded-full bg-blue-400 mr-2"></div>{' '}
                  Amount {'>'} X
                </div>
                <div className="p-3 bg-white border border-slate-200 rounded-lg text-sm text-slate-700 cursor-grab hover:border-blue-400 hover:shadow-sm transition-all flex items-center">
                  <div className="w-2 h-2 rounded-full bg-blue-400 mr-2"></div>{' '}
                  Merchant Category
                </div>
                <div className="p-3 bg-white border border-slate-200 rounded-lg text-sm text-slate-700 cursor-grab hover:border-blue-400 hover:shadow-sm transition-all flex items-center">
                  <div className="w-2 h-2 rounded-full bg-blue-400 mr-2"></div>{' '}
                  User Tier Is
                </div>
              </div>
            </div>

            <div>
              <h4 className="text-sm font-medium text-slate-900 mb-2 flex items-center">
                <Gift className="w-4 h-4 mr-2 text-emerald-500" /> Actions
              </h4>
              <div className="space-y-2">
                <div className="p-3 bg-white border border-slate-200 rounded-lg text-sm text-slate-700 cursor-grab hover:border-emerald-400 hover:shadow-sm transition-all flex items-center">
                  <div className="w-2 h-2 rounded-full bg-emerald-400 mr-2"></div>{' '}
                  Issue Points
                </div>
                <div className="p-3 bg-white border border-slate-200 rounded-lg text-sm text-slate-700 cursor-grab hover:border-emerald-400 hover:shadow-sm transition-all flex items-center">
                  <div className="w-2 h-2 rounded-full bg-emerald-400 mr-2"></div>{' '}
                  Issue Multiplier
                </div>
              </div>
            </div>
          </div>
        </NeuCard>

        {/* Center Canvas */}
        <div className="flex-1 bg-slate-100/50 rounded-2xl border-2 border-dashed border-slate-200 relative overflow-hidden flex flex-col items-center pt-12 pb-12 overflow-y-auto">
          {/* Rule Flow */}
          <div className="w-[400px] flex flex-col items-center relative z-10">
            {/* Trigger Node */}
            <div className="w-full bg-white rounded-xl shadow-md border-l-4 border-amber-500 p-4 relative group">
              <div className="flex justify-between items-start mb-2">
                <div className="flex items-center">
                  <div className="p-1.5 bg-amber-50 rounded-lg mr-3">
                    <Zap className="w-4 h-4 text-amber-600" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-amber-600 uppercase tracking-wider">
                      Trigger
                    </p>
                    <h4 className="text-sm font-bold text-slate-900">
                      Transaction Completed
                    </h4>
                  </div>
                </div>
                <div className="flex space-x-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button className="p-1 text-slate-400 hover:text-slate-600">
                    <Copy className="w-3.5 h-3.5" />
                  </button>
                  <button className="p-1 text-slate-400 hover:text-red-600">
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
              <p className="text-xs text-slate-500 mt-2">
                Fires when any payment transaction is successfully settled.
              </p>
            </div>

            {/* Connector */}
            <div className="w-0.5 h-8 bg-slate-300"></div>

            {/* Condition Node */}
            <div className="w-full bg-white rounded-xl shadow-md border-l-4 border-blue-500 p-4 relative group ring-2 ring-blue-500 ring-offset-2 ring-offset-slate-50">
              <div className="flex justify-between items-start mb-2">
                <div className="flex items-center">
                  <div className="p-1.5 bg-blue-50 rounded-lg mr-3">
                    <Target className="w-4 h-4 text-blue-600" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-blue-600 uppercase tracking-wider">
                      Condition
                    </p>
                    <h4 className="text-sm font-bold text-slate-900">
                      Merchant Category
                    </h4>
                  </div>
                </div>
                <div className="flex space-x-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button className="p-1 text-slate-400 hover:text-slate-600">
                    <Copy className="w-3.5 h-3.5" />
                  </button>
                  <button className="p-1 text-slate-400 hover:text-red-600">
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
              <div className="mt-3 bg-slate-50 p-2 rounded border border-slate-100 text-sm font-mono text-slate-700">
                Category <span className="text-blue-600 font-bold">IN</span>{' '}
                ['Dining', 'Coffee']
              </div>
            </div>

            {/* Connector */}
            <div className="w-0.5 h-8 bg-slate-300"></div>

            {/* Condition Node 2 */}
            <div className="w-full bg-white rounded-xl shadow-md border-l-4 border-blue-500 p-4 relative group">
              <div className="flex justify-between items-start mb-2">
                <div className="flex items-center">
                  <div className="p-1.5 bg-blue-50 rounded-lg mr-3">
                    <Target className="w-4 h-4 text-blue-600" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-blue-600 uppercase tracking-wider">
                      Condition
                    </p>
                    <h4 className="text-sm font-bold text-slate-900">
                      Day of Week
                    </h4>
                  </div>
                </div>
              </div>
              <div className="mt-3 bg-slate-50 p-2 rounded border border-slate-100 text-sm font-mono text-slate-700">
                Day <span className="text-blue-600 font-bold">IN</span>{' '}
                ['Saturday', 'Sunday']
              </div>
            </div>

            {/* Connector */}
            <div className="w-0.5 h-8 bg-slate-300"></div>

            {/* Action Node */}
            <div className="w-full bg-white rounded-xl shadow-md border-l-4 border-emerald-500 p-4 relative group">
              <div className="flex justify-between items-start mb-2">
                <div className="flex items-center">
                  <div className="p-1.5 bg-emerald-50 rounded-lg mr-3">
                    <Gift className="w-4 h-4 text-emerald-600" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-emerald-600 uppercase tracking-wider">
                      Action
                    </p>
                    <h4 className="text-sm font-bold text-slate-900">
                      Issue Multiplier
                    </h4>
                  </div>
                </div>
              </div>
              <div className="mt-3 bg-emerald-50 p-2 rounded border border-emerald-100 text-sm font-mono text-emerald-700 font-bold flex items-center">
                <CheckCircle2 className="w-4 h-4 mr-2" /> Apply 2.0x Points
                Multiplier
              </div>
            </div>

            {/* Add Node Button */}
            <button className="mt-6 w-12 h-12 bg-white rounded-full shadow-md border border-slate-200 flex items-center justify-center text-slate-400 hover:text-teal-500 hover:border-teal-500 transition-colors">
              <Plus className="w-6 h-6" />
            </button>
          </div>

          {/* Background Grid Pattern */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              backgroundImage: 'radial-gradient(#cbd5e1 1px, transparent 1px)',
              backgroundSize: '24px 24px'
            }}>
          </div>
        </div>

        {/* Right Properties Panel */}
        <NeuCard className="w-80 p-0 flex flex-col flex-shrink-0 overflow-hidden">
          <div className="p-4 border-b border-slate-100 bg-slate-50">
            <h3 className="text-sm font-bold text-slate-900">
              Node Properties
            </h3>
            <p className="text-xs text-slate-500">
              Configure selected condition
            </p>
          </div>

          <div className="p-5 flex-1 overflow-y-auto space-y-5">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                Field
              </label>
              <select className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-700 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500">
                <option>Merchant Category</option>
                <option>Transaction Amount</option>
                <option>Merchant ID</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                Operator
              </label>
              <select className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-700 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500">
                <option>Is In List (IN)</option>
                <option>Equals (=)</option>
                <option>Not Equals (!=)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                Values
              </label>
              <div className="space-y-2">
                <div className="flex items-center bg-slate-50 border border-slate-200 rounded-lg px-3 py-2">
                  <span className="text-sm text-slate-700 flex-1">Dining</span>
                  <button className="text-slate-400 hover:text-red-500">
                    <X className="w-4 h-4" />
                  </button>
                </div>
                <div className="flex items-center bg-slate-50 border border-slate-200 rounded-lg px-3 py-2">
                  <span className="text-sm text-slate-700 flex-1">Coffee</span>
                  <button className="text-slate-400 hover:text-red-500">
                    <X className="w-4 h-4" />
                  </button>
                </div>
                <div className="flex items-center mt-2">
                  <input
                    type="text"
                    placeholder="Add value..."
                    className="flex-1 bg-white border border-slate-200 rounded-l-lg px-3 py-2 text-sm outline-none focus:border-blue-500" />
                  
                  <button className="bg-slate-100 border border-l-0 border-slate-200 rounded-r-lg px-3 py-2 text-slate-600 hover:bg-slate-200">
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100">
              <label className="flex items-center space-x-2 cursor-pointer">
                <input
                  type="checkbox"
                  className="rounded text-blue-500 focus:ring-blue-500 w-4 h-4" />
                
                <span className="text-sm font-medium text-slate-700">
                  Stop processing other rules if matched
                </span>
              </label>
            </div>
          </div>
        </NeuCard>
      </div>
    </div>);

}