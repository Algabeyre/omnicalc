/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Calculator as CalcIcon, Coins, Wallet, Settings2, Github, TrendingUp } from 'lucide-react';
import Calculator from './components/Calculator';
import CurrencyConverter from './components/CurrencyConverter';
import { cn } from './lib/utils';

type Tab = 'calculator' | 'converter';

export default function App() {
  const [activeTab, setActiveTab] = useState<Tab>('calculator');

  return (
    <div className="min-h-screen bg-brand-dark text-[#E0E0E0] flex flex-col font-sans">
      {/* Navigation */}
      <nav className="flex items-center justify-between px-8 py-6 border-b border-white/10">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-amber-500 rounded-full flex items-center justify-center">
            <Wallet className="w-4 h-4 text-brand-dark" />
          </div>
          <span className="text-xl font-medium tracking-tight text-white uppercase">
            Omni<span className="font-serif italic text-amber-500 lowercase">Calc</span>
          </span>
        </div>
        <div className="flex items-center space-x-8 text-[10px] uppercase tracking-[0.2em] text-zinc-500">
          <button
            onClick={() => setActiveTab('calculator')}
            className={cn(
              "transition-colors hover:text-white",
              activeTab === 'calculator' ? "text-white" : ""
            )}
          >
            Calculator
          </button>
          <button
            onClick={() => setActiveTab('converter')}
            className={cn(
              "transition-colors hover:text-white",
              activeTab === 'converter' ? "text-white" : ""
            )}
          >
            Converter
          </button>
          <div className="h-4 w-[1px] bg-white/20"></div>
          <span className="text-amber-500">Live: Market Data</span>
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-1 flex flex-col items-center justify-center px-4 py-12">
        <div className="w-full max-w-4xl grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Header Info */}
          <div className="lg:col-span-4 space-y-6">
            <div className="space-y-4">
              <h1 className="text-5xl font-serif italic text-white leading-tight">
                {activeTab === 'calculator' ? 'Analyze & Compute' : 'Global Capital Flow'}
              </h1>
              <p className="text-zinc-500 text-sm leading-relaxed">
                Professional grade precision tools designed for high-performance financial analysis and conversion.
              </p>
            </div>
            
            <div className="p-6 bg-zinc-900/30 rounded-2xl border border-white/5 space-y-4">
              <div className="flex items-center justify-between text-[10px] uppercase tracking-widest text-zinc-500">
                <span>System Status</span>
                <span className="text-green-500">Optimal</span>
              </div>
              <div className="flex items-center justify-between text-[10px] uppercase tracking-widest text-zinc-500">
                <span>Data Source</span>
                <span className="text-amber-500 font-bold">Quantum Live</span>
              </div>
            </div>
          </div>

          {/* Component Area */}
          <div className="lg:col-span-8 flex justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
                className="w-full"
              >
                {activeTab === 'calculator' ? <Calculator /> : <CurrencyConverter />}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="px-8 py-6 border-t border-white/5 bg-brand-dark flex flex-col sm:flex-row justify-between items-center text-[10px] text-zinc-600 tracking-[0.15em] uppercase gap-4">
        <div>© 2024 Quantum Finance Terminal</div>
        <div className="flex space-x-8">
          <span className="flex items-center gap-2"><Settings2 className="w-3 h-3" /> Refinitiv Real-time</span>
          <span className="flex items-center gap-2"><TrendingUp className="w-3 h-3" /> FCA Regulated</span>
        </div>
      </footer>
    </div>
  );
}
