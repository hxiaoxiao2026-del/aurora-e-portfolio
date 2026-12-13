import {
  ArrowUpRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Play,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useState } from 'react';
import { CaseStudy } from '../data/portfolioData';
import { useLanguage } from '../i18n/LanguageContext';
import { ResilientImage } from './ResilientImage';

interface CaseDetailModalProps {
  caseStudy: CaseStudy | null;
  onClose: () => void;
}

export function CaseDetailModal({ caseStudy, onClose }: CaseDetailModalProps) {
  const { lang } = useLanguage();
  const isEn = lang === 'en';
  const [selectedSlideIdx, setSelectedSlideIdx] = useState(0);
  const [showVideo, setShowVideo] = useState(false);

  const slideCount = caseStudy?.galleryImages.length ?? 0;

  useEffect(() => {
    setSelectedSlideIdx(0);
    setShowVideo(false);
  }, [caseStudy?.id]);

  useEffect(() => {
    if (!caseStudy) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight' && slideCount > 1) {
        setShowVideo(false);
        setSelectedSlideIdx((prev) => (prev + 1) % slideCount);
      } else if (e.key === 'ArrowLeft' && slideCount > 1) {
        setShowVideo(false);
        setSelectedSlideIdx((prev) => (prev - 1 + slideCount) % slideCount);
      }
    };
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [caseStudy, onClose, slideCount]);

  const activeSlide =
    caseStudy?.galleryImages[selectedSlideIdx] ?? caseStudy?.galleryImages[0];

  const handlePrevSlide = () => {
    if (slideCount <= 1) return;
    setShowVideo(false);
    setSelectedSlideIdx((prev) => (prev - 1 + slideCount) % slideCount);
  };

  const handleNextSlide = () => {
    if (slideCount <= 1) return;
    setShowVideo(false);
    setSelectedSlideIdx((prev) => (prev + 1) % slideCount);
  };

  return (
    <AnimatePresence>
      {caseStudy && (
        <motion.div
          key="case-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#12151C]/62 backdrop-blur-sm p-3 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-modal-title"
          onClick={onClose}
        >
          <motion.div
            key={caseStudy.id}
            initial={{ opacity: 0, y: 14, scale: 0.975 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.98 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-4xl max-h-[92vh] bg-white rounded-[26px] border border-[#E6EDF6] overflow-hidden flex flex-col shadow-[0_32px_80px_-24px_rgba(18,21,28,0.45)]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Sticky Modal Header */}
            <div className="px-5 sm:px-8 py-4 border-b border-[#E6EDF6] flex items-center justify-between gap-4 bg-white/96 backdrop-blur-md shrink-0">
              <div className="min-w-0">
                <p className="font-mono text-xs text-[#7D889B] truncate">
                  <span className="font-semibold text-[#D4830A]">
                    CASE {caseStudy.number}
                  </span>{' '}
                  · {caseStudy.roleAndPeriod}
                </p>
                <h3
                  id="case-modal-title"
                  className="mt-0.5 text-base sm:text-lg font-bold text-[#12151C] truncate"
                >
                  {caseStudy.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label={isEn ? 'Close case study' : '关闭案例详情'}
                className="w-9 h-9 rounded-full border border-[#E6EDF6] bg-[#F7FAFF] hover:border-[#1449B8] hover:text-[#1449B8] flex items-center justify-center text-[#12151C] shrink-0 transition-all active:scale-95 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Scrollable Content Body */}
            <div className="overflow-y-auto px-5 sm:px-8 py-6 space-y-7">
              {/* Media Gallery & Optional Inline Film Viewer */}
              {(activeSlide || caseStudy.videoPreview) && (
                <div>
                  <div className="group/gallery relative rounded-2xl overflow-hidden border border-[#E6EDF6] bg-[#12151C]">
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
                      <>
                        <ResilientImage
                          src={activeSlide.url}
                          alt={activeSlide.caption}
                          fallbackTitle={caseStudy.title}
                          fallbackSubtitle={activeSlide.caption}
                          fit={activeSlide.fit ?? 'cover'}
                          aspectClass="aspect-[16/9]"
                          priority
                        />

                        {slideCount > 1 && (
                          <>
                            <button
                              type="button"
                              onClick={handlePrevSlide}
                              aria-label={
                                isEn ? 'Previous slide' : '上一张项目图片'
                              }
                              className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/88 hover:bg-white text-[#12151C] border border-white/80 shadow-md flex items-center justify-center opacity-0 group-hover/gallery:opacity-100 focus-visible:opacity-100 transition-all active:scale-95 cursor-pointer"
                            >
                              <ChevronLeft className="w-4 h-4" />
                            </button>
                            <button
                              type="button"
                              onClick={handleNextSlide}
                              aria-label={isEn ? 'Next slide' : '下一张项目图片'}
                              className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/88 hover:bg-white text-[#12151C] border border-white/80 shadow-md flex items-center justify-center opacity-0 group-hover/gallery:opacity-100 focus-visible:opacity-100 transition-all active:scale-95 cursor-pointer"
                            >
                              <ChevronRight className="w-4 h-4" />
                            </button>
                          </>
                        )}
                      </>
                    ) : null}
                  </div>

                  <div className="mt-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <p className="text-xs text-[#525D70] leading-relaxed">
                      {showVideo && caseStudy.videoPreview
                        ? isEn
                          ? `${caseStudy.videoPreview.title} (${caseStudy.videoPreview.durationNote})`
                          : `${caseStudy.videoPreview.title}（${caseStudy.videoPreview.durationNote}）`
                        : activeSlide?.caption}
                    </p>

                    <div className="flex flex-wrap items-center gap-1.5 shrink-0">
                      {caseStudy.videoPreview && (
                        <button
                          type="button"
                          onClick={() => setShowVideo((prev) => !prev)}
                          className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-full border transition-all active:scale-95 cursor-pointer ${
                            showVideo
                              ? 'bg-[#1449B8] text-white border-[#1449B8]'
                              : 'bg-[#F4F8FE] text-[#1449B8] border-[#C5D6EE] hover:bg-[#1449B8] hover:text-white'
                          }`}
                        >
                          <Play className="w-3 h-3 fill-current" />
                          {showVideo
                            ? isEn
                              ? 'Back to Gallery'
                              : '返回图文画廊'
                            : isEn
                              ? 'Play Project Film'
                              : '播放项目成片'}
                        </button>
                      )}

                      {slideCount > 1 &&
                        caseStudy.galleryImages.map((img, idx) => (
                          <button
                            key={img.url}
                            type="button"
                            onClick={() => {
                              setShowVideo(false);
                              setSelectedSlideIdx(idx);
                            }}
                            aria-label={
                              isEn
                                ? `Switch to slide ${idx + 1}`
                                : `切换到第 ${idx + 1} 张图片`
                            }
                            className={`px-2.5 py-1 font-mono text-xs rounded-full border transition-all active:scale-95 cursor-pointer tabular-nums ${
                              !showVideo && idx === selectedSlideIdx
                                ? 'bg-[#12151C] text-white border-[#12151C]'
                                : 'bg-[#F7FAFF] text-[#525D70] border-[#E6EDF6] hover:border-[#C5D6EE] hover:text-[#12151C]'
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
                  <p className="text-xs font-medium text-[#7D889B]">
                    {isEn ? 'Verified Headline Outcome' : '关键成果口径'}
                  </p>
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
                        {isEn ? '01 · Background' : '01 · 背景'}
                      </p>
                      <p className="mt-2 text-sm text-[#12151C] leading-[1.78]">
                        {caseStudy.fourPartStory.background}
                      </p>
                    </div>

                    <div>
                      <p className="font-mono text-xs font-semibold text-[#1449B8] uppercase">
                        {isEn ? '02 · Difficulty' : '02 · 难点'}
                      </p>
                      <p className="mt-2 text-sm text-[#525D70] leading-[1.78]">
                        {caseStudy.fourPartStory.difficulty}
                      </p>
                    </div>
                  </div>

                  <div className="md:col-span-7 md:border-l md:border-[#E6EDF6] md:pl-6 space-y-6">
                    <div>
                      <p className="font-mono text-xs font-semibold text-[#1449B8] uppercase">
                        {isEn ? '03 · Breakthrough' : '03 · 破局'}
                      </p>
                      <p className="mt-2 text-sm text-[#12151C] leading-[1.78]">
                        {caseStudy.fourPartStory.breakthrough}
                      </p>
                    </div>

                    <div>
                      <p className="font-mono text-xs font-semibold text-[#D4830A] uppercase">
                        {isEn ? '04 · Result' : '04 · 结果'}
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
                      {isEn ? '01 · Context & Challenge' : '01 · 业务背景与挑战'}
                    </p>
                    <p className="mt-2.5 text-sm text-[#12151C] leading-[1.75]">
                      {caseStudy.challenge}
                    </p>

                    <p className="mt-6 font-mono text-xs font-semibold text-[#1449B8] uppercase">
                      {isEn ? '03 · PM & Risk Control' : '03 · PM 协同与风控'}
                    </p>
                    <p className="mt-2.5 text-sm text-[#525D70] leading-[1.75]">
                      {caseStudy.pmAndRiskControl}
                    </p>
                  </div>

                  <div className="md:col-span-7 md:border-l md:border-[#E6EDF6] md:pl-6">
                    <p className="font-mono text-xs font-semibold text-[#1449B8] uppercase">
                      {isEn ? '02 · Strategy & Execution' : '02 · 核心策略与落地动作'}
                    </p>
                    <ul className="mt-3 space-y-3">
                      {caseStudy.strategyAndActions.map((action) => {
                        const zhIdx = action.indexOf('：');
                        const enIdx = action.indexOf(': ');
                        const splitIdx =
                          zhIdx > 0 && zhIdx <= 32
                            ? zhIdx
                            : enIdx > 0 && enIdx <= 44
                              ? enIdx
                              : -1;
                        const hasLead = splitIdx > 0;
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
                      {isEn ? '04 · Verified Outcomes' : '04 · 可验证成果与沉淀'}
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
                  {isEn ? 'Keywords: ' : '关键词：'}
                  {caseStudy.jdTags.join(' · ')}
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
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
