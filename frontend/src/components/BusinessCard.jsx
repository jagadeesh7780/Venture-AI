import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  IndianRupee,
  MapPin,
  Wrench,
  Edit3,
  Trash2,
  Sparkles,
  Boxes,
  FileText,
} from 'lucide-react';

export const BusinessCard = ({ business, onDelete }) => {
  const navigate = useNavigate();

  const formatCurrency = (val) => {
    const num = Number(val);
    if (isNaN(num)) return '₹0';
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(num);
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'Recent';
    try {
      const d = new Date(dateString);
      return d.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      });
    } catch {
      return dateString;
    }
  };

  const getEquipmentBadge = (status) => {
    switch (status) {
      case 'all':
        return {
          label: 'Fully Equipped',
          className: 'text-emerald-700 bg-emerald-50 border-emerald-200',
        };
      case 'some':
        return {
          label: 'Partially Equipped',
          className: 'text-blue-700 bg-blue-50 border-blue-200',
        };
      case 'none':
      default:
        return {
          label: 'Procurement Needed',
          className: 'text-amber-800 bg-amber-50 border-amber-200',
        };
    }
  };

  const eqBadge = getEquipmentBadge(business.equipment_status);

  return (
    <div className="bg-white border border-slate-200 hover:border-[#1D4ED8]/50 rounded-3xl p-5 sm:p-6 transition-all duration-300 shadow-xs hover:shadow-xl hover:shadow-blue-900/5 flex flex-col justify-between group">
      <div className="space-y-4">
        {/* Header: Title & Budget Badge */}
        <div className="flex items-start justify-between gap-3">
          <div className="space-y-1 min-w-0">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#1D4ED8] group-hover:scale-125 transition-transform shrink-0" />
              <h3 className="font-extrabold text-[#0B2545] text-base tracking-tight group-hover:text-[#1D4ED8] transition-colors truncate">
                {business.business_name || business.name}
              </h3>
            </div>
            <span className="inline-block text-[11px] text-slate-500 font-medium">
              Ref #{business.id} • {formatDate(business.created_at)}
            </span>
          </div>

          {/* Investment Budget */}
          <div className="px-3 py-1.5 rounded-xl bg-[#0B2545] text-[#FFDE59] text-xs font-black shrink-0 flex items-center gap-0.5 shadow-xs">
            <IndianRupee className="w-3.5 h-3.5" />
            <span>{formatCurrency(business.budget || business.investment_budget).replace('₹', '')}</span>
          </div>
        </div>

        {/* Business Description */}
        <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed font-medium">
          {business.description}
        </p>

        {/* Location & Surrounding Landmarks */}
        <div className="space-y-1.5 pt-3 border-t border-slate-100">
          <div className="flex items-center gap-2 text-xs text-slate-800">
            <MapPin className="w-3.5 h-3.5 text-[#1D4ED8] shrink-0" />
            <span className="truncate font-bold">{business.exact_location}</span>
          </div>
          {business.nearby_places && (
            <p className="text-[11px] text-slate-500 line-clamp-1 pl-5">
              Near: {business.nearby_places}
            </p>
          )}
        </div>

        {/* Status Badges */}
        <div className="flex flex-wrap items-center gap-2 pt-1">
          <span
            className={`text-[11px] font-bold px-2.5 py-0.5 rounded-lg border flex items-center gap-1 ${eqBadge.className}`}
          >
            <Wrench className="w-3 h-3" />
            {eqBadge.label}
          </span>

          <span className="text-[11px] font-bold text-[#0B2545] bg-slate-100 border border-slate-200 px-2.5 py-0.5 rounded-lg flex items-center gap-1">
            <Sparkles className="w-3 h-3 text-[#1D4ED8]" />
            {business.status === 'analyzed' ? 'Feasibility Ready' : '9 Modules Ready'}
          </span>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="pt-4 mt-3 border-t border-slate-100 space-y-2.5">
        {/* Main AI Feasibility Hub Launch Button */}
        <button
          onClick={() => navigate(`/businesses/${business.id}/analysis`)}
          className="w-full py-2.5 px-3 bg-gradient-to-r from-[#0B2545] via-[#133B6E] to-[#1D4ED8] hover:from-[#133B6E] hover:to-[#2563EB] text-white text-xs font-extrabold rounded-xl flex items-center justify-center gap-2 shadow-md shadow-blue-900/15 hover:shadow-lg transition-all cursor-pointer"
        >
          <Sparkles className="w-3.5 h-3.5 text-[#FFDE59]" />
          <span>Launch AI Feasibility Hub</span>
        </button>

        {/* Refined Quick Workspace Box After AI Feasibility Hub */}
        <div className="grid grid-cols-4 gap-1.5 bg-slate-50 p-1.5 rounded-xl border border-slate-200/80">
          <button
            onClick={() => navigate(`/businesses/${business.id}/digital-twin`)}
            className="px-2 py-1.5 bg-white hover:bg-[#0B2545] text-[#0B2545] hover:text-white border border-slate-200 hover:border-[#0B2545] text-[11px] font-bold rounded-lg flex items-center justify-center gap-1 transition-all cursor-pointer"
            title="View Operations Blueprint & Map"
          >
            <Boxes className="w-3.5 h-3.5 shrink-0" />
            <span>Blueprint</span>
          </button>

          <button
            onClick={() => navigate(`/businesses/${business.id}/report`)}
            className="px-2 py-1.5 bg-white hover:bg-[#1D4ED8] text-slate-700 hover:text-white border border-slate-200 hover:border-[#1D4ED8] text-[11px] font-bold rounded-lg flex items-center justify-center gap-1 transition-all cursor-pointer"
            title="View Printable Executive Report"
          >
            <FileText className="w-3.5 h-3.5 shrink-0" />
            <span>Report</span>
          </button>

          <button
            onClick={() => navigate(`/dashboard/businesses/${business.id}/edit`)}
            className="px-2 py-1.5 bg-white hover:bg-emerald-600 text-slate-700 hover:text-white border border-slate-200 hover:border-emerald-600 text-[11px] font-bold rounded-lg flex items-center justify-center gap-1 transition-all cursor-pointer"
            title="Edit Business Details"
          >
            <Edit3 className="w-3.5 h-3.5 shrink-0" />
            <span>Edit</span>
          </button>

          <button
            onClick={() => onDelete(business)}
            className="px-2 py-1.5 bg-white hover:bg-red-600 text-red-600 hover:text-white border border-red-200 hover:border-red-600 text-[11px] font-bold rounded-lg flex items-center justify-center gap-1 transition-all cursor-pointer"
            title="Delete Business Record"
          >
            <Trash2 className="w-3.5 h-3.5 shrink-0" />
            <span>Delete</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default BusinessCard;
