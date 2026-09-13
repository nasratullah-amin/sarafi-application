import React from 'react';
import { CheckCircle2, Clock, AlertTriangle, XCircle, ArrowRightLeft, ShieldCheck } from 'lucide-react';
import { TransactionStatus } from '../../types/finance';
import { useApp } from '../../context/AppContext';

interface StatusBadgeProps {
  status: TransactionStatus | 'balanced' | 'discrepancy' | 'verified' | 'pending' | 'rejected' | 'investigating' | 'resolved' | 'approved_adjustment' | 'active';
  label?: string;
  size?: 'sm' | 'md';
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({ status, label, size = 'sm' }) => {
  const { t } = useApp();

  const getLocalizedDefaultLabel = () => {
    switch (status) {
      case 'completed':
        return t.statusCompleted;
      case 'balanced':
        return t.statusBalanced;
      case 'verified':
        return t.statusVerified;
      case 'resolved':
        return t.statusResolved;
      case 'active':
        return t.statusActive;
      case 'pending_approval':
        return t.statusPendingApproval;
      case 'pending_review':
        return t.statusPendingReview;
      case 'pending':
        return t.statusPending;
      case 'draft':
        return t.statusDraft;
      case 'investigating':
        return t.statusInvestigating;
      case 'discrepancy':
        return t.statusDiscrepancy;
      case 'rejected':
        return t.statusRejected;
      case 'cancelled':
        return t.statusCancelled;
      case 'reversed':
        return t.statusReversed;
      case 'authorized':
        return t.statusAuthorized;
      case 'approved_adjustment':
        return t.statusApprovedAdjustment;
      default:
        return status.replace(/_/g, ' ').toUpperCase();
    }
  };

  const displayLabel = label || getLocalizedDefaultLabel();

  const getStyle = () => {
    switch (status) {
      case 'completed':
      case 'balanced':
      case 'verified':
      case 'resolved':
      case 'active':
        return {
          bg: 'bg-emerald-50 text-emerald-700 border-emerald-200',
          icon: <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />,
        };
      case 'pending_approval':
      case 'pending':
      case 'draft':
      case 'investigating':
      case 'pending_review':
        return {
          bg: 'bg-amber-50 text-amber-800 border-amber-200',
          icon: <Clock className="w-3.5 h-3.5 text-amber-600 shrink-0" />,
        };
      case 'discrepancy':
      case 'rejected':
      case 'cancelled':
        return {
          bg: 'bg-rose-50 text-rose-700 border-rose-200',
          icon: <AlertTriangle className="w-3.5 h-3.5 text-rose-600 shrink-0" />,
        };
      case 'reversed':
        return {
          bg: 'bg-slate-100 text-slate-700 border-slate-300',
          icon: <ArrowRightLeft className="w-3.5 h-3.5 text-slate-600 shrink-0" />,
        };
      case 'authorized':
      case 'approved_adjustment':
        return {
          bg: 'bg-blue-50 text-blue-700 border-blue-200',
          icon: <ShieldCheck className="w-3.5 h-3.5 text-blue-600 shrink-0" />,
        };
      default:
        return {
          bg: 'bg-gray-100 text-gray-700 border-gray-200',
          icon: <Clock className="w-3.5 h-3.5 text-gray-500 shrink-0" />,
        };
    }
  };

  const style = getStyle();
  const sizeClasses = size === 'sm' ? 'px-2 py-0.5 text-xs' : 'px-2.5 py-1 text-xs font-semibold';

  return (
    <span
      className={`inline-flex items-center gap-1.5 font-medium border rounded-md uppercase tracking-wider ${style.bg} ${sizeClasses}`}
    >
      {style.icon}
      <span>{displayLabel}</span>
    </span>
  );
};
