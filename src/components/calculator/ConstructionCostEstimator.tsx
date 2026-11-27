import React, { useState } from 'react';
import { RatesConfig } from '../../types';
import { useLanguage } from '../../context/LanguageContext';
import { Calculator, CheckCircle2, XCircle, AlertCircle, MessageSquare, ArrowRight, ShieldCheck } from 'lucide-react';

interface CostEstimatorProps {
  rates: RatesConfig;
  onBookSiteVisit: () => void;
}

export const ConstructionCostEstimator: React.FC<CostEstimatorProps> = ({
  rates,
  onBookSiteVisit,
}) => {
  const { language, t } = useLanguage();

  // Inputs
  const [plotArea, setPlotArea] = useState<number>(1200);
  const [floors, setFloors] = useState<number>(1);
  const [contractMode, setContractMode] = useState<'WITH_MATERIAL' | 'LABOUR_ONLY'>('WITH_MATERIAL');
  const [qualityGrade, setQualityGrade] = useState<'BASIC' | 'STANDARD' | 'PREMIUM'>('STANDARD');
  const [category, setCategory] = useState<'Residential' | 'Commercial' | 'Luxury Villa'>('Residential');
  
  // Optional Finishings
  const [includeModularKitchen, setIncludeModularKitchen] = useState(false);
  const [includeFalseCeiling, setIncludeFalseCeiling] = useState(false);
  const [includeElevatedStone, setIncludeElevatedStone] = useState(false);

  // Rate extraction
  const currentGradeConfig = rates[contractMode][qualityGrade];
  const baseRatePerSqFt = currentGradeConfig.rate;

  // Commercial / Villa factor
  const categoryMultiplier = category === 'Commercial' ? 1.08 : category === 'Luxury Villa' ? 1.15 : 1.0;
  const effectiveBaseRate = Math.round(baseRatePerSqFt * categoryMultiplier);

  const totalSlabArea = plotArea * floors;
  let estimatedTotal = totalSlabArea * effectiveBaseRate;

  // Add optional addons if selected
  if (includeModularKitchen) estimatedTotal += 125000;
  if (includeFalseCeiling) estimatedTotal += Math.round(totalSlabArea * 85);
  if (includeElevatedStone) estimatedTotal += 75000;

  const formatLakhs = (val: number) => {
    if (val >= 10000000) {
      return `₹ ${(val / 10000000).toFixed(2)} Crore`;
    }
    if (val >= 100000) {
      return `₹ ${(val / 100000).toFixed(2)} Lakh`;
    }
    return `₹ ${val.toLocaleString('en-IN')}`;
  };

  const handleShareToWhatsApp = () => {
    const text = encodeURIComponent(
      `Hello Er. Fahad Khan (AARON CONSTRUCTIONS),\nI used the Construction Cost Estimator for my plot in Sambhal/UP:\n\n` +
      `• Category: ${category}\n` +
      `• Built-up Area: ${plotArea} sq.ft (${floors} Floor/s = ${totalSlabArea} sq.ft total slab)\n` +
      `• Contract: ${contractMode === 'WITH_MATERIAL' ? 'With Material (Turnkey)' : 'Labour Only'}\n` +
      `• Quality Grade: ${qualityGrade} (₹${effectiveBaseRate}/sq.ft)\n` +
      `• Addons: ${[includeModularKitchen && 'Modular Kitchen', includeFalseCeiling && 'False Ceiling', includeElevatedStone && 'Elevation Stone'].filter(Boolean).join(', ') || 'None'}\n` +
      `• Indicative Estimate: ₹${estimatedTotal.toLocaleString('en-IN')} (${formatLakhs(estimatedTotal)})\n\n` +
      `Please schedule a physical site inspection to prepare the official BOQ.`
    );
    window.open(`https://wa.me/918750457653?text=${text}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="cost-estimator" className="py-16 md:py-24 bg-[#071120] text-white border-t border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-400 uppercase tracking-widest mb-2">
            <Calculator className="w-4 h-4" />
            <span>Interactive Cost Calculator · Sambhal Rates</span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-heading font-extrabold text-white">
            {t('sec.calc.title')}
          </h2>
          <p className="mt-2 text-xs sm:text-sm text-slate-300">
            {t('sec.calc.subtitle')}
          </p>
        </div>

        {/* Calculator Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Controls Column */}
          <div className="lg:col-span-7 bg-[#0F2342] border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6">
            
            {/* Contract Mode (With Material vs Labour Only) */}
            <div>
              <label className="block text-xs font-bold text-amber-400 uppercase tracking-wider mb-2">
                1. Contract Type
              </label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setContractMode('WITH_MATERIAL')}
                  className={`p-3.5 rounded-2xl border text-left transition ${
                    contractMode === 'WITH_MATERIAL'
                      ? 'bg-amber-500/20 border-amber-400 text-white shadow-md'
                      : 'bg-slate-800/80 border-slate-700 text-slate-400 hover:text-white'
                  }`}
                >
                  <div className="text-xs sm:text-sm font-bold text-white">With Material (Turnkey)</div>
                  <div className="text-[11px] text-slate-300 mt-1">Cement, Tata Steel, Bricks, Tiles & Labour included</div>
                </button>

                <button
                  type="button"
                  onClick={() => setContractMode('LABOUR_ONLY')}
                  className={`p-3.5 rounded-2xl border text-left transition ${
                    contractMode === 'LABOUR_ONLY'
                      ? 'bg-amber-500/20 border-amber-400 text-white shadow-md'
                      : 'bg-slate-800/80 border-slate-700 text-slate-400 hover:text-white'
                  }`}
                >
                  <div className="text-xs sm:text-sm font-bold text-white">Labour Only Contract</div>
                  <div className="text-[11px] text-slate-300 mt-1">Client supplies materials, we supply expert teams</div>
                </button>
              </div>
            </div>

            {/* Quality Grade (Basic, Standard, Premium) */}
            <div>
              <label className="block text-xs font-bold text-amber-400 uppercase tracking-wider mb-2">
                2. Construction Quality Grade
              </label>
              <div className="grid grid-cols-3 gap-2 sm:gap-3">
                {(['BASIC', 'STANDARD', 'PREMIUM'] as const).map((grade) => (
                  <button
                    key={grade}
                    type="button"
                    onClick={() => setQualityGrade(grade)}
                    className={`py-3 px-2 sm:px-3 rounded-xl border text-center transition ${
                      qualityGrade === grade
                        ? 'bg-amber-500 text-slate-950 font-bold border-amber-400 shadow'
                        : 'bg-slate-800/70 border-slate-700 text-slate-300 hover:bg-slate-800'
                    }`}
                  >
                    <div className="text-xs uppercase">{grade}</div>
                    <div className="text-[11px] opacity-90 mt-0.5 tabular-nums">
                      ₹ {rates[contractMode][grade].rate}/sq.ft
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Property Type Category */}
            <div>
              <label className="block text-xs font-bold text-amber-400 uppercase tracking-wider mb-2">
                3. Building Category
              </label>
              <div className="grid grid-cols-3 gap-2">
                {(['Residential', 'Commercial', 'Luxury Villa'] as const).map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCategory(cat)}
                    className={`py-2 px-3 rounded-xl text-xs font-semibold border transition ${
                      category === cat
                        ? 'bg-slate-700 border-amber-400 text-amber-300'
                        : 'bg-slate-800 border-slate-700 text-slate-400 hover:text-white'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Plot Area Slider & Input */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-xs font-bold text-amber-400 uppercase tracking-wider">
                  4. Plot / Built-up Area per Floor (Sq.Ft)
                </label>
                <div className="flex items-center gap-1 bg-slate-800 px-3 py-1 rounded-lg border border-slate-700 text-xs font-mono text-amber-300">
                  <input
                    type="number"
                    min="300"
                    max="15000"
                    value={plotArea}
                    onChange={(e) => setPlotArea(Math.max(100, Number(e.target.value)))}
                    className="w-16 bg-transparent text-right font-bold focus:outline-none"
                  />
                  <span>SQ.FT</span>
                </div>
              </div>

              <input
                type="range"
                min="400"
                max="5000"
                step="50"
                value={plotArea}
                onChange={(e) => setPlotArea(Number(e.target.value))}
                className="w-full accent-amber-500 cursor-pointer h-2 bg-slate-800 rounded-lg"
              />
              <div className="flex justify-between text-[10px] text-slate-500 mt-1 font-mono">
                <span>400 sq.ft</span>
                <span>1,200 sq.ft</span>
                <span>2,500 sq.ft</span>
                <span>5,000 sq.ft</span>
              </div>
            </div>

            {/* Number of Floors */}
            <div>
              <label className="block text-xs font-bold text-amber-400 uppercase tracking-wider mb-2">
                5. Number of Floors
              </label>
              <div className="grid grid-cols-5 gap-2">
                {[1, 2, 3, 4, 5].map((num) => (
                  <button
                    key={num}
                    type="button"
                    onClick={() => setFloors(num)}
                    className={`py-2.5 rounded-xl text-xs font-bold border transition ${
                      floors === num
                        ? 'bg-amber-500 text-slate-950 border-amber-400 shadow'
                        : 'bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-700'
                    }`}
                  >
                    {num === 1 ? 'Ground' : `G+${num - 1}`}
                  </button>
                ))}
              </div>
            </div>

            {/* Optional Finishing Addons */}
            <div>
              <label className="block text-xs font-bold text-amber-400 uppercase tracking-wider mb-2">
                6. Optional Architectural Addons
              </label>
              <div className="space-y-2">
                <label className="flex items-center gap-3 p-3 rounded-xl bg-slate-800/60 border border-slate-700/80 cursor-pointer hover:bg-slate-800 transition">
                  <input
                    type="checkbox"
                    checked={includeModularKitchen}
                    onChange={(e) => setIncludeModularKitchen(e.target.checked)}
                    className="w-4 h-4 accent-amber-500 rounded"
                  />
                  <div className="flex-1 text-xs">
                    <span className="font-semibold text-white">Modular Kitchen (HDHMR Water-Resistant)</span>
                    <span className="text-slate-400 block text-[11px]">+ ₹1,25,000 approx package</span>
                  </div>
                </label>

                <label className="flex items-center gap-3 p-3 rounded-xl bg-slate-800/60 border border-slate-700/80 cursor-pointer hover:bg-slate-800 transition">
                  <input
                    type="checkbox"
                    checked={includeFalseCeiling}
                    onChange={(e) => setIncludeFalseCeiling(e.target.checked)}
                    className="w-4 h-4 accent-amber-500 rounded"
                  />
                  <div className="flex-1 text-xs">
                    <span className="font-semibold text-white">Full Saint-Gobain False Ceiling & Cove LEDs</span>
                    <span className="text-slate-400 block text-[11px]">+ ₹85 / sq.ft across rooms</span>
                  </div>
                </label>

                <label className="flex items-center gap-3 p-3 rounded-xl bg-slate-800/60 border border-slate-700/80 cursor-pointer hover:bg-slate-800 transition">
                  <input
                    type="checkbox"
                    checked={includeElevatedStone}
                    onChange={(e) => setIncludeElevatedStone(e.target.checked)}
                    className="w-4 h-4 accent-amber-500 rounded"
                  />
                  <div className="flex-1 text-xs">
                    <span className="font-semibold text-white">Luxury Front Elevation Stone Cladding & Profiling</span>
                    <span className="text-slate-400 block text-[11px]">+ ₹75,000 exterior facade upgrade</span>
                  </div>
                </label>
              </div>
            </div>
          </div>

          {/* Result Breakdown Card */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-gradient-to-br from-[#0F2342] to-[#0A1629] border border-amber-500/40 rounded-3xl p-6 sm:p-8 text-white shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 p-6 opacity-10">
                <Calculator className="w-32 h-32" />
              </div>

              <div className="relative z-10">
                <span className="text-[10px] font-bold uppercase tracking-widest text-amber-400">
                  Preliminary Civil Estimate
                </span>
                
                {/* Cost in Lakhs / Crores */}
                <div className="text-3xl sm:text-4xl font-heading font-extrabold text-white mt-1">
                  ₹ {estimatedTotal.toLocaleString('en-IN')}
                </div>
                <div className="text-sm font-semibold text-amber-400 mt-0.5">
                  Approx. {formatLakhs(estimatedTotal)}
                </div>

                {/* KPI summary strip */}
                <div className="grid grid-cols-2 gap-3 my-6 p-3.5 rounded-2xl bg-[#071120] border border-slate-800 text-xs">
                  <div>
                    <span className="text-slate-400 block text-[11px]">Total Built-up Slab</span>
                    <span className="font-bold text-white tabular-nums font-mono">
                      {totalSlabArea.toLocaleString('en-IN')} SQ.FT
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[11px]">Effective Base Rate</span>
                    <span className="font-bold text-amber-400 tabular-nums font-mono">
                      ₹ {effectiveBaseRate} / sq.ft
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[11px]">Selected Grade</span>
                    <span className="font-bold text-white">{qualityGrade}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[11px]">Category</span>
                    <span className="font-bold text-white">{category}</span>
                  </div>
                </div>

                {/* Included Specifications */}
                <div className="space-y-3 mb-6">
                  <div className="text-xs font-bold text-emerald-400 uppercase tracking-wider flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Included in this Package</span>
                  </div>
                  <div className="space-y-1.5 max-h-48 overflow-y-auto pr-1">
                    {currentGradeConfig.inclusions.map((item, i) => (
                      <div key={i} className="flex items-start gap-2 text-[11px] text-slate-300">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-1.5 shrink-0" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Excluded Specifications */}
                <div className="space-y-2 mb-6">
                  <div className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                    <XCircle className="w-4 h-4 text-rose-400" />
                    <span>Excluded Items (Separate BOQ)</span>
                  </div>
                  <div className="space-y-1 text-[11px] text-slate-400">
                    {currentGradeConfig.exclusions.map((item, i) => (
                      <div key={i} className="flex items-start gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-slate-600 mt-1.5 shrink-0" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Official Disclaimer */}
                <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-[11px] text-amber-200/90 flex items-start gap-2.5 mb-6">
                  <AlertCircle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                  <p className="leading-relaxed">
                    <strong>Mandatory Disclaimer:</strong> This estimate is preliminary and indicative. Final contractual pricing requires physical site inspection in Sambhal / UP, soil bearing testing, Vastu architectural layouts, and a signed Bill of Quantities (BOQ).
                  </p>
                </div>

                {/* WhatsApp & Booking Actions */}
                <div className="space-y-2.5">
                  <button
                    onClick={handleShareToWhatsApp}
                    className="w-full py-3.5 rounded-xl bg-[#25D366] hover:bg-[#20bd5c] text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-lg transition active:scale-95"
                  >
                    <MessageSquare className="w-4 h-4 fill-current" />
                    <span>Send Estimate to Er. Fahad Khan on WhatsApp</span>
                  </button>

                  <button
                    onClick={onBookSiteVisit}
                    className="w-full py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs flex items-center justify-center gap-2 transition"
                  >
                    <span>Schedule Free Site Inspection in Sambhal</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
