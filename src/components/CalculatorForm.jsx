import React from 'react';
import { IndianRupee, Percent, Calendar } from 'lucide-react';

const CalculatorForm = ({ inputs, setInputs, currency, timeUnit, setTimeUnit, rateUnit, setRateUnit }) => {
    const handleChange = (e) => {
        const { name, value } = e.target;
        setInputs(prev => ({
            ...prev,
            [name]: Number(value)
        }));
    };

    return (
        <div className="glass p-6 h-full">
            <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                <IndianRupee className="text-orange-400" />
                Investment Details
            </h2>

            <div className="input-group">
                <label>Principal Amount ({new Intl.NumberFormat('en-US', { style: 'currency', currency, minimumFractionDigits: 0 }).format(0).replace(/\d/g, '').trim()})</label>
                <div className="input-wrapper">
                    <input
                        type="number"
                        name="principal"
                        value={inputs.principal}
                        onChange={handleChange}
                        min="0"
                    />
                </div>
                <input
                    type="range"
                    name="principal"
                    min="1000"
                    max="1000000"
                    step="1000"
                    value={inputs.principal}
                    onChange={handleChange}
                />
            </div>

            <div className="input-group">
                <div className="flex justify-between items-center mb-1">
                    <label className="mb-0">Interest Rate</label>
                    <div className="flex bg-white/5 p-1 rounded-lg border border-white/10">
                        <button
                            onClick={() => setRateUnit('yearly')}
                            className={`px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider rounded transition-all ${rateUnit === 'yearly' ? 'bg-orange-500 text-white' : 'text-slate-400 hover:text-white'}`}
                        >
                            % p.a.
                        </button>
                        <button
                            onClick={() => setRateUnit('monthly')}
                            className={`px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider rounded transition-all ${rateUnit === 'monthly' ? 'bg-orange-500 text-white' : 'text-slate-400 hover:text-white'}`}
                            title="Paisa Interest (Per Month)"
                        >
                            Paisa (p.m.)
                        </button>
                    </div>
                </div>
                <div className="input-wrapper">
                    <input
                        type="number"
                        name="rate"
                        value={inputs.rate}
                        onChange={handleChange}
                        min="0"
                        step="0.1"
                    />
                </div>
                <input
                    type="range"
                    name="rate"
                    min={rateUnit === 'monthly' ? "0.1" : "1"}
                    max={rateUnit === 'monthly' ? "5" : "30"}
                    step="0.1"
                    value={inputs.rate}
                    onChange={handleChange}
                />
            </div>

            <div className="input-group">
                <div className="flex justify-between items-center mb-1">
                    <label className="mb-0">Time Period</label>
                    <div className="flex bg-white/5 p-1 rounded-lg border border-white/10">
                        <button
                            onClick={() => setTimeUnit('years')}
                            className={`px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider rounded transition-all ${timeUnit === 'years' ? 'bg-orange-500 text-white' : 'text-slate-400 hover:text-white'}`}
                        >
                            Years
                        </button>
                        <button
                            onClick={() => setTimeUnit('months')}
                            className={`px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider rounded transition-all ${timeUnit === 'months' ? 'bg-orange-500 text-white' : 'text-slate-400 hover:text-white'}`}
                        >
                            Months
                        </button>
                    </div>
                </div>
                <div className="input-wrapper">
                    <input
                        type="number"
                        name="time"
                        value={inputs.time}
                        onChange={handleChange}
                        min="1"
                    />
                </div>
                <input
                    type="range"
                    name="time"
                    min="1"
                    max={timeUnit === 'months' ? "60" : "30"}
                    step="1"
                    value={inputs.time}
                    onChange={handleChange}
                />
            </div>
        </div>
    );
};

export default CalculatorForm;
