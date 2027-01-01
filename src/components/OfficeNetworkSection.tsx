import React, { useState } from 'react';
import { MapPin, Phone, ArrowRight } from 'lucide-react';
import { REGIONAL_OFFICES, RegionalOffice } from '../data/turnerData';

interface OfficeNetworkSectionProps {
  onSelectOffice: (office: RegionalOffice) => void;
}

const REGIONS = [
  'Все регионы',
  'Бишкек и Чуй',
  'Ош и Южный регион',
  'Иссык-Куль и Нарын',
  'Центральная Азия',
] as const;

export const OfficeNetworkSection: React.FC<OfficeNetworkSectionProps> = ({ onSelectOffice }) => {
  const [selectedRegion, setSelectedRegion] = useState<string>('Все регионы');

  const filteredOffices =
    selectedRegion === 'Все регионы'
      ? REGIONAL_OFFICES
      : REGIONAL_OFFICES.filter((office) => office.region === selectedRegion);

  return (
    <section id="offices" className="bg-white py-20 lg:py-24 border-b border-slate-200">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#D91E2A] mb-2">Региональная сеть в КР</p>
            <h2 className="font-display font-bold text-3xl lg:text-4xl text-[#000033] tracking-tight text-balance">
              Локальные офисы в Кыргызстане с опорой на международные ресурсы
            </h2>
          </div>
          <p className="text-sm lg:text-base text-slate-600 max-w-md leading-relaxed">
            Постоянные представительства в Бишкеке, Оше, Чолпон-Ате, Джалал-Абаде, Кара-Балте и
            Нарыне обеспечивают оперативное управление объектами в любой области страны.
          </p>
        </div>

        {/* Region Filter Tabs */}
        <div
          className="flex flex-wrap items-center gap-1.5 bg-[#F4F6F9] p-1 border border-slate-200 mb-8 w-fit"
          role="group"
          aria-label="Фильтр региональных офисов КР"
        >
          {REGIONS.map((region) => {
            const active = selectedRegion === region;
            return (
              <button
                key={region}
                type="button"
                onClick={() => setSelectedRegion(region)}
                className={`px-3.5 py-2 text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-[#003B71] text-white'
                    : 'text-slate-700 hover:text-[#003B71] hover:bg-white'
                }`}
              >
                {region}
              </button>
            );
          })}
        </div>

        {/* Offices Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredOffices.map((office) => (
            <div
              key={office.id}
              className="border border-slate-200 bg-[#F8FAFC] p-6 flex flex-col justify-between hover:border-[#003B71] transition-colors"
            >
              <div>
                <div className="text-xs font-semibold text-[#D91E2A] mb-1">{office.region}</div>
                <h3 className="font-display font-bold text-lg text-[#000033] mb-3">
                  {office.city}
                </h3>

                <div className="space-y-2 text-xs sm:text-sm text-slate-600 mb-5">
                  <div className="flex items-start gap-2">
                    <MapPin className="w-4 h-4 text-[#003B71] shrink-0 mt-0.5" />
                    <span>{office.address}</span>
                  </div>
                  <div className="flex items-center gap-2 font-mono-num">
                    <Phone className="w-4 h-4 text-[#003B71] shrink-0" />
                    <span>{office.phone}</span>
                  </div>
                </div>

                <p className="text-xs text-slate-500 border-t border-slate-200 pt-3 mb-4">
                  <span className="font-semibold text-slate-700">Специализация:</span>{' '}
                  {office.specialty}
                </p>
              </div>

              <button
                type="button"
                onClick={() => onSelectOffice(office)}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#003B71] hover:text-[#0B5DD0] transition-colors w-fit"
              >
                <span>Направить заявку в офис ({office.city.split(' (')[0]})</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
