import { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { BRAND_CONFIG, NAV_LINKS } from '../data/clubData';

interface NavbarProps {
  onOpenJoinModal: (defaultPlanId?: string) => void;
  onOpenTrialModal: () => void;
}

export function BrandLogo() {
  if (BRAND_CONFIG.logoUrl) {
    return (
      <img
        src={BRAND_CONFIG.logoUrl}
        alt={BRAND_CONFIG.name}
        className="h-9 w-auto object-contain"
      />
    );
  }

  return (
    <div className="flex items-center gap-2.5 select-none">
      {/* Minimal architectural athletic mark — swap via BRAND_CONFIG.logoUrl anytime */}
      <div className="flex h-9 w-9 items-center justify-center rounded-[8px] bg-[#40C42C] text-black">
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M3.5 19V5H7.2L12 12.2L16.8 5H20.5V19H17V10.6L12.8 16.8H11.2L7 10.6V19H3.5Z"
            fill="currentColor"
          />
        </svg>
      </div>
      <div className="flex flex-col leading-none">
        <span className="font-display text-[17px] tracking-tight text-white">
          {BRAND_CONFIG.shortName}
        </span>
        <span className="text-[9px] font-semibold tracking-[0.2em] text-[#8CFA7B] uppercase mt-0.5">
          {BRAND_CONFIG.tagline}
        </span>
      </div>
    </div>
  );
}

export default function Navbar({ onOpenJoinModal, onOpenTrialModal }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-colors duration-200 border-b ${
        scrolled
          ? 'bg-black/95 backdrop-blur-md border-white/15'
          : 'bg-black border-white/10'
      }`}
    >
      <div className="mx-auto flex h-[64px] max-w-[1240px] items-center justify-between px-4 lg:px-6">
        <a href="#home" aria-label={BRAND_CONFIG.name} className="shrink-0">
          <BrandLogo />
        </a>

        {/* Desktop Nav */}
        <nav className="hidden xl:flex items-center gap-[26px]" aria-label="Primary Navigation">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="font-medium-ui text-[15px] leading-[1.5] text-white transition-colors duration-200 hover:text-[#5CFA44]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right Actions */}
        <div className="hidden xl:flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => onOpenJoinModal()}
            className="inline-flex items-center gap-1.5 rounded-[10px] bg-white px-5 py-2.5 font-semibold-ui text-[13px] tracking-wide text-black transition-all duration-200 hover:bg-[#40C42C] hover:text-white cursor-pointer"
          >
            JOIN NOW
            <ArrowUpRight className="h-4 w-4" />
          </button>
        </div>

        {/* Mobile Hamburger */}
        <div className="flex xl:hidden items-center gap-2.5">
          <button
            type="button"
            onClick={() => onOpenJoinModal()}
            className="rounded-[8px] bg-[#40C42C] px-3.5 py-2 font-semibold-ui text-[12px] text-black transition-colors hover:bg-[#5CFA44] cursor-pointer"
          >
            JOIN NOW
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="flex h-10 w-10 items-center justify-center rounded-[8px] border border-white/15 bg-[#1A1A1A] text-white transition-colors hover:border-[#5CFA44] hover:text-[#5CFA44] cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22 }}
            className="xl:hidden overflow-hidden border-t border-white/10 bg-black"
          >
            <nav className="mx-auto flex max-w-[1240px] flex-col px-4 py-4 space-y-1">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={handleLinkClick}
                  className="rounded-[8px] px-3 py-2.5 font-medium-ui text-[15px] text-white transition-colors hover:bg-[#1A1A1A] hover:text-[#5CFA44]"
                >
                  {item.label}
                </a>
              ))}
              <div className="grid grid-cols-2 gap-2.5 pt-3 border-t border-white/10">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenJoinModal();
                  }}
                  className="rounded-[10px] bg-white py-3 font-semibold-ui text-[13px] text-black transition-colors hover:bg-[#40C42C] hover:text-white cursor-pointer"
                >
                  JOIN NOW
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenTrialModal();
                  }}
                  className="rounded-[10px] border border-white/25 bg-[#1A1A1A] py-3 font-semibold-ui text-[13px] text-white transition-colors hover:border-[#40C42C] hover:text-[#8CFA7B] cursor-pointer"
                >
                  FREE TRIAL
                </button>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
