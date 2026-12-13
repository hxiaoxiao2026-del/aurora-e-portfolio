import { ArrowUp, Mail, Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useState } from 'react';
import { useLanguage } from '../i18n/LanguageContext';

const NAV_LINKS = [
  { href: '#cases', id: 'cases', labelZh: '核心战役', labelEn: 'Campaigns' },
  { href: '#craft', id: 'craft', labelZh: '视听展厅', labelEn: 'Visual Craft' },
  {
    href: '#narrative',
    id: 'narrative',
    labelZh: '三端转译',
    labelEn: '3-Audience',
  },
  {
    href: '#methodology',
    id: 'methodology',
    labelZh: 'AI 与方法',
    labelEn: 'AI & Method',
  },
  {
    href: '#cloud-ai-teardown',
    id: 'cloud-ai-teardown',
    labelZh: '云与 AI 拆解',
    labelEn: 'Cloud & AI',
  },
  { href: '#experience', id: 'experience', labelZh: '履历', labelEn: 'Career' },
];

export function TopNav() {
  const { lang, setLang } = useLanguage();
  const isEn = lang === 'en';
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isScrolled, setIsScrolled] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [activeSectionId, setActiveSectionId] = useState<string>('');

  useEffect(() => {
    const updateScroll = () => {
      const y = window.scrollY;
      setIsScrolled(y > 16);
      setShowBackToTop(y > 640);
      const scrollable =
        document.documentElement.scrollHeight - window.innerHeight;
      if (scrollable <= 0) {
        setScrollProgress(0);
        return;
      }
      setScrollProgress(Math.min(1, Math.max(0, y / scrollable)));
    };
    updateScroll();
    window.addEventListener('scroll', updateScroll, { passive: true });
    window.addEventListener('resize', updateScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateScroll);
      window.removeEventListener('resize', updateScroll);
    };
  }, []);

  // Active section scroll-spy for spatial orientation
  useEffect(() => {
    const sectionIds = ['top', ...NAV_LINKS.map((link) => link.id), 'contact'];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          const id = visible[0].target.id;
          setActiveSectionId(
            NAV_LINKS.some((link) => link.id === id) ? id : ''
          );
        }
      },
      {
        rootMargin: '-28% 0px -56% 0px',
        threshold: [0.05, 0.2, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <header
        className={`sticky top-0 z-40 transition-all duration-300 backdrop-blur-xl border-b ${
          isScrolled
            ? 'bg-white/92 border-[#DCE6F5] shadow-[0_8px_28px_-18px_rgba(20,56,128,0.16)]'
            : 'bg-white/82 border-[#E6EDF6]/70'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-8 h-[66px] flex items-center justify-between gap-4 lg:gap-8">
          {/* Zone 1: Editorial single-line signature wordmark */}
          <a
            href="#top"
            className="text-base font-bold tracking-tight text-[#12151C] whitespace-nowrap shrink-0 hover:text-[#1449B8] transition-colors"
          >
            {isEn ? (
              <>
                Aurora{' '}
                <span className="font-semibold italic text-[#1449B8]">
                  Huang
                </span>
              </>
            ) : (
              <>
                黄友情{' '}
                <span className="font-semibold italic text-[#1449B8]">
                  Aurora
                </span>
              </>
            )}
          </a>

          {/* Zone 2: Clean single-line navigation links with live active indicator */}
          <nav
            aria-label={isEn ? 'Primary Navigation' : '主导航'}
            className="hidden lg:flex items-center gap-5 xl:gap-7"
          >
            {NAV_LINKS.map((item) => {
              const isActive = activeSectionId === item.id;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? 'location' : undefined}
                  className={`text-sm transition-colors whitespace-nowrap shrink-0 relative py-1 after:content-[''] after:absolute after:inset-x-0 after:bottom-0 after:h-[1.5px] after:bg-[#D4830A] after:origin-left after:transition-transform after:duration-200 ${
                    isActive
                      ? 'font-semibold text-[#12151C] after:scale-x-100'
                      : 'font-medium text-[#525D70] hover:text-[#12151C] after:scale-x-0 hover:after:scale-x-100'
                  }`}
                >
                  {isEn ? item.labelEn : item.labelZh}
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Language pill switch (matching reference) + tactile glass-capsule CTA */}
          <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
            <div
              role="group"
              aria-label={isEn ? 'Language switch' : '中英文切换'}
              className="inline-flex items-center p-[3px] rounded-full bg-white border border-[#E3ECF7] shadow-[0_4px_14px_-6px_rgba(20,56,128,0.16)] shrink-0"
            >
              <button
                type="button"
                onClick={() => setLang('zh')}
                aria-pressed={!isEn}
                className={`px-3 py-1 rounded-full text-xs font-semibold transition-all duration-200 cursor-pointer whitespace-nowrap ${
                  !isEn
                    ? 'bg-[#1449B8] text-white shadow-[0_4px_12px_-4px_rgba(20,73,184,0.55)]'
                    : 'text-[#525D70] hover:text-[#12151C]'
                }`}
              >
                中文
              </button>
              <button
                type="button"
                onClick={() => setLang('en')}
                aria-pressed={isEn}
                className={`px-3 py-1 rounded-full text-xs font-semibold transition-all duration-200 cursor-pointer whitespace-nowrap ${
                  isEn
                    ? 'bg-[#1449B8] text-white shadow-[0_4px_12px_-4px_rgba(20,73,184,0.55)]'
                    : 'text-[#525D70] hover:text-[#12151C]'
                }`}
              >
                EN
              </button>
            </div>

            <a
              href="#contact"
              className="hidden sm:inline-flex items-center gap-2.5 pl-1 pr-4 py-1 rounded-full tactile-capsule border border-white text-[13px] font-semibold text-[#12151C] transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98] whitespace-nowrap shrink-0"
            >
              <span className="tactile-orb w-7 h-7 rounded-full flex items-center justify-center text-white shrink-0">
                <Mail className="w-3.5 h-3.5" />
              </span>
              {isEn ? 'Book a Chat' : '预约面谈'}
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-2xl tactile-capsule border border-white text-[#12151C] cursor-pointer active:scale-95 transition-transform"
              aria-label={
                mobileOpen
                  ? isEn
                    ? 'Close navigation menu'
                    : '关闭导航菜单'
                  : isEn
                    ? 'Open navigation menu'
                    : '打开导航菜单'
              }
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? (
                <X className="w-4 h-4" />
              ) : (
                <Menu className="w-4 h-4" />
              )}
            </button>
          </div>
        </div>

        {/* Hairline reading progress indicator (compositor-only transform) */}
        <div
          aria-hidden="true"
          className="h-[2px] w-full bg-transparent overflow-hidden"
        >
          <div
            className="h-full w-full origin-left bg-gradient-to-r from-[#1449B8] to-[#D4830A] transition-transform duration-100 ease-out"
            style={{ transform: `scaleX(${scrollProgress})` }}
          />
        </div>

        {/* Smooth mobile drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="lg:hidden overflow-hidden border-t border-[#E6EDF6] bg-white/96 backdrop-blur-xl"
            >
              <nav className="flex flex-col gap-2 px-5 py-4">
                {NAV_LINKS.map((item) => {
                  const isActive = activeSectionId === item.id;
                  return (
                    <a
                      key={item.href}
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className={`py-2 px-3 rounded-xl text-sm transition-colors ${
                        isActive
                          ? 'bg-[#F3F7FD] font-semibold text-[#1449B8]'
                          : 'font-medium text-[#12151C] hover:bg-[#F7FAFF] hover:text-[#1449B8]'
                      }`}
                    >
                      {isEn ? item.labelEn : item.labelZh}
                    </a>
                  );
                })}
                <a
                  href="#contact"
                  onClick={() => setMobileOpen(false)}
                  className="mt-2 inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-[#1449B8] hover:bg-[#0E3791] rounded-full transition-colors"
                >
                  <Mail className="w-3.5 h-3.5" />
                  {isEn ? 'Book a Chat' : '预约面谈'}
                </a>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Quiet Glass-Ceramic Back-to-Top Capsule */}
      <AnimatePresence>
        {showBackToTop && (
          <motion.button
            type="button"
            initial={{ opacity: 0, y: 12, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.92 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            onClick={handleBackToTop}
            aria-label={isEn ? 'Back to top' : '返回页面顶部'}
            className="fixed bottom-6 right-5 sm:bottom-8 sm:right-8 z-30 w-11 h-11 rounded-full tactile-capsule border border-white flex items-center justify-center text-[#12151C] hover:text-[#1449B8] hover:-translate-y-0.5 active:scale-95 transition-all cursor-pointer"
          >
            <ArrowUp className="w-4 h-4" />
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
}
