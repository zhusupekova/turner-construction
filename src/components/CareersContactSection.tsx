import React, { useState, useEffect } from 'react';
import { ArrowRight, ShieldCheck, Check } from 'lucide-react';
import { CAREER_TRACKS, REGIONAL_OFFICES, RegionalOffice } from '../data/turnerData';

interface CareersContactSectionProps {
  selectedOffice: RegionalOffice | null;
}

const PREQUAL_REQUIREMENTS = [
  'Действующая строительная лицензия Госстроя КР I или II уровня ответственности',
  'Отсутствие задолженностей перед ГНС и Социальным фондом Кыргызской Республики',
  'Рекомендательные письма по реализованным объектам и подтверждённый парк техники',
  'Утверждённый регламент охраны труда, совместимый со стандартом Building L.I.F.E.',
];

export const CareersContactSection: React.FC<CareersContactSectionProps> = ({
  selectedOffice,
}) => {
  const [selectedCareerId, setSelectedCareerId] = useState(CAREER_TRACKS[0].id);
  const [showPrequalChecklist, setShowPrequalChecklist] = useState(false);
  const [formState, setFormState] = useState({
    fullName: '',
    organization: '',
    email: '',
    inquiryType: 'Запрос на строительство объекта',
    sector: 'Коммерческая недвижимость',
    officeCity: 'Бишкек (Центральный офис КР)',
    message: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [receipt, setReceipt] = useState('');
  const [sending, setSending] = useState(false);
  const [failure, setFailure] = useState('');

  useEffect(() => {
    if (selectedOffice) {
      setFormState((prev) => ({
        ...prev,
        officeCity: selectedOffice.city,
      }));
      setReceipt('');
    }
  }, [selectedOffice]);

  const activeCareer =
    CAREER_TRACKS.find((track) => track.id === selectedCareerId) ?? CAREER_TRACKS[0];

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const newErrors: Record<string, string> = {};

    if (!formState.fullName.trim()) {
      newErrors.fullName = 'Укажите ваше имя и фамилию.';
    }
    if (!formState.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formState.email)) {
      newErrors.email = 'Введите корректный адрес электронной почты.';
    }
    if (!formState.message.trim() || formState.message.trim().length < 10) {
      newErrors.message = 'Кратко опишите параметры объекта, тендера или ваш вопрос.';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setErrors({});
    if (sending) return;
    setSending(true);
    setFailure('');
    // Keep demo submissions in the browser.
    setReceipt('DEMO');
    setSending(false);
    requestAnimationFrame(() => document.getElementById('turner-receipt')?.focus());
  };

  return (
    <>
      {/* Careers & Subcontractors Section */}
      <section id="careers" className="bg-white py-20 lg:py-28 border-b border-slate-200">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            {/* Left: Careers Explorer */}
            <div className="lg:col-span-7 flex flex-col justify-between">
              <div>
                <p className="text-sm font-semibold text-[#D91E2A] mb-2">
                  Карьера в Turner Кыргызстан
                </p>
                <h2 className="font-display font-bold text-3xl lg:text-4xl text-[#000033] tracking-tight text-balance mb-4">
                  Развивайте строительную отрасль вместе с сильной командой
                </h2>
                <p className="text-base text-slate-600 leading-relaxed mb-8 max-w-2xl">
                  Мы приглашаем инженеров ПГС, прорабов, сметчиков, BIM-специалистов, студентов
                  строительных факультетов и квалифицированных мастеров для работы на ключевых
                  объектах Кыргызской Республики.
                </p>

                {/* Career Track Tabs */}
                <div className="grid grid-cols-1 min-[380px]:grid-cols-2 sm:grid-cols-4 gap-2 mb-6">
                  {CAREER_TRACKS.map((track) => {
                    const isSelected = track.id === activeCareer.id;
                    return (
                      <button
                        key={track.id}
                        type="button"
                        onClick={() => setSelectedCareerId(track.id)}
                        className={`p-3.5 text-left border transition-colors ${
                          isSelected
                            ? 'bg-[#003B71] border-[#003B71] text-white'
                            : 'bg-[#F4F6F9] border-slate-200 text-[#0F172A] hover:border-[#003B71]'
                        }`}
                      >
                        <div className="text-xs font-semibold mb-1">{track.title}</div>
                        <div
                          className={`font-mono-num text-[11px] ${
                            isSelected ? 'text-slate-200' : 'text-[#D91E2A]'
                          }`}
                        >
                          {track.openingsCount}
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Active Career Track Details */}
                <div className="bg-[#F4F6F9] border border-slate-200 p-6 lg:p-8">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <h3 className="font-display font-bold text-xl text-[#000033]">
                      {activeCareer.title}
                    </h3>
                    <span className="font-mono-num text-xs font-semibold text-[#003B71]">
                      {activeCareer.openingsCount}
                    </span>
                  </div>
                  <p className="text-sm lg:text-base text-slate-600 leading-relaxed mb-5">
                    {activeCareer.summary}
                  </p>
                  <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-slate-700 border-t border-slate-200 pt-4">
                    {activeCareer.focusAreas.map((area, idx) => (
                      <span key={area} className="inline-flex items-center gap-2">
                        {idx > 0 && (
                          <span aria-hidden="true" className="text-slate-300">
                            ·
                          </span>
                        )}
                        {area}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-6 flex items-center gap-4">
                <button
                  type="button"
                  onClick={() => {
                    setReceipt('');
                    setFormState((prev) => ({
                      ...prev,
                      inquiryType: `Карьера — ${activeCareer.title}`,
                    }));
                    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#0B5DD0] hover:bg-[#003B71] transition-colors max-w-full whitespace-normal"
                >
                  <span>Откликнуться или отправить резюме</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Right: Trade Partners & Subcontractors Card */}
            <div className="lg:col-span-5 bg-[#000033] text-white p-8 lg:p-10 flex flex-col justify-between">
              <div>
                <div className="inline-flex items-center gap-2 text-xs font-semibold text-slate-300 mb-4">
                  <ShieldCheck className="w-4 h-4 text-[#FF4026]" />
                  <span>Портал субподрядчиков и поставщиков КР</span>
                </div>

                <h3 className="font-display font-bold text-2xl lg:text-3xl text-white tracking-tight mb-4">
                  Станьте партнёром на строительных тендерах
                </h3>

                <p className="text-sm lg:text-base text-slate-200 leading-relaxed mb-6">
                  Мы сотрудничаем с локальными строительными компаниями, заводами ЖБИ,
                  металлоконструкций и инженерными подрядчиками во всех областях Кыргызстана.
                </p>

                {/* Toggle between Metrics & Prequal Checklist */}
                <div className="inline-flex bg-white/10 p-1 mb-6">
                  <button
                    type="button"
                    onClick={() => setShowPrequalChecklist(false)}
                    className={`px-3 py-1.5 text-xs font-semibold transition-colors ${
                      !showPrequalChecklist
                        ? 'bg-white text-[#000033]'
                        : 'text-slate-200 hover:text-white'
                    }`}
                  >
                    Масштаб партнёрства
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowPrequalChecklist(true)}
                    className={`px-3 py-1.5 text-xs font-semibold transition-colors ${
                      showPrequalChecklist
                        ? 'bg-white text-[#000033]'
                        : 'text-slate-200 hover:text-white'
                    }`}
                  >
                    Требования к подрядчикам
                  </button>
                </div>

                {!showPrequalChecklist ? (
                  <div className="space-y-4 border-t border-white/15 pt-5 mb-8">
                    <div className="flex items-start justify-between gap-4 pb-3 border-b border-white/10">
                      <span className="text-sm font-medium text-white">
                        Доля локальных подрядчиков и заводов КР
                      </span>
                      <span className="font-mono-num text-sm font-semibold text-slate-200">
                        70%+
                      </span>
                    </div>
                    <div className="flex items-start justify-between gap-4 pb-3 border-b border-white/10">
                      <span className="text-sm font-medium text-white">
                        Программа ускоренных расчётов
                      </span>
                      <span className="font-mono-num text-sm font-semibold text-slate-200">
                        7–14 дней
                      </span>
                    </div>
                    <div className="flex items-start justify-between gap-4">
                      <span className="text-sm font-medium text-white">
                        Охват тендерных пакетов
                      </span>
                      <span className="font-mono-num text-sm font-semibold text-slate-200">
                        Все 7 областей КР
                      </span>
                    </div>
                  </div>
                ) : (
                  <ul className="space-y-3 border-t border-white/15 pt-5 mb-8">
                    {PREQUAL_REQUIREMENTS.map((req) => (
                      <li key={req} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-100">
                        <Check className="w-4 h-4 text-[#FF4026] shrink-0 mt-0.5" />
                        <span>{req}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <button
                type="button"
                onClick={() => {
                  setReceipt('');
                  setFormState((prev) => ({
                    ...prev,
                    inquiryType: 'Преквалификация субподрядчика (КР)',
                  }));
                  document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="w-full py-3.5 px-5 text-sm font-semibold text-[#000033] bg-white hover:bg-slate-100 transition-colors flex items-center justify-between"
              >
                <span>Подать заявку на преквалификацию</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Contact & Project Inquiry Section */}
      <section id="contact" className="bg-[#F4F6F9] py-20 lg:py-28">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
            <div className="lg:col-span-5">
              <p className="text-sm font-semibold text-[#D91E2A] mb-2">Контакты</p>
              <h2 className="font-display font-bold text-3xl lg:text-4xl text-[#000033] tracking-tight text-balance mb-4">
                Обсудите ваш проект или партнёрство с нашей командой в Кыргызстане
              </h2>
              <p className="text-base text-slate-600 leading-relaxed mb-8">
                Планируете инвестиционный проект, нуждаетесь в расчёте сметы и BIM-моделировании,
                хотите пройти преквалификацию подрядчика или направить резюме — выберите удобный
                офис и оставьте заявку.
              </p>

              <div className="border-t border-slate-300 pt-6 space-y-5">
                <div>
                  <div className="text-xs font-semibold text-slate-500 mb-1">
                    Центральный офис в Кыргызской Республике
                  </div>
                  <div className="text-sm font-semibold text-[#000033]">
                    г. Бишкек, ул. И. Раззакова, 19, БЦ «Россия», 8 этаж
                  </div>
                </div>
                <div>
                  <div className="text-xs font-semibold text-slate-500 mb-1">
                    Региональные представительства
                  </div>
                  <div className="text-sm text-slate-700">
                    Бишкек, Ош, Чолпон-Ата, Джалал-Абад, Кара-Балта, Нарын
                  </div>
                </div>
                <div>
                  <div className="text-xs font-semibold text-slate-500 mb-1">
                    Телефон приёмной в Бишкеке
                  </div>
                  <div className="font-mono-num text-sm font-semibold text-[#003B71]">
                    +000 000 000 000
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 min-w-0 bg-white border border-slate-200 p-4 sm:p-8 lg:p-10">
              {receipt ? (
                <div role="status" id="turner-receipt" tabIndex={-1} className="space-y-4 scroll-mt-32">
                  <h3 className="text-2xl font-bold text-[#003B71]">Демо · форма проверена</h3>
                  <p>Данные не отправлены.</p>
                  <button type="button" onClick={() => setReceipt('')} className="underline">Новая заявка</button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate aria-busy={sending}>
                  <input type="text" name="website" hidden tabIndex={-1} autoComplete="off" />
                  <fieldset disabled={sending} className="min-w-0 space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="fullName"
                        className="block text-xs font-semibold text-slate-700 mb-1.5"
                      >
                        Имя и фамилия *
                      </label>
                      <input
                        id="fullName" maxLength={90}
                        type="text"
                        value={formState.fullName}
                        onChange={(e) =>
                          setFormState((prev) => ({ ...prev, fullName: e.target.value }))
                        }
                        placeholder="Азамат Токтосунов"
                        className="w-full px-3.5 py-2.5 text-sm border border-slate-300 focus:border-[#003B71] focus:outline-none"
                      />
                      {errors.fullName && (
                        <p className="text-xs text-[#D91E2A] mt-1">{errors.fullName}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="organization"
                        className="block text-xs font-semibold text-slate-700 mb-1.5"
                      >
                        Компания / Организация
                      </label>
                      <input
                        id="organization" maxLength={140}
                        type="text"
                        value={formState.organization}
                        onChange={(e) =>
                          setFormState((prev) => ({ ...prev, organization: e.target.value }))
                        }
                        placeholder="ОсОО или инвестфонд"
                        className="w-full px-3.5 py-2.5 text-sm border border-slate-300 focus:border-[#003B71] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="email"
                        className="block text-xs font-semibold text-slate-700 mb-1.5"
                      >
                        Электронная почта *
                      </label>
                      <input
                        id="email" maxLength={160}
                        type="email"
                        value={formState.email}
                        onChange={(e) =>
                          setFormState((prev) => ({ ...prev, email: e.target.value }))
                        }
                        placeholder="demo@example.org"
                        className="w-full px-3.5 py-2.5 text-sm border border-slate-300 focus:border-[#003B71] focus:outline-none"
                      />
                      {errors.email && (
                        <p className="text-xs text-[#D91E2A] mt-1">{errors.email}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="inquiryType"
                        className="block text-xs font-semibold text-slate-700 mb-1.5"
                      >
                        Тип обращения
                      </label>
                      <select
                        id="inquiryType"
                        value={formState.inquiryType}
                        onChange={(e) =>
                          setFormState((prev) => ({ ...prev, inquiryType: e.target.value }))
                        }
                        className="w-full px-3.5 py-2.5 text-sm border border-slate-300 bg-white focus:border-[#003B71] focus:outline-none"
                      >
                        <option>Запрос на строительство объекта</option>
                        <option>Предпроектный расчёт и SourceBlue</option>
                        <option>Преквалификация субподрядчика (КР)</option>
                        <option>Карьера — Опытные инженеры и РП</option>
                        <option>Карьера — Студенты и стажёры</option>
                        <option>Карьера — Квалифицированные мастера</option>
                        <option>Карьера — Снабжение и ВЭД</option>
                        <option>СМИ и корпоративные связи</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="sector"
                        className="block text-xs font-semibold text-slate-700 mb-1.5"
                      >
                        Отрасль объекта
                      </label>
                      <select
                        id="sector"
                        value={formState.sector}
                        onChange={(e) =>
                          setFormState((prev) => ({ ...prev, sector: e.target.value }))
                        }
                        className="w-full px-3.5 py-2.5 text-sm border border-slate-300 bg-white focus:border-[#003B71] focus:outline-none"
                      >
                        <option>Коммерческая недвижимость</option>
                        <option>Авиация и терминалы</option>
                        <option>Дата-центры и IT</option>
                        <option>Здравоохранение</option>
                        <option>Спорт и туризм (Иссык-Куль)</option>
                        <option>Энергетика и малые ГЭС</option>
                        <option>Образование и кампусы</option>
                        <option>Логистика и промышленность (СЭЗ)</option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="officeCity"
                        className="block text-xs font-semibold text-slate-700 mb-1.5"
                      >
                        Региональный офис в КР
                      </label>
                      <select
                        id="officeCity"
                        value={formState.officeCity}
                        onChange={(e) =>
                          setFormState((prev) => ({ ...prev, officeCity: e.target.value }))
                        }
                        className="w-full px-3.5 py-2.5 text-sm border border-slate-300 bg-white focus:border-[#003B71] focus:outline-none"
                      >
                        {REGIONAL_OFFICES.map((office) => (
                          <option key={office.id} value={office.city}>
                            {office.city}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="block text-xs font-semibold text-slate-700 mb-1.5"
                    >
                      Описание проекта или сообщение *
                    </label>
                    <textarea
                      id="message" maxLength={1500}
                      rows={4}
                      value={formState.message}
                      onChange={(e) =>
                        setFormState((prev) => ({ ...prev, message: e.target.value }))
                      }
                      placeholder="Укажите город или область КР, предполагаемую площадь, сроки или детали партнёрства..."
                      className="w-full px-3.5 py-2.5 text-sm border border-slate-300 focus:border-[#003B71] focus:outline-none resize-y"
                    />
                    {errors.message && (
                      <p className="text-xs text-[#D91E2A] mt-1">{errors.message}</p>
                    )}
                  </div>

                  <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                    <span className="text-xs text-slate-500">
                      Демонстрация формы. Данные не отправляются.
                    </span>
                    <button
                      type="submit"
                      className="px-6 py-3 text-sm font-semibold text-white bg-[#0B5DD0] hover:bg-[#003B71] transition-colors max-w-full whitespace-normal"
                    >
                      {sending ? 'Отправляем…' : 'Проверить форму'}
                    </button>
                  </div>
                  </fieldset>
                  {failure && <p role="alert" className="mt-4 text-sm text-red-700">{failure}</p>}
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
