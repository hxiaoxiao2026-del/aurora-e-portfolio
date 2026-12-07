import { ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';
import {
  MEDIA_MONITORING_SYSTEM,
  REVIEW_DIAGNOSIS_ROWS,
  THREE_AUDIENCE_TRANSLATIONS,
  TRANSFER_BRIDGES,
} from '../data/portfolioData';
import { VibeCodingLabBlock } from './VibeCodingLabBlock';

type MethodTab = 'review' | 'narrative' | 'transfer';

export function MethodologyAndAiSection() {
  const [activeMethodTab, setActiveMethodTab] = useState<MethodTab>('review');
  const [activeAudienceId, setActiveAudienceId] = useState(
    THREE_AUDIENCE_TRANSLATIONS[0].id
  );

  const activeAudience =
    THREE_AUDIENCE_TRANSLATIONS.find((item) => item.id === activeAudienceId) ??
    THREE_AUDIENCE_TRANSLATIONS[0];

  return (
    <section id="methodology" className="py-16 sm:py-22 bg-white">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-14">
        {/* Part A: Light-Mode Kohen Avocats Vibe Coding Interactive Showcase (Feeder 2 -> BW500) */}
        <VibeCodingLabBlock />

        {/* Part B: Unified 3-Tab Strategy, Review & Transfer Hub (Replaces 3 Stacked Text Walls) */}
        <div>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-semibold tracking-[0.12em] text-[#1449B8] uppercase">
                04 · Methodology & Review Loop
              </p>
              <h2 className="mt-2.5 text-2xl sm:text-[2rem] font-extrabold tracking-[-0.025em] text-[#12151C] leading-tight">
                量化复盘 ×{' '}
                <span className="text-[#D4830A]">三端叙事与跨场景迁移</span>
              </h2>
              <p className="mt-2.5 text-sm text-[#525D70]">
                按需切换查看实证复盘数据、多受众叙事策略与跨行业迁移路径。
              </p>
            </div>

            <div
              role="tablist"
              aria-label="方法论模块切换"
              className="inline-flex flex-wrap gap-1.5 p-1.5 rounded-2xl bg-[#F3F7FD] border border-[#E6EDF6]"
            >
              {[
                { id: 'review' as const, label: '01 · 量化复盘实录' },
                { id: 'narrative' as const, label: '02 · 三端叙事转译' },
                { id: 'transfer' as const, label: '03 · 跨场景迁移' },
              ].map((tab) => {
                const isActive = activeMethodTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveMethodTab(tab.id)}
                    className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-xl transition-all cursor-pointer whitespace-nowrap ${
                      isActive
                        ? 'bg-[#12151C] text-white shadow-[0_6px_16px_-6px_rgba(18,21,28,0.35)]'
                        : 'text-[#525D70] hover:text-[#12151C] hover:bg-white/75'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Tab 1: Review-Driven Growth Proof Table + Meltwater Monitoring Card */}
          <motion.div
            key={activeMethodTab}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
          >
          {activeMethodTab === 'review' && (
            <div role="tabpanel" className="mt-7 space-y-5">
              <div className="bg-white border border-[#E6EDF6] rounded-[26px] overflow-hidden shadow-[0_16px_44px_-28px_rgba(20,56,128,0.10)]">
                <div className="p-6 sm:p-8 border-b border-[#E6EDF6] bg-gradient-to-r from-[#F5F9FF] via-white to-[#F7FAFF] flex flex-col lg:flex-row lg:items-end justify-between gap-4">
                  <div className="max-w-2xl">
                    <p className="font-mono text-xs font-semibold text-[#D4830A] uppercase">
                      能演示 vs 能承诺 · 边界复盘实录
                    </p>
                    <h3 className="mt-1.5 text-lg sm:text-xl font-bold text-[#12151C]">
                      从 A810 六维诊断，到 A810 Pro 首月转化翻倍
                    </h3>
                  </div>
                  <div className="flex flex-wrap items-baseline gap-6 shrink-0">
                    <div>
                      <p className="font-mono text-xl sm:text-2xl font-bold text-[#1449B8] tabular-nums">
                        +115.63%
                      </p>
                      <p className="text-[11px] text-[#7D889B]">
                        天猫转化 2.76% · 跳出率 -18.20%
                      </p>
                    </div>
                    <div>
                      <p className="font-mono text-xl sm:text-2xl font-bold text-[#1449B8] tabular-nums">
                        +269.85%
                      </p>
                      <p className="text-[11px] text-[#7D889B]">
                        京东转化 5.03%（对比 M800 首月）
                      </p>
                    </div>
                  </div>
                </div>

                {/* Desktop 4-Column Table */}
                <div className="hidden md:block overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-[#E6EDF6] bg-[#F7FAFF] text-xs font-semibold text-[#525D70]">
                        <th className="py-3.5 px-6 whitespace-nowrap">复盘卡点</th>
                        <th className="py-3.5 px-6">原宣传口径</th>
                        <th className="py-3.5 px-6">诊断发现的断层</th>
                        <th className="py-3.5 px-6">落地迭代动作</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E6EDF6] text-sm">
                      {REVIEW_DIAGNOSIS_ROWS.map((row) => (
                        <tr
                          key={row.issue}
                          className="align-top hover:bg-[#FAFBFD] transition-colors"
                        >
                          <td className="py-4 px-6 font-semibold text-[#12151C] whitespace-nowrap">
                            {row.issue}
                          </td>
                          <td className="py-4 px-6 text-[#525D70]">
                            {row.demoState}
                          </td>
                          <td className="py-4 px-6 text-[#525D70]">
                            {row.gapFound}
                          </td>
                          <td className="py-4 px-6 text-[#12151C] font-medium">
                            {row.actionTaken}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Mobile Stacked Cards (<768px, zero horizontal truncation) */}
                <div className="md:hidden divide-y divide-[#E6EDF6]">
                  {REVIEW_DIAGNOSIS_ROWS.map((row, idx) => (
                    <article key={row.issue} className="p-5 space-y-2.5">
                      <div className="flex items-baseline gap-2">
                        <span className="font-mono text-xs font-semibold text-[#D4830A] tabular-nums">
                          0{idx + 1}
                        </span>
                        <h4 className="text-sm font-bold text-[#12151C]">
                          {row.issue}
                        </h4>
                      </div>
                      <div className="space-y-1.5 text-xs leading-relaxed text-[#525D70]">
                        <p>
                          <span className="font-semibold text-[#12151C]">
                            原宣传口径：
                          </span>
                          {row.demoState}
                        </p>
                        <p>
                          <span className="font-semibold text-[#D4830A]">
                            诊断断层：
                          </span>
                          {row.gapFound}
                        </p>
                        <p className="text-[#12151C] font-medium">
                          <span className="font-semibold text-[#1449B8]">
                            迭代动作：
                          </span>
                          {row.actionTaken}
                        </p>
                      </div>
                    </article>
                  ))}
                </div>
              </div>

              {/* Horizontal 3-Column Meltwater Media Monitoring Card */}
              <article className="bg-gradient-to-br from-[#F7FAFF] to-white border border-[#E6EDF6] rounded-[24px] p-5 sm:p-6 shadow-[0_12px_32px_-24px_rgba(20,56,128,0.10)]">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 items-start">
                  <div className="lg:pr-5 lg:border-r lg:border-[#E6EDF6]">
                    <p className="font-mono text-[11px] font-semibold text-[#D4830A] uppercase tracking-wider">
                      {MEDIA_MONITORING_SYSTEM.kicker}
                    </p>
                    <h4 className="mt-1.5 text-base sm:text-lg font-bold text-[#12151C] leading-snug">
                      {MEDIA_MONITORING_SYSTEM.title}
                    </h4>
                  </div>

                  <p className="text-xs sm:text-[13px] text-[#525D70] leading-[1.75]">
                    {MEDIA_MONITORING_SYSTEM.summary}
                  </p>

                  <div className="lg:pl-5 lg:border-l lg:border-[#E6EDF6]">
                    <p className="font-mono text-[11px] font-semibold text-[#1449B8] uppercase">
                      {MEDIA_MONITORING_SYSTEM.metricsLabel}
                    </p>
                    <p className="mt-1.5 text-xs sm:text-[13px] font-medium text-[#12151C] leading-[1.75]">
                      {MEDIA_MONITORING_SYSTEM.metrics.join(' · ')}
                    </p>
                  </div>
                </div>
              </article>
            </div>
          )}

          {/* Tab 2: Interactive Three-Audience Narrative Translator */}
          {activeMethodTab === 'narrative' && (
            <div role="tabpanel" className="mt-7 space-y-4">
              <div
                role="tablist"
                aria-label="三端叙事受众切换"
                className="grid grid-cols-1 sm:grid-cols-3 gap-3"
              >
                {THREE_AUDIENCE_TRANSLATIONS.map((item, idx) => {
                  const selected = item.id === activeAudience.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => setActiveAudienceId(item.id)}
                      className={`text-left px-5 py-3.5 rounded-2xl border transition-all cursor-pointer ${
                        selected
                          ? 'bg-[#12151C] text-white border-[#12151C] shadow-[0_12px_28px_-14px_rgba(18,21,28,0.4)]'
                          : 'bg-[#F6F9FE] text-[#525D70] border-[#E6EDF6] hover:border-[#C5D6EE] hover:bg-white hover:text-[#12151C]'
                      }`}
                    >
                      <span
                        className={`block font-mono text-[11px] font-semibold tabular-nums ${
                          selected ? 'text-[#F0A52B]' : 'text-[#7D889B]'
                        }`}
                      >
                        0{idx + 1} · {item.scenarioFocus}
                      </span>
                      <span className="mt-1 block text-sm sm:text-base font-bold">
                        {item.audience}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="bg-gradient-to-br from-[#F7FAFF] to-white border border-[#E6EDF6] rounded-[26px] p-6 sm:p-8 shadow-[0_16px_42px_-26px_rgba(20,56,128,0.10)]">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-7">
                  <div className="lg:col-span-5 lg:border-r lg:border-[#E6EDF6] lg:pr-7">
                    <p className="text-xs text-[#7D889B] font-mono uppercase">
                      受众核心追问
                    </p>
                    <p className="mt-1.5 text-base font-bold text-[#12151C] leading-snug">
                      {activeAudience.coreQuestion}
                    </p>
                    <div className="mt-5 pt-4 border-t border-[#E6EDF6]">
                      <p className="text-xs text-[#7D889B]">代表主张</p>
                      <p className="mt-1 text-sm font-semibold text-[#1449B8] leading-relaxed">
                        {activeAudience.sampleLine}
                      </p>
                    </div>
                  </div>

                  <div className="lg:col-span-7 space-y-4">
                    <div>
                      <p className="text-xs font-semibold text-[#7D889B] uppercase">
                        转译策略与过往实证
                      </p>
                      <p className="mt-1.5 text-sm text-[#12151C] leading-[1.78]">
                        {activeAudience.strategy}
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-[#E6EDF6] text-xs sm:text-sm">
                      <div>
                        <p className="text-xs font-semibold text-[#7D889B]">
                          核心信任载体
                        </p>
                        <p className="mt-1 text-[#525D70]">
                          {activeAudience.proofCarrier}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-[#7D889B]">
                          核心触达阵地
                        </p>
                        <p className="mt-1 text-[#525D70]">
                          {activeAudience.channels}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Tab 3: 2 Directional Cross-Scenario Transfer Bridges */}
          {activeMethodTab === 'transfer' && (
            <div
              role="tabpanel"
              className="mt-7 grid grid-cols-1 lg:grid-cols-2 gap-5"
            >
              {TRANSFER_BRIDGES.map((bridge) => (
                <div
                  key={bridge.toTitle}
                  className="bg-gradient-to-br from-[#F7FAFF] to-white border border-[#E6EDF6] rounded-[24px] p-6 sm:p-7 flex flex-col justify-between shadow-[0_12px_32px_-24px_rgba(20,56,128,0.10)]"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-11 gap-3 items-center pb-4 border-b border-[#E6EDF6]">
                    <div className="sm:col-span-5">
                      <p className="font-mono text-[11px] text-[#7D889B] uppercase">
                        {bridge.fromLabel}
                      </p>
                      <p className="mt-1 text-sm font-bold text-[#12151C] leading-snug">
                        {bridge.fromTitle}
                      </p>
                    </div>
                    <div className="hidden sm:flex sm:col-span-1 justify-center text-[#D4830A]">
                      <ArrowRight className="w-4 h-4" />
                    </div>
                    <div className="sm:col-span-5">
                      <p className="font-mono text-[11px] font-semibold text-[#1449B8] uppercase">
                        {bridge.toLabel}
                      </p>
                      <p className="mt-1 text-sm font-bold text-[#1449B8] leading-snug">
                        {bridge.toTitle}
                      </p>
                    </div>
                  </div>
                  <p className="mt-4 text-sm text-[#525D70] leading-[1.75]">
                    {bridge.rationale}
                  </p>
                </div>
              ))}
            </div>
          )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
