import { motion } from 'framer-motion';
import { Check, Sparkles, Info } from 'lucide-react';
import { BRAND_CONFIG, MEMBERSHIP_PLANS } from '../data/clubData';

interface MembershipSectionProps {
  onSelectPlan: (planId: string) => void;
}

export default function MembershipSection({ onSelectPlan }: MembershipSectionProps) {
  return (
    <section id="membership" className="bg-white text-[#0A1015] py-20 lg:py-28">
      <div className="mx-auto max-w-[1224px] px-4 lg:px-6">
        {/* Heading */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 lg:mb-14">
          <div>
            <div className="mb-4 flex items-center gap-3">
              <span className="h-[4px] w-10 bg-[#40C42C]" />
              <span className="font-display text-[13px] tracking-[0.16em] text-[#495867] uppercase">
                Membership Plans
              </span>
            </div>
            <h2 className="font-display text-[36px] sm:text-[48px] leading-[1.12] tracking-[-0.02em] text-black uppercase">
              INVEST IN YOUR <span className="text-[#40C42C]">STRENGTH.</span>
            </h2>
          </div>

          <div className="inline-flex items-start gap-2.5 rounded-[10px] border border-[#DADCE0] bg-[#F3F3F3] px-4 py-3 max-w-[430px]">
            <Info className="h-4 w-4 shrink-0 text-[#40C42C] mt-0.5" />
            <p className="text-[13px] leading-[1.45] text-[#495867]">
              <strong>Sample Plans:</strong> Rates shown below are illustrative placeholder pricing
              for {BRAND_CONFIG.name} and can be adjusted anytime.
            </p>
          </div>
        </div>

        {/* 4 Membership Tiers */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 items-stretch">
          {MEMBERSHIP_PLANS.map((plan, idx) => {
            const isPopular = Boolean(plan.popular);
            return (
              <motion.div
                key={plan.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                className={`relative flex flex-col justify-between rounded-[12px] p-7 transition-transform duration-200 hover:-translate-y-1 ${
                  isPopular
                    ? 'bg-black text-white border-2 border-[#40C42C] shadow-xl'
                    : 'bg-[#F3F3F3] text-[#0A1015] border border-[#DADCE0]'
                }`}
              >
                {isPopular && (
                  <div className="absolute -top-3.5 left-6 inline-flex items-center gap-1.5 rounded-[6px] bg-[#40C42C] px-3 py-1 font-display text-[11px] tracking-wider text-black uppercase">
                    <Sparkles className="h-3.5 w-3.5" />
                    Most Popular
                  </div>
                )}

                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`font-display text-[15px] tracking-[0.12em] uppercase ${
                        isPopular ? 'text-[#8CFA7B]' : 'text-[#495867]'
                      }`}
                    >
                      {plan.tier}
                    </span>
                    <span
                      className={`rounded-[6px] px-2.5 py-1 text-[12px] font-semibold-ui ${
                        isPopular
                          ? 'bg-white/10 text-white'
                          : 'bg-white text-[#363636] border border-[#DADCE0]'
                      }`}
                    >
                      {plan.duration}
                    </span>
                  </div>

                  <div className="mt-5 flex items-baseline gap-2">
                    <span className="font-display text-[42px] leading-none tracking-tight">
                      {plan.samplePrice}
                    </span>
                  </div>
                  <p
                    className={`mt-2 text-[12px] ${
                      isPopular ? 'text-[#A3A3A3]' : 'text-[#6E6E6E]'
                    }`}
                  >
                    {plan.perMonthNote}
                  </p>

                  <div
                    className={`my-6 h-px w-full ${
                      isPopular ? 'bg-white/15' : 'bg-[#DADCE0]'
                    }`}
                  />

                  <ul className="space-y-3.5">
                    {plan.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5 text-[14px] leading-[1.45]">
                        <span
                          className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
                            isPopular
                              ? 'bg-[#40C42C]/20 text-[#5CFA44]'
                              : 'bg-[#40C42C]/15 text-[#40C42C]'
                          }`}
                        >
                          <Check className="h-3.5 w-3.5" />
                        </span>
                        <span className={isPopular ? 'text-[#F2F2F2]' : 'text-[#363636]'}>
                          {feat}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectPlan(plan.id)}
                  className={`mt-8 w-full rounded-[10px] py-3.5 font-semibold-ui text-[14px] tracking-wide transition-all duration-200 cursor-pointer ${
                    isPopular
                      ? 'bg-[#40C42C] text-black hover:bg-[#5CFA44]'
                      : 'bg-black text-white hover:bg-[#40C42C] hover:text-white'
                  }`}
                >
                  {plan.ctaLabel}
                </button>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
