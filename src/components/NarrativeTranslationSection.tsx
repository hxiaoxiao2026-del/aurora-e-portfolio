import { useState } from 'react';
import {
  globalSynergyPillars,
  narrativeScenarios,
  narrativeSectionMeta,
  type NarrativeScenario,
} from '../data/narrativeData';
import { useLanguage } from '../i18n/LanguageContext';

export function NarrativeTranslationSection() {
  const { lang } = useLanguage();
  const [activeScenarioId, setActiveScenarioId] =
    useState<NarrativeScenario['id']>('imaging');

  const activeScenario =
    narrativeScenarios.find((item) => item.id === activeScenarioId) ??
    narrativeScenarios[0];

  return (
    <section
      id="narrative"
      className="bg-glacier-mist py-14 sm:py-24 border-b border-[#E6EDF6] scroll-mt-14 sm:scroll-mt-16"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Section Eyebrow + Dual-Tone Heading */}
        <div className="max-w-[68ch] mb-8 sm:mb-10">
          <div className="flex items-center gap-2 text-[12.5px] text-[#7D889B] mb-2.5 sm:mb-3">
            <span className="font-metric font-semibold text-[#D4830A]">
              {narrativeSectionMeta.number}
            </span>
            <span aria-hidden="true">·</span>
            <span>{narrativeSectionMeta.eyebrow[lang]}</span>
          </div>
          <h2 className="text-[25px] sm:text-[36px] font-semibold tracking-[-0.022em] text-[#12151C] leading-[1.22] mb-3">
            <span>{narrativeSectionMeta.titleLead[lang]}</span>
            <span className="text-[#D4830A]">
              {narrativeSectionMeta.titleAccent[lang]}
            </span>
          </h2>
          <p className="text-[14px] sm:text-[14.5px] text-[#525D70] leading-relaxed">
            {narrativeSectionMeta.subtitle[lang]}
          </p>
        </div>

        {/* 2-Scenario Interactive Switcher */}
        <div
          role="tablist"
          aria-label={
            lang === 'zh' ? '技术转译场景切换' : 'Narrative scenario switch'
          }
          className="grid grid-cols-1 md:grid-cols-2 gap-3 p-2 bg-white/80 border border-[#E6EDF6] rounded-[26px] mb-8 shadow-[0_12px_32px_-16px_rgba(20,73,184,0.08)]"
        >
          {narrativeScenarios.map((scenario) => {
            const isSelected = scenario.id === activeScenarioId;
            return (
              <button
                key={scenario.id}
                role="tab"
                type="button"
                aria-selected={isSelected}
                onClick={() => setActiveScenarioId(scenario.id)}
                className={`text-left px-5 py-4 rounded-[20px] transition-all duration-200 cursor-pointer ${
                  isSelected
                    ? 'bg-[#1449B8] text-white shadow-[0_10px_24px_-10px_rgba(20,73,184,0.5)]'
                    : 'text-[#525D70] hover:text-[#12151C] hover:bg-[#F4F8FE]'
                }`}
              >
                <p
                  className={`text-[12px] font-medium mb-1 ${
                    isSelected ? 'text-white/80' : 'text-[#D4830A]'
                  }`}
                >
                  {scenario.tag[lang]}
                </p>
                <p className="text-[15px] sm:text-[16px] font-semibold leading-snug">
                  {scenario.title[lang]}
                </p>
              </button>
            );
          })}
        </div>

        {/* Active 3-Audience Translation Grid */}
        <div
          key={`${lang}-${activeScenario.id}`}
          role="tabpanel"
          className="animate-couture-fade"
        >
          <p className="text-[14px] text-[#525D70] leading-relaxed mb-6">
            {activeScenario.subtitle[lang]}
          </p>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-14">
            {activeScenario.tiers.map((tier) => (
              <article
                key={`${activeScenario.id}-${tier.index}`}
                className="couture-card p-6 sm:p-7 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-2 text-[12.5px] text-[#7D889B] mb-4">
                    <span className="font-metric font-semibold text-[#D4830A]">
                      {tier.index}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="font-semibold text-[#12151C]">
                      {tier.audience[lang]}
                    </span>
                  </div>
                  <h3 className="text-[17px] sm:text-[18px] font-semibold text-[#12151C] leading-[1.48] mb-4">
                    {tier.headline[lang]}
                  </h3>
                  <p className="text-[13.5px] text-[#525D70] leading-[1.75] mb-6">
                    {tier.tactics[lang]}
                  </p>
                </div>
                <div className="pt-4 border-t border-[#E6EDF6] text-[12px] text-[#7D889B] leading-relaxed">
                  {tier.channels[lang]}
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Four Pillars of Global Launch & Multi-Touchpoint Synergy */}
        <div className="pt-10 border-t border-[#E6EDF6]">
          <div className="mb-7">
            <h3 className="text-[18px] sm:text-[20px] font-semibold text-[#12151C]">
              {lang === 'zh'
                ? '全球发布与多端口协同四大支柱'
                : 'Four Pillars of Global Launch & Multi-Touchpoint Synergy'}
            </h3>
            <p className="text-[13.5px] text-[#525D70] mt-1">
              {lang === 'zh'
                ? '拉通品牌公关、区域本地化、线上线下事件与分市场复盘闭环'
                : 'Aligning master messaging, localization, O2O events, and post-launch attribution'}
            </p>
          </div>

          {/* Desktop 3-Column Table */}
          <div className="hidden md:block couture-card overflow-hidden">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#E6EDF6] bg-[#F7FAFF] text-[12px] font-medium text-[#7D889B]">
                  <th className="py-3.5 pl-7 pr-4 w-[18%]">
                    {lang === 'zh' ? '协同支柱' : 'Pillar'}
                  </th>
                  <th className="py-3.5 px-4 w-[30%]">
                    {lang === 'zh' ? '核心治理命题' : 'Strategic Mandate'}
                  </th>
                  <th className="py-3.5 pl-4 pr-7 w-[52%]">
                    {lang === 'zh'
                      ? '落地标准与多端口协同'
                      : 'Execution & Multi-Touchpoint Standard'}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E6EDF6]">
                {globalSynergyPillars.map((pillar) => (
                  <tr
                    key={pillar.index}
                    className="hover:bg-[#F7FAFF]/65 transition-colors"
                  >
                    <td className="py-5 pl-7 pr-4 align-top">
                      <div className="flex items-center gap-2 text-[12px] font-metric">
                        <span className="font-semibold text-[#D4830A]">
                          {pillar.index}
                        </span>
                        <span aria-hidden="true" className="text-[#7D889B]">
                          ·
                        </span>
                        <span className="font-semibold text-[#1449B8]">
                          {pillar.code}
                        </span>
                      </div>
                    </td>
                    <td className="py-5 px-4 align-top text-[14.5px] font-semibold text-[#12151C] leading-snug">
                      {pillar.title[lang]}
                    </td>
                    <td className="py-5 pl-4 pr-7 align-top text-[13.5px] text-[#525D70] leading-[1.72]">
                      {pillar.detail[lang]}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile Stacked Cards */}
          <div className="grid grid-cols-1 gap-4 md:hidden">
            {globalSynergyPillars.map((pillar) => (
              <article key={pillar.index} className="couture-card p-5">
                <div className="flex items-center gap-2 text-[12px] font-metric mb-2.5">
                  <span className="font-semibold text-[#D4830A]">
                    {pillar.index}
                  </span>
                  <span aria-hidden="true" className="text-[#7D889B]">
                    ·
                  </span>
                  <span className="font-semibold text-[#1449B8]">
                    {pillar.code}
                  </span>
                </div>
                <h4 className="text-[15px] font-semibold text-[#12151C] leading-snug mb-2">
                  {pillar.title[lang]}
                </h4>
                <p className="text-[13.5px] text-[#525D70] leading-[1.7]">
                  {pillar.detail[lang]}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
