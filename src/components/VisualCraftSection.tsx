import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Play,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import { PORTFOLIO_ROOT } from '../data/portfolioData';
import { getPortfolioContent } from '../data/portfolioDataEn';
import { useLanguage } from '../i18n/LanguageContext';
import { ResilientImage } from './ResilientImage';

type CraftTab = 'video' | 'poster' | 'website';

export function VisualCraftSection() {
  const { lang } = useLanguage();
  const isEn = lang === 'en';
  const { screeningFilms, curatedPosters, websiteExhibits } =
    getPortfolioContent(lang);

  const [activeTab, setActiveTab] = useState<CraftTab>('video');
  const [activeFilmId, setActiveFilmId] = useState(screeningFilms[0].id);
  const [isPlaying, setIsPlaying] = useState(false);
  const [useBackupMp4, setUseBackupMp4] = useState(false);
  const [lightboxPosterId, setLightboxPosterId] = useState<string | null>(null);
  const playerContainerRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const activeFilm =
    screeningFilms.find((f) => f.id === activeFilmId) ?? screeningFilms[0];
  const isBilibiliActive = Boolean(activeFilm.bilibiliEmbedUrl && !useBackupMp4);

  const lightboxIndex = lightboxPosterId
    ? curatedPosters.findIndex((p) => p.id === lightboxPosterId)
    : -1;
  const lightboxPoster =
    lightboxIndex >= 0 ? curatedPosters[lightboxIndex] : null;

  const stepLightbox = (delta: number) => {
    if (lightboxIndex < 0) return;
    const nextIdx =
      (lightboxIndex + delta + curatedPosters.length) % curatedPosters.length;
    setLightboxPosterId(curatedPosters[nextIdx].id);
  };

  const handleSelectFilm = (filmId: string) => {
    setActiveFilmId(filmId);
    setIsPlaying(false);
    setUseBackupMp4(false);
  };

  const handleStartPlay = () => {
    setIsPlaying(true);
    if (!isBilibiliActive) {
      const el = videoRef.current;
      if (el) {
        el.play().catch(() => {});
      }
    }
  };

  useEffect(() => {
    if (!lightboxPosterId) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxPosterId(null);
      } else if (e.key === 'ArrowRight') {
        setLightboxPosterId((curr) => {
          if (!curr) return null;
          const idx = curatedPosters.findIndex((p) => p.id === curr);
          return curatedPosters[(idx + 1) % curatedPosters.length].id;
        });
      } else if (e.key === 'ArrowLeft') {
        setLightboxPosterId((curr) => {
          if (!curr) return null;
          const idx = curatedPosters.findIndex((p) => p.id === curr);
          return curatedPosters[
            (idx - 1 + curatedPosters.length) % curatedPosters.length
          ].id;
        });
      }
    };
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [lightboxPosterId, curatedPosters]);

  const handleFullscreen = () => {
    const target = isBilibiliActive
      ? playerContainerRef.current
      : videoRef.current ?? playerContainerRef.current;
    if (!target) return;
    if (target.requestFullscreen) {
      target.requestFullscreen().catch(() => {});
    }
  };

  return (
    <section
      id="craft"
      className="py-18 sm:py-26 bg-gradient-to-b from-[#F4F8FE] via-[#F7FAFF] to-white border-y border-[#E6EDF6]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Header + 3-Mode Switcher */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold tracking-[0.12em] text-[#1449B8] uppercase">
              03 · Visual &amp; Film Craft Screening Room
            </p>
            <h2 className="mt-3 text-2xl sm:text-[2rem] font-extrabold tracking-[-0.025em] text-[#12151C] leading-tight">
              {isEn ? (
                <>
                  High-Craft{' '}
                  <span className="text-[#D4830A]">
                    Film &amp; Visual Screening Room
                  </span>
                </>
              ) : (
                <>
                  拒绝行活的{' '}
                  <span className="text-[#D4830A]">审美与视觉展厅</span>
                </>
              )}
            </h2>
            <p className="mt-2.5 text-sm text-[#525D70]">
              {isEn
                ? 'Stream HD brand films, inspect large-format key visuals, and review the 4K official hub right inside the page.'
                : '站内直出高码率代表成片、大画幅商业海报与 4K 官网实证，支持全屏放映与放大审阅。'}
            </p>
          </div>

          <div
            role="tablist"
            aria-label={isEn ? 'Visual exhibit mode' : '视觉作品形态切换'}
            className="inline-flex flex-wrap gap-1.5 p-1.5 rounded-2xl bg-white border border-[#E6EDF6] shadow-[0_8px_24px_-16px_rgba(20,56,128,0.12)]"
          >
            {[
              {
                id: 'video' as const,
                label: isEn
                  ? `HD Film Reel (${screeningFilms.length})`
                  : `高清影视展映 (${screeningFilms.length})`,
              },
              {
                id: 'poster' as const,
                label: isEn
                  ? `Key Visual Posters (${curatedPosters.length})`
                  : `大画幅商业海报 (${curatedPosters.length})`,
              },
              {
                id: 'website' as const,
                label: isEn
                  ? `4K Web & Hub (${websiteExhibits.length})`
                  : `官网与 4K 平台 (${websiteExhibits.length})`,
              },
            ].map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-xl transition-all cursor-pointer whitespace-nowrap ${
                    isActive
                      ? 'bg-[#12151C] text-white shadow-[0_6px_16px_-6px_rgba(18,21,28,0.35)]'
                      : 'text-[#525D70] hover:text-[#12151C] hover:bg-[#F4F8FE]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Mode 1: High-Definition Video Screening Stage */}
        {activeTab === 'video' && (
          <div className="mt-11 grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
            {/* Main HD Cinema Player */}
            <div className="lg:col-span-8 bg-[#12151C] rounded-[26px] overflow-hidden border border-[#222836] shadow-[0_24px_60px_-28px_rgba(18,21,28,0.45)]">
              <div
                ref={playerContainerRef}
                className="aspect-video bg-black relative overflow-hidden"
              >
                {isPlaying && isBilibiliActive ? (
                  <iframe
                    key={`${activeFilm.id}-bilibili`}
                    src={activeFilm.bilibiliEmbedUrl}
                    title={activeFilm.title}
                    allow="autoplay; fullscreen; picture-in-picture"
                    allowFullScreen
                    referrerPolicy="no-referrer"
                    className="w-full h-full border-0 bg-black"
                  />
                ) : (
                  <video
                    ref={videoRef}
                    key={`${activeFilm.id}-mp4`}
                    controls={isPlaying}
                    autoPlay={isPlaying}
                    playsInline
                    preload={isBilibiliActive ? 'none' : 'auto'}
                    poster={activeFilm.coverUrl}
                    onPlay={() => setIsPlaying(true)}
                    className={`w-full h-full bg-black ${
                      isPlaying ? 'object-contain' : 'object-cover'
                    }`}
                  >
                    <source src={activeFilm.mp4Url} type="video/mp4" />
                  </video>
                )}

                {!isPlaying && (
                  <button
                    type="button"
                    onClick={handleStartPlay}
                    aria-label={
                      isEn ? `Play ${activeFilm.title}` : `播放 ${activeFilm.title}`
                    }
                    className="group absolute inset-0 w-full h-full cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-white/80"
                  >
                    <img
                      src={activeFilm.coverUrl}
                      alt={activeFilm.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                    />
                    <span
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-black/45 via-black/10 to-black/15 transition-opacity duration-300 group-hover:opacity-80"
                    />
                    <span className="absolute inset-0 flex items-center justify-center">
                      <span className="tactile-orb w-16 h-16 rounded-full flex items-center justify-center text-white transition-transform duration-200 group-hover:scale-105">
                        <Play className="w-6 h-6 fill-current ml-0.5" />
                      </span>
                    </span>
                  </button>
                )}
              </div>
              <div className="p-6 sm:p-7 text-white">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="font-mono text-xs text-[#F0A52B]">
                    {activeFilm.category} · {activeFilm.brand}
                  </p>
                  <div className="flex items-center gap-3.5">
                    <span className="font-mono text-xs text-white/80">
                      {activeFilm.resolutionSpec}
                    </span>
                    <button
                      type="button"
                      onClick={handleFullscreen}
                      className="inline-flex items-center gap-1.5 text-xs text-white/80 hover:text-white transition-colors cursor-pointer"
                    >
                      <Maximize2 className="w-3.5 h-3.5" />
                      {isEn ? 'Fullscreen HD' : '全屏高清'}
                    </button>
                  </div>
                </div>
                <h3 className="mt-2.5 text-lg sm:text-xl font-bold tracking-tight">
                  {activeFilm.title}
                </h3>
                <p className="mt-2 text-sm text-white/75 leading-relaxed">
                  {activeFilm.summary}
                </p>
                <div className="mt-5 pt-4 border-t border-white/12 flex flex-wrap items-center justify-between gap-3 text-xs text-white/60">
                  <span>
                    {isEn ? `Role: ${activeFilm.role}` : `担任职责：${activeFilm.role}`}
                  </span>
                  <div className="flex flex-wrap items-center gap-4">
                    {activeFilm.bilibiliEmbedUrl && (
                      <button
                        type="button"
                        onClick={() => {
                          setUseBackupMp4((prev) => !prev);
                          setIsPlaying(true);
                        }}
                        className="text-white/70 hover:text-white transition-colors cursor-pointer underline underline-offset-4 decoration-white/25"
                      >
                        {useBackupMp4
                          ? isEn
                            ? 'Switch to Bilibili 1080p'
                            : '切回 B站 1080p 高清源'
                          : isEn
                            ? 'Use Backup Stream'
                            : '切换站内备用源'}
                      </button>
                    )}
                    {activeFilm.hdExternalUrl && (
                      <a
                        href={activeFilm.hdExternalUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[#78A6FF] hover:text-white transition-colors font-medium"
                      >
                        {activeFilm.hdExternalLabel ??
                          (isEn ? 'Source Stream' : '原画链接')}
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    )}
                    <a
                      href={`${PORTFOLIO_ROOT}/projects/video-tvc/`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-white hover:text-[#F0A52B] transition-colors font-medium"
                    >
                      {isEn ? 'All 17 HD Films' : '查看全部 17 支高清影片库'}
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Film Reel Selector List */}
            <div className="lg:col-span-4 space-y-2.5 max-h-[580px] overflow-y-auto pr-0.5">
              {screeningFilms.map((film, idx) => {
                const selected = film.id === activeFilm.id;
                return (
                  <button
                    key={film.id}
                    type="button"
                    onClick={() => handleSelectFilm(film.id)}
                    className={`w-full text-left p-3.5 rounded-2xl border transition-all flex items-start gap-3.5 cursor-pointer ${
                      selected
                        ? 'bg-[#12151C] text-white border-[#12151C] shadow-[0_12px_28px_-14px_rgba(18,21,28,0.45)]'
                        : 'bg-white text-[#12151C] border-[#E6EDF6] hover:border-[#C5D6EE] hover:shadow-[0_8px_22px_-14px_rgba(20,56,128,0.14)]'
                    }`}
                  >
                    <div className="relative w-20 h-12 rounded-lg overflow-hidden shrink-0 bg-[#1F242F]">
                      <img
                        src={film.coverUrl}
                        alt={film.title}
                        referrerPolicy="no-referrer"
                        loading="lazy"
                        className="w-full h-full object-cover"
                      />
                      <span
                        className={`absolute inset-0 flex items-center justify-center ${
                          selected ? 'bg-[#1449B8]/55' : 'bg-black/30'
                        }`}
                      >
                        <Play className="w-3.5 h-3.5 text-white fill-white" />
                      </span>
                    </div>
                    <div className="min-w-0 flex-1">
                      <p
                        className={`font-mono text-[11px] tabular-nums ${
                          selected ? 'text-[#F0A52B]' : 'text-[#7D889B]'
                        }`}
                      >
                        0{idx + 1} · {film.resolutionSpec}
                      </p>
                      <p className="mt-0.5 text-xs sm:text-sm font-semibold leading-snug line-clamp-2">
                        {film.title}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Mode 2: High-Craft Commercial Poster Gallery */}
        {activeTab === 'poster' && (
          <div className="mt-11">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {curatedPosters.map((poster) => (
                <article
                  key={poster.id}
                  className="group rounded-[24px] border border-[#E6EDF6] hover:border-[#C8D8EE] overflow-hidden bg-white transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_20px_46px_-26px_rgba(20,56,128,0.14)] flex flex-col"
                >
                  <button
                    type="button"
                    onClick={() => setLightboxPosterId(poster.id)}
                    className="block w-full text-left overflow-hidden cursor-zoom-in"
                    aria-label={
                      isEn ? `Zoom ${poster.title}` : `放大查看 ${poster.title}`
                    }
                  >
                    <ResilientImage
                      src={poster.imageUrl}
                      alt={poster.title}
                      fallbackTitle={poster.title}
                      fallbackSubtitle={poster.note}
                      aspectClass="aspect-[4/3]"
                      className="group-hover:scale-[1.02] transition-transform duration-500"
                    />
                  </button>
                  <div className="p-5 sm:p-6 bg-white flex-1 flex flex-col justify-between border-t border-[#E6EDF6]">
                    <div>
                      <p className="font-mono text-[11px] font-medium text-[#D4830A]">
                        {poster.series}
                      </p>
                      <h3 className="mt-1.5 text-base font-bold text-[#12151C]">
                        {poster.title}
                      </h3>
                      <p className="mt-1.5 text-xs text-[#525D70] leading-relaxed">
                        {poster.note}
                      </p>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            <div className="mt-7 flex flex-wrap items-center justify-between gap-4 text-xs sm:text-sm text-[#525D70]">
              <span>
                {isEn
                  ? 'Click any poster to inspect composition, lighting, and typography in fullscreen.'
                  : '点击任意海报可全屏放大审阅细节构图与字体层次。'}
              </span>
              <a
                href={`${PORTFOLIO_ROOT}/projects/ecommerce-collection/`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-semibold text-[#1449B8] hover:text-[#0E3791] shrink-0"
              >
                {isEn
                  ? 'Browse All 103 Commercial Posters'
                  : '浏览全部 103 张平面海报库'}
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        )}

        {/* Mode 3: Brand Website & 4K Content Platform */}
        {activeTab === 'website' && (
          <div className="mt-11 grid grid-cols-1 lg:grid-cols-3 gap-6">
            {websiteExhibits.map((web) => (
              <article
                key={web.id}
                className="rounded-[24px] border border-[#E6EDF6] hover:border-[#C8D8EE] overflow-hidden bg-white flex flex-col justify-between transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_20px_46px_-26px_rgba(20,56,128,0.14)]"
              >
                <div>
                  <div className="border-b border-[#E6EDF6]">
                    <ResilientImage
                      src={web.imageUrl}
                      alt={web.title}
                      fallbackTitle={web.title}
                      fallbackSubtitle={web.description}
                      aspectClass="aspect-[16/10]"
                    />
                  </div>
                  <div className="p-6 bg-white">
                    <p className="font-mono text-xs font-medium text-[#D4830A]">
                      {web.tag}
                    </p>
                    <h3 className="mt-2 text-base font-bold text-[#12151C]">
                      {web.title}
                    </h3>
                    <p className="mt-2 text-sm text-[#525D70] leading-relaxed">
                      {web.description}
                    </p>
                  </div>
                </div>
                <div className="px-6 py-4 bg-[#F8FBFF] border-t border-[#E6EDF6]">
                  <a
                    href={web.linkUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs sm:text-sm font-semibold text-[#12151C] hover:text-[#1449B8] transition-colors"
                  >
                    {isEn ? 'View Original Web Case Deck' : '查看原官网专题案卷'}
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      {/* Poster Fullscreen Gallery Lightbox */}
      <AnimatePresence>
        {lightboxPoster && (
          <motion.div
            key="poster-lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 bg-[#12151C]/88 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-label={lightboxPoster.title}
            onClick={() => setLightboxPosterId(null)}
          >
            <motion.div
              initial={{ opacity: 0, y: 12, scale: 0.975 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.98 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="relative max-w-5xl w-full bg-[#12151C] rounded-[24px] overflow-hidden border border-white/15 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="px-6 py-4 border-b border-white/12 flex items-center justify-between gap-4 text-white">
                <div className="min-w-0">
                  <p className="font-mono text-xs text-[#F0A52B] truncate tabular-nums">
                    0{lightboxIndex + 1} / 0{curatedPosters.length} ·{' '}
                    {lightboxPoster.series}
                  </p>
                  <p className="text-sm font-semibold truncate">
                    {lightboxPoster.title}
                  </p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => stepLightbox(-1)}
                    aria-label={isEn ? 'Previous poster' : '上一张海报'}
                    className="w-8 h-8 rounded-full border border-white/20 hover:border-white/70 hover:bg-white/10 flex items-center justify-center text-white transition-all active:scale-95 cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => stepLightbox(1)}
                    aria-label={isEn ? 'Next poster' : '下一张海报'}
                    className="w-8 h-8 rounded-full border border-white/20 hover:border-white/70 hover:bg-white/10 flex items-center justify-center text-white transition-all active:scale-95 cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setLightboxPosterId(null)}
                    aria-label={isEn ? 'Close lightbox' : '关闭大图预览'}
                    className="ml-1 w-8 h-8 rounded-full border border-white/20 hover:border-white hover:bg-white/10 flex items-center justify-center text-white transition-all active:scale-95 cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>
              <div className="relative bg-black flex items-center justify-center max-h-[75vh] overflow-hidden">
                <img
                  key={lightboxPoster.id}
                  src={lightboxPoster.imageUrl}
                  alt={lightboxPoster.title}
                  referrerPolicy="no-referrer"
                  className="max-h-[75vh] w-auto object-contain"
                />
              </div>
              <div className="px-6 py-3.5 text-xs text-white/70 border-t border-white/12 flex flex-wrap items-center justify-between gap-2">
                <span>{lightboxPoster.note}</span>
                <span className="font-mono text-[11px] text-white/45">
                  {isEn
                    ? 'Use ← / → arrow keys to browse · ESC to close'
                    : '支持 ← / → 方向键连续审阅 · ESC 关闭'}
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
