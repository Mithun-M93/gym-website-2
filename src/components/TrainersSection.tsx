import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Award, X, CalendarCheck } from 'lucide-react';
import { InstagramIcon, LinkedinIcon } from './SocialIcons';
import { TRAINERS, TrainerProfile } from '../data/clubData';

interface TrainersSectionProps {
  onBookTrainerTrial: (trainerName: string) => void;
}

export default function TrainersSection({ onBookTrainerTrial }: TrainersSectionProps) {
  const [activeFilter, setActiveFilter] = useState<string>('All');
  const [selectedTrainer, setSelectedTrainer] = useState<TrainerProfile | null>(null);

  const specializationFilters = [
    'All',
    'Strength Training',
    'Muscle Building',
    'Weight Loss',
    'Functional Fitness',
    'Personal Coaching',
  ];

  const visibleTrainers =
    activeFilter === 'All'
      ? TRAINERS
      : TRAINERS.filter((t) => t.specializations.includes(activeFilter));

  return (
    <section id="trainers" className="bg-[#212121] text-white py-20 lg:py-28">
      <div className="mx-auto max-w-[1224px] px-4 lg:px-6">
        {/* Header + Filter Bar */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <div className="mb-4 flex items-center gap-3">
              <span className="h-[4px] w-10 bg-[#40C42C]" />
              <span className="font-display text-[13px] tracking-[0.16em] text-[#8CFA7B] uppercase">
                Personal Trainers
              </span>
            </div>
            <h2 className="font-display text-[36px] sm:text-[48px] leading-[1.12] tracking-[-0.02em] text-white uppercase">
              COACHED BY <span className="text-[#8CFA7B]">PROFESSIONALS.</span>
            </h2>
          </div>

          <p className="max-w-[420px] font-light-ui text-[15px] leading-[1.55] text-[#F2F2F2]/80">
            Editable sample trainer profiles representing certified strength, muscle-building,
            weight-loss, and functional coaches.
          </p>
        </div>

        {/* Specialization Filter Pills */}
        <div className="flex flex-wrap gap-2 mb-10">
          {specializationFilters.map((spec) => {
            const active = activeFilter === spec;
            return (
              <button
                key={spec}
                type="button"
                onClick={() => setActiveFilter(spec)}
                className={`rounded-[8px] px-4 py-2 font-medium-ui text-[13px] transition-all duration-200 cursor-pointer ${
                  active
                    ? 'bg-[#40C42C] text-black font-semibold-ui'
                    : 'bg-[#141414] text-[#F2F2F2] border border-white/15 hover:border-[#5CFA44] hover:text-[#5CFA44]'
                }`}
              >
                {spec}
              </button>
            );
          })}
        </div>

        {/* Trainer Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {visibleTrainers.map((trainer, idx) => (
            <motion.article
              key={trainer.id}
              layout
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              className="group flex flex-col overflow-hidden rounded-[12px] border border-white/12 bg-[#141414] transition-colors hover:border-[#40C42C]"
            >
              {/* Portrait */}
              <div
                className="relative aspect-[3/4] w-full overflow-hidden bg-black cursor-pointer"
                onClick={() => setSelectedTrainer(trainer)}
              >
                <img
                  src={trainer.image}
                  alt={trainer.name}
                  className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-transparent" />
                <div className="absolute bottom-3.5 left-4 right-4 flex items-center justify-between">
                  <span className="rounded-[6px] bg-[#40C42C] px-2.5 py-1 font-display text-[11px] uppercase tracking-wider text-black">
                    {trainer.experience}
                  </span>
                </div>
              </div>

              {/* Info */}
              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <button
                    type="button"
                    onClick={() => setSelectedTrainer(trainer)}
                    className="text-left font-display text-[21px] text-white hover:text-[#8CFA7B] transition-colors cursor-pointer"
                  >
                    {trainer.name}
                  </button>
                  <p className="mt-1 text-[13px] font-medium-ui text-[#8CFA7B]">{trainer.role}</p>

                  {/* Specializations */}
                  <div className="mt-3.5 flex flex-wrap gap-1.5">
                    {trainer.specializations.map((sp) => (
                      <span
                        key={sp}
                        className="rounded-[6px] border border-white/15 bg-black/70 px-2.5 py-1 text-[11px] text-[#F2F2F2]"
                      >
                        {sp}
                      </span>
                    ))}
                  </div>

                  {/* Certifications */}
                  <div className="mt-4 flex items-start gap-2 text-[12px] text-[#A3A3A3]">
                    <Award className="h-4 w-4 shrink-0 text-[#40C42C] mt-0.5" />
                    <span>{trainer.certifications.join(' • ')}</span>
                  </div>
                </div>

                {/* Footer row */}
                <div className="mt-5 pt-4 border-t border-white/10 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <a
                      href={trainer.socials.instagram}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${trainer.name} Instagram`}
                      className="flex h-8 w-8 items-center justify-center rounded-[8px] border border-white/15 text-[#F2F2F2] transition-colors hover:border-[#5CFA44] hover:text-[#5CFA44]"
                    >
                      <InstagramIcon className="h-4 w-4" />
                    </a>
                    <a
                      href={trainer.socials.linkedin}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${trainer.name} LinkedIn`}
                      className="flex h-8 w-8 items-center justify-center rounded-[8px] border border-white/15 text-[#F2F2F2] transition-colors hover:border-[#5CFA44] hover:text-[#5CFA44]"
                    >
                      <LinkedinIcon className="h-4 w-4" />
                    </a>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelectedTrainer(trainer)}
                    className="font-semibold-ui text-[13px] text-white hover:text-[#8CFA7B] transition-colors cursor-pointer"
                  >
                    View Profile →
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Trainer Profile Modal */}
      <AnimatePresence>
        {selectedTrainer && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
            onClick={() => setSelectedTrainer(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="relative grid w-full max-w-[720px] grid-cols-1 md:grid-cols-12 overflow-hidden rounded-[12px] border border-white/15 bg-[#141414] text-white shadow-2xl"
            >
              <button
                type="button"
                aria-label="Close trainer profile"
                onClick={() => setSelectedTrainer(null)}
                className="absolute top-4 right-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-black/75 text-white hover:bg-[#40C42C] hover:text-black cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="md:col-span-5 aspect-[3/4] md:aspect-auto bg-black">
                <img
                  src={selectedTrainer.image}
                  alt={selectedTrainer.name}
                  className="h-full w-full object-cover object-top"
                />
              </div>

              <div className="md:col-span-7 p-6 sm:p-8 flex flex-col justify-between space-y-5">
                <div>
                  <span className="inline-block rounded-[6px] bg-[#40C42C] px-2.5 py-1 font-display text-[11px] uppercase tracking-wider text-black">
                    {selectedTrainer.experience}
                  </span>
                  <h3 className="mt-3 font-display text-[28px] text-white">
                    {selectedTrainer.name}
                  </h3>
                  <p className="text-[14px] font-medium-ui text-[#8CFA7B]">
                    {selectedTrainer.role}
                  </p>
                  <p className="mt-4 text-[15px] leading-[1.6] text-[#F2F2F2]">
                    {selectedTrainer.bio}
                  </p>

                  <div className="mt-5">
                    <div className="text-[12px] font-display uppercase tracking-wider text-[#A3A3A3] mb-2">
                      Specializations
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {selectedTrainer.specializations.map((sp) => (
                        <span
                          key={sp}
                          className="rounded-[6px] border border-white/15 bg-black px-2.5 py-1 text-[12px] text-white"
                        >
                          {sp}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-4">
                    <div className="text-[12px] font-display uppercase tracking-wider text-[#A3A3A3] mb-1.5">
                      Certifications
                    </div>
                    <p className="text-[13px] text-[#F2F2F2]">
                      {selectedTrainer.certifications.join(' • ')}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    const name = selectedTrainer.name;
                    setSelectedTrainer(null);
                    onBookTrainerTrial(name);
                  }}
                  className="btn-ff-green w-full"
                >
                  <CalendarCheck className="h-4 w-4" />
                  Book Session with {selectedTrainer.name.split(' ')[0]}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
