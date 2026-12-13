import { ArrowDownRight, ArrowUpRight, Play } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';
import {
  PORTFOLIO_WORKS_URL,
  SelectedBrandItem,
} from '../data/portfolioData';
import { getPortfolioContent } from '../data/portfolioDataEn';
import { useLanguage } from '../i18n/LanguageContext';

const HERO_EQUILIBRIUM_PILLARS_ZH = [
  {
    index: '01',
    value: '3亿+',
    label: '线上线下整合事件实绩曝光',
    note: 'A810 摄影跨界 6,000万+ PV · 艺博会展陈 & 携程 320 家门店',
    offsetClass: 'sm:-translate-x-4',
  },
  {
    index: '02',
    value: '11款',
    label: 'S 级新品与全球双线上市',
    note: '单 SKU 最高预算 300万+ · 10+ 供应商 · 52 份核心案',
    offsetClass: 'sm:translate-x-4',
  },
  {
    index: '03',
    value: '+269.85%',
    label: '复盘方法论实测转化跃升',
    note: 'A810 Pro 京东转化 +269.85% / 天猫 +115.63%',
    offsetClass: 'sm:-translate-x-3',
  },
  {
    index: '04',
    value: '30+ / 17支',
    label: '4A 提案与精选品牌成片',
    note: '国民明星 TVC × To B 精密医疗与重工叙事',
    offsetClass: 'sm:translate-x-3',
  },
] as const;

const HERO_EQUILIBRIUM_PILLARS_EN = [
  {
    index: '01',
    value: '300M+',
    label: 'Integrated O2O Campaign Impressions',
    note: 'A810 Art Crossover 60M+ PV · PHOTOFAIRS & Ctrip 320 Stores',
    offsetClass: 'sm:-translate-x-4',
  },
  {
    index: '02',
    value: '11 SKUs',
    label: 'S-Tier Domestic & Global Launches',
    note: 'Up to RMB 3M+ Single-SKU Budget · 10+ Vendors · 52 Core Decks',
    offsetClass: 'sm:translate-x-4',
  },
  {
    index: '03',
    value: '+269.85%',
    label: 'Verified Post-Audit Conversion Lift',
    note: 'A810 Pro JD Conversion +269.85% / Tmall +115.63%',
    offsetClass: 'sm:-translate-x-3',
  },
  {
    index: '04',
    value: '30+ / 17 Films',
    label: '4A Pitches & Curated Brand Films',
    note: 'National Celebrity TVCs × B2B Precision Medical & Heavy Industry',
    offsetClass: 'sm:translate-x-3',
  },
] as const;

function SeamlessBrandMark({
  brand,
  onHover,
  onLeave,
}: {
  brand: SelectedBrandItem;
  onHover: (brandId: string) => void;
  onLeave: () => void;
}) {
  const [imgError, setImgError] = useState(false);

  return (
    <div
      onMouseEnter={() => onHover(brand.id)}
      onMouseLeave={onLeave}
      title={`${brand.name} · ${brand.roleNote}`}
      className="group flex items-center justify-center h-12 sm:h-14 px-2 transition-all duration-300 ease-out group-hover/brands:opacity-38 hover:!opacity-100 hover:-translate-y-0.5 cursor-default"
    >
      {imgError ? (
        <span className="text-xs font-bold tracking-tight text-[#12151C]">
          {brand.name}
        </span>
      ) : (
        <img
          src={brand.logoUrl}
          alt={brand.name}
          referrerPolicy="no-referrer"
          loading="eager"
          onError={() => setImgError(true)}
          className="max-h-7 sm:max-h-8 max-w-[104px] sm:max-w-[116px] w-auto object-contain transition-transform duration-300 ease-out group-hover:scale-[1.06]"
        />
      )}
    </div>
  );
}

export function HeroSection() {
  const { lang } = useLanguage();
  const isEn = lang === 'en';
  const { candidateProfile, selectedBrands } = getPortfolioContent(lang);
  const heroFeaturedBrands = selectedBrands.slice(0, 8);
  const pillars = isEn
    ? HERO_EQUILIBRIUM_PILLARS_EN
    : HERO_EQUILIBRIUM_PILLARS_ZH;

  const [hoveredBrandId, setHoveredBrandId] = useState<string | null>(null);
  const hoveredBrand = hoveredBrandId
    ? heroFeaturedBrands.find((b) => b.id === hoveredBrandId) ?? null
    : null;

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-white pt-6 pb-14 sm:pt-8 sm:pb-20"
    >
      {/* Ethereal atmospheric periwinkle daylight aura echoing Kohen Avocats */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[420px] bg-[radial-gradient(ellipse_75%_55%_at_50%_-10%,rgba(196,214,252,0.34),transparent_72%)]"
      />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8">
        {/* Part 1: Sculpted Glacial-Mist Architectural Hero Stage */}
        <div className="relative rounded-[28px] sm:rounded-[38px] bg-gradient-to-br from-[#EDF3FC] via-[#F7FAFF] to-[#E2EEFC] border border-white/95 shadow-[0_24px_64px_-32px_rgba(20,56,128,0.14)] px-6 py-9 sm:px-12 sm:py-14 lg:px-16 lg:py-16 overflow-hidden">
          {/* Luminous corner ambient glow inside the stage */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full bg-white/65 blur-3xl"
          />

          <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-11 lg:gap-12 items-center">
            {/* Left Column (7 cols): Monumental Dual-Tone Typography & Tactile Capsule CTA */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-7"
            >
              {/* Compact Identity Signature */}
              <div className="inline-flex items-center gap-3">
                <div className="w-9 h-9 rounded-full overflow-hidden ring-2 ring-white shadow-[0_4px_12px_rgba(20,56,128,0.10)] bg-white shrink-0">
                  <img
                    src={candidateProfile.portraitUrl}
                    alt={isEn ? 'Aurora Huang portrait' : '黄友情 Aurora 头像'}
                    referrerPolicy="no-referrer"
                    loading="eager"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div className="flex flex-wrap items-baseline gap-x-2 text-[13px] text-[#525D70]">
                  <span className="font-semibold text-[#12151C]">
                    {isEn
                      ? candidateProfile.name
                      : `${candidateProfile.name} ${candidateProfile.englishName}`}
                  </span>
                  <span className="text-[#B8C4D8]" aria-hidden="true">
                    ·
                  </span>
                  <span>{candidateProfile.roleBadge}</span>
                </div>
              </div>

              {/* Monumental Kohen-Inspired Dual-Tone Display Headline */}
              {isEn ? (
                <h1 className="mt-7 text-[clamp(2rem,3.4vw,3.15rem)] font-extrabold tracking-[-0.032em] text-[#12151C] leading-[1.12]">
                  4A Creative Craft
                  <br />
                  <span className="text-[#D4830A]">& S-Tier PM Rigor</span>
                  <br />
                  for High-Impact Brand Events
                </h1>
              ) : (
                <h1 className="mt-7 text-[clamp(2.2rem,3.8vw,3.55rem)] font-extrabold tracking-[-0.036em] text-[#12151C] leading-[1.12]">
                  以 4A 创意审美
                  <br />
                  <span className="text-[#D4830A]">与 S 级 PM 掌控力</span>
                  <br />
                  操盘高声量品牌事件
                </h1>
              )}

              {/* Signature 3-Word Executive Cadence */}
              <p className="mt-5 text-[15px] sm:text-[17px] font-bold tracking-[0.04em] text-[#12151C]">
                {isEn ? (
                  <>
                    Annual Strategy.{' '}
                    <span className="text-[#D4830A]">Crossover Reach.</span>{' '}
                    Measurable Growth.
                  </>
                ) : (
                  <>
                    年度策略.{' '}
                    <span className="text-[#D4830A]">跨界破圈.</span>{' '}
                    量化增长.
                  </>
                )}
              </p>

              {/* Editorial Micro-Context & Lead */}
              <div className="mt-8 pt-6 border-t border-[#D9E4F4]/80 max-w-xl">
                <p className="font-mono text-[11px] font-medium tracking-[0.12em] text-[#7D889B] uppercase">
                  {isEn
                    ? '8+ Yrs Brand & 4A · Shanghai / Beijing / Shenzhen · Nanchang Univ. (211)'
                    : '8 年+ 甲乙方实战 · 上海 / 北京 / 深圳 · 南昌大学 211'}
                </p>
                <p className="mt-2 text-sm sm:text-[15px] text-[#4A5568] leading-[1.78]">
                  {isEn
                    ? 'Combining 4A celebrity & precision B2B storytelling with 11 S-tier Xiaomi ecosystem launches—spanning annual event architecture, barter partnerships, brand IP, and live AI prototypes.'
                    : '4A 明星与 To B 精密工业叙事底座 × 小米生态链 11 款 S 级产品全案操盘，兼具年度事件统筹、权益置换、IP 文创与 AI 活原型交付力。'}
                </p>
              </div>

              {/* Signature Tactile Glass-Capsule CTA + Original Portfolio Link */}
              <div className="mt-8 flex flex-wrap items-center gap-6">
                <a
                  href="#cases"
                  className="group tactile-capsule inline-flex items-center gap-3.5 pl-1.5 pr-6 py-1.5 rounded-full border border-white text-sm font-semibold text-[#12151C] transition-all duration-200 hover:-translate-y-0.5"
                >
                  <span className="tactile-orb w-10 h-10 rounded-full flex items-center justify-center text-white transition-transform duration-200 group-hover:scale-[1.04]">
                    <ArrowDownRight className="w-4 h-4" />
                  </span>
                  <span>
                    {isEn ? 'Explore Flagship Campaigns' : '浏览核心战役实证'}
                  </span>
                </a>

                <a
                  href={PORTFOLIO_WORKS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#525D70] hover:text-[#1449B8] transition-colors underline underline-offset-4 decoration-[#C8D6EA] hover:decoration-[#1449B8]"
                >
                  {isEn ? 'Full Archive Deck' : '作品集原文档'}
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </motion.div>

            {/* Right Column (5 cols): Serene Vertical 4-Pillar Equilibrium Stack */}
            <div className="lg:col-span-5 relative flex flex-col justify-center">
              {/* Quiet vertical equilibrium plumb line */}
              <div
                aria-hidden="true"
                className="hidden sm:block pointer-events-none absolute left-1/2 top-4 bottom-4 w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-[#1449B8]/18 to-transparent"
              />

              <div className="relative space-y-3.5 sm:px-4">
                {pillars.map((pillar, idx) => (
                  <motion.div
                    key={pillar.index}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.48,
                      delay: 0.1 + idx * 0.06,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className={`${pillar.offsetClass} rounded-2xl bg-white/88 backdrop-blur-md border border-white px-5 py-4 shadow-[0_12px_32px_-16px_rgba(20,56,128,0.14)] transition-transform duration-300 hover:-translate-y-0.5`}
                  >
                    <div className="flex items-baseline justify-between gap-3">
                      <span className="font-mono text-[11px] font-semibold text-[#D4830A] tabular-nums">
                        {pillar.index}
                      </span>
                      <span className="font-mono text-xl sm:text-[1.45rem] font-bold tracking-tight text-[#12151C] tabular-nums leading-none">
                        {pillar.value}
                      </span>
                    </div>
                    <p className="mt-2 text-[13px] font-semibold text-[#12151C]">
                      {pillar.label}
                    </p>
                    <p className="mt-0.5 text-[11px] text-[#7D889B] leading-relaxed">
                      {pillar.note}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Part 2: Seamless Pure-White Editorial Brand Showcase */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
          className="pt-14 sm:pt-18 pb-2 text-center"
        >
          <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-[#12151C]">
            {isEn ? (
              <>
                Flagship Brands{' '}
                <span className="text-[#D4830A] italic font-bold">
                  Served &amp; Collaborated
                </span>
              </>
            ) : (
              <>
                历年服务与协同{' '}
                <span className="text-[#D4830A] italic font-bold">
                  头部品牌
                </span>
              </>
            )}
          </h2>

          <div className="mt-4 flex justify-center">
            <a
              href="#craft"
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#EEF4FD] hover:bg-[#E2ECFB] border border-[#D8E5F8] text-xs font-semibold text-[#1449B8] transition-colors"
            >
              <span className="w-4 h-4 rounded-full bg-[#1449B8] text-white flex items-center justify-center shrink-0">
                <Play className="w-2.5 h-2.5 fill-current ml-0.5" />
              </span>
              {isEn
                ? 'Watch Curated 4A & Brand Films'
                : '观看精选 4A 影视与品牌成片'}
            </a>
          </div>

          {/* All 8 Official Brand Logos Floating Borderlessly on Pure White */}
          <div className="group/brands mt-10 grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-x-5 gap-y-6 items-center">
            {heroFeaturedBrands.map((brand) => (
              <SeamlessBrandMark
                key={brand.id}
                brand={brand}
                onHover={setHoveredBrandId}
                onLeave={() => setHoveredBrandId(null)}
              />
            ))}
          </div>

          {/* Quiet centered hover caption */}
          <p className="mt-6 h-5 text-xs text-[#7D889B] transition-opacity duration-200">
            {hoveredBrand ? (
              <>
                <span className="font-semibold text-[#12151C]">
                  {hoveredBrand.name}
                </span>
                <span className="mx-2 text-[#CBD5E1]">·</span>
                <span className="text-[#525D70]">{hoveredBrand.roleNote}</span>
              </>
            ) : isEn ? (
              'Spanning consumer tech, precision medical, global industry & mass FMCG'
            ) : (
              '跨越消费科技、精密医疗、全球制造与国民消费领域'
            )}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
