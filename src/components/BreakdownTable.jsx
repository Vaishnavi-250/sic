import React from 'react';
import { formatCurrency } from '../utils/math';
import { Download } from 'lucide-react';
import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';

const BreakdownTable = ({ data, currency, inputs, paymentResults }) => {

    const handleExport = () => {
        try {
            console.log("Attempting PDF export...");
            const doc = new jsPDF();
            console.log("jsPDF instance created");

            doc.setFontSize(20);
            doc.setTextColor(249, 115, 22); // Orange
            doc.text('FinSmart Analytics Report', 14, 22);

            doc.setFontSize(12);
            doc.setTextColor(100);
            doc.text(`Principal: ${formatCurrency(inputs.principal, currency)}`, 14, 32);
            doc.text(`Interest Rate: ${inputs.rate}%`, 14, 38);
            doc.text(`Time Period: ${inputs.time} ${inputs.timeUnit || 'Years'}`, 14, 44);

            if (inputs.amountPaid > 0) {
                doc.setTextColor(22, 163, 74); // Green
                doc.text(`Amount Paid: ${formatCurrency(inputs.amountPaid, currency)}`, 110, 32);
                doc.setTextColor(220, 38, 38); // Red
                doc.text(`Remaining Due: ${formatCurrency(paymentResults.remainingBalance, currency)}`, 110, 38);
            }

            const tableColumn = ["Year", "Interest Earned", "Total Value"];
            const tableRows = [];

            data.forEach(row => {
                const rowData = [
                    row.year,
                    formatCurrency(row.interest, currency),
                    formatCurrency(row.total, currency),
                ];
                tableRows.push(rowData);
            });

            // console.log("Rows prepared", tableRows.length);

            autoTable(doc, {
                head: [tableColumn],
                body: tableRows,
                startY: 50,
                theme: 'grid',
                headStyles: { fillColor: [249, 115, 22] },
            });

            doc.save('finsmart_report.pdf');
            console.log("PDF saved");
        } catch (error) {
            console.error("PDF Export Error:", error);
            alert(`Failed to export PDF: ${error.message}`);
        }
    };

    return (
        <div className="glass p-6 mt-8 overflow-hidden">
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold">Yearly Breakdown</h2>
                <button
                    onClick={handleExport}
                    className="flex items-center gap-2 px-3 py-1 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg text-sm text-orange-400 font-medium transition-all"
                >
                    <Download size={16} /> Export PDF
                </button>
            </div>

            <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="border-b border-white/10">
                            <th className="py-4 px-4 text-xs font-semibold uppercase tracking-wider text-slate-400">Year</th>
                            <th className="py-4 px-4 text-xs font-semibold uppercase tracking-wider text-slate-400">Interest Earned</th>
                            <th className="py-4 px-4 text-xs font-semibold uppercase tracking-wider text-slate-400">Total Value</th>
                        </tr>
                    </thead>
                    <tbody>
                        {data.map((row) => (
                            <tr key={row.year} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                                <td className="py-4 px-4 font-medium">{row.year}</td>
                                <td className="py-4 px-4 text-orange-300">{formatCurrency(row.interest, currency)}</td>
                                <td className="py-4 px-4 font-semibold">{formatCurrency(row.total, currency)}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default BreakdownTable;
