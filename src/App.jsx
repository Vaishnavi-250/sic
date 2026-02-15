import React, { useState, useMemo, useEffect } from 'react';
import CalculatorForm from './components/CalculatorForm';
import ResultsOverview from './components/ResultsOverview';
import BreakdownTable from './components/BreakdownTable';
import { calculateSimpleInterest, calculateCompoundInterest, getYearlyBreakdown } from './utils/math';
import { History, Trash2, Sun, Moon, DollarSign } from 'lucide-react';

function App() {
  const [inputs, setInputs] = useState({
    principal: 50000,
    rate: 7.5,
    time: 5,
    amountPaid: 0
  });

  const [currency, setCurrency] = useState('INR');
  const [interestType, setInterestType] = useState('simple');
  const [timeUnit, setTimeUnit] = useState('years'); // 'years' or 'months'

  const [history, setHistory] = useState(() => {
    const saved = localStorage.getItem('sic_history');
    return saved ? JSON.parse(saved) : [];
  });

  const [isDarkMode, setIsDarkMode] = useState(true);

  const results = useMemo(() => {
    let interest, total, breakdown;

    // Convert time to years if unit is months
    const timeInYears = timeUnit === 'months' ? inputs.time / 12 : inputs.time;

    if (interestType === 'simple') {
      interest = calculateSimpleInterest(inputs.principal, inputs.rate, timeInYears);
      total = inputs.principal + interest;
      breakdown = getYearlyBreakdown(inputs.principal, inputs.rate, timeInYears, 'simple');
    } else {
      interest = calculateCompoundInterest(inputs.principal, inputs.rate, timeInYears);
      total = inputs.principal + interest;
      breakdown = getYearlyBreakdown(inputs.principal, inputs.rate, timeInYears, 'compound');
    }

    return { interest, total, breakdown };
  }, [inputs, interestType, timeUnit]);

  const addToHistory = () => {
    const newEntry = {
      id: Date.now(),
      ...inputs,
      ...results,
      currency,
      interestType,
      timeUnit,
      rateUnit,
      date: new Date().toLocaleString()
    };
    const updatedHistory = [newEntry, ...history].slice(0, 5);
    setHistory(updatedHistory);
    localStorage.setItem('sic_history', JSON.stringify(updatedHistory));
  };

  const clearHistory = () => {
    setHistory([]);
    localStorage.removeItem('sic_history');
  };

  const loadFromHistory = (entry) => {
    setInputs({
      principal: entry.principal,
      rate: entry.rate,
      time: entry.time,
      amountPaid: entry.amountPaid || 0
    });
    setCurrency(entry.currency || 'INR');
    setInterestType(entry.interestType || 'simple');
    setTimeUnit(entry.timeUnit || 'years');
    setRateUnit(entry.rateUnit || 'yearly');
  };

  return (
    <div className={`app-container ${isDarkMode ? 'dark' : 'light'}`}>
      <header className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-extrabold bg-gradient-to-r from-orange-400 to-amber-400 bg-clip-text text-transparent">
            FinSmart {interestType === 'simple' ? 'SI' : 'CI'}
          </h1>
          <p className="text-slate-400 text-sm">Advanced Interest Analytics</p>
        </div>

        <div className="flex flex-wrap gap-4 items-center justify-center">
          <select
            value={currency}
            onChange={(e) => setCurrency(e.target.value)}
            className="p-2 rounded-lg bg-white/5 border border-white/10 text-sm focus:outline-none focus:border-orange-500"
          >
            <option value="INR">INR (₹)</option>
            <option value="USD">USD ($)</option>
            <option value="EUR">EUR (€)</option>
            <option value="GBP">GBP (£)</option>
            <option value="JPY">JPY (¥)</option>
          </select>

          <div className="flex bg-white/5 p-1 rounded-lg border border-white/10">
            <button
              onClick={() => setInterestType('simple')}
              className={`px-3 py-1 text-xs font-medium rounded-md transition-all ${interestType === 'simple' ? 'bg-orange-500 text-white' : 'text-slate-400 hover:text-white'}`}
            >
              Simple
            </button>
            <button
              onClick={() => setInterestType('compound')}
              className={`px-3 py-1 text-xs font-medium rounded-md transition-all ${interestType === 'compound' ? 'bg-orange-500 text-white' : 'text-slate-400 hover:text-white'}`}
            >
              Compound
            </button>
          </div>

          <button
            onClick={() => setIsDarkMode(!isDarkMode)}
            className="p-2 glass hover:bg-white/10 transition-all rounded-full"
            title="Toggle Theme"
          >
            {isDarkMode ? <Sun size={20} className="text-yellow-400" /> : <Moon size={20} className="text-orange-400" />}
          </button>
          <button
            onClick={addToHistory}
            className="flex items-center gap-2 px-4 py-2 glass hover:bg-white/10 transition-all text-sm font-medium"
          >
            <History size={16} /> Save
          </button>
        </div>
      </header>

      <main className="dashboard-grid">
        <section>
          <CalculatorForm
            inputs={inputs}
            setInputs={setInputs}
            currency={currency}
            timeUnit={timeUnit}
            setTimeUnit={setTimeUnit}
          />
        </section>

        <section>
          <ResultsOverview
            principal={inputs.principal}
            interest={results.interest}
            total={results.total}
            currency={currency}
          />
        </section>
      </main>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-8">
        <div className="lg:col-span-2">
          <BreakdownTable
            data={results.breakdown}
            currency={currency}
            inputs={inputs}
            paymentResults={results}
          />
        </div>

        <div className="glass p-6 h-fit h-full">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-bold">History</h2>
            {history.length > 0 && (
              <button onClick={clearHistory} className="text-red-400 hover:text-red-300">
                <Trash2 size={16} />
              </button>
            )}
          </div>

          {history.length === 0 ? (
            <p className="text-slate-500 text-center py-8">No recent activities</p>
          ) : (
            <div className="space-y-4">
              {history.map(entry => (
                <div
                  key={entry.id}
                  className="p-4 bg-white/5 rounded-xl border border-white/5 hover:border-orange-500/30 cursor-pointer transition-all"
                  onClick={() => loadFromHistory(entry)}
                >
                  <div className="flex justify-between mb-1">
                    <span className="font-bold text-sm">
                      {entry.currency} {entry.principal.toLocaleString()} @ {entry.rate}% {entry.rateUnit === 'monthly' ? 'p.m.' : 'p.a.'}
                    </span>
                    <span className="text-[10px] text-slate-500">{entry.date.split(',')[0]}</span>
                  </div>
                  <p className="text-xs text-slate-400">
                    {entry.interestType === 'compound' ? 'CI' : 'SI'} Earned: {entry.currency} {entry.interest.toFixed(0)} ({entry.time}{entry.timeUnit === 'months' ? 'm' : 'y'})
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <footer className="mt-12 text-center text-slate-500 text-xs">
        &copy; 2026 FinSmart Analytics. Precision Planning for Future Growth.
      </footer>
    </div>
  );
}

export default App;
