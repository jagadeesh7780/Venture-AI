import React from 'react';
import { useAuth } from '../hooks/useAuth';
import { useNavigate } from 'react-router-dom';
import {
  ShieldCheck,
  TrendingUp,
  MapPin,
  CheckCircle2,
  Building2,
  FileText,
  LogOut,
} from 'lucide-react';

export default function SettingsPage() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <div className="max-w-5xl mx-auto space-y-6 pb-12">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#0B2545] via-[#133B6E] to-[#1D4ED8] rounded-3xl p-6 sm:p-8 text-white shadow-xl">
        <h1 className="text-2xl sm:text-3xl font-black tracking-tight">Account & Workspace Preferences</h1>
        <p className="text-sm text-blue-100 mt-1 font-medium">
          Manage your founder profile, security status, and active business planning modules
        </p>
      </div>

      {/* User Profile Card */}
      <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#0B2545] to-[#1D4ED8] flex items-center justify-center text-xl font-black text-[#FFDE59] shadow-md">
            {user?.full_name?.charAt(0)?.toUpperCase() || 'U'}
          </div>
          <div>
            <h3 className="text-lg font-black text-[#0B2545]">{user?.full_name || 'Founder'}</h3>
            <p className="text-xs text-slate-500 font-semibold">{user?.email || 'founder@ventureai.in'}</p>
            <span className="inline-flex items-center gap-1 mt-1.5 px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-[11px] font-bold">
              <CheckCircle2 className="w-3 h-3" /> Verified Account Session
            </span>
          </div>
        </div>

        <button
          onClick={logout}
          className="px-4 py-2.5 rounded-xl bg-red-50 hover:bg-red-600 text-red-600 hover:text-white border border-red-200 text-xs font-bold flex items-center gap-2 transition-all cursor-pointer self-start sm:self-center"
        >
          <LogOut className="w-4 h-4" />
          <span>Sign Out</span>
        </button>
      </div>

      {/* Active Workspace Modules */}
      <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-xs space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-[#1D4ED8]" />
            <h3 className="text-base font-black text-[#0B2545]">Platform Capabilities & Security</h3>
          </div>
          <span className="px-3 py-1 text-xs font-bold rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
            All Systems Operational
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div
            onClick={() => navigate('/dashboard/businesses')}
            className="p-4 rounded-2xl bg-slate-50 hover:bg-blue-50/40 border border-slate-200 flex items-start gap-3 cursor-pointer transition-colors"
          >
            <Building2 className="w-5 h-5 text-[#1D4ED8] shrink-0 mt-0.5" />
            <div>
              <div className="text-xs font-black text-[#0B2545]">Business Portfolio Sync</div>
              <div className="text-[11px] text-emerald-700 font-bold flex items-center gap-1 mt-0.5">
                <CheckCircle2 className="w-3 h-3" /> Cloud Synced & Private
              </div>
              <p className="text-xs text-slate-600 mt-1">Your business plans are securely saved to your personal account.</p>
            </div>
          </div>

          <div
            onClick={() => navigate('/dashboard/reports')}
            className="p-4 rounded-2xl bg-slate-50 hover:bg-blue-50/40 border border-slate-200 flex items-start gap-3 cursor-pointer transition-colors"
          >
            <TrendingUp className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
            <div>
              <div className="text-xs font-black text-[#0B2545]">INR Financial Forecasting</div>
              <div className="text-[11px] text-emerald-700 font-bold flex items-center gap-1 mt-0.5">
                <CheckCircle2 className="w-3 h-3" /> Active (12-Month Projections)
              </div>
              <p className="text-xs text-slate-600 mt-1">Cash flow, payback periods, and break-even scenarios calibrated in INR.</p>
            </div>
          </div>

          <div
            onClick={() => navigate('/dashboard/reports')}
            className="p-4 rounded-2xl bg-slate-50 hover:bg-blue-50/40 border border-slate-200 flex items-start gap-3 cursor-pointer transition-colors"
          >
            <FileText className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
            <div>
              <div className="text-xs font-black text-[#0B2545]">Licensing & Regulatory Guides</div>
              <div className="text-[11px] text-emerald-700 font-bold flex items-center gap-1 mt-0.5">
                <CheckCircle2 className="w-3 h-3" /> MSME, GST & FSSAI Covered
              </div>
              <p className="text-xs text-slate-600 mt-1">Curated checklists for registrations, municipal permits, and subsidies.</p>
            </div>
          </div>

          <div
            onClick={() => navigate('/dashboard/world')}
            className="p-4 rounded-2xl bg-slate-50 hover:bg-blue-50/40 border border-slate-200 flex items-start gap-3 cursor-pointer transition-colors"
          >
            <MapPin className="w-5 h-5 text-[#0E7490] shrink-0 mt-0.5" />
            <div>
              <div className="text-xs font-black text-[#0B2545]">Location & Market Intelligence</div>
              <div className="text-[11px] text-emerald-700 font-bold flex items-center gap-1 mt-0.5">
                <CheckCircle2 className="w-3 h-3" /> Connected (Area & Competitor Maps)
              </div>
              <p className="text-xs text-slate-600 mt-1">Interactive local catchment maps and supplier discovery around your site.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
