import React from 'react';

interface FooterProps {
  onNavigate: (href: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer id="footer" className="bg-[#000033] text-white">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-10 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-14 border-b border-white/15">
          {/* Brand Summary */}
          <div className="lg:col-span-4">
            <a
              href="#top"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('#top');
              }}
              className="inline-flex items-center mb-5"
              aria-label="Turner Construction Кыргызстан — Наверх"
            >
              <span className="font-display font-extrabold italic text-2xl lg:text-[26px] tracking-tight text-white leading-none">
                Turner
              </span>
            </a>
            <p className="text-sm text-slate-300 leading-relaxed max-w-sm mb-6">
              Международные стандарты строительного инжиниринга в Кыргызской Республике:
              сейсмостойкость, BIM-управление, энергетика и объекты инфраструктуры.
            </p>
            <div className="text-xs text-slate-400">
              г. Бишкек, ул. И. Раззакова, 19 · +000 000 000 000
            </div>
          </div>

          {/* Link Columns */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold text-slate-300 uppercase tracking-wider mb-4">
              О компании
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-200">
              <li>
                <a
                  href="#company"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('#company');
                  }}
                  className="hover:text-white transition-colors"
                >
                  Охрана труда Building L.I.F.E.
                </a>
              </li>
              <li>
                <a
                  href="#company"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('#company');
                  }}
                  className="hover:text-white transition-colors"
                >
                  Энергоэффективность и ESG
                </a>
              </li>
              <li>
                <a
                  href="#offices"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('#offices');
                  }}
                  className="hover:text-white transition-colors"
                >
                  Офисы в КР и ЦА
                </a>
              </li>
              <li>
                <a
                  href="#insights"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('#insights');
                  }}
                  className="hover:text-white transition-colors"
                >
                  Новости и аналитика
                </a>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold text-slate-300 uppercase tracking-wider mb-4">
              Услуги и отрасли
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-200">
              <li>
                <a
                  href="#services"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('#services');
                  }}
                  className="hover:text-white transition-colors"
                >
                  Планирование и сметы (СНиП КР)
                </a>
              </li>
              <li>
                <a
                  href="#services"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('#services');
                  }}
                  className="hover:text-white transition-colors"
                >
                  BIM / VDC моделирование
                </a>
              </li>
              <li>
                <a
                  href="#services"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('#services');
                  }}
                  className="hover:text-white transition-colors"
                >
                  Поставки оборудования SourceBlue
                </a>
              </li>
              <li>
                <a
                  href="#projects"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('#projects');
                  }}
                  className="hover:text-white transition-colors"
                >
                  Проекты и отрасли в КР
                </a>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold text-slate-300 uppercase tracking-wider mb-4">
              Партнёрам и кандидатам
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-200">
              <li>
                <a
                  href="#careers"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('#careers');
                  }}
                  className="hover:text-white transition-colors"
                >
                  Вакансии и стажировки в КР
                </a>
              </li>
              <li>
                <a
                  href="#careers"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('#careers');
                  }}
                  className="hover:text-white transition-colors"
                >
                  Преквалификация субподрядчиков
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('#contact');
                  }}
                  className="hover:text-white transition-colors"
                >
                  Связаться с офисом в Бишкеке
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal Notice */}
        <div className="pt-8 flex flex-col lg:flex-row lg:items-center justify-between gap-4 text-xs text-slate-400">
          <p className="max-w-3xl leading-relaxed">
            © 2026 Turner Construction Кыргызстан. Все права защищены. Проектирование и
            строительство с соблюдением норм Госстроя Кыргызской Республики и международных
            стандартов охраны труда.
          </p>
          <div className="flex flex-wrap items-center gap-5 shrink-0">
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('#contact');
              }}
              className="hover:text-white transition-colors"
            >
              Политика конфиденциальности
            </a>
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('#contact');
              }}
              className="hover:text-white transition-colors"
            >
              Условия использования
            </a>
            <a
              href="#company"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('#company');
              }}
              className="hover:text-white transition-colors"
            >
              Кодекс деловой этики
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
