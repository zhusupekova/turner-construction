import React, { useState } from 'react';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { SERVICES, DELIVERY_BENCHMARKS } from '../data/turnerData';

interface ServicesSectionProps {
  onNavigate: (href: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onNavigate }) => {
  const [selectedPhase, setSelectedPhase] = useState<
    'Планирование и снабжение' | 'Строительство и оптимизация'
  >('Планирование и снабжение');
  const [selectedServiceId, setSelectedServiceId] = useState(SERVICES[0].id);
  const [panelMode, setPanelMode] = useState<'spec' | 'benchmark'>('spec');
  const [selectedFacility, setSelectedFacility] = useState(DELIVERY_BENCHMARKS[0].facilityType);

  const phaseServices = SERVICES.filter((s) => s.phase === selectedPhase);
  const activeService = SERVICES.find((s) => s.id === selectedServiceId) ?? phaseServices[0];
  const activeBenchmark =
    DELIVERY_BENCHMARKS.find((b) => b.facilityType === selectedFacility) ?? DELIVERY_BENCHMARKS[0];

  const handlePhaseChange = (
    phase: 'Планирование и снабжение' | 'Строительство и оптимизация'
  ) => {
    setSelectedPhase(phase);
    const firstInPhase = SERVICES.find((s) => s.phase === phase);
    if (firstInPhase) {
      setSelectedServiceId(firstInPhase.id);
    }
    setPanelMode('spec');
  };

  return (
    <section id="services" className="bg-[#F4F6F9] py-20 lg:py-28 border-b border-slate-200">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#D91E2A] mb-2">
              Услуги · Интегрированный цикл
            </p>
            <h2 className="font-display font-bold text-3xl lg:text-4xl text-[#000033] tracking-tight text-balance">
              Планирование и снабжение. Строительство и оптимизация.
            </h2>
          </div>
          <p className="text-sm lg:text-base text-slate-600 max-w-md leading-relaxed">
            Полный инжиниринговый цикл для объектов в Кыргызстане: от предпроектных смет и
            прямых поставок оборудования SourceBlue до BIM-моделирования и ввода «под ключ».
          </p>
        </div>

        {/* Two-Phase Selector Tabs */}
        <div
          className="flex flex-wrap items-center gap-2 mb-8"
          role="tablist"
          aria-label="Этапы реализации проектов"
        >
          {(['Планирование и снабжение', 'Строительство и оптимизация'] as const).map((phase) => {
            const active = selectedPhase === phase;
            return (
              <button
                key={phase}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => handlePhaseChange(phase)}
                className={`px-5 py-3 text-sm font-bold border transition-colors max-w-full whitespace-normal [overflow-wrap:anywhere] ${
                  active
                    ? 'bg-[#003B71] border-[#003B71] text-white'
                    : 'bg-white border-slate-200 text-[#000033] hover:border-[#003B71]'
                }`}
              >
                {phase}
              </button>
            );
          })}
        </div>

        {/* Interactive Split: Numbered List + Specification / Benchmark Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left: Numbered Service Selector */}
          <div className="lg:col-span-5 flex flex-col divide-y divide-slate-200 border border-slate-200 bg-white">
            {phaseServices.map((service) => {
              const isSelected = service.id === activeService.id && panelMode === 'spec';
              return (
                <button
                  key={service.id}
                  type="button"
                  onClick={() => {
                    setSelectedServiceId(service.id);
                    setPanelMode('spec');
                  }}
                  className={`w-full text-left px-6 py-5 transition-colors flex items-start justify-between gap-4 ${
                    isSelected
                      ? 'bg-[#003B71] text-white'
                      : 'bg-white text-[#0F172A] hover:bg-slate-50'
                  }`}
                >
                  <div>
                    <div className="flex items-baseline gap-3 mb-1">
                      <span
                        className={`font-mono-num text-xs font-semibold ${
                          isSelected ? 'text-slate-300' : 'text-[#D91E2A]'
                        }`}
                      >
                        {service.number}.
                      </span>
                      <span className="font-display font-bold text-base lg:text-lg">
                        {service.title}
                      </span>
                    </div>
                    <p
                      className={`text-xs sm:text-sm pl-7 leading-relaxed ${
                        isSelected ? 'text-slate-200' : 'text-slate-600'
                      }`}
                    >
                      {service.summary}
                    </p>
                  </div>
                  <ArrowUpRight
                    className={`w-4 h-4 shrink-0 mt-1 ${
                      isSelected ? 'text-white' : 'text-slate-400'
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Right: Active Service Specification OR Delivery Benchmark Explorer */}
          <div className="lg:col-span-7 bg-[#000033] text-white p-8 lg:p-12 flex flex-col justify-between">
            <div>
              {/* Mode Switcher */}
              <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-8 border-b border-white/15">
                <div className="inline-flex max-w-full flex-col sm:flex-row bg-white/10 p-1">
                  <button
                    type="button"
                    onClick={() => setPanelMode('spec')}
                    className={`px-3.5 py-1.5 text-xs font-semibold transition-colors max-w-full whitespace-normal [overflow-wrap:anywhere] ${
                      panelMode === 'spec'
                        ? 'bg-white text-[#000033]'
                        : 'text-slate-200 hover:text-white'
                    }`}
                  >
                    Описание услуги
                  </button>
                  <button
                    type="button"
                    onClick={() => setPanelMode('benchmark')}
                    className={`px-3.5 py-1.5 text-xs font-semibold transition-colors max-w-full whitespace-normal [overflow-wrap:anywhere] ${
                      panelMode === 'benchmark'
                        ? 'bg-white text-[#000033]'
                        : 'text-slate-200 hover:text-white'
                    }`}
                  >
                    Показатели эффективности в КР
                  </button>
                </div>

                {panelMode === 'spec' && (
                  <div className="font-mono-num text-xs sm:text-sm font-semibold text-white bg-white/10 px-3.5 py-1.5">
                    {activeService.proofMetric}
                  </div>
                )}
              </div>

              {panelMode === 'spec' ? (
                <>
                  <div className="text-xs font-semibold text-slate-300 mb-2">
                    {activeService.phase}{' '}
                    <span aria-hidden="true" className="mx-1.5 text-[#FF4026]">
                      ·
                    </span>{' '}
                    <span className="font-mono-num">{activeService.number}</span>
                  </div>
                  <h3 className="font-display font-bold text-2xl lg:text-3xl text-white tracking-tight mb-4">
                    {activeService.title}
                  </h3>

                  <p className="text-base lg:text-lg text-slate-200 leading-relaxed mb-8">
                    {activeService.description}
                  </p>

                  <div className="mb-10">
                    <h4 className="text-sm font-semibold text-slate-300 mb-4">
                      Ключевые результаты для заказчика
                    </h4>
                    <ul className="space-y-4">
                      {activeService.deliverables.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-3 text-sm lg:text-base text-slate-100"
                        >
                          <CheckCircle2 className="w-5 h-5 text-[#FF4026] shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </>
              ) : (
                <div>
                  <h3 className="font-display font-bold text-2xl lg:text-3xl text-white tracking-tight mb-2">
                    Калькулятор эффективности строительства в КР
                  </h3>
                  <p className="text-sm lg:text-base text-slate-300 leading-relaxed mb-6">
                    Выберите тип объекта для оценки сокращения сроков за счёт модульной сборки,
                    точности BIM/VDC, прямых поставок SourceBlue и энергоэффективности.
                  </p>

                  {/* Facility Selector */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-8">
                    {DELIVERY_BENCHMARKS.map((item) => {
                      const active = item.facilityType === activeBenchmark.facilityType;
                      return (
                        <button
                          key={item.facilityType}
                          type="button"
                          onClick={() => setSelectedFacility(item.facilityType)}
                          className={`px-4 py-3 text-left text-xs sm:text-sm font-semibold border transition-colors ${
                            active
                              ? 'bg-[#0B5DD0] border-[#0B5DD0] text-white'
                              : 'bg-white/5 border-white/15 text-slate-200 hover:bg-white/10'
                          }`}
                        >
                          {item.facilityType}
                        </button>
                      );
                    })}
                  </div>

                  {/* Benchmark Metrics Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                    <div className="bg-white/5 border border-white/15 p-4">
                      <div className="text-xs text-slate-300 mb-1">Точность BIM / VDC</div>
                      <div className="font-mono-num text-sm sm:text-base font-semibold text-white">
                        {activeBenchmark.vdcRfiReduction}
                      </div>
                    </div>
                    <div className="bg-white/5 border border-white/15 p-4">
                      <div className="text-xs text-slate-300 mb-1">Ускорение сроков ввода</div>
                      <div className="font-mono-num text-sm sm:text-base font-semibold text-white">
                        {activeBenchmark.offsiteScheduleGain}
                      </div>
                    </div>
                    <div className="bg-white/5 border border-white/15 p-4">
                      <div className="text-xs text-slate-300 mb-1">Логистика SourceBlue</div>
                      <div className="font-mono-num text-sm sm:text-base font-semibold text-white">
                        {activeBenchmark.sourceBlueLeadSavings}
                      </div>
                    </div>
                    <div className="bg-white/5 border border-white/15 p-4">
                      <div className="text-xs text-slate-300 mb-1">Энергоэффективность</div>
                      <div className="font-mono-num text-sm sm:text-base font-semibold text-white">
                        {activeBenchmark.carbonReduction}
                      </div>
                    </div>
                  </div>

                  <div className="bg-white/5 border border-white/15 px-4 py-3 text-sm text-slate-200 mb-8">
                    <span className="font-semibold text-white">Рекомендуемый формат:</span>{' '}
                    {activeBenchmark.recommendedDelivery}
                  </div>
                </div>
              )}
            </div>

            <div className="pt-6 border-t border-white/15 flex flex-wrap items-center justify-between gap-4">
              <p className="text-xs sm:text-sm text-slate-300">
                Реализуется во всех областях Кыргызской Республики и Центральной Азии.
              </p>
              <button
                type="button"
                onClick={() => onNavigate('#contact')}
                className="px-5 py-2.5 text-sm font-semibold text-white bg-[#0B5DD0] hover:bg-[#003B71] transition-colors max-w-full whitespace-normal [overflow-wrap:anywhere]"
              >
                Запросить консультацию
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
