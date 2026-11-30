import React, { useState } from 'react';
import { Building2, FileText, IndianRupee, Info, Layers, Sparkles, Check, Loader2 } from 'lucide-react';
import api from '../services/api';

const CATEGORY_OPTIONS = [
  { id: 'Boutique & Fashion', label: 'Boutique & Fashion Design', key: 'boutique' },
  { id: 'Cafe & Coffee Roastery', label: 'Artisanal Cafe & Coffee Roastery', key: 'cafe' },
  { id: 'Bakery & Confectionery', label: 'Bakery & Confectionery', key: 'bakery' },
  { id: 'Restaurant & Eatery', label: 'Fine Dining & Restaurant', key: 'restaurant' },
  { id: 'Gym & Fitness Arena', label: 'Gym & Fitness Arena', key: 'gym' },
  { id: 'Salon & Luxury Spa', label: 'Unisex Salon & Luxury Spa', key: 'salon' },
  { id: 'Supermarket & Grocery', label: 'Supermarket & Grocery', key: 'supermarket' },
  { id: 'Medical Clinic & Health', label: 'Medical Clinic & Diagnostic Hub', key: 'clinic' },
  { id: 'Electronics & Mobile Tech', label: 'Electronics & Mobile Device Store', key: 'tech' },
  { id: 'Automobile Service Garage', label: 'Automobile Service & Detailing Garage', key: 'auto' },
  { id: 'Pharmacy & Medical Store', label: 'Pharmacy & Health Chemist', key: 'pharmacy' },
  { id: 'Commercial Laundry & Cleaners', label: 'Commercial Laundry & Laundromat', key: 'laundry' },
];

const NAME_SUGGESTIONS = {
  'boutique': [
    'Aura Designer Studio',
    'Velvet & Silk Boutique',
    'Elegance Couture House',
    'The Royal Loom Boutique',
    'Urban Chic Fashion Studio',
  ],
  'cafe': [
    'Apex Artisanal Roastery',
    'Brew & Bean Lounge',
    'Amber Roast Coffee Bar',
    'The Daily Grind Cafe',
    'Velvet Cup Espresso Hub',
  ],
  'bakery': [
    'Golden Crust Artisan Bakehouse',
    'Sweet Brioche Patisserie',
    'The Oven Hearth Bakery',
    'Flour & Frosting Studio',
    'Cinnamon Twist Bakehouse',
  ],
  'restaurant': [
    'Saffron Spice Kitchen',
    'The Grand Feast Bistro',
    'Urban Table Fine Dining',
    'Olive & Thyme Grill',
    'Copper Pot Multi-Cuisine',
  ],
  'gym': [
    'IronCore Fitness Arena',
    'Pulse Performance Gym',
    'Titan Strength Club',
    'Apex Athletic Studio',
    'Vanguard Crossfit Arena',
  ],
  'salon': [
    'Luxe Glow Salon & Spa',
    'Velvet Touch Hair Studio',
    'Aura Aesthetics & Lounge',
    'Elegance Wellness Spa',
    'Crown & Scissors Studio',
  ],
  'supermarket': [
    'FreshHarvest Supermarket',
    'Metro Basket Daily Mart',
    'GreenLeaf Organic Grocers',
    'Prime Mart Express',
    'Urban Pantry Hypermarket',
  ],
  'clinic': [
    'CarePlus Family Clinic',
    'Apex Diagnostic & Wellness',
    'LifeLine Health Center',
    'Vitality Medical Hub',
    'PulseCare Diagnostic Center',
  ],
  'tech': [
    'TechPulse Electronics',
    'SmartFix Mobile & Laptop Hub',
    'Apex Digital Gizmo Store',
    'NextGen Gadget Lounge',
    'PixelCraft Device Studio',
  ],
  'auto': [
    'SpeedCraft Auto Garage',
    'Apex Precision Motors',
    'DriveCare Service Studio',
    'TurboTech Auto Detailing',
    'TorqueMaster Mechanics',
  ],
  'pharmacy': [
    'CarePlus Pharmacy & Wellness',
    'Apex MedStore & Diagnostics',
    'LifeLine Health Chemist',
    'VitalRx Pharmacy Lounge',
    'PrimeCare Medical Dispensary',
  ],
  'laundry': [
    'SparkleWash Commercial Laundromat',
    'SpeedySteam Dry Cleaners',
    'FabricCare Eco Laundry',
    'The Pressing Hub',
    'LuxeClean Garment Care',
  ],
};

export const BusinessInformationForm = ({ formData, onChange, errors }) => {
  const [isGeneratingDesc, setIsGeneratingDesc] = useState(false);
  const [isGeneratingAll, setIsGeneratingAll] = useState(false);
  const [aiNotice, setAiNotice] = useState(null);
  const selectedCat = formData.category || 'Boutique & Fashion';

  // Find matching suggestions key
  const catObj = CATEGORY_OPTIONS.find((c) => c.id === selectedCat || c.label === selectedCat);
  const currentKey = catObj ? catObj.key : 'boutique';
  const suggestions = NAME_SUGGESTIONS[currentKey] || NAME_SUGGESTIONS['boutique'];

  // Curated category description templates
  const CATEGORY_DESCRIPTIONS = {
    boutique: (name) =>
      `A premier bespoke fashion atelier and luxury designer boutique (${name || 'Boutique'}) specializing in custom ethnic wear, contemporary silhouettes, and haute couture bridal alterations, engineered for high gross margins and personalized fitting experiences.`,
    cafe: (name) =>
      `An artisanal specialty micro-roastery and European-style cafe (${name || 'Artisanal Cafe'}) dedicated to single-origin brews, handcrafted espresso beverages, and gourmet baked pastries, designed as a collaborative neighborhood hub.`,
    bakery: (name) =>
      `An artisanal bakehouse and confectionery studio (${name || 'Artisan Bakehouse'}) producing oven-fresh sourdough loaves, European laminated viennoiserie, and customized celebration cakes with pure ingredients.`,
    restaurant: (name) =>
      `An upscale contemporary dining restaurant (${name || 'Fine Restaurant'}) delivering chef-curated regional culinary specialties, signature multicuisine delicacies, and an ambient hospitality experience optimized for high-throughput dine-in and online delivery.`,
    gym: (name) =>
      `A high-performance athletic club and community fitness center (${name || 'Fitness Arena'}) featuring resistance machinery, Olympic free weights, functional metabolic conditioning zones, and personalized training programs.`,
    salon: (name) =>
      `A luxury unisex beauty salon and wellness spa (${name || 'Luxe Spa'}) offering transformative hair styling, advanced aesthetic skin therapies, and restorative treatments in an elevated, tranquil ambiance.`,
    supermarket: (name) =>
      `A contemporary tech-enabled supermarket and fresh produce grocery market (${name || 'Daily Mart'}) delivering high-velocity daily staples, organic goods, and household merchandise with rapid checkout and optimized aisle merchandising.`,
    clinic: (name) =>
      `A modern multi-specialty outpatient medical clinic and diagnostic center (${name || 'Family Clinic'}) offering compassionate primary healthcare, advanced pathology investigations, and preventive wellness checkups.`,
    tech: (name) =>
      `An innovative next-generation electronics and smart device hub (${name || 'Digital Store'}) providing verified OEM smartphones, computing hardware, accessories, and certified chip-level repair diagnostics.`,
    auto: (name) =>
      `A full-service automotive maintenance, precision mechanical repair, and premium aesthetic detailing workshop (${name || 'Auto Garage'}) equipped with hydraulic vehicle lifts and computerized diagnostic scanners.`,
    pharmacy: (name) =>
      `A licensed healthcare dispensary and modern community pharmacy (${name || 'Health Pharmacy'}) providing 100% authentic prescription medications, cold-chain biologics, surgical wellness supplies, and daily health consumables.`,
    laundry: (name) =>
      `An eco-friendly commercial laundromat, dry-cleaning, and garment finishing center (${name || 'Laundromat'}) featuring high-capacity automated washer-extractors and utility steam vacuum presses.`,
  };

  const getTemplateDescription = (catKey, name) => {
    const generator = CATEGORY_DESCRIPTIONS[catKey] || CATEGORY_DESCRIPTIONS.boutique;
    return generator(name);
  };

  const handleSelectName = (name) => {
    onChange({ target: { name: 'business_name', value: name } });
    if (!formData.description || formData.description.trim().length === 0) {
      const desc = getTemplateDescription(currentKey, name);
      onChange({ target: { name: 'description', value: desc } });
    }
  };

  const handleSelectCategory = (cat) => {
    onChange({ target: { name: 'category', value: cat } });
  };

  // One-Click AI Name & Description Generator
  const handleGenerateAll = async () => {
    setIsGeneratingAll(true);
    setAiNotice(null);
    try {
      const resp = await api.post('/api/dataset/suggest-business', {
        category: selectedCat,
        budget: parseFloat(formData.budget) || 0,
      });

      if (resp?.data?.recommended_name && resp?.data?.description) {
        onChange({ target: { name: 'business_name', value: resp.data.recommended_name } });
        onChange({ target: { name: 'description', value: resp.data.description } });
        setAiNotice(`Generated "${resp.data.recommended_name}" and Business Description!`);
        return;
      }
    } catch (e) {
      // Fallback to rich local catalog
    } finally {
      setIsGeneratingAll(false);
    }

    // High-speed instant fallback from curated catalog
    const randomName = suggestions[Math.floor(Math.random() * suggestions.length)] || suggestions[0];
    const generatedDesc = getTemplateDescription(currentKey, randomName);
    onChange({ target: { name: 'business_name', value: randomName } });
    onChange({ target: { name: 'description', value: generatedDesc } });
    setAiNotice(`Generated "${randomName}" and tailored Business Description!`);
    setIsGeneratingAll(false);
  };

  const handleGenerateAIDescription = async () => {
    setIsGeneratingDesc(true);
    try {
      const resp = await api.post('/api/dataset/generate-description', {
        category: formData.category || 'Boutique & Fashion',
        business_name: formData.business_name || '',
        budget: parseFloat(formData.budget) || 0,
      });
      if (resp?.data?.description) {
        onChange({ target: { name: 'description', value: resp.data.description } });
      } else {
        const fallbackDesc = getTemplateDescription(currentKey, formData.business_name);
        onChange({ target: { name: 'description', value: fallbackDesc } });
      }
    } catch (err) {
      console.warn('AI description generate note:', err);
      const fallbackDesc = getTemplateDescription(currentKey, formData.business_name);
      onChange({ target: { name: 'description', value: fallbackDesc } });
    } finally {
      setIsGeneratingDesc(false);
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-[#0B2545] to-[#1D4ED8] text-white rounded-2xl p-4 sm:p-5 shadow-sm">
        <h3 className="text-base sm:text-lg font-black text-white flex items-center gap-2">
          <Building2 className="w-5 h-5 text-[#FFDE59]" />
          Business Information & Investment
        </h3>
        <p className="text-xs text-blue-100 mt-1 font-medium">
          Provide the core details and startup capital budget for your proposed business.
        </p>
      </div>

      {/* 0. Business Category / Industry (Before Name) */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <label className="block text-xs font-bold text-slate-800 uppercase tracking-wider">
            Business Category / Industry <span className="text-[#1D4ED8]">*</span>
          </label>
          <span className="text-[11px] text-[#1D4ED8] font-bold">Select or specify industry</span>
        </div>
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#1D4ED8]">
            <Layers className="w-4 h-4" />
          </div>
          <select
            name="category"
            value={formData.category || 'Boutique & Fashion'}
            onChange={onChange}
            className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-10 pr-4 py-3 text-sm text-slate-900 focus:bg-white focus:outline-none focus:border-[#1D4ED8] focus:ring-2 focus:ring-blue-500/20 transition-all cursor-pointer font-medium"
          >
            {CATEGORY_OPTIONS.map((c) => (
              <option key={c.id} value={c.id} className="bg-white text-slate-900">
                {c.label}
              </option>
            ))}
          </select>
        </div>

        {/* Quick Category Suggestion Badges */}
        <div className="flex flex-wrap gap-1.5 pt-1">
          {CATEGORY_OPTIONS.slice(0, 5).map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => handleSelectCategory(c.id)}
              className={`px-2.5 py-1 text-xs rounded-lg border font-bold transition-all cursor-pointer ${
                formData.category === c.id
                  ? 'bg-[#0B2545] text-[#FFDE59] border-[#0B2545] shadow-xs'
                  : 'bg-blue-50 text-[#1D4ED8] border-blue-200 hover:bg-blue-100'
              }`}
            >
              {c.label.split(' ')[0]}
            </button>
          ))}
        </div>
      </div>

      {/* AI Auto-Complete Hub: Generate Business Name & Business Description */}
      <div className="p-4 bg-gradient-to-r from-blue-50 via-slate-50 to-indigo-50 border border-blue-200/80 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-xs">
        <div>
          <div className="text-xs font-black text-[#0B2545] flex items-center gap-1.5">
            <Sparkles className="w-4 h-4 text-[#1D4ED8]" />
            <span>AI Business Ideation & Auto-Fill</span>
          </div>
          <p className="text-[11px] text-slate-600 font-medium mt-0.5">
            Click to auto-generate an industry-tailored business name and description, or enter your own manually below.
          </p>
        </div>
        <button
          type="button"
          onClick={handleGenerateAll}
          disabled={isGeneratingAll}
          className="shrink-0 flex items-center justify-center gap-2 px-4 py-2 rounded-xl text-xs font-black bg-[#0B2545] hover:bg-[#133B6E] text-[#FFDE59] shadow-md transition-all cursor-pointer disabled:opacity-60"
        >
          {isGeneratingAll ? (
            <Loader2 className="w-3.5 h-3.5 animate-spin text-[#FFDE59]" />
          ) : (
            <Sparkles className="w-3.5 h-3.5 text-[#FFDE59]" />
          )}
          <span>{isGeneratingAll ? 'Generating...' : '✨ Generate Name & Description with AI'}</span>
        </button>
      </div>

      {aiNotice && (
        <div className="flex items-center gap-2 p-2.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold animate-in fade-in">
          <Check className="w-3.5 h-3.5 text-emerald-600 stroke-[3]" />
          <span>{aiNotice}</span>
        </div>
      )}

      {/* 1. Business Name */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <label className="block text-xs font-bold text-slate-800 uppercase tracking-wider">
            Business Name <span className="text-[#1D4ED8]">*</span>
          </label>
          <span className="text-[11px] text-slate-500">Type manually or click suggestion below</span>
        </div>
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
            <Building2 className="w-4 h-4" />
          </div>
          <input
            type="text"
            name="business_name"
            value={formData.business_name || ''}
            onChange={onChange}
            placeholder="e.g. Apex Artisanal Roastery & Cafe"
            className={`w-full bg-slate-50 border rounded-xl pl-10 pr-4 py-3 text-sm text-slate-900 placeholder-slate-400 focus:bg-white focus:outline-none transition-all font-medium ${
              errors?.business_name
                ? 'border-red-500 focus:ring-2 focus:ring-red-500/20'
                : 'border-slate-200 focus:border-[#1D4ED8] focus:ring-2 focus:ring-blue-500/20'
            }`}
          />
        </div>
        {errors?.business_name && (
          <p className="text-xs text-red-500 font-bold">{errors.business_name}</p>
        )}

        {/* Dynamic Name Suggestions Chips */}
        <div className="p-3.5 bg-slate-50 rounded-2xl border border-slate-200 space-y-1.5">
          <div className="text-[11px] font-bold text-[#0B2545] flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-[#1D4ED8]" />
            Recommended Business Names (Click to select & auto-describe):
          </div>
          <div className="flex flex-wrap gap-2 pt-1">
            {suggestions.map((name, i) => {
              const isSelected = formData.business_name === name;
              return (
                <button
                  key={i}
                  type="button"
                  onClick={() => handleSelectName(name)}
                  className={`flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-xl border transition-all cursor-pointer font-bold ${
                    isSelected
                      ? 'bg-[#0B2545] text-[#FFDE59] border-[#0B2545] shadow-md font-black'
                      : 'bg-white text-slate-700 border-slate-200 hover:border-[#1D4ED8] hover:text-[#1D4ED8] shadow-2xs'
                  }`}
                >
                  {isSelected && <Check className="w-3 h-3 text-[#FFDE59] stroke-[3]" />}
                  {name}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* 2. Business Description */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <label className="block text-xs font-bold text-slate-800 uppercase tracking-wider">
            Business Description <span className="text-[#1D4ED8]">*</span>
          </label>
          <button
            type="button"
            onClick={handleGenerateAIDescription}
            disabled={isGeneratingDesc}
            className="flex items-center gap-1.5 px-3 py-1 rounded-xl text-xs font-bold bg-gradient-to-r from-[#0B2545] to-[#1D4ED8] text-white shadow-md hover:opacity-95 transition-all disabled:opacity-60 cursor-pointer"
          >
            {isGeneratingDesc ? (
              <Loader2 className="w-3.5 h-3.5 animate-spin text-[#FFDE59]" />
            ) : (
              <Sparkles className="w-3.5 h-3.5 text-[#FFDE59]" />
            )}
            <span>{isGeneratingDesc ? 'Generating...' : 'Generate with AI'}</span>
          </button>
        </div>
        <div className="relative">
          <div className="absolute top-3.5 left-3.5 pointer-events-none text-slate-400">
            <FileText className="w-4 h-4" />
          </div>
          <textarea
            name="description"
            rows={4}
            value={formData.description || ''}
            onChange={onChange}
            placeholder="Specialty single-origin micro-roastery and European pastry cafe targeting young professionals and local residents."
            className={`w-full bg-slate-50 border rounded-xl pl-10 pr-4 py-3 text-sm text-slate-900 placeholder-slate-400 focus:bg-white focus:outline-none transition-all resize-none font-medium ${
              errors?.description
                ? 'border-red-500 focus:ring-2 focus:ring-red-500/20'
                : 'border-slate-200 focus:border-[#1D4ED8] focus:ring-2 focus:ring-blue-500/20'
            }`}
          />
        </div>
        {errors?.description && (
          <p className="text-xs text-red-500 font-bold">{errors.description}</p>
        )}
      </div>

      {/* 3. Investment Budget */}
      <div className="space-y-2">
        <label className="block text-xs font-bold text-slate-800 uppercase tracking-wider">
          Planned Investment Capital (₹ INR) <span className="text-[#1D4ED8]">*</span>
        </label>
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#1D4ED8]">
            <IndianRupee className="w-4 h-4 font-bold" />
          </div>
          <input
            type="number"
            step="1"
            min="1"
            name="budget"
            value={formData.budget || ''}
            onChange={onChange}
            placeholder="500000"
            className={`w-full bg-slate-50 border rounded-xl pl-10 pr-4 py-3 text-sm text-slate-900 placeholder-slate-400 focus:bg-white focus:outline-none transition-all font-bold ${
              errors?.budget
                ? 'border-red-500 focus:ring-2 focus:ring-red-500/20'
                : 'border-slate-200 focus:border-[#1D4ED8] focus:ring-2 focus:ring-blue-500/20'
            }`}
          />
        </div>
        {errors?.budget ? (
          <p className="text-xs text-red-500 font-bold">{errors.budget}</p>
        ) : (
          <div className="flex items-center gap-1.5 text-[11px] text-[#0B2545] bg-blue-50/70 border border-blue-200 p-3 rounded-xl font-medium">
            <Info className="w-3.5 h-3.5 shrink-0 text-[#1D4ED8]" />
            <span>
              Total startup capital (in Indian Rupees ₹) for setup, initial leases, interior fit-outs, and initial working inventory.
            </span>
          </div>
        )}
      </div>
    </div>
  );
};

export default BusinessInformationForm;
