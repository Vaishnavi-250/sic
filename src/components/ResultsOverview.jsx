import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { formatCurrency } from '../utils/math';

const ResultsOverview = ({ principal, interest, total, currency }) => {
    const data = [
        { name: 'Principal', value: principal },
        { name: 'Total Interest', value: interest },
    ];

    const COLORS = ['#f97316', '#fbbf24']; // Orange 500, Amber 400

    return (
        <div className="glass p-6 h-full flex flex-col items-center justify-between">
            <div className="w-full">
                <h2 className="text-xl font-bold mb-6">Summary</h2>
                <div className="grid grid-cols-2 gap-4 mb-8">
                    <div className="p-4 bg-white/5 rounded-xl">
                        <p className="text-xs text-slate-400 uppercase tracking-wider mb-1">Total Interest</p>
                        <p className="text-lg font-bold text-orange-400">{formatCurrency(interest, currency)}</p>
                    </div>
                    <div className="p-4 bg-white/5 rounded-xl">
                        <p className="text-xs text-slate-400 uppercase tracking-wider mb-1">Total Amount</p>
                        <p className="text-lg font-bold text-orange-400">{formatCurrency(total, currency)}</p>
                    </div>
                </div>
            </div>

            <div className="w-full h-64">
                <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                        <Pie
                            data={data}
                            cx="50%"
                            cy="50%"
                            innerRadius={60}
                            outerRadius={80}
                            paddingAngle={5}
                            dataKey="value"
                        >
                            {data.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                            ))}
                        </Pie>
                        <Tooltip
                            contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px', color: '#fff' }}
                            itemStyle={{ color: '#fff' }}
                        />
                        <Legend />
                    </PieChart>
                </ResponsiveContainer>
            </div>

            <div className="mt-4 text-center">
                <p className="text-sm text-slate-400 italic">
                    Total value of ₹{principal} over time with {((interest / principal) * 100).toFixed(1)}% growth in interest.
                </p>
            </div>
        </div>
    );
};

export default ResultsOverview;
