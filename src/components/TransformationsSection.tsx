import { motion } from 'framer-motion';
import { Quote, Trophy, ShieldAlert } from 'lucide-react';
import { TRANSFORMATIONS } from '../data/clubData';

export default function TransformationsSection() {
  return (
    <section id="transformations" className="bg-white text-[#0A1015] py-20 lg:py-28">
      <div className="mx-auto max-w-[1224px] px-4 lg:px-6">
        {/* Heading */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div>
            <div className="mb-4 flex items-center gap-3">
              <span className="h-[4px] w-10 bg-[#40C42C]" />
              <span className="font-display text-[13px] tracking-[0.16em] text-[#495867] uppercase">
                Member Stories & Results
              </span>
            </div>
            <h2 className="font-display text-[36px] sm:text-[48px] leading-[1.12] tracking-[-0.02em] text-black uppercase">
              REAL PEOPLE. <span className="text-[#40C42C]">REAL RESULTS.</span>
            </h2>
          </div>

          <div className="inline-flex items-start gap-2.5 rounded-[10px] border border-[#DADCE0] bg-[#F3F3F3] px-4 py-3 max-w-[430px]">
            <ShieldAlert className="h-4 w-4 shrink-0 text-[#40C42C] mt-0.5" />
            <p className="text-[12px] leading-[1.45] text-[#495867]">
              <strong>Permission & Privacy Note:</strong> Profiles below are sample placeholders.
              Before-and-after or progress photographs should only be published with explicit
              member consent.
            </p>
          </div>
        </div>

        {/* Stories Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {TRANSFORMATIONS.map((story, idx) => (
            <motion.article
              key={story.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
              className="group flex flex-col overflow-hidden rounded-[12px] border border-[#DADCE0] bg-[#F3F3F3] transition-shadow hover:shadow-xl"
            >
              {/* Progress Photo */}
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-black">
                <img
                  src={story.image}
                  alt={story.memberName}
                  className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent" />
                <div className="absolute bottom-3.5 left-4 right-4 flex items-center justify-between gap-2">
                  <span className="rounded-[6px] bg-[#40C42C] px-2.5 py-1 font-display text-[11px] uppercase tracking-wider text-black">
                    {story.timeframe}
                  </span>
                  <span className="rounded-[6px] bg-black/75 px-2.5 py-1 text-[11px] text-white backdrop-blur-sm">
                    {story.program}
                  </span>
                </div>
              </div>

              {/* Story Body */}
              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <div className="flex items-center gap-2 text-[#40C42C] font-display text-[13px] uppercase tracking-wide">
                    <Trophy className="h-4 w-4" />
                    <span>{story.achievement}</span>
                  </div>

                  {/* Metrics Row */}
                  <div className="mt-4 grid grid-cols-3 gap-2 rounded-[10px] bg-white p-3 border border-[#DADCE0]">
                    {story.metrics.map((m) => (
                      <div key={m.label} className="text-center">
                        <div className="font-display text-[15px] text-black">{m.value}</div>
                        <div className="text-[11px] text-[#6E6E6E]">{m.label}</div>
                      </div>
                    ))}
                  </div>

                  {/* Testimonial */}
                  <div className="mt-5 flex items-start gap-2.5">
                    <Quote className="h-5 w-5 shrink-0 text-[#40C42C] mt-0.5" />
                    <p className="text-[14px] leading-[1.6] text-[#363636] italic">
                      &ldquo;{story.quote}&rdquo;
                    </p>
                  </div>
                </div>

                <div className="mt-5 pt-4 border-t border-[#DADCE0] flex items-center justify-between">
                  <span className="font-display text-[15px] text-black">{story.memberName}</span>
                  <span className="text-[12px] font-medium-ui text-[#495867]">Verified Feedback</span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
