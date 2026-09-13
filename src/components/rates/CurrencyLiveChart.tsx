import React, { useState, useMemo, useRef } from 'react';
import {
  TrendingUp,
  TrendingDown,
  Clock,
  ShieldCheck,
  AlertCircle,
  Activity,
  Layers,
} from 'lucide-react';
import { CurrencyInfo, MarketRateObservation } from '../../types/finance';
import { useApp } from '../../context/AppContext';
import { formatRate } from '../../utils/formatters';

interface CurrencyLiveChartProps {
  currency: CurrencyInfo;
  observations: MarketRateObservation[];
  isLoading?: boolean;
  compact?: boolean;
}

type TimeRange = '1H' | '4H' | '1D' | '1W' | '1M';

export const CurrencyLiveChart: React.FC<CurrencyLiveChartProps> = ({
  currency,
  observations,
  isLoading = false,
  compact = false,
}) => {
  const { t, isRTL, language } = useApp();
  const [selectedRange, setSelectedRange] = useState<TimeRange>('1D');
  const [hoveredPoint, setHoveredPoint] = useState<MarketRateObservation | null>(null);
  const svgRef = useRef<SVGSVGElement | null>(null);

  // Filter observations based on selected range
  const filteredObservations = useMemo(() => {
    if (!observations || observations.length === 0) return [];

    const now = Date.now();
    let durationMs = 24 * 3600 * 1000; // 1D default

    if (selectedRange === '1H') durationMs = 3600 * 1000;
    else if (selectedRange === '4H') durationMs = 4 * 3600 * 1000;
    else if (selectedRange === '1D') durationMs = 24 * 3600 * 1000;
    else if (selectedRange === '1W') durationMs = 7 * 24 * 3600 * 1000;
    else if (selectedRange === '1M') durationMs = 30 * 24 * 3600 * 1000;

    const cutoff = now - durationMs;
    const result = observations
      .filter(o => new Date(o.timestamp).getTime() >= cutoff)
      .sort((a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime());

    // If filter returns empty but observations exist, show available points
    return result.length > 0 ? result : [...observations].sort((a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime());
  }, [observations, selectedRange]);

  // Determine rate stats
  const latestRate = filteredObservations.length > 0
    ? filteredObservations[filteredObservations.length - 1].rate
    : currency.referenceMarketRate || currency.midRate;

  const previousRate = filteredObservations.length > 1
    ? filteredObservations[0].rate
    : currency.midRate;

  const rateChangePct = previousRate > 0
    ? ((latestRate - previousRate) / previousRate) * 100
    : 0;

  const isUp = rateChangePct >= 0;

  // Formatting helper for currency decimals
  const formatValue = (val: number) => {
    if (currency.code === 'IRR') return val.toFixed(6);
    if (currency.code === 'PKR') return val.toFixed(4);
    if (currency.code === 'TRY') return val.toFixed(4);
    return val.toFixed(currency.decimals || 2);
  };

  // Locale date/time formatter
  const formatObservationDate = (iso: string) => {
    try {
      const d = new Date(iso);
      const loc = language === 'fa-AF' || language === 'da' ? 'fa-AF' : language === 'ps-AF' || language === 'ps' ? 'ps-AF' : 'en-US';
      return d.toLocaleTimeString(loc, { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    } catch {
      return iso.substring(11, 19);
    }
  };

  // Calculate SVG dimensions and coordinate mapping
  const svgWidth = 600;
  const svgHeight = compact ? 120 : 180;
  const paddingX = 40;
  const paddingY = 24;

  const chartData = useMemo(() => {
    if (filteredObservations.length === 0) return null;

    const rates = filteredObservations.map(o => o.rate);
    const minRate = Math.min(...rates);
    const maxRate = Math.max(...rates);
    const rateDiff = maxRate - minRate || (minRate * 0.005) || 0.01;

    // Y scale with padding
    const domainMin = minRate - rateDiff * 0.1;
    const domainMax = maxRate + rateDiff * 0.1;
    const domainHeight = domainMax - domainMin || 1;

    const points = filteredObservations.map((obs, idx) => {
      const x = paddingX + (idx / Math.max(filteredObservations.length - 1, 1)) * (svgWidth - 2 * paddingX);
      const y = svgHeight - paddingY - ((obs.rate - domainMin) / domainHeight) * (svgHeight - 2 * paddingY);
      return { x, y, obs };
    });

    const pathD = points.reduce((acc, pt, i) => `${acc} ${i === 0 ? 'M' : 'L'} ${pt.x.toFixed(1)} ${pt.y.toFixed(1)}`, '');

    // Area fill path closed at bottom
    const areaD = points.length > 0
      ? `${pathD} L ${points[points.length - 1].x.toFixed(1)} ${svgHeight - paddingY} L ${points[0].x.toFixed(1)} ${svgHeight - paddingY} Z`
      : '';

    return { points, pathD, areaD, minRate, maxRate, domainMin, domainMax };
  }, [filteredObservations, svgHeight, paddingX, paddingY]);

  // Touch / mouse interaction
  const handleMouseMove = (e: React.MouseEvent<SVGSVGElement> | React.TouchEvent<SVGSVGElement>) => {
    if (!svgRef.current || !chartData || chartData.points.length === 0) return;

    const rect = svgRef.current.getBoundingClientRect();
    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
    const relativeX = ((clientX - rect.left) / rect.width) * svgWidth;

    // Find closest point by x coordinate
    let closest = chartData.points[0];
    let minDistance = Infinity;

    for (const pt of chartData.points) {
      const dist = Math.abs(pt.x - relativeX);
      if (dist < minDistance) {
        minDistance = dist;
        closest = pt;
      }
    }

    setHoveredPoint(closest.obs);
  };

  const handleMouseLeave = () => {
    setHoveredPoint(null);
  };

  const currentPair = `${currency.code}/AFN`;

  return (
    <div className="w-full bg-white rounded-xl border border-slate-200 overflow-hidden shadow-2xs hover:shadow-xs transition-shadow">
      {/* Header Bar */}
      <div className="p-3 sm:p-4 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
        <div className="flex items-center gap-2.5 min-w-0">
          <span className="text-2xl sm:text-3xl shrink-0" role="img" aria-label={currency.name}>
            {currency.flag}
          </span>
          <div className="min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <h3 className="text-base sm:text-lg font-black text-slate-900 tracking-tight">
                {currentPair}
              </h3>
              <span className="text-xs text-slate-500 font-medium truncate">
                ({currency.name})
              </span>
              <span
                className={`text-[10px] font-mono font-bold uppercase px-2 py-0.5 rounded tracking-wide ${
                  currency.referenceFreshness === 'STALE'
                    ? 'bg-amber-100 text-amber-800 border border-amber-300'
                    : currency.referenceFreshness === 'OFFLINE'
                    ? 'bg-rose-100 text-rose-800 border border-rose-300'
                    : 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                }`}
              >
                {currency.referenceFreshness === 'STALE'
                  ? t.rateStale
                  : currency.referenceFreshness === 'OFFLINE'
                  ? t.rateUnavailable
                  : t.rateFresh}
              </span>
            </div>
            <div className="flex items-center gap-1.5 text-[11px] text-slate-500 mt-0.5">
              <ShieldCheck className="w-3 h-3 text-emerald-600 shrink-0" />
              <span className="truncate">{currency.referenceSource || 'ExchangeRate-API Global Feed'}</span>
            </div>
          </div>
        </div>

        {/* Range Selector */}
        <div className="flex items-center gap-1 self-start sm:self-auto bg-slate-100 p-0.5 rounded-lg text-xs font-semibold">
          {(['1H', '4H', '1D', '1W', '1M'] as TimeRange[]).map(r => (
            <button
              key={r}
              onClick={() => setSelectedRange(r)}
              className={`px-2 py-1 rounded transition-colors cursor-pointer text-[11px] sm:text-xs font-mono ${
                selectedRange === r
                  ? 'bg-white text-slate-950 shadow-2xs font-bold'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {r === '1H'
                ? t.timeRange1H
                : r === '4H'
                ? t.timeRange4H
                : r === '1D'
                ? t.timeRange1D
                : r === '1W'
                ? t.timeRange1W
                : t.timeRange1M}
            </button>
          ))}
        </div>
      </div>

      {/* Metrics Row: Current Rate, 24h Movement, Spread vs Market */}
      <div className="px-3 sm:px-4 py-2.5 bg-slate-50/75 border-b border-slate-100 grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs">
        <div>
          <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">
            {t.marketBenchmark}
          </span>
          <span className="font-mono font-black text-slate-900 text-sm sm:text-base">
            {formatValue(latestRate)} <span className="text-[10px] text-slate-500 font-normal">AFN</span>
          </span>
        </div>

        <div>
          <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">
            {t.twentyFourHourChange}
          </span>
          <div className="flex items-center gap-1 mt-0.5 font-mono font-bold text-xs">
            {isUp ? (
              <TrendingUp className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
            ) : (
              <TrendingDown className="w-3.5 h-3.5 text-rose-600 shrink-0" />
            )}
            <span className={isUp ? 'text-emerald-700' : 'text-rose-700'}>
              {isUp ? '+' : ''}
              {rateChangePct.toFixed(2)}%
            </span>
          </div>
        </div>

        <div>
          <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">
            {t.operationalBuy} / {t.operationalSell}
          </span>
          <span className="font-mono font-semibold text-slate-800 text-xs mt-0.5 block">
            {formatRate(currency.buyRate, currency.code)} / {formatRate(currency.sellRate, currency.code)}
          </span>
        </div>

        <div>
          <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">
            {t.dealerSpread}
          </span>
          <span className="font-mono font-semibold text-emerald-700 text-xs mt-0.5 block">
            +{currency.spread} AFN
          </span>
        </div>
      </div>

      {/* Main Interactive Chart Canvas */}
      <div className="relative p-2 sm:p-4 select-none">
        {chartData && chartData.points.length > 0 ? (
          <>
            <svg
              ref={svgRef}
              viewBox={`0 0 ${svgWidth} ${svgHeight}`}
              className="w-full h-auto max-h-[220px] overflow-visible cursor-crosshair touch-none"
              onMouseMove={handleMouseMove}
              onTouchMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              onTouchEnd={handleMouseLeave}
            >
              <defs>
                <linearGradient id={`grad-${currency.code}`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={isUp ? '#10b981' : '#3b82f6'} stopOpacity="0.25" />
                  <stop offset="100%" stopColor={isUp ? '#10b981' : '#3b82f6'} stopOpacity="0.0" />
                </linearGradient>
              </defs>

              {/* Horizontal Reference Grid lines */}
              <line
                x1={paddingX}
                y1={paddingY}
                x2={svgWidth - paddingX}
                y2={paddingY}
                stroke="#e2e8f0"
                strokeDasharray="4 4"
                strokeWidth="1"
              />
              <line
                x1={paddingX}
                y1={svgHeight / 2}
                x2={svgWidth - paddingX}
                y2={svgHeight / 2}
                stroke="#f1f5f9"
                strokeDasharray="4 4"
                strokeWidth="1"
              />
              <line
                x1={paddingX}
                y1={svgHeight - paddingY}
                x2={svgWidth - paddingX}
                y2={svgHeight - paddingY}
                stroke="#e2e8f0"
                strokeWidth="1"
              />

              {/* Max & Min Rate Labels */}
              <text
                x={isRTL ? svgWidth - 8 : 8}
                y={paddingY + 4}
                textAnchor={isRTL ? 'end' : 'start'}
                className="text-[9px] font-mono fill-slate-400 font-semibold"
              >
                {formatValue(chartData.maxRate)}
              </text>
              <text
                x={isRTL ? svgWidth - 8 : 8}
                y={svgHeight - paddingY - 2}
                textAnchor={isRTL ? 'end' : 'start'}
                className="text-[9px] font-mono fill-slate-400 font-semibold"
              >
                {formatValue(chartData.minRate)}
              </text>

              {/* Area Fill */}
              <path d={chartData.areaD} fill={`url(#grad-${currency.code})`} />

              {/* Main Line */}
              <path
                d={chartData.pathD}
                fill="none"
                stroke={isUp ? '#10b981' : '#2563eb'}
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              {/* Observation Dots */}
              {chartData.points.map((pt, i) => (
                <circle
                  key={pt.obs.id || i}
                  cx={pt.x}
                  cy={pt.y}
                  r={hoveredPoint?.id === pt.obs.id ? 5 : 2.5}
                  fill={hoveredPoint?.id === pt.obs.id ? '#0f172a' : isUp ? '#10b981' : '#2563eb'}
                  stroke="#ffffff"
                  strokeWidth="1.5"
                  className="transition-all duration-100"
                />
              ))}

              {/* Active Hover Crosshair */}
              {hoveredPoint && (
                (() => {
                  const activePt = chartData.points.find(p => p.obs.id === hoveredPoint.id) || chartData.points[chartData.points.length - 1];
                  return (
                    <g>
                      <line
                        x1={activePt.x}
                        y1={paddingY}
                        x2={activePt.x}
                        y2={svgHeight - paddingY}
                        stroke="#64748b"
                        strokeDasharray="2 2"
                        strokeWidth="1"
                      />
                      <circle
                        cx={activePt.x}
                        cy={activePt.y}
                        r="6"
                        fill="#0f172a"
                        stroke="#ffffff"
                        strokeWidth="2"
                      />
                    </g>
                  );
                })()
              )}
            </svg>

            {/* Hover Tooltip Card */}
            {hoveredPoint && (
              <div className="absolute top-3 left-1/2 -translate-x-1/2 bg-slate-900 text-white px-3 py-1.5 rounded-lg shadow-xl text-xs font-mono border border-slate-800 flex items-center gap-3 z-20 pointer-events-none">
                <div>
                  <span className="text-slate-400 text-[10px] block">{t.lastObservation}</span>
                  <span className="font-bold text-emerald-400 text-sm">
                    {formatValue(hoveredPoint.rate)} AFN
                  </span>
                </div>
                <div className="border-l border-slate-700 pl-3">
                  <span className="text-slate-400 text-[10px] block">{t.time}</span>
                  <span className="text-slate-200 text-xs">
                    {formatObservationDate(hoveredPoint.timestamp)}
                  </span>
                </div>
              </div>
            )}
          </>
        ) : (
          /* Honest Empty/Loading State */
          <div className="h-36 flex flex-col items-center justify-center text-center p-4 bg-slate-50/50 rounded-lg border border-dashed border-slate-200">
            <Activity className="w-6 h-6 text-slate-400 mb-2 animate-pulse" />
            <p className="text-xs font-bold text-slate-700">{t.monitoringFeed}</p>
            <p className="text-[11px] text-slate-500 mt-0.5 max-w-xs">{t.insufficientData}</p>
          </div>
        )}
      </div>

      {/* Footer Info & Honest Data Stamp */}
      <div className="px-3 sm:px-4 py-2 bg-slate-50 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-500">
        <div className="flex items-center gap-1.5">
          <Clock className="w-3 h-3 text-slate-400 shrink-0" />
          <span>
            {t.rateTimestamp}: <strong className="text-slate-700 font-mono">{formatObservationDate(currency.lastUpdated)}</strong>
          </span>
        </div>

        <div className="flex items-center gap-1.5 font-mono text-[10px]">
          <Layers className="w-3 h-3 text-slate-400 shrink-0" />
          <span>
            {t.liveObservations}: <strong className="text-slate-700">{filteredObservations.length}</strong>
          </span>
        </div>
      </div>
    </div>
  );
};
