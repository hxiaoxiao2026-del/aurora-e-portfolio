import { ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';
import { getPortfolioContent } from '../data/portfolioDataEn';
import { useLanguage } from '../i18n/LanguageContext';

interface JdAlignmentSectionProps {
  onInspectCase: (caseId: string) => void;
}

export function JdAlignmentSection({ onInspectCase }: JdAlignmentSectionProps) {
  const { lang } = useLanguage();
  const isEn = lang === 'en';
  const { jdDimensions } = getPortfolioContent(lang);

  const [activeId, setActiveId] = useState(jdDimensions[0].id);
  const activeDimension =
    jdDimensions.find((item) => item.id === activeId) ?? jdDimensions[0];

  return (
    <section
      id="alignment"
      className="py-14 sm:py-20 bg-gradient-to-b from-[#F4F8FE] via-[#F7FAFF] to-white border-y border-[#E6EDF6]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <p className="font-mono text-xs font-semibold tracking-[0.12em] text-[#1449B8] uppercase">
              01 · Core Capabilities
            </p>
            <h2 className="mt-2.5 text-2xl sm:text-[2rem] font-extrabold tracking-[-0.025em] text-[#12151C] leading-tight">
              {isEn ? 'Six Core Capabilities' : '六大核心能力'}
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[#525D70] max-w-md">
            {isEn
              ? 'Select a module below to inspect proven track records and primary case decks.'
              : '点选下方模块，快速对照各维度代表战绩与原案证据。'}
          </p>
        </div>

        {/* Interactive 6-Tab Selector */}
        <div
          role="tablist"
          aria-label={isEn ? 'Core capability modules' : '核心能力模块切换'}
          className="mt-7 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5"
        >
          {jdDimensions.map((dim) => {
            const isActive = dim.id === activeDimension.id;
            return (
              <button
                key={dim.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveId(dim.id)}
                className={`text-left px-4 py-3 rounded-2xl border transition-all duration-200 cursor-pointer ${
                  isActive
                    ? 'bg-[#12151C] text-white border-[#12151C] shadow-[0_12px_28px_-12px_rgba(18,21,28,0.35)]'
                    : 'bg-white/90 text-[#525D70] border-[#E3ECF7] hover:border-[#C5D6EE] hover:bg-white hover:text-[#12151C]'
                }`}
              >
                <span
                  className={`block font-mono text-[11px] font-semibold tabular-nums ${
                    isActive ? 'text-[#F0A52B]' : 'text-[#7D889B]'
                  }`}
                >
                  {dim.number}
                </span>
                <span className="mt-0.5 block text-xs sm:text-sm font-semibold leading-snug whitespace-nowrap truncate">
                  {dim.tabLabel}
                </span>
              </button>
            );
          })}
        </div>

        {/* Streamlined Detail Panel */}
        <motion.div
          key={`${lang}-${activeDimension.id}`}
          role="tabpanel"
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
          className="mt-5 bg-white border border-[#E6EDF6] rounded-[26px] p-6 sm:p-8 lg:p-10 shadow-[0_18px_48px_-28px_rgba(20,56,128,0.12)]"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-start">
            {/* Left: Single Crisp Positioning Statement */}
            <div className="lg:col-span-5 lg:border-r lg:border-[#E6EDF6] lg:pr-8">
              <p className="font-mono text-xs font-medium text-[#D4830A] tabular-nums">
                {isEn
                  ? `Capability ${activeDimension.number} / 06`
                  : `能力模块 ${activeDimension.number} / 06`}
              </p>
              <h3 className="mt-2 text-lg sm:text-xl font-bold tracking-tight text-[#12151C] leading-snug">
                {activeDimension.jdTitle}
              </h3>
              <p className="mt-3.5 text-sm text-[#4A5568] leading-[1.8]">
                {activeDimension.auroraCapability}
              </p>

              {activeDimension.featureImage && (
                <figure className="mt-5">
                  <div className="aspect-[16/9] rounded-2xl overflow-hidden border border-[#E6EDF6] bg-[#12151C]">
                    <img
                      src={activeDimension.featureImage.url}
                      alt={activeDimension.featureImage.caption}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-center"
                    />
                  </div>
                  <figcaption className="mt-2 text-[11px] text-[#7D889B] leading-relaxed">
                    {activeDimension.featureImage.caption}
                  </figcaption>
                </figure>
              )}

              {activeDimension.calibrationNote && (
                <p className="mt-5 pt-4 border-t border-dashed border-[#D6E1F0] text-xs text-[#7D889B] leading-relaxed">
                  {activeDimension.calibrationNote}
                </p>
              )}
            </div>

            {/* Right: Bold-Lead Scannable Proofs + Direct Actions */}
            <div className="lg:col-span-7 flex flex-col justify-between">
              <ul className="space-y-3.5">
                {activeDimension.keyProofs.map((proof) => (
                  <li
                    key={proof.lead}
                    className="flex items-start gap-3 text-sm leading-[1.72]"
                  >
                    <span className="w-5 h-5 rounded-full bg-[#EEF4FD] text-[#1449B8] flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-3 h-3 stroke-[2.5]" />
                    </span>
                    <div className="min-w-0">
                      <span className="font-bold text-[#12151C]">
                        {proof.lead}
                      </span>
                      <span
                        className="mx-1.5 text-[#CBD5E1]"
                        aria-hidden="true"
                      >
                        —
                      </span>
                      <span className="text-[#525D70]">{proof.detail}</span>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="mt-7 pt-5 border-t border-[#E6EDF6] flex flex-wrap items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={() => onInspectCase(activeDimension.relatedCaseId)}
                  className="group tactile-capsule inline-flex items-center gap-3 pl-1.5 pr-5 py-1.5 rounded-full border border-[#E6EDF6] text-sm font-semibold text-[#12151C] transition-all duration-200 hover:-translate-y-0.5 cursor-pointer"
                >
                  <span className="tactile-orb w-8 h-8 rounded-full flex items-center justify-center text-white">
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                  {isEn ? 'Inspect Related Case' : '查看对应战役复盘'}
                </button>

                <div className="flex flex-wrap items-center gap-4">
                  {activeDimension.evidenceLinks.map((link) => (
                    <a
                      key={link.url}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs sm:text-sm font-medium text-[#525D70] hover:text-[#1449B8] transition-colors"
                    >
                      {link.label}
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
