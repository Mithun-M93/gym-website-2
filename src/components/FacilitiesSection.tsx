import { motion } from 'framer-motion';
import { ShieldCheck } from 'lucide-react';
import { FACILITIES } from '../data/clubData';

export default function FacilitiesSection() {
  return (
    <section id="facilities" className="bg-[#F2F2F2] text-[#0A1015] py-20 lg:py-28">
      <div className="mx-auto max-w-[1224px] px-4 lg:px-6">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 lg:mb-14">
          <div>
            <div className="mb-4 flex items-center gap-3">
              <span className="h-[4px] w-10 bg-[#40C42C]" />
              <span className="font-display text-[13px] tracking-[0.16em] text-[#495867] uppercase">
                Gym Facilities
              </span>
            </div>
            <h2 className="font-display text-[36px] sm:text-[48px] leading-[1.12] tracking-[-0.02em] text-black uppercase">
              BUILT FOR <span className="text-[#40C42C]">PERFORMANCE.</span>
            </h2>
          </div>

          <div className="inline-flex items-center gap-2.5 rounded-[10px] border border-[#DADCE0] bg-white px-4 py-3 text-[13px] text-[#363636]">
            <ShieldCheck className="h-5 w-5 text-[#40C42C] shrink-0" />
            <span>7 dedicated training & recovery zones maintained to club hygiene standards</span>
          </div>
        </div>

        {/* Rich Visual Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {FACILITIES.map((facility, idx) => {
            const isWide = facility.span === 'wide';
            return (
              <motion.div
                key={facility.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: idx * 0.04 }}
                className={`group relative overflow-hidden rounded-[12px] bg-black ${
                  isWide ? 'lg:col-span-2 aspect-[16/9] lg:aspect-[21/10]' : 'aspect-[4/3]'
                }`}
              >
                <img
                  src={facility.image}
                  alt={facility.title}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div
                  className="absolute inset-0 transition-opacity duration-300"
                  style={{
                    background:
                      'linear-gradient(to top, rgba(0,0,0,0.88) 0%, rgba(0,0,0,0.38) 52%, rgba(0,0,0,0.12) 100%)',
                  }}
                />

                {/* Overlay Content */}
                <div className="absolute inset-0 flex flex-col justify-between p-6">
                  <div className="flex items-center justify-between">
                    <span className="rounded-[6px] bg-black/75 border border-white/15 px-3 py-1 font-display text-[11px] uppercase tracking-wider text-[#8CFA7B] backdrop-blur-sm">
                      0{idx + 1} • {facility.subtitle}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-display text-[22px] sm:text-[26px] text-white group-hover:text-[#8CFA7B] transition-colors">
                      {facility.title}
                    </h3>
                    <p className="mt-1.5 max-w-[540px] text-[14px] leading-[1.5] text-[#F2F2F2]/90">
                      {facility.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
