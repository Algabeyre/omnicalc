import React, { useState } from 'react';
import { cn } from '../lib/utils';
import { Delete, Divide, Equal, Minus, X, Plus, RotateCcw } from 'lucide-react';

export default function Calculator() {
  const [display, setDisplay] = useState('0');
  const [equation, setEquation] = useState('');
  const [isNewNumber, setIsNewNumber] = useState(true);

  const calculate = (a: number, b: number, op: string) => {
    switch (op) {
      case '+': return a + b;
      case '-': return a - b;
      case '*': return a * b;
      case '/': return b === 0 ? NaN : a / b;
      default: return b;
    }
  };

  const handleNumber = (n: string) => {
    if (isNewNumber) {
      setDisplay(n);
      setIsNewNumber(false);
    } else {
      setDisplay(display === '0' ? n : display + n);
    }
  };

  const handleOperator = (op: string) => {
    setEquation(display + ' ' + op + ' ');
    setIsNewNumber(true);
  };

  const handleEqual = () => {
    if (!equation) return;
    const parts = equation.split(' ');
    const a = parseFloat(parts[0]);
    const op = parts[1];
    const b = parseFloat(display);
    const result = calculate(a, b, op);
    
    if (isNaN(result)) {
      setDisplay('Error');
    } else {
      setDisplay(Number(result.toFixed(8)).toString());
    }
    setEquation('');
    setIsNewNumber(true);
  };

  const handleClear = () => {
    setDisplay('0');
    setEquation('');
    setIsNewNumber(true);
  };

  const handleBackspace = () => {
    if (display.length > 1) {
      setDisplay(display.slice(0, -1));
    } else {
      setDisplay('0');
      setIsNewNumber(true);
    }
  };

  return (
    <div className="w-full max-w-md bg-zinc-900/50 rounded-3xl p-8 border border-white/5 shadow-2xl backdrop-blur-sm">
      <div className="mb-8 p-8 bg-black/40 rounded-2xl border border-white/5 text-right min-h-[160px] flex flex-col justify-end">
        <div className="text-zinc-500 text-xs font-mono tracking-widest mb-2 h-4 overflow-hidden text-ellipsis whitespace-nowrap uppercase">
          {equation}
        </div>
        <div className="text-5xl font-mono font-light tracking-tighter text-white break-all overflow-hidden line-clamp-2">
          {display}
        </div>
      </div>

      <div className="grid grid-cols-4 gap-4">
        {/* Row 1 */}
        <button onClick={handleClear} className="col-span-2 calc-btn-op">
          <RotateCcw className="w-5 h-5 mr-2" /> CLEAR
        </button>
        <button onClick={handleBackspace} className="calc-btn-op">
          <Delete className="w-6 h-6" />
        </button>
        <button onClick={() => handleOperator('/')} className="calc-btn-op text-2xl font-light">
          <Divide className="w-6 h-6" />
        </button>

        {/* Row 2 */}
        <button onClick={() => handleNumber('7')} className="calc-btn-num">7</button>
        <button onClick={() => handleNumber('8')} className="calc-btn-num">8</button>
        <button onClick={() => handleNumber('9')} className="calc-btn-num">9</button>
        <button onClick={() => handleOperator('*')} className="calc-btn-op">
          <X className="w-6 h-6" />
        </button>

        {/* Row 3 */}
        <button onClick={() => handleNumber('4')} className="calc-btn-num">4</button>
        <button onClick={() => handleNumber('5')} className="calc-btn-num">5</button>
        <button onClick={() => handleNumber('6')} className="calc-btn-num">6</button>
        <button onClick={() => handleOperator('-')} className="calc-btn-op">
          <Minus className="w-6 h-6" />
        </button>

        {/* Row 4 */}
        <button onClick={() => handleNumber('1')} className="calc-btn-num">1</button>
        <button onClick={() => handleNumber('2')} className="calc-btn-num">2</button>
        <button onClick={() => handleNumber('3')} className="calc-btn-num">3</button>
        <button onClick={() => handleOperator('+')} className="calc-btn-op">
          <Plus className="w-6 h-6" />
        </button>

        {/* Row 5 */}
        <button onClick={() => handleNumber('0')} className="col-span-2 calc-btn-num flex justify-start pl-8 text-2xl">0</button>
        <button onClick={() => handleNumber('.')} className="calc-btn-num text-2xl">.</button>
        <button onClick={handleEqual} className="calc-btn-action shadow-lg shadow-amber-500/10">
          <Equal className="w-8 h-8" />
        </button>
      </div>
    </div>
  );
}

// Add these to globals later or use standard tailwind. 
// I'll use standard classes for now to be safe.
