import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, Clock, Signal, X } from 'lucide-react';
import { PROGRAMS, ProgramItem } from '../data/clubData';

interface ProgramsSectionProps {
  onBookProgramTrial: (programTitle: string) => void;
}

export default function ProgramsSection({ onBookProgramTrial }: ProgramsSectionProps) {
  const [selectedProgram, setSelectedProgram] = useState<ProgramItem | null>(null);

  return (
    <section
      id="programs"
      className="bg-black text-white py-20 lg:py-28 bg-architectural-grid"
    >
      <div className="mx-auto max-w-[1224px] px-4 lg:px-6">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 lg:mb-14">
          <div>
            <div className="mb-4 flex items-center gap-3">
              <span className="h-[4px] w-10 bg-[#40C42C]" />
              <span className="font-display text-[13px] tracking-[0.16em] text-[#8CFA7B] uppercase">
                Fitness Programs
              </span>
            </div>
            <h2 className="font-display text-[36px] sm:text-[48px] leading-[1.12] tracking-[-0.02em] text-white uppercase">
              STRUCTURED TRAINING FOR{' '}
              <span className="text-[#8CFA7B]">EVERY GOAL.</span>
            </h2>
          </div>
          <p className="max-w-[420px] font-light-ui text-[15px] sm:text-[16px] leading-[1.55] text-[#A3A3A3]">
            Six goal-focused training tracks led by certified coaches on commercial-grade strength,
            cardio, and functional equipment.
          </p>
        </div>

        {/* 6 Program Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PROGRAMS.map((program, idx) => (
            <motion.article
              key={program.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              className="group flex flex-col overflow-hidden rounded-[12px] border border-white/12 bg-[#141414] transition-colors duration-200 hover:border-[#40C42C]/70"
            >
              {/* Program Image */}
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#212121]">
                <img
                  src={program.image}
                  alt={program.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      'linear-gradient(to top, rgba(0,0,0,0.75) 0%, rgba(0,0,0,0.15) 60%, transparent 100%)',
                  }}
                />
                <span className="absolute top-3.5 left-3.5 rounded-[6px] bg-black/75 border border-white/15 px-3 py-1 font-medium-ui text-[12px] text-[#8CFA7B] backdrop-blur-sm">
                  {program.tagline}
                </span>
              </div>

              {/* Card Body */}
              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <h3 className="font-display text-[22px] text-white group-hover:text-[#8CFA7B] transition-colors">
                    {program.title}
                  </h3>
                  <p className="mt-2.5 text-[15px] leading-[1.55] text-[#A3A3A3]">
                    {program.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between gap-3">
                  <span className="text-[12px] font-medium-ui text-[#A3A3A3]">
                    {program.duration}
                  </span>
                  <button
                    type="button"
                    onClick={() => setSelectedProgram(program)}
                    className="inline-flex items-center gap-1.5 rounded-[10px] bg-white px-4 py-2 font-semibold-ui text-[13px] text-black transition-all duration-200 hover:bg-[#40C42C] hover:text-white cursor-pointer"
                  >
                    Explore More
                    <ArrowUpRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Program Details Modal */}
      <AnimatePresence>
        {selectedProgram && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
            onClick={() => setSelectedProgram(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-[600px] overflow-hidden rounded-[12px] border border-white/15 bg-[#141414] text-white shadow-2xl"
            >
              <button
                type="button"
                aria-label="Close program details"
                onClick={() => setSelectedProgram(null)}
                className="absolute top-4 right-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-black/75 text-white transition-colors hover:bg-[#40C42C] hover:text-black cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="relative h-56 w-full bg-black">
                <img
                  src={selectedProgram.image}
                  alt={selectedProgram.title}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#141414] via-black/30 to-transparent" />
                <div className="absolute bottom-4 left-6 right-6">
                  <span className="text-[12px] font-display tracking-widest text-[#8CFA7B] uppercase">
                    {selectedProgram.tagline}
                  </span>
                  <h3 className="font-display text-[28px] text-white">
                    {selectedProgram.title}
                  </h3>
                </div>
              </div>

              <div className="p-6 space-y-5">
                <p className="text-[15px] leading-[1.6] text-[#F2F2F2]">
                  {selectedProgram.description}
                </p>

                <div className="flex flex-wrap gap-3">
                  <span className="inline-flex items-center gap-1.5 rounded-[8px] border border-white/15 bg-black px-3 py-1.5 text-[13px] text-[#F2F2F2]">
                    <Clock className="h-4 w-4 text-[#40C42C]" />
                    {selectedProgram.duration}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-[8px] border border-white/15 bg-black px-3 py-1.5 text-[13px] text-[#F2F2F2]">
                    <Signal className="h-4 w-4 text-[#40C42C]" />
                    {selectedProgram.level}
                  </span>
                </div>

                <div>
                  <h4 className="font-display text-[13px] uppercase tracking-wider text-[#A3A3A3] mb-3">
                    What You Focus On
                  </h4>
                  <ul className="space-y-2.5">
                    {selectedProgram.highlights.map((hl) => (
                      <li key={hl} className="flex items-start gap-2.5 text-[14px] text-[#F2F2F2]">
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-[#40C42C] mt-0.5" />
                        <span>{hl}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-2 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      const title = selectedProgram.title;
                      setSelectedProgram(null);
                      onBookProgramTrial(title);
                    }}
                    className="btn-ff-green flex-1"
                  >
                    Book a Free Trial
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedProgram(null)}
                    className="rounded-[10px] border border-white/20 px-5 py-3 font-medium-ui text-[14px] text-white hover:border-white cursor-pointer"
                  >
                    Close
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
