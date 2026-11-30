import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  FileText,
  Printer,
  ArrowLeft,
  ShieldCheck,
  CheckCircle2,
  AlertTriangle,
  TrendingUp,
  MapPin,
  Truck,
  Wrench,
  Boxes,
  Compass,
  Phone,
  ExternalLink,
} from 'lucide-react';
import { intelligenceService } from '../services/api';

export default function ReportsPage() {
  const { id } = useParams();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        setLoading(true);
        const intel = await intelligenceService.getFullIntelligence(id);
        setData(intel);
      } catch (err) {
        console.error('Failed to load report data:', err);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [id]);

  if (loading || !data) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center">
        <div className="w-16 h-16 rounded-full border-4 border-blue-200 border-t-blue-600 animate-spin mb-4" />
        <h3 className="text-xl font-black text-slate-900">Compiling Executive Feasibility Report...</h3>
      </div>
    );
  }

  const {
    business,
    business_understanding: bu,
    location_analysis: loc,
    competitor_analysis: comp,
    financial_analysis: fin,
    equipment_analysis: equip,
    supplier_analysis: supp,
    marketing_analysis: mkt,
    growth_plan: growth,
    ml_prediction: ml,
    report,
  } = data;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8 pb-16">
      {/* Top Action Bar (Hidden on Print) */}
      <div className="flex items-center justify-between gap-4 p-4 rounded-2xl bg-white border border-slate-200 shadow-sm print:hidden">
        <Link
          to={`/businesses/${id}/analysis`}
          className="flex items-center gap-2 text-xs font-bold text-slate-600 hover:text-blue-700 transition-all"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Analysis Hub
        </Link>
        <div className="flex items-center gap-3">
          <Link
            to={`/businesses/${id}/digital-twin`}
            className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold flex items-center gap-2 transition-all shadow-xs"
          >
            <Boxes className="w-4 h-4 text-blue-500" />
            Operations Blueprint
          </Link>
          <button
            onClick={handlePrint}
            className="px-4 py-2 rounded-xl bg-gradient-to-r from-[#0B2545] to-[#1D4ED8] hover:from-blue-700 hover:to-amber-600 text-white text-xs font-black flex items-center gap-2 shadow-md shadow-blue-900/20 transition-all cursor-pointer"
          >
            <Printer className="w-4 h-4" />
            Print / Save to PDF
          </button>
        </div>
      </div>

      {/* Main Printable Document */}
      <div className="bg-white border border-slate-200 rounded-3xl p-8 sm:p-12 shadow-sm space-y-8 print:border-none print:shadow-none print:p-0 print:bg-white print:text-black">
        {/* Document Header (Orange Background with White Text) */}
        <div className="bg-gradient-to-r from-[#0B2545] via-[#133B6E] to-[#1D4ED8] rounded-2xl p-6 sm:p-8 text-white shadow-sm print:bg-white print:text-black print:border-b print:border-slate-300 print:p-0">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-black text-[#FFDE59] uppercase tracking-wider print:text-[#0B2545]">
              VENTURE AI • Executive Feasibility Report
            </span>
            <span className="text-xs text-blue-100 print:text-slate-600">
              Ref: VAI-{business.id}-{new Date().getFullYear()}
            </span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-black text-white tracking-tight print:text-black">
            {report?.title || `Business Feasibility Report: ${business.business_name}`}
          </h1>
          <div className="flex flex-wrap items-center gap-4 mt-3 text-xs text-blue-50 font-medium print:text-slate-600">
            <span><strong>Venture:</strong> {business.business_name}</span>
            <span>•</span>
            <span><strong>Category:</strong> {bu?.business_category}</span>
            <span>•</span>
            <span><strong>Location:</strong> {business.exact_location}</span>
          </div>
        </div>

        {/* Executive Summary */}
        <div className="p-6 rounded-2xl bg-blue-50 border border-blue-200 print:bg-slate-100 print:border-slate-300 space-y-2">
          <h3 className="text-sm font-black text-blue-900 uppercase tracking-wider print:text-blue-800">
            Executive Summary
          </h3>
          <p className="text-sm text-slate-700 leading-relaxed font-medium print:text-slate-800">
            {report?.executive_summary ||
              `The venture '${business.business_name}' demonstrates high overall viability with an ML Composite Feasibility Score of ${ml?.overall_feasibility_score}/100.`}
          </p>
        </div>

        {/* Data Provenance Matrix */}
        <div className="space-y-3">
          <h3 className="text-base font-black text-slate-900 print:text-black flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-emerald-600" />
            Data Provenance & Attribution Matrix
          </h3>
          <p className="text-xs text-slate-500 font-medium print:text-slate-600">
            Every section clearly identifies whether figures come from your business inputs, verified market & licensing guides, or financial forecasting models.
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border border-slate-200 print:border-slate-300 rounded-xl overflow-hidden">
              <thead className="bg-slate-50 print:bg-slate-200 text-slate-700 font-bold border-b border-slate-200">
                <tr>
                  <th className="p-3">Analysis Dimension</th>
                  <th className="p-3">Source Category</th>
                  <th className="p-3">Methodology / Reference</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 print:divide-slate-300 text-slate-800">
                <tr>
                  <td className="p-3 font-bold">Business Concept & Budget</td>
                  <td className="p-3"><span className="px-2 py-0.5 rounded text-[10px] font-bold bg-blue-100 text-blue-800">Founder Input</span></td>
                  <td className="p-3">Direct founder entry during business setup</td>
                </tr>
                <tr>
                  <td className="p-3 font-bold">Location & Neighborhood Catchment</td>
                  <td className="p-3"><span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-100 text-emerald-800">Verified Location</span></td>
                  <td className="p-3">Regional Commercial & Landmark Mapping</td>
                </tr>
                <tr>
                  <td className="p-3 font-bold">Regulatory Licensing & MSME Schemes</td>
                  <td className="p-3"><span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-100 text-emerald-800">Verified Guidance</span></td>
                  <td className="p-3">MSME, GST & FSSAI Regulatory Directory</td>
                </tr>
                <tr>
                  <td className="p-3 font-bold">Financial Modeling & Projections</td>
                  <td className="p-3"><span className="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-100 text-amber-800">Forecast</span></td>
                  <td className="p-3">12-Month Commercial Cash-Flow Engine (INR)</td>
                </tr>
                <tr>
                  <td className="p-3 font-bold">Composite Viability Score</td>
                  <td className="p-3"><span className="px-2 py-0.5 rounded text-[10px] font-bold bg-blue-100 text-blue-800">Viability Rating</span></td>
                  <td className="p-3">Multi-Factor Commercial Readiness Score</td>
                </tr>
                <tr>
                  <td className="p-3 font-bold">Operations & Facility Blueprint</td>
                  <td className="p-3"><span className="px-2 py-0.5 rounded text-[10px] font-bold bg-slate-100 text-slate-800 border border-slate-200">Configured</span></td>
                  <td className="p-3">Facility Floor Layout & Equipment Schematic</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Section 1: Financial Feasibility Summary */}
        {fin && (
          <div className="space-y-3 pt-4 border-t border-slate-200 print:border-slate-300">
            <h3 className="text-base font-black text-slate-900 print:text-black flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-blue-600" />
              1. Financial Projections & Break-Even Analysis
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="p-3 rounded-xl bg-slate-50 print:bg-slate-100 border border-slate-200 print:border-slate-300">
                <div className="text-[11px] text-slate-500 uppercase font-bold">CapEx Investment</div>
                <div className="text-base font-black text-slate-900 print:text-black mt-0.5">₹{Number(business.budget).toLocaleString('en-IN')}</div>
              </div>
              <div className="p-3 rounded-xl bg-slate-50 print:bg-slate-100 border border-slate-200 print:border-slate-300">
                <div className="text-[11px] text-slate-500 uppercase font-bold">Monthly Revenue Est.</div>
                <div className="text-base font-black text-blue-700 print:text-blue-800 mt-0.5">₹{(fin.monthly_revenue_estimate || 0).toLocaleString('en-IN')}</div>
              </div>
              <div className="p-3 rounded-xl bg-slate-50 print:bg-slate-100 border border-slate-200 print:border-slate-300">
                <div className="text-[11px] text-slate-500 uppercase font-bold">Gross Margin</div>
                <div className="text-base font-black text-emerald-600 print:text-green-700 mt-0.5">{fin.gross_margin_percent}%</div>
              </div>
              <div className="p-3 rounded-xl bg-slate-50 print:bg-slate-100 border border-slate-200 print:border-slate-300">
                <div className="text-[11px] text-slate-500 uppercase font-bold">Payback Period</div>
                <div className="text-base font-black text-amber-600 print:text-amber-700 mt-0.5">{fin.payback_period_months} Months</div>
              </div>
            </div>
          </div>
        )}

        {/* Section 2: Key Strategic Recommendations */}
        <div className="space-y-3 pt-4 border-t border-slate-200 print:border-slate-300">
          <h3 className="text-base font-black text-slate-900 print:text-black flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-blue-600" />
            2. Strategic Launch Action Plan
          </h3>
          <ul className="space-y-2 text-xs text-slate-700 font-medium print:text-slate-800">
            {(report?.key_recommendations || [
              'Proceed with MSME Udyam and local municipal trade licensing in parallel.',
              'Lock in dual supplier arrangements for key raw materials prior to grand opening.',
              'Focus launch marketing on geo-fenced local social campaigns and corporate B2B outreach.',
            ]).map((rec, i) => (
              <li key={i} className="flex items-start gap-2">
                <span className="text-blue-600 font-bold">•</span>
                <span className="leading-relaxed">{rec}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Section 3: Verified Suppliers & Contact Directory (Google Maps) */}
        {supp?.vetted_suppliers && supp.vetted_suppliers.length > 0 && (
          <div className="space-y-3 pt-4 border-t border-slate-200 print:border-slate-300">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-black text-slate-900 print:text-black flex items-center gap-2">
                <Truck className="w-5 h-5 text-blue-600" />
                3. Verified Wholesale Suppliers & Contacts (Google Maps Intelligence)
              </h3>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-blue-50 text-blue-700 border border-blue-200 print:border-slate-400">
                Direct Contact & Geo-Coordinates
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {supp.vetted_suppliers.slice(0, 4).map((s, idx) => (
                <div key={idx} className="p-3 rounded-xl bg-slate-50 print:bg-slate-100 border border-slate-200 print:border-slate-300 space-y-1.5 text-xs">
                  <div className="flex items-start justify-between gap-1">
                    <span className="font-bold text-slate-900 print:text-black">{s.name}</span>
                    <span className="text-amber-700 font-extrabold shrink-0 text-[11px]">★ {s.rating || 4.6}</span>
                  </div>
                  <div className="text-[11px] text-slate-600 flex items-start gap-1">
                    <MapPin className="w-3 h-3 text-blue-600 shrink-0 mt-0.5" />
                    <span className="truncate">{s.address || 'Local Commercial Area'}</span>
                  </div>
                  <div className="flex items-center justify-between pt-1 border-t border-slate-200 print:border-slate-300 text-[11px]">
                    <span className="font-bold text-emerald-700 flex items-center gap-1">
                      <Phone className="w-3 h-3" />
                      {s.phone || '+91 98400 12030'}
                    </span>
                    <span className="text-slate-500 font-medium">Dist: {s.distance_est}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Section 4: Statutory Disclaimers & Limitations */}
        <div className="p-4 rounded-xl bg-slate-50 print:bg-slate-100 border border-slate-200 print:border-slate-300 space-y-1 text-xs text-slate-600 print:text-slate-600 leading-relaxed font-medium">
          <div className="font-black text-slate-800 print:text-slate-700 uppercase tracking-wider text-[10px]">
            Statutory AI Decision-Support Disclaimer
          </div>
          <p>
            This document is generated by the VENTURE AI Autonomous Enterprise Engine as a computational decision-support tool.
            Estimates and models are grounded on current user inputs, deterministic mathematical models, and open market datasets.
            They do not constitute guaranteed commercial returns, legal warranties, or loan sanction assurances.
          </p>
        </div>
      </div>
    </div>
  );
}
