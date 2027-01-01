import React, { useEffect } from 'react';
import { X, Check, MapPin, ArrowRight } from 'lucide-react';
import { ProjectItem, InsightArticle } from '../data/turnerData';
import { ResilientImage } from './ResilientImage';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onContact: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose, onContact }) => {
  useEffect(() => {
    if (!project) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        className="bg-white max-w-3xl w-full border border-slate-200 shadow-2xl overflow-hidden my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative h-64 sm:h-72 bg-slate-100">
          <ResilientImage
            src={project.image}
            alt={project.imageAlt}
            fallbackTitle={project.title}
            className="w-full h-full object-cover object-center"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Закрыть паспорт объекта"
            className="absolute top-4 right-4 w-10 h-10 bg-white/95 text-[#0F172A] hover:bg-[#0B5DD0] hover:text-white flex items-center justify-center transition-colors shadow"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 sm:p-8">
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 mb-2">
            <span className="font-semibold text-[#D91E2A]">{project.sector}</span>
            <span aria-hidden="true">·</span>
            <span>{project.deliveryMethod}</span>
            <span aria-hidden="true">·</span>
            <span>{project.completionYear}</span>
          </div>

          <h3
            id="project-modal-title"
            className="font-display font-bold text-2xl sm:text-3xl text-[#000033] tracking-tight mb-2"
          >
            {project.title}
          </h3>

          <div className="flex flex-wrap items-center gap-1.5 text-sm text-slate-600 mb-5">
            <MapPin className="w-4 h-4 text-[#003B71]" />
            <span>{project.location}</span>
            <span aria-hidden="true" className="mx-2 text-slate-300">
              |
            </span>
            <span className="font-mono-num font-semibold text-[#003B71]">
              {project.scaleMetric}
            </span>
          </div>

          <p className="text-base text-slate-700 leading-relaxed mb-6">{project.summary}</p>

          <div className="bg-[#F4F6F9] border border-slate-200 p-5 mb-6">
            <h4 className="text-xs font-semibold text-[#003B71] uppercase tracking-wider mb-3">
              Инженерные решения и показатели
            </h4>
            <ul className="space-y-2.5">
              {project.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                  <Check className="w-4 h-4 text-[#D91E2A] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="mt-4 pt-3 border-t border-slate-200 text-xs text-slate-600">
              <strong className="text-[#0F172A]">Энергоэффективность:</strong>{' '}
              {project.sustainability}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 text-sm font-semibold text-slate-700 border border-slate-300 hover:bg-slate-50 transition-colors"
            >
              Закрыть
            </button>
            <button
              type="button"
              onClick={() => {
                onClose();
                onContact();
              }}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#0B5DD0] hover:bg-[#003B71] transition-colors"
            >
              <span>Обсудить аналогичный проект</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

interface ArticleModalProps {
  article: InsightArticle | null;
  onClose: () => void;
}

export const ArticleModal: React.FC<ArticleModalProps> = ({ article, onClose }) => {
  useEffect(() => {
    if (!article) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [article, onClose]);

  if (!article) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="article-modal-title"
      onClick={onClose}
    >
      <div
        className="bg-white max-w-2xl w-full border border-slate-200 shadow-2xl overflow-hidden my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {article.image && (
          <div className="relative h-56 sm:h-64 bg-slate-100">
            <ResilientImage
              src={article.image}
              alt={article.imageAlt || article.title}
              fallbackTitle={article.title}
              className="w-full h-full object-cover object-center"
            />
            <button
              type="button"
              onClick={onClose}
              aria-label="Закрыть статью"
              className="absolute top-4 right-4 w-10 h-10 bg-white/95 text-[#0F172A] hover:bg-[#0B5DD0] hover:text-white flex items-center justify-center transition-colors shadow"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        )}

        <div className="p-6 sm:p-8">
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 mb-3">
            <span className="font-semibold text-[#003B71]">{article.category}</span>
            <span aria-hidden="true">·</span>
            <span>{article.date}</span>
            <span aria-hidden="true">·</span>
            <span>{article.readTime}</span>
          </div>

          <h3
            id="article-modal-title"
            className="font-display font-bold text-2xl text-[#000033] leading-snug mb-3"
          >
            {article.title}
          </h3>

          <div className="text-xs text-slate-500 pb-5 mb-5 border-b border-slate-200">
            Автор: <span className="font-semibold text-slate-700">{article.author}</span> ·{' '}
            {article.authorRole}
          </div>

          <div className="space-y-4 text-sm sm:text-base text-slate-700 leading-relaxed mb-8">
            {article.body.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>

          <div className="flex justify-end">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 text-sm font-semibold text-white bg-[#003B71] hover:bg-[#000033] transition-colors"
            >
              Вернуться к аналитике
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
