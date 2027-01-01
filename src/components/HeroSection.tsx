import React, { useState, useEffect } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { HERO_SPOTLIGHTS, SCALE_METRICS } from '../data/turnerData';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  onNavigate: (href: string) => void;
}

const AUDIENCE_PATHS = [
  {
    kicker: 'Заказчикам и инвесторам',
    title: 'Реализовать проект в КР',
    description:
      'Предпроектные сметы, BIM/VDC, поставки через SourceBlue и генподряд «под ключ» по СНиП КР.',
    href: '#services',
    cta: 'Изучить услуги',
  },
  {
    kicker: 'Строительным партнёрам',
    title: 'Стать субподрядчиком',
    description:
      'Преквалификация по требованиям безопасности, тендерные пакеты и ускоренная оплата работ.',
    href: '#careers',
    cta: 'Портал подрядчиков',
  },
  {
    kicker: 'Инженерам и специалистам',
    title: 'Присоединиться к команде',
    description:
      'Вакансии в Бишкеке, Оше и на Иссык-Куле, стажировки для студентов КГТУ и набор мастеров.',
    href: '#careers',
    cta: 'Смотреть вакансии',
  },
];

export const HeroSection: React.FC<HeroSectionProps> = ({ onNavigate }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const current = HERO_SPOTLIGHTS[activeIndex];

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!isPlaying || prefersReduced) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev === HERO_SPOTLIGHTS.length - 1 ? 0 : prev + 1));
    }, 7000);

    return () => window.clearInterval(timer);
  }, [isPlaying]);

  const handlePrev = () => {
    setIsPlaying(false);
    setActiveIndex((prev) => (prev === 0 ? HERO_SPOTLIGHTS.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setIsPlaying(false);
    setActiveIndex((prev) => (prev === HERO_SPOTLIGHTS.length - 1 ? 0 : prev + 1));
  };

  return (
    <section id="top" className="pt-16 lg:pt-[72px] bg-[#000033]">
      {/* Full-Bleed Cinematic Video-Style Hero Frame */}
      <div className="relative min-h-[600px] lg:min-h-[700px] flex items-end overflow-hidden">
        {HERO_SPOTLIGHTS.map((slide, idx) => {
          const isActive = idx === activeIndex;
          return (
            <div
              key={slide.id}
              className={`absolute inset-0 transition-opacity duration-700 ${
                isActive ? 'opacity-100' : 'opacity-0 pointer-events-none'
              }`}
              aria-hidden={!isActive}
            >
              <ResilientImage
                src={slide.image}
                alt={slide.imageAlt}
                fallbackTitle={slide.headline}
                className={`w-full h-full object-cover object-center ${
                  isActive && isPlaying ? 'animate-ken-burns' : ''
                }`}
              />
            </div>
          );
        })}

        {/* Measured Contrast Scrim */}
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#000033]/92 via-[#002347]/72 to-[#002347]/25"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#000033]/95 via-transparent to-black/20"
          aria-hidden="true"
        />

        <div className="relative z-10 w-full max-w-[1440px] mx-auto px-6 lg:px-10 py-14 lg:py-20">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold tracking-wide text-slate-200 mb-3">
              {current.location}
            </p>

            <h1 className="font-display font-bold text-white text-[clamp(2.25rem,4.2vw,3.85rem)] leading-[1.06] tracking-tight text-balance mb-5">
              {current.headline}
            </h1>

            <p className="text-base lg:text-lg text-slate-200 leading-relaxed max-w-2xl mb-8">
              {current.description}
            </p>

            <div className="flex flex-wrap items-center gap-6">
              <button
                type="button"
                onClick={() => onNavigate(current.targetSection)}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 text-sm font-semibold text-white bg-[#0B5DD0] hover:bg-[#003B71] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <span>{current.ctaLabel}</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('#offices')}
                className="inline-flex items-center gap-2 py-2 text-sm font-semibold text-white hover:text-slate-200 border-b border-white/50 hover:border-white transition-colors whitespace-nowrap shrink-0"
              >
                Офисы в Бишкеке, Оше и регионах
              </button>
            </div>
          </div>

          {/* Spotlight Switcher Controls */}
          <div className="mt-12 pt-6 border-t border-white/15 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-6 overflow-x-auto">
              {HERO_SPOTLIGHTS.map((item, idx) => {
                const active = idx === activeIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setIsPlaying(false);
                      setActiveIndex(idx);
                    }}
                    className={`text-left py-1 text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 border-b-2 ${
                      active
                        ? 'text-white border-[#FF4026]'
                        : 'text-slate-300 border-transparent hover:text-white'
                    }`}
                  >
                    <span className="font-mono-num mr-2 text-slate-400">0{idx + 1}.</span>
                    {item.eyebrow}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setIsPlaying((prev) => !prev)}
                aria-label={isPlaying ? 'Пауза слайд-шоу' : 'Запустить слайд-шоу'}
                className="w-10 h-10 inline-flex items-center justify-center border border-white/25 text-white hover:bg-white/10 transition-colors"
              >
                {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              </button>
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Предыдущий слайд"
                className="w-10 h-10 inline-flex items-center justify-center border border-white/25 text-white hover:bg-white/10 transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Следующий слайд"
                className="w-10 h-10 inline-flex items-center justify-center border border-white/25 text-white hover:bg-white/10 transition-colors"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Audience Routing Strip */}
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-slate-200">
            {AUDIENCE_PATHS.map((path) => (
              <button
                key={path.title}
                type="button"
                onClick={() => onNavigate(path.href)}
                className="text-left py-7 md:px-8 first:md:pl-0 last:md:pr-0 group hover:bg-slate-50/70 transition-colors flex flex-col justify-between gap-3"
              >
                <div>
                  <div className="text-xs font-semibold text-[#D91E2A] mb-1">{path.kicker}</div>
                  <div className="font-display font-bold text-xl text-[#000033] group-hover:text-[#0B5DD0] transition-colors mb-1.5">
                    {path.title}
                  </div>
                  <p className="text-sm text-slate-600 leading-relaxed">{path.description}</p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#003B71] group-hover:text-[#0B5DD0]">
                  <span>{path.cta}</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Full-Width 4-Column Corporate Scale Metrics Strip */}
      <div className="bg-[#003B71]">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-white/15">
            {SCALE_METRICS.map((metric) => (
              <div key={metric.label} className="py-7 lg:px-8 first:lg:pl-0 last:lg:pr-0">
                <div className="font-mono-num font-semibold text-3xl lg:text-4xl text-white tracking-tight mb-1">
                  {metric.value}
                </div>
                <div className="text-sm font-semibold text-white mb-0.5">{metric.label}</div>
                <div className="text-xs text-slate-300">{metric.context}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
