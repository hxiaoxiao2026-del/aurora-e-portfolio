import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';
import { CaseCategory, CaseStudy } from '../data/portfolioData';
import { getPortfolioContent } from '../data/portfolioDataEn';
import { useLanguage } from '../i18n/LanguageContext';
import { ResilientImage } from './ResilientImage';

interface CaseShowcaseSectionProps {
  onSelectCase: (caseStudy: CaseStudy) => void;
}

export function CaseShowcaseSection({
  onSelectCase,
}: CaseShowcaseSectionProps) {
  const { lang } = useLanguage();
  const isEn = lang === 'en';
  const { caseCategories, flagshipCases } = getPortfolioContent(lang);
  const [activeCategory, setActiveCategory] = useState<CaseCategory>('all');

  const filteredCases =
    activeCategory === 'all'
      ? flagshipCases
      : flagshipCases.filter((item) => item.category === activeCategory);

  return (
    <section id="cases" className="py-16 sm:py-22 bg-white">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Section Header + Segmented Filter */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold tracking-[0.12em] text-[#1449B8] uppercase">
              02 · Flagship Campaigns
            </p>
            <h2 className="mt-2.5 text-2xl sm:text-[2rem] font-extrabold tracking-[-0.025em] text-[#12151C] leading-tight">
              {isEn ? (
                <>
                  Flagship Brand Events &amp;{' '}
                  <span className="text-[#D4830A]">S-Tier Proof</span>
                </>
              ) : (
                <>
                  核心品牌事件与{' '}
                  <span className="text-[#D4830A]">S 级项目实证</span>
                </>
              )}
            </h2>
            <p className="mt-2.5 text-sm text-[#525D70]">
              {isEn
                ? 'Scan headline outcomes below; open any card for full strategy, PM risk control, and creative proof.'
                : '外层速览核心战果，点击任意卡片展开完整策略、PM 风控与成片实证。'}
            </p>
          </div>

          <div
            role="tablist"
            aria-label={isEn ? 'Filter campaign category' : '筛选项目类型'}
            className="inline-flex flex-wrap gap-1.5 p-1.5 rounded-2xl bg-[#F3F7FD] border border-[#E6EDF6]"
          >
            {caseCategories.map((cat) => {
              const active = cat.id === activeCategory;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-xl transition-all cursor-pointer whitespace-nowrap ${
                    active
                      ? 'bg-[#12151C] text-white shadow-[0_6px_16px_-6px_rgba(18,21,28,0.35)]'
                      : 'text-[#525D70] hover:text-[#12151C] hover:bg-white/70'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Clean Monograph Showcase Grid */}
        <motion.div
          key={`${lang}-${activeCategory}`}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-7"
        >
          {filteredCases.map((item) => {
            const isHeroWide = activeCategory === 'all' && item.featured;
            const isCompactTextCard = !item.coverImage;
            const primaryExternalLink = item.externalLinks[0];

            if (isHeroWide && item.coverImage) {
              return (
                <article
                  key={item.id}
                  className="lg:col-span-2 group bg-gradient-to-br from-[#F4F8FE] via-white to-[#F7FAFF] border border-[#E6EDF6] hover:border-[#C8D8EE] rounded-[28px] overflow-hidden transition-all duration-300 hover:shadow-[0_24px_56px_-28px_rgba(20,56,128,0.16)]"
                >
                  <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
                    <div
                      onClick={() => onSelectCase(item)}
                      className="lg:col-span-7 relative cursor-pointer overflow-hidden"
                    >
                      <ResilientImage
                        src={item.coverImage}
                        alt={item.title}
                        fallbackTitle={item.title}
                        fallbackSubtitle={item.subtitle}
                        fit={item.coverFit ?? 'cover'}
                        aspectClass="aspect-[16/10] lg:h-full lg:aspect-auto"
                        className="group-hover:scale-[1.018] transition-transform duration-500"
                      />
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute bottom-4 left-4 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/90 backdrop-blur-md text-xs font-semibold text-[#12151C] shadow-sm opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200"
                      >
                        {isEn ? 'Open Full Case Study' : '点击展开完整复盘'}
                        <ArrowRight className="w-3.5 h-3.5 text-[#1449B8]" />
                      </span>
                    </div>

                    <div className="lg:col-span-5 p-7 sm:p-9 lg:p-10 flex flex-col justify-between">
                      <div>
                        <p className="font-mono text-xs font-medium text-[#7D889B]">
                          <span className="text-[#D4830A] font-semibold">
                            {item.number}
                          </span>{' '}
                          · {item.categoryLabel}
                        </p>
                        <h3 className="mt-3 text-xl sm:text-2xl font-extrabold tracking-tight text-[#12151C] leading-snug">
                          <button
                            type="button"
                            onClick={() => onSelectCase(item)}
                            className="text-left hover:text-[#1449B8] transition-colors cursor-pointer"
                          >
                            {item.title}
                          </button>
                        </h3>
                        <p className="mt-3 text-sm text-[#525D70] leading-[1.78]">
                          {item.subtitle}
                        </p>

                        {/* Clean Focal Metric Anchor */}
                        <div className="mt-6 pt-5 border-t border-[#E6EDF6]">
                          <p className="font-mono text-2xl sm:text-[1.75rem] font-bold text-[#1449B8] tabular-nums">
                            {item.heroMetric}
                          </p>
                          <p className="mt-1 text-xs text-[#7D889B]">
                            {isEn
                              ? 'A810 Art Crossover 60M+ PV · A810 Pro Month-1 JD CVR +269.85%'
                              : 'A810 摄影跨界 6,000万+ PV · A810 Pro 首月京东转化 +269.85%'}
                          </p>
                        </div>
                      </div>

                      <div className="mt-8 pt-5 border-t border-[#E6EDF6] flex flex-wrap items-center justify-between gap-3">
                        <button
                          type="button"
                          onClick={() => onSelectCase(item)}
                          className="inline-flex items-center gap-2 text-sm font-semibold text-[#12151C] hover:text-[#1449B8] transition-colors cursor-pointer"
                        >
                          {isEn ? 'Read Deep Case Review' : '查看站内深度复盘'}
                          <ArrowRight className="w-4 h-4 text-[#1449B8]" />
                        </button>
                        {primaryExternalLink && (
                          <a
                            href={primaryExternalLink.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-xs font-medium text-[#7D889B] hover:text-[#12151C] transition-colors"
                          >
                            {isEn ? 'Deck' : '原案卷'}
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </article>
              );
            }

            if (isCompactTextCard) {
              const spanFullRow = activeCategory === 'all';
              return (
                <article
                  key={item.id}
                  className={`${
                    spanFullRow ? 'lg:col-span-2' : ''
                  } group bg-gradient-to-br from-[#F7FAFF] via-white to-[#F4F8FE] border border-[#E6EDF6] hover:border-[#C8D8EE] rounded-[26px] overflow-hidden flex flex-col justify-between transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_22px_50px_-26px_rgba(20,56,128,0.14)]`}
                >
                  <div
                    className={`p-6 sm:p-7 ${
                      spanFullRow
                        ? 'grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-center'
                        : 'space-y-4'
                    }`}
                  >
                    <div className={spanFullRow ? 'lg:col-span-7' : ''}>
                      <p className="font-mono text-xs text-[#7D889B]">
                        <span className="text-[#D4830A] font-semibold">
                          {item.number}
                        </span>{' '}
                        · {item.categoryLabel}
                      </p>
                      <h3 className="mt-2 text-lg sm:text-xl font-bold tracking-tight text-[#12151C] leading-snug">
                        <button
                          type="button"
                          onClick={() => onSelectCase(item)}
                          className="text-left hover:text-[#1449B8] transition-colors cursor-pointer"
                        >
                          {item.title}
                        </button>
                      </h3>
                      <p className="mt-2 text-sm text-[#525D70] leading-[1.72]">
                        {item.subtitle}
                      </p>
                    </div>

                    <div
                      className={`${
                        spanFullRow
                          ? 'lg:col-span-5 lg:border-l lg:border-[#E6EDF6] lg:pl-7'
                          : 'pt-4 border-t border-[#E6EDF6]'
                      } space-y-3`}
                    >
                      <p className="font-mono text-xs sm:text-[13px] font-bold text-[#1449B8] leading-relaxed tabular-nums">
                        {(item.compactMetrics ?? [item.heroMetric]).join(' · ')}
                      </p>
                      <div className="flex items-center justify-between gap-3">
                        <button
                          type="button"
                          onClick={() => onSelectCase(item)}
                          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#12151C] hover:text-[#1449B8] transition-colors cursor-pointer"
                        >
                          {isEn ? 'Inspect Barter Model' : '查看置换模型复盘'}
                          <ArrowRight className="w-4 h-4 text-[#1449B8]" />
                        </button>
                        <span className="text-xs text-[#7D889B]">
                          {isEn ? 'Brand Events & Crossover' : '品牌事件与跨界'}
                        </span>
                      </div>
                    </div>
                  </div>
                </article>
              );
            }

            return (
              <article
                key={item.id}
                className="group bg-white border border-[#E6EDF6] hover:border-[#C8D8EE] rounded-[26px] overflow-hidden flex flex-col justify-between transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_22px_50px_-26px_rgba(20,56,128,0.14)]"
              >
                <div>
                  {item.coverImage && (
                    <div
                      onClick={() => onSelectCase(item)}
                      className="cursor-pointer overflow-hidden border-b border-[#E6EDF6]"
                    >
                      <ResilientImage
                        src={item.coverImage}
                        alt={item.title}
                        fallbackTitle={item.title}
                        fallbackSubtitle={item.subtitle}
                        fit={item.coverFit ?? 'cover'}
                        aspectClass="aspect-[16/9.6]"
                        className="group-hover:scale-[1.02] transition-transform duration-500"
                      />
                    </div>
                  )}

                  <div className="p-6 sm:p-7">
                    <div className="flex items-baseline justify-between gap-3">
                      <p className="font-mono text-xs text-[#7D889B] truncate">
                        <span className="text-[#D4830A] font-semibold">
                          {item.number}
                        </span>{' '}
                        · {item.categoryLabel}
                      </p>
                      <span className="font-mono text-xs font-bold text-[#1449B8] tabular-nums shrink-0">
                        {item.heroMetric}
                      </span>
                    </div>

                    <h3 className="mt-2.5 text-lg sm:text-xl font-bold tracking-tight text-[#12151C] leading-snug">
                      <button
                        type="button"
                        onClick={() => onSelectCase(item)}
                        className="text-left hover:text-[#1449B8] transition-colors cursor-pointer"
                      >
                        {item.title}
                      </button>
                    </h3>

                    <p className="mt-2.5 text-sm text-[#525D70] leading-[1.72] line-clamp-2">
                      {item.subtitle}
                    </p>

                    {item.sportsNote && (
                      <p className="mt-2.5 pt-2.5 border-t border-[#EDF2F9] text-xs text-[#525D70] leading-[1.68]">
                        {item.sportsNote}
                      </p>
                    )}
                  </div>
                </div>

                <div className="px-6 sm:px-7 py-4 border-t border-[#E6EDF6] flex items-center justify-between gap-3 bg-[#F8FBFF]">
                  <button
                    type="button"
                    onClick={() => onSelectCase(item)}
                    className="group/cta inline-flex items-center gap-1.5 text-sm font-semibold text-[#12151C] hover:text-[#1449B8] transition-colors cursor-pointer"
                  >
                    {isEn ? 'Read Strategy & PM Details' : '阅读策略与 PM 细节'}
                    <ArrowRight className="w-4 h-4 text-[#1449B8] transition-transform duration-200 group-hover/cta:translate-x-0.5" />
                  </button>
                  {primaryExternalLink && (
                    <a
                      href={primaryExternalLink.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-medium text-[#7D889B] hover:text-[#12151C] transition-colors"
                    >
                      {isEn ? 'Deck' : '原案卷'}
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
