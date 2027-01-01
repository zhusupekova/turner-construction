import React, { useState } from 'react';
import { ArrowRight, MapPin, Search, LayoutGrid, Table as TableIcon } from 'lucide-react';
import { PROJECTS, MARKET_SECTORS, ProjectItem } from '../data/turnerData';
import { ResilientImage } from './ResilientImage';

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

const SECTORS = [
  'Все',
  'Коммерческая',
  'Авиация',
  'Дата-центры',
  'Спорт и туризм',
  'Здравоохранение',
] as const;

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({ onSelectProject }) => {
  const [activeSector, setActiveSector] = useState<string>('Все');
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<'grid' | 'table'>('grid');

  const filteredProjects = PROJECTS.filter((project) => {
    const matchesSector = activeSector === 'Все' || project.sector === activeSector;
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !q ||
      project.title.toLowerCase().includes(q) ||
      project.location.toLowerCase().includes(q) ||
      project.sector.toLowerCase().includes(q) ||
      project.deliveryMethod.toLowerCase().includes(q);
    return matchesSector && matchesSearch;
  });

  return (
    <section id="projects" className="bg-white py-20 lg:py-28 border-b border-slate-200">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-10">
        {/* Header & Interactive Sector Filter */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#D91E2A] mb-2">Наши проекты</p>
            <h2 className="font-display font-bold text-3xl lg:text-4xl text-[#000033] tracking-tight text-balance">
              Знаковые объекты и высокотехнологичная инфраструктура Кыргызстана
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Search Input */}
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Поиск по объекту или городу..."
                aria-label="Поиск проектов"
                className="pl-9 pr-3 py-2 text-sm border border-slate-200 bg-[#F4F6F9] focus:bg-white focus:border-[#003B71] focus:outline-none w-60"
              />
            </div>

            {/* Grid / Table View Toggle */}
            <div
              className="inline-flex border border-slate-200 bg-[#F4F6F9] p-0.5"
              role="group"
              aria-label="Режим отображения проектов"
            >
              <button
                type="button"
                onClick={() => setViewMode('grid')}
                aria-label="Карточки"
                aria-pressed={viewMode === 'grid'}
                className={`px-3 py-1.5 text-xs font-semibold inline-flex items-center gap-1.5 transition-colors ${
                  viewMode === 'grid'
                    ? 'bg-[#003B71] text-white'
                    : 'text-slate-600 hover:text-[#003B71]'
                }`}
              >
                <LayoutGrid className="w-3.5 h-3.5" />
                <span>Карточки</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode('table')}
                aria-label="Таблица характеристик"
                aria-pressed={viewMode === 'table'}
                className={`px-3 py-1.5 text-xs font-semibold inline-flex items-center gap-1.5 transition-colors ${
                  viewMode === 'table'
                    ? 'bg-[#003B71] text-white'
                    : 'text-slate-600 hover:text-[#003B71]'
                }`}
              >
                <TableIcon className="w-3.5 h-3.5" />
                <span>Таблица</span>
              </button>
            </div>
          </div>
        </div>

        {/* Sector Filter Bar */}
        <div
          className="flex flex-wrap items-center gap-1.5 bg-[#F4F6F9] p-1 border border-slate-200 mb-10 w-fit"
          role="group"
          aria-label="Фильтр проектов по отраслям"
        >
          {SECTORS.map((sector) => {
            const isSelected = activeSector === sector;
            return (
              <button
                key={sector}
                type="button"
                onClick={() => setActiveSector(sector)}
                className={`px-3.5 py-2 text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  isSelected
                    ? 'bg-[#003B71] text-white'
                    : 'text-slate-700 hover:text-[#003B71] hover:bg-white'
                }`}
              >
                {sector}
              </button>
            );
          })}
        </div>

        {/* Empty State */}
        {filteredProjects.length === 0 ? (
          <div className="border border-slate-200 bg-[#F4F6F9] p-12 text-center mb-20">
            <p className="text-base font-semibold text-[#0F172A] mb-2">
              По запросу &laquo;{searchQuery}&raquo; в категории &laquo;{activeSector}&raquo;
              объекты не найдены.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setActiveSector('Все');
              }}
              className="mt-2 px-4 py-2 text-xs font-semibold text-white bg-[#003B71] hover:bg-[#002347] transition-colors"
            >
              Сбросить фильтры
            </button>
          </div>
        ) : viewMode === 'grid' ? (
          /* Projects Grid */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 mb-20">
            {filteredProjects.map((project) => (
              <article
                key={project.id}
                className="group border border-slate-200 bg-white flex flex-col justify-between transition-colors hover:border-[#003B71]"
              >
                <div>
                  <div className="relative aspect-[4/3] overflow-hidden bg-slate-100">
                    <ResilientImage
                      src={project.image}
                      alt={project.imageAlt}
                      fallbackTitle={project.title}
                      className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </div>

                  <div className="p-6">
                    {/* Unboxed Typographic Metadata */}
                    <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500 mb-2">
                      <span className="text-[#D91E2A] font-semibold">{project.sector}</span>
                      <span aria-hidden="true">·</span>
                      <span>{project.completionYear}</span>
                    </div>

                    <h3 className="font-display font-bold text-xl text-[#0F172A] tracking-tight mb-2 group-hover:text-[#003B71] transition-colors">
                      {project.title}
                    </h3>

                    <div className="flex items-center gap-1.5 text-xs text-slate-500 mb-3">
                      <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      <span>{project.location}</span>
                    </div>

                    <p className="text-sm text-slate-600 leading-relaxed mb-4 line-clamp-3">
                      {project.summary}
                    </p>
                  </div>
                </div>

                <div className="px-6 py-4 border-t border-slate-100 bg-[#F8FAFC] flex items-center justify-between gap-4">
                  <span className="font-mono-num text-xs font-semibold text-slate-700 truncate">
                    {project.scaleMetric}
                  </span>
                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#003B71] hover:text-[#0B5DD0] transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>Паспорт объекта</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        ) : (
          /* Enterprise Specification Table View */
          <div className="border border-slate-200 overflow-x-auto mb-20">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#000033] text-white text-xs font-semibold">
                  <th className="py-3.5 px-5">Объект</th>
                  <th className="py-3.5 px-5">Отрасль</th>
                  <th className="py-3.5 px-5">Локация</th>
                  <th className="py-3.5 px-5">Формат реализации</th>
                  <th className="py-3.5 px-5">Масштаб и параметры</th>
                  <th className="py-3.5 px-5 text-right">Подробнее</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-sm">
                {filteredProjects.map((project) => (
                  <tr key={project.id} className="hover:bg-[#F4F6F9] transition-colors">
                    <td className="py-4 px-5 font-semibold text-[#0F172A]">{project.title}</td>
                    <td className="py-4 px-5 text-[#D91E2A] font-medium whitespace-nowrap">
                      {project.sector}
                    </td>
                    <td className="py-4 px-5 text-slate-600 whitespace-nowrap">
                      {project.location}
                    </td>
                    <td className="py-4 px-5 text-slate-600">{project.deliveryMethod}</td>
                    <td className="py-4 px-5 font-mono-num text-xs font-semibold text-slate-800 whitespace-nowrap">
                      {project.scaleMetric}
                    </td>
                    <td className="py-4 px-5 text-right whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() => onSelectProject(project)}
                        className="inline-flex items-center gap-1 text-xs font-bold text-[#003B71] hover:text-[#0B5DD0]"
                      >
                        <span>Открыть</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Market Sectors Directory */}
        <div id="sectors" className="pt-14 border-t border-slate-200">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-sm font-semibold text-[#003B71] mb-1">Отрасли экономики КР</p>
              <h3 className="font-display font-bold text-2xl lg:text-3xl text-[#000033] tracking-tight">
                Ключевые направления строительства
              </h3>
            </div>
            <p className="text-sm text-slate-600 max-w-md">
              Выберите отрасль для фильтрации реализованных проектов или запроса профильной
              экспертизы для вашего инвестиционного объекта.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-slate-200">
            {MARKET_SECTORS.map((sector) => {
              const canFilter = SECTORS.includes(sector.name as (typeof SECTORS)[number]);
              return (
                <button
                  key={sector.name}
                  type="button"
                  onClick={() => {
                    if (canFilter) {
                      setActiveSector(sector.name);
                      setSearchQuery('');
                      document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
                    } else {
                      setActiveSector('Все');
                      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                    }
                  }}
                  className="text-left p-6 border-r border-b border-slate-200 bg-white hover:bg-[#F4F6F9] transition-colors flex flex-col justify-between gap-3"
                >
                  <div>
                    <div className="font-mono-num text-xs font-semibold text-[#D91E2A] mb-1.5">
                      {sector.count}
                    </div>
                    <div className="font-display font-bold text-lg text-[#000033] mb-1">
                      {sector.name}
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed">{sector.focus}</p>
                  </div>
                  <span className="text-xs font-semibold text-[#003B71] inline-flex items-center gap-1">
                    {canFilter ? 'Показать проекты' : 'Запросить консультацию'}
                    <ArrowRight className="w-3 h-3" />
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
