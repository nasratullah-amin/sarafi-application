import React, { useState } from 'react';
import {
  PieChart,
  Download,
  Calendar,
  DollarSign,
  TrendingUp,
  FileSpreadsheet,
  Building2,
  FileText,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { Button } from '../common/Button';

export const ReportsView: React.FC = () => {
  const { addToast } = useApp();
  const [selectedReport, setSelectedReport] = useState('daily_summary');

  const reportCards = [
    {
      id: 'daily_summary',
      title: 'Daily Operations & Cash Summary',
      description: 'Total volume by currency, cash inflows/outflows, and teller reconciliations.',
      frequency: 'Daily (End-of-Day)',
    },
    {
      id: 'agent_exposure',
      title: 'Agent Exposure & Aging Analysis',
      description: 'Receivables and payables across Dubai, Istanbul, and provincial hawala partners.',
      frequency: 'Real-time',
    },
    {
      id: 'pnl_breakdown',
      title: 'Profit & Loss Statement (P&L)',
      description: 'Net trade margin, spread earnings, remittance commissions, and cash variances.',
      frequency: 'Monthly / Quarterly',
    },
    {
      id: 'central_bank',
      title: 'Central Bank (DAB) Regulatory Compliance Return',
      description: 'Official monthly foreign currency turnover report formatted for regulatory submission.',
      frequency: 'Monthly',
    },
  ];

  const handleDownloadReport = (title: string) => {
    addToast({
      type: 'success',
      title: 'Report Generated',
      message: `Generated and compiled "${title}" in secure PDF / CSV format.`,
    });
  };

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-200">
        <div>
          <h1 className="text-xl font-black text-slate-950 tracking-tight flex items-center gap-2">
            <PieChart className="w-5 h-5 text-slate-900" />
            <span>Financial Intelligence &amp; Regulatory Reports</span>
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Audit-ready reporting, central bank regulatory filings, and branch performance metrics
          </p>
        </div>
      </div>

      {/* Reports Catalog */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {reportCards.map(rep => (
          <div
            key={rep.id}
            className="bg-white border border-slate-200 rounded-xl p-5 shadow-2xs space-y-3 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-slate-100 text-slate-700">
                  {rep.frequency}
                </span>
                <FileText className="w-4 h-4 text-slate-400" />
              </div>
              <h3 className="font-bold text-sm text-slate-950 mt-2">{rep.title}</h3>
              <p className="text-xs text-slate-500 mt-1 leading-relaxed">{rep.description}</p>
            </div>

            <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
              <span className="text-[11px] text-slate-400 font-mono">Format: PDF, CSV</span>
              <Button
                variant="outline"
                size="sm"
                onClick={() => handleDownloadReport(rep.title)}
                leftIcon={<Download className="w-3.5 h-3.5" />}
              >
                Generate Report
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
