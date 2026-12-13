import { Compass, Layers } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';
import { getPortfolioContent } from '../data/portfolioDataEn';
import { useLanguage } from '../i18n/LanguageContext';

type TeardownViewMode = 'matrix' | 'deep-dive';

export function CloudAiEventTeardownSection() {
  const { lang } = useLanguage();
  const isEn = lang === 'en';
  const { cloudAiBenchmarks, cloudAiJudgments } = getPortfolioContent(lang);

  const [viewMode, setViewMode] = useState<TeardownViewMode>('matrix');
  const [activeEventId, setActiveEventId] = useState<string>(
    cloudAiBenchmarks[0].id
  );

  const activeEvent =
    cloudAiBenchmarks.find((item) => item.id === activeEventId) ??
    cloudAiBenchmarks[0];

  return (
    <section
      id="cloud-ai-teardown"
      className="py-14 sm:py-18 bg-gradient-to-b from-[#F4F8FE] via-[#F7FAFF] to-white border-y border-[#E6EDF6]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Compact Dual-Tone Header + View Switch */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div>
            <p className="font-mono text-xs font-semibold tracking-[0.12em] text-[#1449B8] uppercase">
              06 · Cloud &amp; AI Event Teardown
            </p>
            <h2 className="mt-2 text-2xl sm:text-[2rem] font-extrabold tracking-[-0.025em] text-[#12151C] leading-tight">
              {isEn ? (
                <>
                  Cloud &amp; AI Event Teardown ×{' '}
                  <span className="text-[#D4830A]">My Playbook</span>
                </>
              ) : (
                <>
                  云与 AI 品牌事件拆解 ×{' '}
                  <span className="text-[#D4830A]">我会怎么做</span>
                </>
              )}
            </h2>
          </div>

          <div
            role="tablist"
            aria-label={isEn ? 'Teardown view mode' : '事件拆解视图切换'}
            className="inline-flex items-center p-1 rounded-full bg-white border border-[#DCE6F5] shadow-[0_8px_22px_-16px_rgba(20,56,128,0.12)] self-start lg:self-auto"
          >
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === 'matrix'}
              onClick={() => setViewMode('matrix')}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${
                viewMode === 'matrix'
                  ? 'bg-[#1449B8] text-white shadow-[0_6px_16px_-8px_rgba(20,73,184,0.65)]'
                  : 'text-[#525D70] hover:text-[#12151C]'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              {isEn ? 'Matrix View' : '全景对比'}
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === 'deep-dive'}
              onClick={() => setViewMode('deep-dive')}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${
                viewMode === 'deep-dive'
                  ? 'bg-[#1449B8] text-white shadow-[0_6px_16px_-8px_rgba(20,73,184,0.65)]'
                  : 'text-[#525D70] hover:text-[#12151C]'
              }`}
            >
              <Compass className="w-3.5 h-3.5" />
              {isEn ? 'Deep Dive' : '单场深拆'}
            </button>
          </div>
        </div>

        {/* Part 1: Streamlined 4-Column Benchmark Matrix / Deep-Dive */}
        <motion.div
          key={`${lang}-${viewMode}`}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="mt-6"
        >
          {viewMode === 'matrix' ? (
            <div className="bg-white border border-[#E6EDF6] rounded-[24px] shadow-[0_16px_42px_-28px_rgba(20,56,128,0.11)] overflow-hidden">
              {/* Desktop Compact 4-Column Table */}
              <div className="hidden lg:block overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-[#E6EDF6] bg-[#F7FAFF] text-[11px] font-mono font-semibold uppercase tracking-wider text-[#525D70]">
                      <th className="py-3.5 px-5 w-[20%]">
                        {isEn ? 'Event · Cadence' : '标杆大会 · 节奏'}
                      </th>
                      <th className="py-3.5 px-5 w-[28%]">
                        {isEn
                          ? 'Positioning & Structure'
                          : '定位锚点与事件结构'}
                      </th>
                      <th className="py-3.5 px-5 w-[26%]">
                        {isEn ? 'Reach & Trust Engine' : '破圈与信任机制'}
                      </th>
                      <th className="py-3.5 px-5 w-[26%]">
                        {isEn ? 'Blind Spot & Opportunity' : '潜在盲区与机会'}
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#EDF2F9] text-[13px] leading-[1.65] align-top">
                    {cloudAiBenchmarks.map((event) => (
                      <tr
                        key={event.id}
                        className="hover:bg-[#F9FBFF] transition-colors"
                      >
                        <td className="py-4 px-5">
                          <div className="flex items-baseline gap-2">
                            <span className="font-mono text-xs font-semibold text-[#D4830A] tabular-nums">
                              {event.index}
                            </span>
                            <h3 className="text-sm font-extrabold text-[#12151C] tracking-tight">
                              {event.name}
                            </h3>
                          </div>
                          <p className="mt-0.5 text-xs text-[#7D889B]">
                            <span className="font-medium text-[#1449B8]">
                              {event.org}
                            </span>{' '}
                            · {event.cadence}
                          </p>
                        </td>
                        <td className="py-4 px-5">
                          <p className="font-semibold text-[#12151C]">
                            {event.positioning}
                          </p>
                          <p className="mt-1 text-[#525D70]">
                            {event.structure}
                          </p>
                        </td>
                        <td className="py-4 px-5 text-[#525D70]">
                          {event.trustEngine}
                        </td>
                        <td className="py-4 px-5 text-[#525D70]">
                          {event.blindSpot}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Mobile / Tablet Compact Stack */}
              <div className="lg:hidden divide-y divide-[#EDF2F9]">
                {cloudAiBenchmarks.map((event) => (
                  <article key={event.id} className="p-5 space-y-2.5">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <div className="flex items-baseline gap-2">
                        <span className="font-mono text-xs font-semibold text-[#D4830A] tabular-nums">
                          {event.index}
                        </span>
                        <h3 className="text-sm font-extrabold text-[#12151C]">
                          {event.name}
                        </h3>
                        <span className="text-xs font-medium text-[#1449B8]">
                          · {event.org}
                        </span>
                      </div>
                      <span className="font-mono text-[11px] text-[#7D889B]">
                        {event.cadence}
                      </span>
                    </div>
                    <p className="text-[13px] font-semibold text-[#12151C]">
                      {event.positioning}
                    </p>
                    <div className="space-y-1.5 text-xs leading-relaxed text-[#525D70]">
                      <p>
                        <span className="font-semibold text-[#12151C]">
                          {isEn ? 'Structure: ' : '结构：'}
                        </span>
                        {event.structure}
                      </p>
                      <p>
                        <span className="font-semibold text-[#1449B8]">
                          {isEn ? 'Trust: ' : '信任：'}
                        </span>
                        {event.trustEngine}
                      </p>
                      <p>
                        <span className="font-semibold text-[#D4830A]">
                          {isEn ? 'Blind Spot: ' : '盲区：'}
                        </span>
                        {event.blindSpot}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          ) : (
            /* Single-Event Focused Deep-Dive */
            <div className="space-y-3.5">
              <div
                role="tablist"
                aria-label={isEn ? 'Select benchmark event' : '选择单场标杆大会'}
                className="grid grid-cols-2 lg:grid-cols-4 gap-2.5"
              >
                {cloudAiBenchmarks.map((event) => {
                  const isActive = event.id === activeEvent.id;
                  return (
                    <button
                      key={event.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveEventId(event.id)}
                      className={`text-left rounded-[18px] px-4 py-3 border transition-all cursor-pointer ${
                        isActive
                          ? 'bg-white border-[#1449B8] shadow-[0_12px_28px_-20px_rgba(20,73,184,0.28)]'
                          : 'bg-white/75 border-[#E6EDF6] hover:bg-white hover:border-[#C5D6EE]'
                      }`}
                    >
                      <p className="font-mono text-[11px] text-[#7D889B] truncate">
                        <span
                          className={`font-semibold tabular-nums ${
                            isActive ? 'text-[#D4830A]' : ''
                          }`}
                        >
                          {event.index}
                        </span>{' '}
                        · {event.org}
                      </p>
                      <p className="mt-1 text-sm font-extrabold text-[#12151C] tracking-tight truncate">
                        {event.name}
                      </p>
                    </button>
                  );
                })}
              </div>

              <motion.div
                key={`${lang}-${activeEvent.id}`}
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="bg-white border border-[#E6EDF6] rounded-[24px] p-5 sm:p-7 shadow-[0_16px_42px_-28px_rgba(20,56,128,0.11)] grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
              >
                <div className="lg:col-span-5 space-y-3.5">
                  <div>
                    <p className="font-mono text-xs font-semibold text-[#D4830A] tabular-nums">
                      {activeEvent.index} · {activeEvent.org} ·{' '}
                      {activeEvent.cadence}
                    </p>
                    <h3 className="mt-1 text-xl font-extrabold tracking-tight text-[#12151C]">
                      {activeEvent.name}
                    </h3>
                    <p className="mt-2 text-sm font-semibold text-[#1449B8]">
                      {activeEvent.positioning}
                    </p>
                  </div>

                  <div className="rounded-2xl bg-[#F7FAFF] border border-[#E6EDF6] p-4">
                    <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#D4830A]">
                      {isEn ? 'Key Takeaway' : '核心借鉴'}
                    </p>
                    <p className="mt-1 text-[13px] font-medium text-[#12151C] leading-relaxed">
                      {activeEvent.takeaway}
                    </p>
                  </div>
                </div>

                <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="rounded-2xl border border-[#E6EDF6] bg-[#FBFCFF] p-4">
                    <p className="font-mono text-[11px] font-semibold text-[#1449B8]">
                      {isEn ? 'Event Structure' : '事件结构'}
                    </p>
                    <p className="mt-1.5 text-[13px] text-[#525D70] leading-[1.7]">
                      {activeEvent.structure}
                    </p>
                  </div>
                  <div className="rounded-2xl border border-[#E6EDF6] bg-[#FBFCFF] p-4">
                    <p className="font-mono text-[11px] font-semibold text-[#1449B8]">
                      {isEn ? 'Trust Engine' : '信任机制'}
                    </p>
                    <p className="mt-1.5 text-[13px] text-[#525D70] leading-[1.7]">
                      {activeEvent.trustEngine}
                    </p>
                  </div>
                  <div className="rounded-2xl border border-[#E6EDF6] bg-[#FBFCFF] p-4">
                    <p className="font-mono text-[11px] font-semibold text-[#D4830A]">
                      {isEn ? 'Blind Spot' : '盲区机会'}
                    </p>
                    <p className="mt-1.5 text-[13px] text-[#525D70] leading-[1.7]">
                      {activeEvent.blindSpot}
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>
          )}
        </motion.div>

        {/* Part 2: 3 Concise "My Playbook" Judgments */}
        <div className="mt-8 sm:mt-10">
          <div className="flex flex-wrap items-baseline justify-between gap-2 mb-4">
            <h3 className="text-lg sm:text-xl font-extrabold tracking-[-0.02em] text-[#12151C]">
              {isEn ? (
                <>
                  If I Ran the Playbook:{' '}
                  <span className="text-[#D4830A]">3 Strategic Judgments</span>
                </>
              ) : (
                <>
                  如果由我操盘：
                  <span className="text-[#D4830A]">3 条核心判断</span>
                </>
              )}
            </h3>
            <p className="font-mono text-[11px] text-[#7D889B] uppercase tracking-wider">
              3 Actionable Playbook Judgments
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            {cloudAiJudgments.map((item) => (
              <article
                key={item.index}
                className="bg-white border border-[#E6EDF6] rounded-[22px] p-5 sm:p-6 shadow-[0_14px_36px_-26px_rgba(20,56,128,0.11)] flex flex-col justify-between hover:border-[#C5D6EE] transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 font-mono text-xs">
                    <span className="font-semibold text-[#D4830A] tabular-nums">
                      {isEn ? `Judgment ${item.index}` : `判断 ${item.index}`}
                    </span>
                    <span className="text-[#7D889B]">{item.tag}</span>
                  </div>

                  <h4 className="mt-2.5 text-[15px] sm:text-base font-extrabold text-[#12151C] leading-snug tracking-tight">
                    {item.headline}
                  </h4>

                  <div className="mt-3 pt-3 border-t border-[#EDF2F9] space-y-2 text-[13px] leading-[1.68]">
                    <p className="text-[#525D70]">
                      <span className="font-semibold text-[#12151C]">
                        {isEn ? 'Pain: ' : '痛点：'}
                      </span>
                      {item.industryPain}
                    </p>
                    <p className="text-[#525D70]">
                      <span className="font-semibold text-[#1449B8]">
                        {isEn ? 'Move: ' : '动作：'}
                      </span>
                      {item.myPlaybook}
                    </p>
                  </div>
                </div>

                <p className="mt-4 pt-3 border-t border-[#EDF2F9] text-xs text-[#7D889B]">
                  {item.provenAnchor}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
