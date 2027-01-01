import React from 'react';
import { ArrowRight } from 'lucide-react';
import { INSIGHT_ARTICLES, InsightArticle } from '../data/turnerData';
import { ResilientImage } from './ResilientImage';

interface InsightsSectionProps {
  onSelectArticle: (article: InsightArticle) => void;
}

export const InsightsSection: React.FC<InsightsSectionProps> = ({ onSelectArticle }) => {
  return (
    <section id="insights" className="bg-[#F4F6F9] py-20 lg:py-28 border-b border-slate-200">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#D91E2A] mb-2">Новости и аналитика</p>
            <h2 className="font-display font-bold text-3xl lg:text-4xl text-[#000033] tracking-tight text-balance">
              Экспертиза в сейсмостойком строительстве, безопасности и ЦОД в КР
            </h2>
          </div>
          <p className="text-sm text-slate-600 max-w-sm">
            Практические исследования, обзоры норм Госстроя КР и опыт наших инженеров на объектах
            Кыргызской Республики.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-7">
          {INSIGHT_ARTICLES.map((article) => (
            <article
              key={article.id}
              className="bg-white border border-slate-200 flex flex-col justify-between transition-colors hover:border-[#003B71]"
            >
              <div>
                {article.image && (
                  <div className="aspect-[16/10] overflow-hidden bg-slate-100">
                    <ResilientImage
                      src={article.image}
                      alt={article.imageAlt || article.title}
                      fallbackTitle={article.title}
                      className="w-full h-full object-cover object-center"
                    />
                  </div>
                )}

                <div className="p-6 lg:p-7">
                  {/* Unboxed Typographic Metadata */}
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 mb-3">
                    <span className="font-semibold text-[#003B71]">{article.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{article.date}</span>
                    <span aria-hidden="true">·</span>
                    <span>{article.readTime}</span>
                  </div>

                  <h3 className="font-display font-bold text-xl text-[#0F172A] leading-snug mb-3">
                    {article.title}
                  </h3>

                  <p className="text-sm text-slate-600 leading-relaxed">{article.excerpt}</p>
                </div>
              </div>

              <div className="px-6 lg:px-7 py-4 border-t border-slate-100 flex items-center justify-between gap-4">
                <span className="text-xs font-medium text-slate-500 truncate">
                  {article.author}
                </span>
                <button
                  type="button"
                  onClick={() => onSelectArticle(article)}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#003B71] hover:text-[#0B5DD0] transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Читать полностью</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
