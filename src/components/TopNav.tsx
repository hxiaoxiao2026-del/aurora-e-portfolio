import { Mail, Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';

const NAV_LINKS = [
  { href: '#cases', label: '核心战役' },
  { href: '#craft', label: '视听展厅' },
  { href: '#methodology', label: 'AI 与方法' },
  { href: '#cloud-ai-teardown', label: '云与 AI 拆解' },
  { href: '#experience', label: '履历' },
];

export function TopNav() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const updateProgress = () => {
      const scrollable =
        document.documentElement.scrollHeight - window.innerHeight;
      if (scrollable <= 0) {
        setScrollProgress(0);
        return;
      }
      setScrollProgress(Math.min(1, Math.max(0, window.scrollY / scrollable)));
    };
    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateProgress);
      window.removeEventListener('resize', updateProgress);
    };
  }, []);

  return (
    <header className="sticky top-0 z-40 bg-white/88 backdrop-blur-xl border-b border-[#E6EDF6]/80">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-[66px] flex items-center justify-between gap-8">
        {/* Zone 1: Editorial single-line signature wordmark */}
        <a
          href="#top"
          className="text-base font-bold tracking-tight text-[#12151C] whitespace-nowrap shrink-0 hover:text-[#1449B8] transition-colors"
        >
          黄友情{' '}
          <span className="font-semibold italic text-[#1449B8]">Aurora</span>
        </a>

        {/* Zone 2: Clean single-line navigation links */}
        <nav aria-label="主导航" className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-[#525D70] hover:text-[#12151C] transition-colors whitespace-nowrap shrink-0 relative py-1 after:content-[''] after:absolute after:inset-x-0 after:bottom-0 after:h-[1.5px] after:bg-[#D4830A] after:scale-x-0 hover:after:scale-x-100 after:origin-left after:transition-transform after:duration-200"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Signature tactile glass-capsule CTA */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#contact"
            className="hidden sm:inline-flex items-center gap-2.5 pl-1 pr-4 py-1 rounded-full tactile-capsule border border-white text-[13px] font-semibold text-[#12151C] transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap shrink-0"
          >
            <span className="tactile-orb w-7 h-7 rounded-full flex items-center justify-center text-white shrink-0">
              <Mail className="w-3.5 h-3.5" />
            </span>
            预约面谈
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-2xl tactile-capsule border border-white text-[#12151C] cursor-pointer"
            aria-label={mobileOpen ? '关闭导航菜单' : '打开导航菜单'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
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

      {/* Compact mobile drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-[#E6EDF6] bg-white/95 backdrop-blur-xl px-5 py-4">
          <nav className="flex flex-col gap-3">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="py-1.5 text-sm font-medium text-[#12151C] hover:text-[#1449B8]"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-[#1449B8] hover:bg-[#0E3791] rounded-full"
            >
              <Mail className="w-3.5 h-3.5" />
              预约面谈
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
