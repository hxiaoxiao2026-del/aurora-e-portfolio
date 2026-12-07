import { ArrowUpRight, Check, Play, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { CaseStudy } from '../data/portfolioData';
import { ResilientImage } from './ResilientImage';

interface CaseDetailModalProps {
  caseStudy: CaseStudy | null;
  onClose: () => void;
}

export function CaseDetailModal({ caseStudy, onClose }: CaseDetailModalProps) {
  const [selectedSlideIdx, setSelectedSlideIdx] = useState(0);
  const [showVideo, setShowVideo] = useState(false);

  useEffect(() => {
    setSelectedSlideIdx(0);
    setShowVideo(false);
  }, [caseStudy?.id]);

  useEffect(() => {
    if (!caseStudy) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [caseStudy, onClose]);

  if (!caseStudy) return null;

  const activeSlide =
    caseStudy.galleryImages[selectedSlideIdx] ?? caseStudy.galleryImages[0];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0D1117]/65 backdrop-blur-xs p-3 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl max-h-[92vh] bg-white rounded-2xl border border-[#E4E7EC] overflow-hidden flex flex-col shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Sticky Modal Header */}
        <div className="px-5 sm:px-8 py-4 border-b border-[#E4E7EC] flex items-center justify-between gap-4 bg-white shrink-0">
          <div className="min-w-0">
            <p className="font-mono text-xs text-[#667085] truncate">
              CASE {caseStudy.number} · {caseStudy.roleAndPeriod}
            </p>
            <h3
              id="case-modal-title"
              className="mt-0.5 text-base sm:text-lg font-bold text-[#0D1117] truncate"
            >
              {caseStudy.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="关闭案例详情"
            className="w-9 h-9 rounded-lg border border-[#E4E7EC] hover:border-[#0D1117] flex items-center justify-center text-[#0D1117] shrink-0 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Scrollable Content Body */}
        <div className="overflow-y-auto px-5 sm:px-8 py-6 space-y-8">
          {/* Media Gallery & Optional Inline Film Viewer */}
          {(activeSlide || caseStudy.videoPreview) && (
            <div>
              <div className="rounded-xl overflow-hidden border border-[#E4E7EC] bg-black">
                {showVideo && caseStudy.videoPreview ? (
                  caseStudy.videoPreview.bilibiliEmbedUrl ? (
                    <iframe
                      src={caseStudy.videoPreview.bilibiliEmbedUrl}
                      title={caseStudy.videoPreview.title}
                      allow="autoplay; fullscreen; picture-in-picture"
                      allowFullScreen
                      referrerPolicy="no-referrer"
                      className="w-full aspect-[16/9] border-0 bg-black"
                    />
                  ) : (
                    <video
                      controls
                      autoPlay
                      playsInline
                      poster={caseStudy.videoPreview.posterUrl}
                      className="w-full aspect-[16/9] object-contain bg-black"
                    >
                      <source
                        src={caseStudy.videoPreview.mp4Url}
                        type="video/mp4"
                      />
                    </video>
                  )
                ) : activeSlide ? (
                  <ResilientImage
                    src={activeSlide.url}
                    alt={activeSlide.caption}
                    fallbackTitle={caseStudy.title}
                    fallbackSubtitle={activeSlide.caption}
                    fit={activeSlide.fit ?? 'cover'}
                    aspectClass="aspect-[16/9]"
                    priority
                  />
                ) : null}
              </div>

              <div className="mt-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <p className="text-xs text-[#475467]">
                  {showVideo && caseStudy.videoPreview
                    ? `${caseStudy.videoPreview.title}（${caseStudy.videoPreview.durationNote}）`
                    : activeSlide?.caption}
                </p>

                <div className="flex flex-wrap items-center gap-1.5 shrink-0">
                  {caseStudy.videoPreview && (
                    <button
                      type="button"
                      onClick={() => setShowVideo((prev) => !prev)}
                      className={`inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium rounded-md border transition-colors cursor-pointer ${
                        showVideo
                          ? 'bg-[#1664FF] text-white border-[#1664FF]'
                          : 'bg-[#F8F9FB] text-[#1664FF] border-[#1664FF]/35 hover:bg-[#1664FF] hover:text-white'
                      }`}
                    >
                      <Play className="w-3 h-3 fill-current" />
                      {showVideo ? '返回图文画廊' : '播放项目成片'}
                    </button>
                  )}

                  {caseStudy.galleryImages.length > 1 &&
                    caseStudy.galleryImages.map((img, idx) => (
                      <button
                        key={img.url}
                        type="button"
                        onClick={() => {
                          setShowVideo(false);
                          setSelectedSlideIdx(idx);
                        }}
                        className={`px-2.5 py-1 font-mono text-xs rounded-md border transition-colors cursor-pointer ${
                          !showVideo && idx === selectedSlideIdx
                            ? 'bg-[#0D1117] text-white border-[#0D1117]'
                            : 'bg-[#F8F9FB] text-[#475467] border-[#E4E7EC] hover:text-[#0D1117]'
                        }`}
                      >
                        0{idx + 1}
                      </button>
                    ))}
                </div>
              </div>
            </div>
          )}

          {/* Core Result Highlight Bar */}
          <div className="p-5 rounded-2xl bg-[#F4F8FE] border border-[#E3ECF7] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <p className="text-xs font-medium text-[#7D889B]">关键成果口径</p>
              <p className="mt-1 font-mono text-xl sm:text-2xl font-bold text-[#1449B8] tabular-nums">
                {caseStudy.heroMetric}
              </p>
            </div>
            <p className="text-xs sm:text-sm text-[#4A5568] sm:max-w-md leading-relaxed">
              {caseStudy.heroMetricNote}
            </p>
          </div>

          {/* Four-Part Narrative Structure */}
          {caseStudy.fourPartStory ? (
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
              <div className="md:col-span-5 space-y-6">
                <div>
                  <p className="font-mono text-xs font-semibold text-[#1449B8] uppercase">
                    01 · 背景
                  </p>
                  <p className="mt-2 text-sm text-[#12151C] leading-[1.78]">
                    {caseStudy.fourPartStory.background}
                  </p>
                </div>

                <div>
                  <p className="font-mono text-xs font-semibold text-[#1449B8] uppercase">
                    02 · 难点
                  </p>
                  <p className="mt-2 text-sm text-[#525D70] leading-[1.78]">
                    {caseStudy.fourPartStory.difficulty}
                  </p>
                </div>
              </div>

              <div className="md:col-span-7 md:border-l md:border-[#E6EDF6] md:pl-6 space-y-6">
                <div>
                  <p className="font-mono text-xs font-semibold text-[#1449B8] uppercase">
                    03 · 破局
                  </p>
                  <p className="mt-2 text-sm text-[#12151C] leading-[1.78]">
                    {caseStudy.fourPartStory.breakthrough}
                  </p>
                </div>

                <div>
                  <p className="font-mono text-xs font-semibold text-[#D4830A] uppercase">
                    04 · 结果
                  </p>
                  <p className="mt-2 text-sm text-[#4A5568] leading-[1.78]">
                    {caseStudy.fourPartStory.result}
                  </p>
                </div>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
              <div className="md:col-span-5">
                <p className="font-mono text-xs font-semibold text-[#1449B8] uppercase">
                  01 · 业务背景与挑战
                </p>
                <p className="mt-2.5 text-sm text-[#12151C] leading-[1.75]">
                  {caseStudy.challenge}
                </p>

                <p className="mt-6 font-mono text-xs font-semibold text-[#1449B8] uppercase">
                  03 · PM 协同与风控
                </p>
                <p className="mt-2.5 text-sm text-[#525D70] leading-[1.75]">
                  {caseStudy.pmAndRiskControl}
                </p>
              </div>

              <div className="md:col-span-7 md:border-l md:border-[#E6EDF6] md:pl-6">
                <p className="font-mono text-xs font-semibold text-[#1449B8] uppercase">
                  02 · 核心策略与落地动作
                </p>
                <ul className="mt-3 space-y-3">
                  {caseStudy.strategyAndActions.map((action) => {
                    const splitIdx = action.indexOf('：');
                    const hasLead = splitIdx > 0 && splitIdx <= 28;
                    return (
                      <li
                        key={action}
                        className="flex items-start gap-2.5 text-sm text-[#525D70] leading-relaxed"
                      >
                        <Check className="w-4 h-4 text-[#1449B8] shrink-0 mt-1" />
                        <span>
                          {hasLead ? (
                            <>
                              <strong className="font-semibold text-[#12151C]">
                                {action.slice(0, splitIdx + 1)}
                              </strong>
                              {action.slice(splitIdx + 1)}
                            </>
                          ) : (
                            action
                          )}
                        </span>
                      </li>
                    );
                  })}
                </ul>

                <p className="mt-6 font-mono text-xs font-semibold text-[#D4830A] uppercase">
                  04 · 可验证成果与沉淀
                </p>
                <ul className="mt-3 space-y-2.5">
                  {caseStudy.verifiedResults.map((res) => (
                    <li
                      key={res}
                      className="flex items-start gap-2.5 text-sm text-[#4A5568] leading-relaxed"
                    >
                      <span
                        aria-hidden="true"
                        className="w-1.5 h-1.5 rounded-full bg-[#1449B8] shrink-0 mt-2"
                      />
                      <span>{res}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {/* External Deep Evidence Links */}
          <div className="pt-5 border-t border-[#E6EDF6] flex flex-wrap items-center justify-between gap-4">
            <p className="text-xs text-[#7D889B]">
              关键词：{caseStudy.jdTags.join(' · ')}
            </p>
            {caseStudy.externalLinks.length > 0 && (
              <div className="flex flex-wrap items-center gap-4">
                {caseStudy.externalLinks.map((link) => (
                  <a
                    key={link.url}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1449B8] hover:text-[#0E3791] transition-colors"
                  >
                    {link.label}
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
