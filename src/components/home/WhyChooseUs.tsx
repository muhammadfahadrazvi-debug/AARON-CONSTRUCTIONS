import React from 'react';
import { TestimonialItem } from '../../types';
import { useLanguage } from '../../context/LanguageContext';
import { ShieldCheck, Award, Ruler, Clock, Users, Star, Quote } from 'lucide-react';

interface WhyChooseUsProps {
  testimonials: TestimonialItem[];
}

export const WhyChooseUs: React.FC<WhyChooseUsProps> = ({ testimonials }) => {
  const { language, t } = useLanguage();

  const reasons = [
    {
      icon: ShieldCheck,
      title: 'Er. Fahad Khan Technical Oversight',
      desc: 'Direct structural engineering supervision at every milestone—footing, column casting, and slab shuttering.',
    },
    {
      icon: Ruler,
      title: 'Vastu & Municipal Compliance',
      desc: 'Scientific space planning respecting Vastu Shastra while meeting development authority building bylaws.',
    },
    {
      icon: Award,
      title: 'Only A-Grade Branded Materials',
      desc: 'Exclusively certified Tata Tiscon / Jindal Fe-550 TMT, UltraTech Cement, and efflorescence-free kiln bricks.',
    },
    {
      icon: Clock,
      title: 'Guaranteed Turnkey Timeline',
      desc: 'Milestone-based delivery with strict timeline adherence, zero cost escalation clause, and clear BOQ accounting.',
    },
  ];

  return (
    <section className="py-16 md:py-24 bg-[#0A192F] text-white border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Why Choose Us Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="text-xs font-semibold tracking-widest text-amber-400 uppercase mb-2">
            Engineering Standard · Sambhal, UP
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-heading font-extrabold text-white">
            {t('sec.why.title')}
          </h2>
          <p className="mt-2 text-xs sm:text-sm text-slate-300">
            {t('sec.why.subtitle')}
          </p>
        </div>

        {/* 4 Pillars Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {reasons.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-[#0F2342] border border-slate-800 hover:border-amber-500/40 transition duration-300"
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-amber-500 to-amber-600 text-slate-950 flex items-center justify-center mb-4 shadow-md">
                  <Icon className="w-6 h-6 stroke-[2.2]" />
                </div>
                <h3 className="text-base font-heading font-bold text-white mb-2">
                  {item.title}
                </h3>
                <p className="text-xs text-slate-300 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>

        {/* Customer Testimonials Section */}
        <div className="pt-8 border-t border-slate-800">
          <div className="text-center mb-10">
            <span className="text-xs font-semibold text-amber-400 uppercase tracking-widest">
              Client Feedback · Sambhal & UP
            </span>
            <h3 className="text-2xl font-heading font-bold text-white mt-1">
              What Homeowners Say About Our Construction
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((test) => (
              <div
                key={test.id}
                className="p-6 rounded-2xl bg-[#0F2342] border border-slate-800 flex flex-col justify-between relative shadow-lg"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    {/* 5-star rating */}
                    <div className="flex items-center gap-1 text-amber-400">
                      {[...Array(test.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-current" />
                      ))}
                    </div>
                    <Quote className="w-6 h-6 text-slate-600 opacity-50" />
                  </div>

                  <p className="text-xs text-slate-200 leading-relaxed italic mb-6">
                    "{test.comment}"
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-800/80 flex items-center justify-between">
                  <div>
                    <h4 className="text-xs font-bold text-white">{test.name}</h4>
                    <span className="text-[11px] text-amber-400 block">{test.role}</span>
                    <span className="text-[10px] text-slate-400">{test.location}</span>
                  </div>
                  <span className="text-[10px] text-slate-500">{test.date}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
