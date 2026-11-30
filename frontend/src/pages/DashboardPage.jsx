import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { businessService } from '../services/api';
import BusinessCard from '../components/BusinessCard';
import Notification from '../components/Notification';
import {
  Plus,
  Building2,
  MapPin,
  Sparkles,
  ArrowRight,
  Loader2,
  AlertTriangle,
  TrendingUp,
  Briefcase,
  FileText,
  Boxes,
  Settings,
  Compass,
  ShieldCheck,
  Palette,
} from 'lucide-react';

const DASHBOARD_THEMES = {
  sapphire: {
    label: 'Sapphire Navy',
    heroBg: 'from-[#0B2545] via-[#133B6E] to-[#1D4ED8]',
    glow: 'bg-[#00F2DE]/20',
    cta: 'bg-[#FFDE59] hover:bg-[#ffe578] text-[#0B2545]',
    accentText: 'text-[#FFDE59]',
    dot: 'bg-[#1D4ED8]',
  },
  emerald: {
    label: 'Emerald Growth',
    heroBg: 'from-[#064E3B] via-[#047857] to-[#0D9488]',
    glow: 'bg-[#A7F3D0]/20',
    cta: 'bg-[#FEF08A] hover:bg-[#fef9c3] text-[#064E3B]',
    accentText: 'text-[#A7F3D0]',
    dot: 'bg-[#059669]',
  },
  royal: {
    label: 'Royal Indigo',
    heroBg: 'from-[#1E1B4B] via-[#3730A3] to-[#6D28D9]',
    glow: 'bg-[#F472B6]/20',
    cta: 'bg-[#FFDE59] hover:bg-[#ffe578] text-[#1E1B4B]',
    accentText: 'text-[#FDE047]',
    dot: 'bg-[#6D28D9]',
  },
};

const getCachedBusinesses = (userId) => {
  try {
    const key = userId ? `venture_local_businesses_${userId}` : 'venture_local_businesses_guest';
    const raw = localStorage.getItem(key);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

export const DashboardPage = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [themeKey, setThemeKey] = useState(() => localStorage.getItem('venture_dashboard_theme') || 'sapphire');
  const activeTheme = DASHBOARD_THEMES[themeKey] || DASHBOARD_THEMES.sapphire;

  const [businesses, setBusinesses] = useState(() => getCachedBusinesses(user?.id));
  const [loadingBusinesses, setLoadingBusinesses] = useState(() => getCachedBusinesses(user?.id).length === 0);
  const [notification, setNotification] = useState(null);

  // Delete modal state
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [businessToDelete, setBusinessToDelete] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const handleSelectTheme = (key) => {
    setThemeKey(key);
    localStorage.setItem('venture_dashboard_theme', key);
  };

  const fetchBusinesses = async () => {
    try {
      if (businesses.length === 0) setLoadingBusinesses(true);
      const data = await businessService.getBusinesses();
      setBusinesses(data || []);
    } catch (err) {
      console.error('Error fetching businesses:', err);
    } finally {
      setLoadingBusinesses(false);
    }
  };

  useEffect(() => {
    fetchBusinesses();
  }, [user?.id]);

  const handleDeletePrompt = (business) => {
    setBusinessToDelete(business);
    setDeleteModalOpen(true);
  };

  const handleConfirmDelete = async () => {
    if (!businessToDelete) return;
    try {
      setIsDeleting(true);
      await businessService.deleteBusiness(businessToDelete.id);
      setBusinesses((prev) => prev.filter((b) => b.id !== businessToDelete.id));
      setNotification({
        type: 'success',
        message: `Business "${businessToDelete.business_name || businessToDelete.name}" was deleted.`,
      });
      setDeleteModalOpen(false);
      setBusinessToDelete(null);
    } catch (err) {
      console.error('Error deleting business:', err);
      setNotification({
        type: 'error',
        message: err?.response?.data?.detail || 'Failed to delete business.',
      });
    } finally {
      setIsDeleting(false);
    }
  };

  const totalCapital = businesses.reduce((acc, curr) => {
    const val = parseFloat(curr.budget || curr.investment_budget || 0);
    return acc + (isNaN(val) ? 0 : val);
  }, 0);

  const latestBusiness = businesses[0] || null;
  const analyzedCount = businesses.filter((b) => b.status === 'analyzed').length;

  // Distinct Quick Links: every link routes to a unique, working destination
  const quickLinks = [
    {
      title: 'Create New Venture',
      subtitle: 'Start a fresh business plan',
      icon: Plus,
      path: '/dashboard/create',
      accent: 'from-[#0B2545] to-[#1D4ED8] text-white',
      badge: 'Wizard',
    },
    {
      title: 'My Businesses',
      subtitle: `Manage ${businesses.length} saved venture${businesses.length === 1 ? '' : 's'}`,
      icon: Briefcase,
      path: '/dashboard/businesses',
      accent: 'bg-blue-50 text-[#1D4ED8] border border-blue-200',
      badge: 'Portfolio',
    },
    {
      title: 'AI Feasibility Hub',
      subtitle: latestBusiness ? `Analyze ${latestBusiness.business_name || latestBusiness.name}` : 'Create a venture to analyze',
      icon: Sparkles,
      path: latestBusiness ? `/businesses/${latestBusiness.id}/analysis` : '/dashboard/create',
      accent: 'bg-emerald-50 text-emerald-700 border border-emerald-200',
      badge: '9 Modules',
    },
    {
      title: 'Operations Blueprints',
      subtitle: 'Floor plans & local catchment',
      icon: Boxes,
      path: '/dashboard/world',
      accent: 'bg-cyan-50 text-cyan-800 border border-cyan-200',
      badge: 'Layout',
    },
    {
      title: 'Executive Reports',
      subtitle: 'Investor briefs & PDF export',
      icon: FileText,
      path: '/dashboard/reports',
      accent: 'bg-amber-50 text-amber-800 border border-amber-200',
      badge: 'PDF Ready',
    },
    {
      title: 'Account & Security',
      subtitle: 'Profile & session preferences',
      icon: Settings,
      path: '/dashboard/settings',
      accent: 'bg-slate-100 text-slate-800 border border-slate-200',
      badge: 'Settings',
    },
  ];

  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      {/* Executive Welcome Hero Banner with Theme Switcher */}
      <div className={`bg-gradient-to-r ${activeTheme.heroBg} rounded-3xl p-6 sm:p-8 shadow-xl relative overflow-hidden text-white transition-all duration-300`}>
        <div className={`absolute top-0 right-0 w-96 h-96 ${activeTheme.glow} rounded-full blur-3xl pointer-events-none -mr-20 -mt-20`} />

        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/15 backdrop-blur-md border border-white/25 text-[#FFDE59] text-xs font-bold shadow-xs">
                <Sparkles className="w-3.5 h-3.5" />
                <span>VENTURE AI • Executive Planning Hub</span>
              </div>

              {/* 1-Click Dashboard Color Theme Switcher */}
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/20 border border-white/15 text-[11px] font-bold">
                <Palette className="w-3.5 h-3.5 text-white/80" />
                {Object.entries(DASHBOARD_THEMES).map(([k, t]) => (
                  <button
                    key={k}
                    type="button"
                    onClick={() => handleSelectTheme(k)}
                    title={`Switch to ${t.label} theme`}
                    className={`px-2 py-0.5 rounded-full transition-all cursor-pointer flex items-center gap-1 ${
                      themeKey === k ? 'bg-white text-slate-900 shadow-xs' : 'text-white/75 hover:text-white'
                    }`}
                  >
                    <span className={`w-2 h-2 rounded-full ${t.dot}`} />
                    <span className="hidden sm:inline">{t.label.split(' ')[0]}</span>
                  </button>
                ))}
              </div>
            </div>

            <h1 className="text-2xl sm:text-4xl font-black text-white tracking-tight">
              Welcome back, <span className={activeTheme.accentText}>{user?.full_name?.split(' ')[0] || 'Founder'}</span>
            </h1>
            <p className="text-sm text-white/85 max-w-xl leading-relaxed font-medium">
              Evaluate business locations, review local competition, plan equipment budgets, and build 12-month INR profit projections in one place.
            </p>
          </div>

          <button
            onClick={() => navigate('/dashboard/create')}
            className={`px-6 py-3.5 rounded-2xl ${activeTheme.cta} font-black text-sm shadow-xl flex items-center gap-2 shrink-0 transition-all cursor-pointer hover:scale-[1.03] active:scale-95`}
          >
            <Plus className="w-4 h-4 stroke-[3]" />
            <span>Create New Business</span>
          </button>
        </div>

        {/* Glassmorphic Portfolio KPI Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 mt-7">
          <div className="rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 p-4">
            <div className="text-[11px] font-bold text-white/75 uppercase tracking-wider">Active Ventures</div>
            <div className="text-2xl sm:text-3xl font-black text-white mt-1">{businesses.length}</div>
          </div>
          <div className="rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 p-4">
            <div className="text-[11px] font-bold text-white/75 uppercase tracking-wider">Total Capital Planned</div>
            <div className={`text-xl sm:text-2xl font-black ${activeTheme.accentText} mt-1 truncate`}>₹{totalCapital.toLocaleString('en-IN')}</div>
          </div>
          <div className="rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 p-4">
            <div className="text-[11px] font-bold text-white/75 uppercase tracking-wider">Completed Reviews</div>
            <div className="text-xl sm:text-2xl font-black text-white mt-1">
              {analyzedCount} <span className="text-sm font-semibold text-white/70">/ {businesses.length}</span>
            </div>
          </div>
          <div className="rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 p-4">
            <div className="text-[11px] font-bold text-white/75 uppercase tracking-wider">Market Readiness</div>
            <div className="text-xs sm:text-sm font-bold text-[#00F2DE] mt-2 flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#00F2DE] animate-pulse shrink-0"></span> Live Insights Ready
            </div>
          </div>
        </div>
      </div>

      {/* Quick Links Bar (Each link goes to a unique, working destination) */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-base sm:text-lg font-black text-[#0B2545]">Quick Links</h2>
          <span className="text-xs text-slate-500 font-semibold">Direct access to every workspace tool</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {quickLinks.map((ql) => {
            const Icon = ql.icon;
            return (
              <button
                key={ql.title}
                onClick={() => navigate(ql.path)}
                className="group text-left bg-white hover:bg-slate-50/80 border border-slate-200 hover:border-[#1D4ED8]/50 rounded-2xl p-4 shadow-xs hover:shadow-md transition-all flex items-center justify-between gap-3 cursor-pointer"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${ql.accent.includes('from-') ? `bg-gradient-to-br ${ql.accent}` : ql.accent}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-extrabold text-[#0B2545] group-hover:text-[#1D4ED8] transition-colors truncate">
                        {ql.title}
                      </span>
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 shrink-0">
                        {ql.badge}
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 font-medium truncate mt-0.5">{ql.subtitle}</p>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-[#1D4ED8] group-hover:translate-x-0.5 transition-all shrink-0" />
              </button>
            );
          })}
        </div>
      </div>

      {/* Business Planning Highlights */}
      <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-xs space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-[#0B2545] text-[#FFDE59] flex items-center justify-center">
              <Compass className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-black text-[#0B2545]">Business Intelligence Overview</h2>
              <p className="text-xs text-slate-500 font-medium">Live planning capabilities available across all your ventures</p>
            </div>
          </div>
          <span className="text-xs text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full font-bold flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            All Tools Ready
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div
            onClick={() => navigate(latestBusiness ? `/businesses/${latestBusiness.id}/digital-twin` : '/dashboard/world')}
            className="p-4 rounded-2xl bg-slate-50 hover:bg-blue-50/50 border border-slate-200 hover:border-blue-300 flex items-start gap-3.5 transition-all cursor-pointer"
          >
            <div className="p-2.5 rounded-xl bg-[#0B2545] text-[#00F2DE] shadow-xs">
              <MapPin className="w-5 h-5" />
            </div>
            <div>
              <div className="text-[11px] text-slate-500 font-bold uppercase tracking-wider">Location & Catchment</div>
              <div className="text-base font-extrabold text-[#0B2545] mt-0.5">Area & Competitor Map</div>
              <div className="text-xs text-slate-600 font-medium mt-1">
                Inspect customer demand, landmarks & local rivals
              </div>
            </div>
          </div>

          <div
            onClick={() => navigate(latestBusiness ? `/businesses/${latestBusiness.id}/analysis` : '/dashboard/create')}
            className="p-4 rounded-2xl bg-slate-50 hover:bg-emerald-50/50 border border-slate-200 hover:border-emerald-300 flex items-start gap-3.5 transition-all cursor-pointer"
          >
            <div className="p-2.5 rounded-xl bg-emerald-600 text-white shadow-xs">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <div className="text-[11px] text-slate-500 font-bold uppercase tracking-wider">Licensing & Readiness</div>
              <div className="text-base font-extrabold text-[#0B2545] mt-0.5">9-Module Feasibility</div>
              <div className="text-xs text-slate-600 font-medium mt-1">
                MSME, GST, FSSAI permits & supplier sourcing
              </div>
            </div>
          </div>

          <div
            onClick={() => navigate('/dashboard/reports')}
            className="p-4 rounded-2xl bg-slate-50 hover:bg-amber-50/50 border border-slate-200 hover:border-amber-300 flex items-start gap-3.5 transition-all cursor-pointer"
          >
            <div className="p-2.5 rounded-xl bg-amber-500 text-white shadow-xs">
              <TrendingUp className="w-5 h-5" />
            </div>
            <div>
              <div className="text-[11px] text-slate-500 font-bold uppercase tracking-wider">Financial Forecast</div>
              <div className="text-base font-extrabold text-[#0B2545] mt-0.5">12-Month INR Outlook</div>
              <div className="text-xs text-slate-600 font-medium mt-1">
                Monthly cash flow, margins & payback timeline
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Ventures Portfolio Section */}
      <div className="space-y-4">
        <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="text-lg sm:text-xl font-black text-[#0B2545] tracking-tight">Your Businesses & Operations</h2>
            <p className="text-xs text-slate-500 mt-0.5 font-medium">
              Open the AI Feasibility Hub, inspect Facility Blueprints, or export Executive Reports
            </p>
          </div>
          <button
            onClick={() => navigate('/dashboard/businesses')}
            className="self-start sm:self-center px-4 py-2 bg-[#0B2545] hover:bg-[#1D4ED8] text-white text-xs font-bold rounded-xl transition-all flex items-center gap-1.5 cursor-pointer shadow-xs"
          >
            <span>View All Ventures</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {loadingBusinesses ? (
          <div className="flex flex-col items-center justify-center p-12 bg-white rounded-3xl border border-slate-200 shadow-xs">
            <Loader2 className="w-8 h-8 text-[#1D4ED8] animate-spin mb-2" />
            <div className="text-xs text-slate-600 font-semibold">Loading your businesses...</div>
          </div>
        ) : businesses.length === 0 ? (
          <div className="text-center p-12 bg-white rounded-3xl border border-slate-200 shadow-xs space-y-4">
            <div className="w-16 h-16 rounded-2xl bg-blue-50 border border-blue-200 flex items-center justify-center text-[#1D4ED8] mx-auto shadow-xs">
              <Building2 className="w-8 h-8" />
            </div>
            <div className="space-y-1">
              <h3 className="text-base font-bold text-[#0B2545]">No Businesses Added Yet</h3>
              <p className="text-xs text-slate-500 max-w-sm mx-auto">
                Create your first business profile to generate location maps, equipment checklists, and 12-month financial projections.
              </p>
            </div>
            <button
              onClick={() => navigate('/dashboard/create')}
              className="px-5 py-2.5 bg-gradient-to-r from-[#0B2545] to-[#1D4ED8] hover:from-[#133B6E] hover:to-[#2563EB] text-white text-xs font-bold rounded-xl shadow-lg inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Create Business</span>
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {businesses.map((business) => (
              <BusinessCard
                key={business.id}
                business={business}
                onDelete={handleDeletePrompt}
              />
            ))}
          </div>
        )}
      </div>

      {/* Delete Confirmation Modal */}
      {deleteModalOpen && businessToDelete && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="bg-white border border-slate-200 rounded-3xl max-w-md w-full p-6 shadow-2xl space-y-4">
            <div className="flex items-center gap-3 text-red-600">
              <AlertTriangle className="w-6 h-6 shrink-0" />
              <h3 className="text-base font-bold text-slate-900">Delete Business Record</h3>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              Are you sure you want to permanently delete{' '}
              <strong className="text-slate-900">{businessToDelete.business_name || businessToDelete.name}</strong>? All associated feasibility reports, financial forecasts, and facility records will be removed.
            </p>
            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                onClick={() => setDeleteModalOpen(false)}
                disabled={isDeleting}
                className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded-xl cursor-pointer"
              >
                Cancel
              </button>
              <button
                onClick={handleConfirmDelete}
                disabled={isDeleting}
                className="px-4 py-2 bg-red-600 hover:bg-red-500 text-white text-xs font-bold rounded-xl flex items-center gap-1.5 shadow-md shadow-red-600/20 cursor-pointer"
              >
                {isDeleting ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : null}
                <span>Delete Permanently</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Toast Notification */}
      {notification && (
        <Notification
          type={notification.type}
          message={notification.message}
          onClose={() => setNotification(null)}
        />
      )}
    </div>
  );
};

export default DashboardPage;
