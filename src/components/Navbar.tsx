import React, { useState, useEffect } from 'react';
import { Menu, X, ChevronDown } from 'lucide-react';
import { NAVIGATION_ITEMS } from '../data/turnerData';

interface NavbarProps {
  onNavigate: (href: string) => void;
  activeSection?: string;
}

export const Navbar: React.FC<NavbarProps> = ({ onNavigate, activeSection }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setIsScrolled(y > 24);
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? Math.min(1, Math.max(0, y / docHeight)) : 0);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (href: string) => {
    setActiveDropdown(null);
    setMobileMenuOpen(false);
    onNavigate(href);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-200 border-b ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-md border-slate-200 shadow-sm'
          : 'bg-white border-slate-200'
      }`}
    >
      <div className="max-w-[1440px] mx-auto px-6 lg:px-10 h-16 lg:h-[72px] flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('#top');
          }}
          className="inline-flex items-center whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#003B71]"
          aria-label="Turner Construction Кыргызстан — Главная"
        >
          <span className="font-display font-extrabold italic text-2xl lg:text-[26px] tracking-tight text-[#003B71] leading-none">
            Turner
          </span>
        </a>

        {/* Zone 2: 5 Concise Single-Line Navigation Links */}
        <nav className="hidden lg:flex items-center gap-7" aria-label="Основная навигация">
          {NAVIGATION_ITEMS.map((item) => {
            const isOpen = activeDropdown === item.label;
            const isCurrent = activeSection === item.href;
            return (
              <div
                key={item.label}
                className="relative"
                onMouseEnter={() => setActiveDropdown(item.label)}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <button
                  type="button"
                  onClick={() => handleLinkClick(item.href)}
                  onFocus={() => setActiveDropdown(item.label)}
                  aria-expanded={isOpen}
                  className={`inline-flex items-center gap-1 py-2 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 border-b-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#003B71] ${
                    isCurrent
                      ? 'text-[#003B71] border-[#D91E2A]'
                      : 'text-slate-700 border-transparent hover:text-[#003B71] hover:border-[#D91E2A]'
                  }`}
                >
                  <span>{item.label}</span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 transition-transform duration-150 ${
                      isOpen ? 'rotate-180 text-[#D91E2A]' : 'text-slate-400'
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="absolute left-0 top-full pt-1 w-72 z-50">
                    <div className="bg-white border border-slate-200 shadow-xl p-5">
                      <p className="text-xs text-slate-500 mb-3 leading-relaxed">
                        {item.description}
                      </p>
                      <ul className="space-y-2 border-t border-slate-100 pt-3">
                        {item.links.map((sublink) => (
                          <li key={sublink.label}>
                            <a
                              href={sublink.href}
                              onClick={(e) => {
                                e.preventDefault();
                                handleLinkClick(sublink.href);
                              }}
                              className="block py-1 text-sm font-medium text-slate-700 hover:text-[#0B5DD0] transition-colors"
                            >
                              {sublink.label}
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        {/* Zone 3: 1 Primary Action + Mobile Menu Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('#contact');
            }}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-white bg-[#0B5DD0] hover:bg-[#003B71] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#003B71]"
          >
            Связаться с нами
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 text-slate-700 hover:text-[#003B71] border border-slate-200"
            aria-label={mobileMenuOpen ? 'Закрыть меню' : 'Открыть меню'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Compositor-only reading progress bar */}
      <div
        className="h-[2px] w-full bg-[#0B5DD0] origin-left transition-transform duration-75"
        style={{ transform: `scaleX(${scrollProgress})` }}
        aria-hidden="true"
      />

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-t border-slate-200 px-6 py-5 shadow-lg max-h-[80vh] overflow-y-auto">
          <nav className="flex flex-col space-y-4" aria-label="Мобильная навигация">
            {NAVIGATION_ITEMS.map((item) => (
              <div key={item.label} className="border-b border-slate-100 pb-3">
                <a
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(item.href);
                  }}
                  className="block text-base font-bold text-[#003B71] mb-1.5"
                >
                  {item.label}
                </a>
                <div className="flex flex-wrap gap-x-4 gap-y-1">
                  {item.links.map((sublink) => (
                    <a
                      key={sublink.label}
                      href={sublink.href}
                      onClick={(e) => {
                        e.preventDefault();
                        handleLinkClick(sublink.href);
                      }}
                      className="text-xs font-medium text-slate-600 hover:text-[#0B5DD0] py-1"
                    >
                      {sublink.label}
                    </a>
                  ))}
                </div>
              </div>
            ))}
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick('#contact');
              }}
              className="inline-flex items-center justify-center w-full py-3 text-sm font-semibold text-white bg-[#0B5DD0] hover:bg-[#003B71]"
            >
              Связаться с нами
            </a>
          </nav>
        </div>
      )}
    </header>
  );
};
