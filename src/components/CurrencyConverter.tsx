import React, { useState, useEffect } from 'react';
import { cn } from '../lib/utils';
import { ArrowLeftRight, RefreshCcw, TrendingUp, Info } from 'lucide-react';
import { format } from 'date-fns';

interface ExchangeRates {
  [key: string]: number;
}

export default function CurrencyConverter() {
  const [rates, setRates] = useState<ExchangeRates | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);

  const [fromCurrency, setFromCurrency] = useState('USD');
  const [toCurrency, setToCurrency] = useState('EUR');
  const [amount, setAmount] = useState<string>('1');
  const [result, setResult] = useState<string>('');

  const fetchRates = async () => {
    setLoading(true);
    try {
      const response = await fetch('https://open.er-api.com/v6/latest/USD');
      if (!response.ok) throw new Error('Failed to fetch rates');
      const data = await response.json();
      setRates(data.rates);
      setLastUpdated(new Date());
      setError(null);
    } catch (err) {
      setError('Could not update rates. Please check your connection.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRates();
  }, []);

  useEffect(() => {
    if (rates && amount) {
      const numAmount = parseFloat(amount);
      if (isNaN(numAmount)) {
        setResult('');
        return;
      }
      
      // Convert fromCurrency to USD then to toCurrency
      const inUSD = numAmount / rates[fromCurrency];
      const converted = inUSD * rates[toCurrency];
      setResult(converted.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 4 }));
    }
  }, [rates, fromCurrency, toCurrency, amount]);

  const handleSwap = () => {
    const temp = fromCurrency;
    setFromCurrency(toCurrency);
    setToCurrency(temp);
  };

  const currencies = rates ? Object.keys(rates).sort() : [];

  return (
    <div className="w-full max-w-md bg-zinc-900/50 rounded-3xl p-8 border border-white/5 shadow-2xl backdrop-blur-sm">
      <div className="flex items-center justify-between mb-10">
        <div>
          <h2 className="text-xl font-medium text-white tracking-tight">Market Rates</h2>
          {lastUpdated && (
            <p className="text-[10px] text-zinc-500 mt-1 uppercase tracking-widest font-bold">
              Updated {format(lastUpdated, 'HH:mm:ss')} UTC
            </p>
          )}
        </div>
        <button 
          onClick={fetchRates}
          disabled={loading}
          className="p-3 rounded-xl bg-white/5 hover:bg-white/10 text-brand-amber transition-colors disabled:opacity-50 border border-white/5"
        >
          <RefreshCcw className={cn("w-4 h-4", loading && "animate-spin")} />
        </button>
      </div>

      {error ? (
        <div className="p-4 bg-red-500/10 text-red-400 rounded-2xl text-xs mb-8 flex items-start gap-4 border border-red-500/20">
          <Info className="w-4 h-4 shrink-0 mt-0.5" />
          {error}
        </div>
      ) : null}

      <div className="space-y-8">
        {/* From Section */}
        <div className="space-y-3">
          <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-[0.2em] ml-1">Base Currency</label>
          <div className="relative group">
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="w-full p-8 bg-black/40 border border-white/5 rounded-2xl text-3xl font-mono text-white focus:outline-none focus:ring-1 focus:ring-amber-500/50 transition-all placeholder:text-zinc-800"
              placeholder="0.00"
            />
            <div className="absolute right-4 top-1/2 -translate-y-1/2 flex items-center space-x-2">
              <select
                value={fromCurrency}
                onChange={(e) => setFromCurrency(e.target.value)}
                className="bg-zinc-800 border border-white/10 rounded-xl px-4 py-2 text-sm font-bold text-white focus:outline-none appearance-none cursor-pointer hover:bg-zinc-700 transition-colors pr-8 relative"
                style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg fill=\'%23d1d5db\' viewBox=\'0 0 20 20\' xmlns=\'http://www.0.0.org/2000/svg\'%3E%3Cpath d=\'M7 7l3-3 3 3m0 6l-3 3-3-3\' stroke-width=\'1.5\' stroke=\'currentColor\' fill=\'none\'/%3E%3C/svg%3E")', backgroundRepeat: 'no-repeat', backgroundPosition: 'right 0.5rem center', backgroundSize: '1.5em 1.5em' }}
              >
                {currencies.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
          </div>
        </div>

        {/* Swap Button */}
        <div className="flex justify-center -my-4 relative z-10">
          <button 
            onClick={handleSwap}
            className="w-12 h-12 bg-brand-dark text-brand-amber border border-white/10 rounded-full shadow-2xl flex items-center justify-center hover:scale-110 active:scale-95 transition-transform hover:border-brand-amber/50"
          >
            <ArrowLeftRight className="w-5 h-5" />
          </button>
        </div>

        {/* To Section */}
        <div className="space-y-3">
          <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-[0.2em] ml-1">Target Currency</label>
          <div className="relative group">
            <div className="w-full p-8 bg-black/40 border border-white/5 rounded-2xl text-3xl font-mono text-amber-500 min-h-[102px] flex items-center">
              {result || '0.00'}
            </div>
            <div className="absolute right-4 top-1/2 -translate-y-1/2 flex items-center space-x-2">
              <select
                value={toCurrency}
                onChange={(e) => setToCurrency(e.target.value)}
                className="bg-zinc-800 border border-white/10 rounded-xl px-4 py-2 text-sm font-bold text-white focus:outline-none appearance-none cursor-pointer hover:bg-zinc-700 transition-colors pr-8 relative"
                style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg fill=\'%23d1d5db\' viewBox=\'0 0 20 20\' xmlns=\'http://www.0.0.org/2000/svg\'%3E%3Cpath d=\'M7 7l3-3 3 3m0 6l-3 3-3-3\' stroke-width=\'1.5\' stroke=\'currentColor\' fill=\'none\'/%3E%3C/svg%3E")', backgroundRepeat: 'no-repeat', backgroundPosition: 'right 0.5rem center', backgroundSize: '1.5em 1.5em' }}
              >
                {currencies.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
          </div>
        </div>

        {/* Info Card */}
        {rates && (
          <div className="p-6 bg-amber-500/5 rounded-2xl border border-amber-500/10 flex items-center gap-6">
            <div className="w-12 h-12 rounded-xl bg-amber-500/20 flex items-center justify-center text-brand-amber shrink-0 border border-amber-500/20">
              <TrendingUp className="w-6 h-6" />
            </div>
            <div>
              <p className="text-lg text-white font-serif italic">
                1 {fromCurrency} = {(rates[toCurrency] / rates[fromCurrency]).toFixed(4)} {toCurrency}
              </p>
              <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest mt-1">Interbank Rate</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
