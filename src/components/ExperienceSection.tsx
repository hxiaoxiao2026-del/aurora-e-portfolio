import { ChevronDown, GraduationCap } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useState } from 'react';
import { getPortfolioContent } from '../data/portfolioDataEn';
import { useLanguage } from '../i18n/LanguageContext';

export function ExperienceSection() {
  const { lang } = useLanguage();
  const isEn = lang === 'en';
  const { careerTimeline, educationHonor, growthStages } =
    getPortfolioContent(lang);

  const [expandedIds, setExpandedIds] = useState<string[]>(['70mai']);

  const allExpanded = expandedIds.length === careerTimeline.length;

  const toggleItem = (id: string) => {
    setExpandedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const toggleAll = () => {
    setExpandedIds(
      allExpanded ? ['70mai'] : careerTimeline.map((e) => e.id)
    );
  };

  return (
    <section id="experience" className="py-16 sm:py-22 bg-white">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Sticky Overview & Education */}
          <div className="lg:col-span-4 space-y-5 lg:sticky lg:top-24">
            <div>
              <p className="font-mono text-xs font-semibold tracking-[0.12em] text-[#1449B8] uppercase">
                07 · Career &amp; Education
              </p>
              <h2 className="mt-2.5 text-2xl sm:text-[2rem] font-extrabold tracking-[-0.025em] text-[#12151C] leading-tight">
                {isEn ? (
                  <>
                    Career Arc &amp;{' '}
                    <span className="text-[#D4830A]">Education</span>
                  </>
                ) : (
                  <>
                    职业履历与{' '}
                    <span className="text-[#D4830A]">教育背景</span>
                  </>
                )}
              </h2>
              <p className="mt-2.5 text-sm text-[#525D70] leading-[1.75]">
                {isEn
                  ? '8+ years bridging 4A creative craft and 5.5 years of S-tier Xiaomi ecosystem brand & launch leadership.'
                  : '8 年甲乙方完整跃迁，兼具 4A 提案审美与小米生态链 5.5 年 S 级全案统筹历练。'}
              </p>
            </div>

            {/* Career Growth Arc */}
            <div className="bg-white border border-[#E6EDF6] rounded-[22px] p-5 shadow-[0_12px_30px_-22px_rgba(20,56,128,0.10)]">
              <p className="font-mono text-[11px] font-semibold text-[#7D889B] uppercase tracking-wider">
                {isEn ? 'Career Trajectory · 2018 — 2026' : '成长轨迹 · 2018 — 2026'}
              </p>
              <ol className="mt-3.5 space-y-3">
                {growthStages.map((item, idx) => (
                  <li key={item.period} className="flex items-start gap-3">
                    <span className="font-mono text-xs font-semibold text-[#D4830A] tabular-nums mt-0.5 shrink-0">
                      0{idx + 1}
                    </span>
                    <div className="min-w-0">
                      <p className="font-mono text-[11px] text-[#7D889B] tabular-nums">
                        {item.period}
                      </p>
                      <p className="text-xs sm:text-sm font-semibold text-[#12151C] leading-snug">
                        {item.stage}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            {/* Elevated 211 Education & Honors Card */}
            <div className="bg-white border border-[#E6EDF6] rounded-[22px] p-5 shadow-[0_12px_30px_-22px_rgba(20,56,128,0.10)]">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold text-[#1449B8] uppercase">
                  <GraduationCap className="w-3.5 h-3.5" />
                  {isEn ? 'Education' : '教育背景'}
                </span>
                <span className="font-mono text-[11px] text-[#7D889B] tabular-nums">
                  {educationHonor.period}
                </span>
              </div>
              <h3 className="mt-2 text-base font-bold text-[#12151C]">
                {educationHonor.school}
              </h3>
              <p className="mt-0.5 text-sm font-medium text-[#525D70]">
                {educationHonor.degree}
              </p>
              <div className="mt-3 pt-3 border-t border-[#EDF2F9] space-y-1 text-xs">
                <p className="font-semibold text-[#12151C]">
                  {educationHonor.gpa}
                </p>
                <p className="text-[#525D70] leading-relaxed">
                  {educationHonor.awards}
                </p>
              </div>
            </div>
          </div>

          {/* Right Progressive-Disclosure Career Accordion */}
          <div className="lg:col-span-8 space-y-4">
            <div className="flex items-center justify-between gap-4 px-1">
              <p className="text-xs text-[#7D889B]">
                {isEn
                  ? 'Core 5.5-year brand-side tenure expanded by default; click any role to inspect.'
                  : '默认展开 5.5 年核心甲方经历，点击任意阶段可展开详情'}
              </p>
              <button
                type="button"
                onClick={toggleAll}
                className="text-xs font-semibold text-[#1449B8] hover:text-[#0E3791] transition-colors cursor-pointer whitespace-nowrap"
              >
                {allExpanded
                  ? isEn
                    ? 'Focus Core Role'
                    : '仅保留核心主段'
                  : isEn
                    ? `Expand All ${careerTimeline.length} Roles`
                    : `展开全部 ${careerTimeline.length} 段经历`}
              </button>
            </div>

            {careerTimeline.map((exp, idx) => {
              const isOpen = expandedIds.includes(exp.id);
              return (
                <article
                  key={exp.id}
                  className="bg-white border border-[#E6EDF6] rounded-[24px] overflow-hidden shadow-[0_14px_38px_-26px_rgba(20,56,128,0.11)] transition-colors hover:border-[#C8D8EE]"
                >
                  {/* Interactive Accordion Header */}
                  <button
                    type="button"
                    onClick={() => toggleItem(exp.id)}
                    aria-expanded={isOpen}
                    className="w-full text-left px-6 py-5 sm:px-7 sm:py-5 flex items-start justify-between gap-4 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#1449B8]"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-xs text-[#7D889B] tabular-nums">
                        <span className="text-[#D4830A] font-semibold">
                          0{idx + 1}
                        </span>
                        <span>{exp.period}</span>
                        <span aria-hidden="true">·</span>
                        <span>{exp.duration}</span>
                        <span aria-hidden="true">·</span>
                        <span>{exp.tag}</span>
                      </div>
                      <div className="mt-1.5 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                        <h3 className="text-base sm:text-lg font-extrabold tracking-tight text-[#12151C]">
                          {exp.company}
                        </h3>
                        <span className="text-sm font-semibold text-[#1449B8]">
                          {exp.role}
                        </span>
                      </div>
                      <p className="mt-1.5 font-mono text-xs text-[#525D70]">
                        {exp.kpiBadge}
                      </p>
                    </div>

                    <span
                      aria-hidden="true"
                      className={`mt-1 w-8 h-8 rounded-full border border-[#E3ECF7] bg-[#F7FAFF] flex items-center justify-center text-[#525D70] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#1449B8] border-[#C5D6EE]' : ''
                      }`}
                    >
                      <ChevronDown className="w-4 h-4" />
                    </span>
                  </button>

                  {/* Smooth Collapsible Detail Body */}
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        key={`${exp.id}-body`}
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="px-6 pb-6 sm:px-7 sm:pb-7 pt-4 border-t border-[#EDF2F9] space-y-4">
                          <p className="text-sm text-[#525D70] leading-[1.75]">
                            {exp.summary}
                          </p>

                          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                            {exp.highlightTiles.map((tile) => (
                              <div
                                key={tile.title}
                                className="rounded-2xl border border-[#E6EDF6] bg-[#F7FAFF] p-4"
                              >
                                <h4 className="text-sm font-bold text-[#12151C]">
                                  {tile.title}
                                </h4>
                                <p className="mt-1 text-xs sm:text-[13px] text-[#525D70] leading-relaxed">
                                  {tile.detail}
                                </p>
                              </div>
                            ))}
                          </div>

                          <div className="pt-2.5 border-t border-[#EDF2F9] text-xs text-[#7D889B]">
                            {isEn ? 'Brands & Scope: ' : '服务品牌：'}
                            {exp.brands.join(' · ')}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
