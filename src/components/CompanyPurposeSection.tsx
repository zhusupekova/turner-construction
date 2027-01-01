import React, { useState } from 'react';
import { Check, ArrowRight } from 'lucide-react';
import { COMPANY_PILLARS } from '../data/turnerData';
import { ResilientImage } from './ResilientImage';

interface CompanyPurposeSectionProps {
  onNavigate: (href: string) => void;
}

export const CompanyPurposeSection: React.FC<CompanyPurposeSectionProps> = ({ onNavigate }) => {
  const [selectedPillarId, setSelectedPillarId] = useState(COMPANY_PILLARS[0].id);
  const activePillar =
    COMPANY_PILLARS.find((p) => p.id === selectedPillarId) ?? COMPANY_PILLARS[0];

  return (
    <section id="company" className="bg-white py-20 lg:py-28 border-b border-slate-200">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-10">
        {/* Section Header */}
        <div className="max-w-3xl mb-12 lg:mb-16">
          <p className="text-sm font-semibold text-[#D91E2A] mb-2">О компании</p>
          <h2 className="font-display font-bold text-3xl lg:text-4xl text-[#000033] tracking-tight text-balance mb-4">
            Культура Active Caring, сейсмобезопасность и развитие строительной отрасли Кыргызстана
          </h2>
          <p className="text-base lg:text-lg text-slate-600 leading-relaxed">
            Объединяя международную инженерную школу с 1902 года и глубокое знание строительных
            норм Кыргызской Республики, мы возводим безопасные, энергоэффективные и долговечные
            объекты во всех регионах страны.
          </p>
        </div>

        {/* Interactive Pillar Switcher Bar */}
        <div
          className="flex flex-wrap items-center gap-2 border-b border-slate-200 pb-4 mb-10"
          role="tablist"
          aria-label="Принципы работы компании в Кыргызстане"
        >
          {COMPANY_PILLARS.map((pillar) => {
            const isSelected = pillar.id === activePillar.id;
            return (
              <button
                key={pillar.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedPillarId(pillar.id)}
                className={`px-4 py-2.5 text-sm font-semibold transition-colors max-w-full whitespace-normal [overflow-wrap:anywhere] ${
                  isSelected
                    ? 'bg-[#003B71] text-white'
                    : 'bg-[#F4F6F9] text-slate-700 hover:bg-slate-200/80 hover:text-[#003B71]'
                }`}
              >
                {pillar.title}
              </button>
            );
          })}
        </div>

        {/* Balanced 2-Column Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left Visual Frame */}
          <div className="lg:col-span-6 relative min-h-[340px] lg:min-h-[440px] overflow-hidden bg-slate-100">
            <ResilientImage
              src={import.meta.env.BASE_URL + 'src/assets/images/about_active_caring_1797515235602.jpg'}
              alt="Инженеры и руководители строительства изучают цифровые чертежи на объекте"
              fallbackTitle="Стандарты безопасности и качества в КР"
              className="w-full h-full lg:h-full object-cover object-center"
            />
            <div className="absolute bottom-0 left-0 right-0 bg-[#000033]/92 backdrop-blur-sm px-6 py-5 text-white flex items-center justify-between gap-6">
              <div>
                <div className="font-mono-num text-2xl lg:text-3xl font-semibold text-white">
                  {activePillar.metricValue}
                </div>
                <div className="text-xs sm:text-sm text-slate-200">{activePillar.metricLabel}</div>
              </div>
              <div className="text-right hidden sm:block">
                <div className="text-xs font-semibold text-slate-300">Корпоративный стандарт</div>
                <div className="text-sm font-medium text-white">Кыргызстан и ЦА</div>
              </div>
            </div>
          </div>

          {/* Right Editorial Detail */}
          <div className="lg:col-span-6 flex flex-col justify-between bg-[#F4F6F9] border border-slate-200 p-8 lg:p-10">
            <div>
              <p className="text-sm font-semibold text-[#0B5DD0] mb-2">{activePillar.subtitle}</p>
              <h3 className="font-display font-bold text-2xl lg:text-3xl text-[#000033] tracking-tight mb-4">
                {activePillar.title}
              </h3>
              <p className="text-base text-slate-700 leading-relaxed mb-8">
                {activePillar.description}
              </p>

              <ul className="space-y-4 border-t border-slate-200 pt-6 mb-8">
                {activePillar.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm lg:text-base text-slate-800">
                    <Check className="w-5 h-5 text-[#D91E2A] shrink-0 mt-0.5" strokeWidth={2.2} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-slate-200">
              <span className="text-xs text-slate-500">
                Стандарты СНиП КР · Госстрой КР · ISO 45001
              </span>
              <button
                type="button"
                onClick={() => onNavigate('#contact')}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#003B71] hover:text-[#0B5DD0] transition-colors max-w-full whitespace-normal [overflow-wrap:anywhere]"
              >
                <span>Связаться с руководством в Бишкеке</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
