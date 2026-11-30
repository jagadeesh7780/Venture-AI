import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { businessService } from '../services/api';
import {
  Boxes,
  MapPin,
  Wrench,
  Plus,
  Compass,
  Edit3,
  ArrowRight,
  Loader2,
  Building2,
} from 'lucide-react';

export const OperationsHubPage = () => {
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
        console.error('Error loading operations deck:', err);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const equipmentBadge = (status) => {
    if (status === 'all') return { label: 'Fully Equipped', style: 'bg-emerald-50 text-emerald-700 border-emerald-200' };
    if (status === 'some') return { label: 'Partially Equipped', style: 'bg-blue-50 text-blue-700 border-blue-200' };
    return { label: 'Procurement Needed', style: 'bg-amber-50 text-amber-800 border-amber-200' };
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Executive Header */}
      <div className="bg-gradient-to-r from-[#0B2545] via-[#0F3D5E] to-[#0E7490] rounded-3xl p-6 sm:p-8 text-white shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-72 h-72 bg-[#00F2DE]/15 rounded-full blur-3xl pointer-events-none -mr-16 -mt-16" />
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 border border-white/25 text-[#00F2DE] text-xs font-bold">
              <Boxes className="w-3.5 h-3.5" />
              <span>Operations & Facility Deck</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black tracking-tight">
              Facility Blueprints & Location Ecosystems
            </h1>
            <p className="text-sm text-cyan-50 max-w-2xl font-medium">
              Inspect floor space layouts, equipment readiness, nearby suppliers, and local customer clusters for each business.
            </p>
          </div>
          <button
            onClick={() => navigate('/dashboard/create')}
            className="px-5 py-3 rounded-xl bg-[#00F2DE] hover:bg-[#3df7e7] text-[#0B2545] font-black text-xs sm:text-sm shadow-lg flex items-center gap-2 shrink-0 cursor-pointer transition-all"
          >
            <Plus className="w-4 h-4 stroke-[3]" />
            <span>Add Facility Plan</span>
          </button>
        </div>
      </div>

      {loading ? (
        <div className="bg-white border border-slate-200 rounded-3xl p-12 text-center shadow-xs">
          <Loader2 className="w-8 h-8 text-[#0E7490] animate-spin mx-auto mb-2" />
          <p className="text-xs font-semibold text-slate-600">Loading facility blueprints...</p>
        </div>
      ) : businesses.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-3xl p-12 text-center shadow-xs space-y-4">
          <Building2 className="w-10 h-10 text-[#0E7490] mx-auto" />
          <h3 className="text-lg font-black text-[#0B2545]">No Facility Blueprints Yet</h3>
          <p className="text-xs text-slate-500 max-w-md mx-auto">
            Add a business venture with location and equipment details to unlock interactive floor plans and local area blueprints.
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
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {businesses.map((biz) => {
            const eq = equipmentBadge(biz.equipment_status);
            return (
              <div
                key={biz.id}
                className="bg-white border border-slate-200 hover:border-[#0E7490]/50 rounded-2xl p-5 shadow-xs hover:shadow-md transition-all flex flex-col justify-between gap-4"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className={`text-[11px] font-bold px-2.5 py-0.5 rounded-md border ${eq.style}`}>
                      {eq.label}
                    </span>
                    <span className="text-xs font-bold text-slate-400">#{biz.id}</span>
                  </div>
                  <h3 className="text-base font-black text-[#0B2545]">{biz.business_name || biz.name}</h3>
                  <div className="flex items-start gap-2 text-xs text-slate-600 font-medium">
                    <MapPin className="w-3.5 h-3.5 text-[#0E7490] shrink-0 mt-0.5" />
                    <span>{biz.exact_location}</span>
                  </div>
                  {biz.nearby_places && (
                    <div className="flex items-start gap-2 text-[11px] text-slate-500">
                      <Compass className="w-3.5 h-3.5 text-slate-400 shrink-0 mt-0.5" />
                      <span className="line-clamp-2">{biz.nearby_places}</span>
                    </div>
                  )}
                  <div className="flex items-center gap-2 text-xs text-slate-700 font-semibold pt-1">
                    <Wrench className="w-3.5 h-3.5 text-[#1D4ED8]" />
                    <span>{(biz.equipment_owned || []).length} owned equipment items listed</span>
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-100 flex items-center gap-2">
                  <button
                    onClick={() => navigate(`/businesses/${biz.id}/digital-twin`)}
                    className="flex-1 py-2.5 px-3 rounded-xl bg-gradient-to-r from-[#0B2545] to-[#0E7490] hover:from-[#133B6E] hover:to-[#0891B2] text-white text-xs font-extrabold flex items-center justify-center gap-1.5 cursor-pointer transition-all"
                  >
                    <Boxes className="w-3.5 h-3.5" />
                    <span>Open Blueprint</span>
                  </button>
                  <button
                    onClick={() => navigate(`/dashboard/businesses/${biz.id}/edit`)}
                    className="py-2.5 px-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold flex items-center gap-1 cursor-pointer transition-all"
                    title="Edit Equipment & Location"
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                    <span>Edit</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default OperationsHubPage;
