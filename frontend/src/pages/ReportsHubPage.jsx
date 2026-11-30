import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { businessService } from '../services/api';
import {
  FileText,
  Sparkles,
  Plus,
  MapPin,
  IndianRupee,
  Printer,
  ArrowRight,
  Loader2,
  ShieldCheck,
  TrendingUp,
} from 'lucide-react';

export const ReportsHubPage = () => {
  const navigate = useNavigate();
  const [businesses, setBusinesses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        setLoading(true);
        const data = await businessService.getBusinesses();
        setBusinesses(data || []);
      } catch (err) {
        console.error('Error loading reports list:', err);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const totalCapital = businesses.reduce((acc, b) => acc + (Number(b.budget || b.investment_budget) || 0), 0);

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Executive Header */}
      <div className="bg-gradient-to-r from-[#0B2545] via-[#133B6E] to-[#1E40AF] rounded-3xl p-6 sm:p-8 text-white shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-72 h-72 bg-[#00F2DE]/10 rounded-full blur-3xl pointer-events-none -mr-16 -mt-16" />
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 border border-white/25 text-[#FFDE59] text-xs font-bold">
              <FileText className="w-3.5 h-3.5" />
              <span>Executive Feasibility Reports Center</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black tracking-tight">
              Investor-Ready Reports & Briefs
            </h1>
            <p className="text-sm text-blue-100 max-w-2xl font-medium">
              Open full business feasibility reports, review 12-month INR projections, and export clean PDF summaries for banks or partners.
            </p>
          </div>
          <button
            onClick={() => navigate('/dashboard/create')}
            className="px-5 py-3 rounded-xl bg-[#FFDE59] hover:bg-[#ffe578] text-[#0B2545] font-black text-xs sm:text-sm shadow-lg flex items-center gap-2 shrink-0 cursor-pointer transition-all"
          >
            <Plus className="w-4 h-4 stroke-[3]" />
            <span>New Venture Report</span>
          </button>
        </div>
      </div>

      {/* Summary Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs flex items-center gap-4">
          <div className="w-11 h-11 rounded-xl bg-blue-50 text-[#1D4ED8] border border-blue-200 flex items-center justify-center">
            <FileText className="w-5 h-5" />
          </div>
          <div>
            <div className="text-xs font-bold text-slate-500 uppercase">Available Reports</div>
            <div className="text-2xl font-black text-[#0B2545]">{businesses.length}</div>
          </div>
        </div>
        <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs flex items-center gap-4">
          <div className="w-11 h-11 rounded-xl bg-emerald-50 text-emerald-700 border border-emerald-200 flex items-center justify-center">
            <IndianRupee className="w-5 h-5" />
          </div>
          <div>
            <div className="text-xs font-bold text-slate-500 uppercase">Capital Modeled</div>
            <div className="text-2xl font-black text-emerald-700">₹{totalCapital.toLocaleString('en-IN')}</div>
          </div>
        </div>
        <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs flex items-center gap-4">
          <div className="w-11 h-11 rounded-xl bg-amber-50 text-amber-700 border border-amber-200 flex items-center justify-center">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div>
            <div className="text-xs font-bold text-slate-500 uppercase">Export Format</div>
            <div className="text-base font-black text-[#0B2545]">Print & PDF Ready</div>
          </div>
        </div>
      </div>

      {/* Reports List */}
      {loading ? (
        <div className="bg-white border border-slate-200 rounded-3xl p-12 text-center shadow-xs">
          <Loader2 className="w-8 h-8 text-[#1D4ED8] animate-spin mx-auto mb-2" />
          <p className="text-xs font-semibold text-slate-600">Loading your executive reports...</p>
        </div>
      ) : businesses.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-3xl p-12 text-center shadow-xs space-y-4">
          <FileText className="w-10 h-10 text-[#1D4ED8] mx-auto" />
          <h3 className="text-lg font-black text-[#0B2545]">No Reports Generated Yet</h3>
          <p className="text-xs text-slate-500 max-w-md mx-auto">
            Create your first business venture to generate a complete feasibility report, financial forecast, and compliance roadmap.
          </p>
          <button
            onClick={() => navigate('/dashboard/create')}
            className="px-5 py-2.5 bg-[#0B2545] hover:bg-[#133B6E] text-white text-xs font-bold rounded-xl inline-flex items-center gap-2 cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Create Business Plan</span>
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {businesses.map((biz) => (
            <div
              key={biz.id}
              className="bg-white border border-slate-200 hover:border-[#1D4ED8]/50 rounded-2xl p-5 shadow-xs hover:shadow-md transition-all flex flex-col justify-between gap-4"
            >
              <div className="space-y-2">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#1D4ED8] bg-blue-50 border border-blue-200 px-2.5 py-0.5 rounded-md">
                      {biz.category || 'Commercial Venture'}
                    </span>
                    <h3 className="text-lg font-black text-[#0B2545] mt-2">
                      {biz.business_name || biz.name}
                    </h3>
                  </div>
                  <div className="px-3 py-1.5 rounded-xl bg-[#0B2545] text-white text-xs font-black shrink-0">
                    ₹{Number(biz.budget || biz.investment_budget || 0).toLocaleString('en-IN')}
                  </div>
                </div>
                <p className="text-xs text-slate-600 line-clamp-2">{biz.description}</p>
                <div className="flex items-center gap-1.5 text-xs text-slate-500 font-medium pt-1">
                  <MapPin className="w-3.5 h-3.5 text-[#1D4ED8]" />
                  <span className="truncate">{biz.exact_location}</span>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center gap-2">
                <button
                  onClick={() => navigate(`/businesses/${biz.id}/report`)}
                  className="flex-1 py-2.5 px-3 rounded-xl bg-gradient-to-r from-[#0B2545] to-[#1D4ED8] hover:from-[#133B6E] hover:to-[#2563EB] text-white text-xs font-extrabold flex items-center justify-center gap-1.5 cursor-pointer transition-all"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>Open Executive Report</span>
                </button>
                <button
                  onClick={() => navigate(`/businesses/${biz.id}/analysis`)}
                  className="py-2.5 px-3 rounded-xl bg-slate-100 hover:bg-blue-50 text-[#0B2545] hover:text-[#1D4ED8] border border-slate-200 text-xs font-bold flex items-center gap-1 cursor-pointer transition-all"
                >
                  <TrendingUp className="w-3.5 h-3.5" />
                  <span>Feasibility</span>
                  <ArrowRight className="w-3 h-3" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ReportsHubPage;
