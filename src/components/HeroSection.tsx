import { motion } from 'framer-motion';
import { ArrowRight, CalendarCheck, Dumbbell } from 'lucide-react';
import { BRAND_CONFIG } from '../data/clubData';

interface HeroSectionProps {
  onOpenJoinModal: () => void;
  onOpenTrialModal: () => void;
}

export default function HeroSection({
  onOpenJoinModal,
  onOpenTrialModal,
}: HeroSectionProps) {
  return (
    <section
      id="home"
      className="relative flex min-h-[86vh] lg:min-h-[92vh] w-full items-center overflow-hidden bg-black"
    >
      {/* Full-bleed cinematic gym photography */}
      <div className="absolute inset-0">
        <img
          src="/images/hero-gym.jpg"
          alt={`Athletes training inside ${BRAND_CONFIG.name}`}
          className="h-full w-full object-cover object-center"
        />
        {/* Exact reference-inspired 50% dark overlay + directional vignette for crisp contrast */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, rgba(0,0,0,0.84) 0%, rgba(0,0,0,0.56) 55%, rgba(0,0,0,0.42) 100%)',
          }}
        />
        <div
          className="absolute inset-x-0 bottom-0 h-36"
          style={{
            background: 'linear-gradient(to top, #000000 0%, transparent 100%)',
          }}
        />
      </div>

      {/* Main Content Container */}
      <div className="relative z-10 mx-auto w-full max-w-[1224px] px-4 py-20 lg:px-6 lg:py-28">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="max-w-[820px]"
        >
          {/* Eyebrow */}
          <div className="mb-5 inline-flex items-center gap-3">
            <span className="h-[3px] w-10 bg-[#40C42C]" />
            <span className="font-display text-[13px] tracking-[0.16em] text-[#8CFA7B] uppercase">
              {BRAND_CONFIG.name}
            </span>
          </div>

          {/* Display Headline matching Formula Fitness bold contrast */}
          <h1 className="font-display text-[40px] sm:text-[56px] lg:text-[74px] leading-[1.06] tracking-[-0.02em] text-white uppercase">
            {BRAND_CONFIG.heroHeadlineLine1}
            <span className="block text-[#8CFA7B] mt-1">
              {BRAND_CONFIG.heroHeadlineLine2}
            </span>
          </h1>

          {/* Subheading */}
          <p className="mt-6 max-w-[620px] font-light-ui text-[16px] sm:text-[18px] lg:text-[20px] leading-[1.55] text-[#F2F2F2]">
            {BRAND_CONFIG.heroSubheading}
          </p>

          {/* Primary CTA Buttons */}
          <div className="mt-9 flex flex-wrap items-center gap-3.5 sm:gap-4">
            <button
              type="button"
              onClick={onOpenJoinModal}
              className="btn-ff-light"
            >
              Join Now
              <ArrowRight className="h-4 w-4" />
            </button>

            <a
              href="#programs"
              className="inline-flex items-center justify-center gap-2 rounded-[10px] border border-white/30 bg-black/55 px-7 py-3.5 font-semibold-ui text-[15px] text-white backdrop-blur-sm transition-all duration-200 hover:border-[#40C42C] hover:bg-[#40C42C] hover:text-white"
            >
              <Dumbbell className="h-4 w-4" />
              Explore Programs
            </a>

            <button
              type="button"
              onClick={onOpenTrialModal}
              className="inline-flex items-center justify-center gap-2 rounded-[10px] border border-[#8CFA7B]/60 bg-[#40C42C]/15 px-7 py-3.5 font-semibold-ui text-[15px] text-[#8CFA7B] transition-all duration-200 hover:border-[#40C42C] hover:bg-[#40C42C] hover:text-white cursor-pointer"
            >
              <CalendarCheck className="h-4 w-4" />
              Book a Free Trial
            </button>
          </div>
        </motion.div>

        {/* Bottom Architectural Club Specs Strip */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.25 }}
          className="mt-14 lg:mt-20 grid grid-cols-2 sm:grid-cols-4 gap-4 border-t border-white/15 pt-7"
        >
          {[
            { value: '6 Specialized', label: 'Training Programs' },
            { value: 'Certified', label: 'Personal Coaches' },
            { value: '7 Dedicated', label: 'Performance Zones' },
            { value: '05:30 – 22:30', label: 'Mon–Sat Club Hours' },
          ].map((stat) => (
            <div key={stat.label}>
              <div className="font-display text-[20px] sm:text-[24px] text-white">
                {stat.value}
              </div>
              <div className="mt-0.5 text-[13px] text-[#A3A3A3]">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
