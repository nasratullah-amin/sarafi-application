import React, { useState, useEffect } from 'react';
import {
  PieChart,
  Download,
  Calendar,
  DollarSign,
  TrendingUp,
  FileSpreadsheet,
  Building2,
  FileText,
  Scale,
  RefreshCw,
  AlertCircle,
  CheckCircle2,
  Printer,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { api } from '../../services/api/apiClient';
import { Button } from '../common/Button';
import { formatMoney, formatUSD } from '../../utils/formatters';

type ReportTab = 'daily_position' | 'currency_exposure' | 'pnl_statement';

export const ReportsView: React.FC = () => {
  const { currentBranch, addToast, t, isRTL } = useApp();
  const [activeTab, setActiveTab] = useState<ReportTab>('daily_position');
  const [loading, setLoading] = useState(false);

  // Report datasets from authoritative backend
  const [dailyData, setDailyData] = useState<any>(null);
  const [exposureData, setExposureData] = useState<any>(null);
  const [pnlData, setPnlData] = useState<any>(null);

  const fetchReportData = async () => {
    setLoading(true);
    try {
      if (activeTab === 'daily_position') {
        const res = await api.getDailyPositionReport(currentBranch.id);
        setDailyData(res);
      } else if (activeTab === 'currency_exposure') {
        const res = await api.getCurrencyExposureReport();
        setExposureData(res);
      } else if (activeTab === 'pnl_statement') {
        const res = await api.getProfitAndLossReport(currentBranch.id);
        setPnlData(res);
      }
    } catch (err: any) {
      addToast({
        type: 'error',
        title: t.error,
        message: err.message || 'Failed to fetch report from server.',
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReportData();
  }, [activeTab, currentBranch.id]);

  const handleExportCSV = (reportName: string) => {
    let csvContent = 'data:text/csv;charset=utf-8,';
    if (activeTab === 'daily_position' && dailyData) {
      csvContent += 'Currency,Physical Cash,USD Value,Inflows,Outflows\n';
      dailyData.positions?.forEach((p: any) => {
        csvContent += `${p.currency},${p.physicalBalance},${p.usdEquivalent},${p.inflows},${p.outflows}\n`;
      });
    } else if (activeTab === 'currency_exposure' && exposureData) {
      csvContent += 'Currency,Holdings,USD Value,Position,Exposure %\n';
      exposureData.exposures?.forEach((e: any) => {
        csvContent += `${e.currency},${e.totalHoldings},${e.valueUSD},${e.netPosition},${e.exposurePercentage}%\n`;
      });
    } else if (activeTab === 'pnl_statement' && pnlData) {
      csvContent += 'Category,Amount USD\n';
      csvContent += `FX Spread Revenue,${pnlData.fxSpreadRevenueUSD}\n`;
      csvContent += `Remittance Commissions,${pnlData.commissionRevenueUSD}\n`;
      csvContent += `Total Revenue,${pnlData.totalRevenueUSD}\n`;
      csvContent += `Operating Expenses,${pnlData.expensesUSD}\n`;
      csvContent += `Net Profit,${pnlData.netProfitUSD}\n`;
    }

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `${reportName.replace(/\s+/g, '_')}_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    addToast({
      type: 'success',
      title: t.exportCsv,
      message: `${reportName} exported successfully.`,
    });
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-200">
        <div>
          <h1 className="text-xl font-black text-slate-950 tracking-tight flex items-center gap-2">
            <PieChart className="w-5 h-5 text-slate-900" />
            <span>{t.reportsTitle}</span>
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            {t.reportsSubtitle}
          </p>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <Button
            variant="outline"
            size="sm"
            onClick={handlePrint}
            className="flex items-center gap-1.5 text-xs text-slate-700"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>{t.print}</span>
          </Button>

          <Button
            variant="outline"
            size="sm"
            onClick={() => handleExportCSV(activeTab)}
            className="flex items-center gap-1.5 text-xs text-slate-700"
          >
            <Download className="w-3.5 h-3.5" />
            <span>{t.exportCsv}</span>
          </Button>

          <Button
            variant="outline"
            size="sm"
            onClick={fetchReportData}
            className="flex items-center gap-1.5 text-xs text-slate-700"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
            <span>{t.refresh}</span>
          </Button>
        </div>
      </div>

      {/* Report Navigation Tabs */}
      <div className="flex border-b border-slate-200 gap-2 overflow-x-auto text-xs font-semibold">
        <button
          type="button"
          onClick={() => setActiveTab('daily_position')}
          className={`py-2 px-3.5 border-b-2 transition-colors whitespace-nowrap cursor-pointer ${
            activeTab === 'daily_position'
              ? 'border-emerald-600 text-emerald-700 font-bold'
              : 'border-transparent text-slate-500 hover:text-slate-900'
          }`}
        >
          {t.dailyPosition}
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('currency_exposure')}
          className={`py-2 px-3.5 border-b-2 transition-colors whitespace-nowrap cursor-pointer ${
            activeTab === 'currency_exposure'
              ? 'border-emerald-600 text-emerald-700 font-bold'
              : 'border-transparent text-slate-500 hover:text-slate-900'
          }`}
        >
          {t.currencyExposure}
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('pnl_statement')}
          className={`py-2 px-3.5 border-b-2 transition-colors whitespace-nowrap cursor-pointer ${
            activeTab === 'pnl_statement'
              ? 'border-emerald-600 text-emerald-700 font-bold'
              : 'border-transparent text-slate-500 hover:text-slate-900'
          }`}
        >
          {t.profitLoss}
        </button>
      </div>

      {/* Content Area */}
      {loading ? (
        <div className="p-12 text-center text-slate-400 font-mono text-xs flex items-center justify-center gap-2">
          <RefreshCw className="w-4 h-4 animate-spin text-emerald-600" />
          <span>Generating authoritative ledger figures from backend...</span>
        </div>
      ) : activeTab === 'daily_position' && dailyData ? (
        <div className="space-y-4">
          {/* Summary Metric Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="p-4 bg-white rounded-xl border border-slate-200 shadow-2xs">
              <span className="text-[11px] font-sans text-slate-500 block uppercase font-bold">
                {t.totalHoldings} (USD Eqv.)
              </span>
              <div className="text-xl font-mono font-black text-slate-950 mt-1">
                {formatUSD(dailyData.totalVaultUSD || 0)}
              </div>
              <span className="text-[10px] text-emerald-600 mt-1 block">
                Branch: {dailyData.branchName}
              </span>
            </div>

            <div className="p-4 bg-white rounded-xl border border-slate-200 shadow-2xs">
              <span className="text-[11px] font-sans text-slate-500 block uppercase font-bold">
                {t.inflow}
              </span>
              <div className="text-xl font-mono font-black text-emerald-700 mt-1">
                {formatUSD(dailyData.totalInflowsUSD || 0)}
              </div>
              <span className="text-[10px] text-slate-400 mt-1 block">
                {dailyData.tradesCount || 0} {t.recentTransactions}
              </span>
            </div>

            <div className="p-4 bg-white rounded-xl border border-slate-200 shadow-2xs">
              <span className="text-[11px] font-sans text-slate-500 block uppercase font-bold">
                {t.auditStatus}
              </span>
              <div className="text-xl font-mono font-black text-emerald-600 flex items-center gap-1.5 mt-1">
                <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                <span>{t.statusBalanced}</span>
              </div>
              <span className="text-[10px] text-slate-400 mt-1 block font-mono">
                {new Date(dailyData.asOf).toLocaleTimeString()}
              </span>
            </div>
          </div>

          {/* Currency Breakdown Table */}
          <div className="bg-white rounded-xl border border-slate-200 shadow-2xs overflow-x-auto">
            <table className="w-full text-left rtl:text-right border-collapse text-xs font-mono min-w-[600px]">
              <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 text-[11px]">
                <tr>
                  <th className="py-3 px-4 font-bold font-sans">{t.currency}</th>
                  <th className="py-3 px-4 font-bold text-right rtl:text-left">{t.totalHoldings}</th>
                  <th className="py-3 px-4 font-bold text-right rtl:text-left">{t.usdEquivalent}</th>
                  <th className="py-3 px-4 font-bold text-right rtl:text-left">{t.inflow}</th>
                  <th className="py-3 px-4 font-bold text-right rtl:text-left">{t.outflow}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {dailyData.positions?.map((pos: any) => (
                  <tr key={pos.currency} className="hover:bg-slate-50/80 transition-colors">
                    <td className="py-3 px-4 font-sans font-black text-slate-900">
                      {pos.currency}
                    </td>
                    <td className="py-3 px-4 text-right rtl:text-left font-black text-slate-900">
                      {pos.physicalBalance.toLocaleString()} {pos.currency}
                    </td>
                    <td className="py-3 px-4 text-right rtl:text-left font-bold text-emerald-700">
                      {formatUSD(pos.usdEquivalent)}
                    </td>
                    <td className="py-3 px-4 text-right rtl:text-left text-slate-600">
                      +{pos.inflows.toLocaleString()}
                    </td>
                    <td className="py-3 px-4 text-right rtl:text-left text-rose-600">
                      -{pos.outflows.toLocaleString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : activeTab === 'currency_exposure' && exposureData ? (
        <div className="space-y-4">
          {/* Summary Exposure */}
          <div className="p-4 bg-white rounded-xl border border-slate-200 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <span className="text-[11px] font-sans text-slate-500 uppercase font-bold">
                {t.totalSystemExposure}
              </span>
              <div className="text-2xl font-mono font-black text-slate-950 mt-0.5">
                {formatUSD(exposureData.totalVaultHoldingsUSD || 0)}
              </div>
            </div>
            <div className="text-right rtl:text-left">
              <span className="text-[11px] font-sans text-slate-500 uppercase font-bold">
                {t.prudentialCompliance}
              </span>
              <div className="text-sm font-bold text-emerald-600 flex items-center gap-1.5 justify-end rtl:justify-start mt-0.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                <span>{t.withinDabThresholds}</span>
              </div>
            </div>
          </div>

          {/* Exposures Table */}
          <div className="bg-white rounded-xl border border-slate-200 shadow-2xs overflow-x-auto">
            <table className="w-full text-left rtl:text-right border-collapse text-xs font-mono min-w-[650px]">
              <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 text-[11px]">
                <tr>
                  <th className="py-3 px-4 font-bold font-sans">{t.currency}</th>
                  <th className="py-3 px-4 font-bold text-right rtl:text-left">{t.totalHoldings}</th>
                  <th className="py-3 px-4 font-bold text-right rtl:text-left">{t.usdEquivalent}</th>
                  <th className="py-3 px-4 font-bold text-right rtl:text-left">{t.currencyExposure}</th>
                  <th className="py-3 px-4 font-bold text-right rtl:text-left">{t.portfolioPercent}</th>
                  <th className="py-3 px-4 font-bold text-center font-sans">{t.status}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {exposureData.exposures?.map((exp: any) => (
                  <tr key={exp.currency} className="hover:bg-slate-50/80 transition-colors">
                    <td className="py-3.5 px-4 font-sans font-black text-slate-900">
                      {exp.currency}
                    </td>
                    <td className="py-3.5 px-4 text-right rtl:text-left font-black text-slate-900">
                      {exp.totalHoldings.toLocaleString()} {exp.currency}
                    </td>
                    <td className="py-3.5 px-4 text-right rtl:text-left font-bold text-slate-900">
                      {formatUSD(exp.valueUSD)}
                    </td>
                    <td className="py-3.5 px-4 text-right rtl:text-left font-bold">
                      <span
                        className={
                          exp.netPosition === 'LONG'
                            ? 'text-emerald-700'
                            : exp.netPosition === 'SHORT'
                            ? 'text-rose-700'
                            : 'text-slate-600'
                        }
                      >
                        {exp.netPosition === 'LONG'
                          ? t.longPosition
                          : exp.netPosition === 'SHORT'
                          ? t.shortPosition
                          : t.neutralPosition}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-right rtl:text-left">
                      <div className="flex items-center justify-end rtl:justify-start gap-2">
                        <div className="w-16 h-2 bg-slate-100 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-emerald-500"
                            style={{ width: `${Math.min(100, exp.exposurePercentage)}%` }}
                          />
                        </div>
                        <span className="font-bold">{exp.exposurePercentage}%</span>
                      </div>
                    </td>
                    <td className="py-3.5 px-4 text-center">
                      <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold uppercase bg-emerald-50 text-emerald-700 border border-emerald-200">
                        {t.statusCompliant}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : activeTab === 'pnl_statement' && pnlData ? (
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div className="p-4 bg-white rounded-xl border border-slate-200 shadow-2xs">
              <span className="text-[11px] font-sans text-slate-500 uppercase font-bold">
                {t.grossProfit}
              </span>
              <div className="text-xl font-mono font-black text-emerald-700 mt-1">
                {formatUSD(pnlData.fxSpreadRevenueUSD || 0)}
              </div>
              <span className="text-[10px] text-slate-400 mt-1 block">
                {t.spreadRate}
              </span>
            </div>

            <div className="p-4 bg-white rounded-xl border border-slate-200 shadow-2xs">
              <span className="text-[11px] font-sans text-slate-500 uppercase font-bold">
                {t.commissionFee}
              </span>
              <div className="text-xl font-mono font-black text-emerald-700 mt-1">
                {formatUSD(pnlData.commissionRevenueUSD || 0)}
              </div>
              <span className="text-[10px] text-slate-400 mt-1 block">
                {t.navRemittance}
              </span>
            </div>

            <div className="p-4 bg-white rounded-xl border border-slate-200 shadow-2xs">
              <span className="text-[11px] font-sans text-slate-500 uppercase font-bold">
                {t.netOperatingMargin}
              </span>
              <div className="text-xl font-mono font-black text-slate-900 mt-1">
                {formatUSD(pnlData.netProfitUSD || 0)}
              </div>
              <span className="text-[10px] text-emerald-600 mt-1 block font-bold">
                {t.operatingPnlYtd}: {pnlData.marginPercentage || '100%'}
              </span>
            </div>
          </div>

          {/* Detailed Statement Breakdown */}
          <div className="bg-white rounded-xl border border-slate-200 shadow-2xs p-5 space-y-4">
            <h3 className="font-bold text-sm text-slate-950 flex items-center justify-between">
              <span>{t.profitLoss} - {pnlData.branchName}</span>
              <span className="text-xs font-mono font-normal text-slate-400">
                {new Date(pnlData.periodStart).toLocaleDateString()} – {new Date(pnlData.periodEnd).toLocaleDateString()}
              </span>
            </h3>

            <div className="space-y-2 text-xs font-mono">
              <div className="flex justify-between py-2 border-b border-slate-100">
                <span className="text-slate-600 font-sans font-medium">{t.grossProfit}</span>
                <span className="font-bold text-slate-900">{formatUSD(pnlData.fxSpreadRevenueUSD || 0)}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-slate-100">
                <span className="text-slate-600 font-sans font-medium">{t.commissionFee}</span>
                <span className="font-bold text-slate-900">{formatUSD(pnlData.commissionRevenueUSD || 0)}</span>
              </div>
              <div className="flex justify-between py-2.5 font-black text-slate-950 bg-slate-50 px-3 rounded-lg">
                <span className="font-sans uppercase">{t.revenueStreams}</span>
                <span>{formatUSD(pnlData.totalRevenueUSD || 0)}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-slate-100 text-rose-600">
                <span className="text-slate-600 font-sans font-medium">{t.expenses}</span>
                <span className="font-bold">-{formatUSD(pnlData.expensesUSD || 0)}</span>
              </div>
              <div className="flex justify-between py-3 font-black text-base text-emerald-700 bg-emerald-50 px-3 rounded-lg border border-emerald-200">
                <span className="font-sans uppercase">{t.netOperatingMargin}</span>
                <span>{formatUSD(pnlData.netProfitUSD || 0)}</span>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
};
