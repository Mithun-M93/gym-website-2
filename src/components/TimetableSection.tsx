import { useState } from 'react';
import { motion } from 'framer-motion';
import { Clock, MapPin, Sun, Moon, User } from 'lucide-react';
import { TIMETABLE_SESSIONS, TimetableCategory } from '../data/clubData';

const DAYS = ['All', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'] as const;
const CATEGORIES: TimetableCategory[] = [
  'All',
  'Strength Training',
  'Cardio',
  'Functional Fitness',
  'Group Workouts',
];

export default function TimetableSection() {
  const [selectedDay, setSelectedDay] = useState<(typeof DAYS)[number]>('All');
  const [selectedCategory, setSelectedCategory] = useState<TimetableCategory>('All');
  const [selectedPeriod, setSelectedPeriod] = useState<'All' | 'Morning' | 'Evening'>('All');

  const filtered = TIMETABLE_SESSIONS.filter((s) => {
    const matchDay = selectedDay === 'All' || s.day === selectedDay;
    const matchCat = selectedCategory === 'All' || s.category === selectedCategory;
    const matchPeriod = selectedPeriod === 'All' || s.period === selectedPeriod;
    return matchDay && matchCat && matchPeriod;
  });

  return (
    <section
      id="timetable"
      className="bg-black text-white py-20 lg:py-28 bg-architectural-grid"
    >
      <div className="mx-auto max-w-[1224px] px-4 lg:px-6">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <div className="mb-4 flex items-center gap-3">
              <span className="h-[4px] w-10 bg-[#40C42C]" />
              <span className="font-display text-[13px] tracking-[0.16em] text-[#8CFA7B] uppercase">
                Weekly Class Timetable
              </span>
            </div>
            <h2 className="font-display text-[36px] sm:text-[48px] leading-[1.12] tracking-[-0.02em] text-white uppercase">
              TRAIN ON <span className="text-[#8CFA7B]">SCHEDULE.</span>
            </h2>
          </div>

          <p className="max-w-[430px] font-light-ui text-[15px] leading-[1.55] text-[#A3A3A3]">
            Editable sample morning & evening class timings across Strength, Cardio, Functional
            Fitness, and Group Workouts.
          </p>
        </div>

        {/* Filters */}
        <div className="rounded-[12px] border border-white/12 bg-[#141414] p-4 sm:p-5 mb-8 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-4">
            {/* Day selector */}
            <div className="flex flex-wrap gap-1.5">
              {DAYS.map((day) => (
                <button
                  key={day}
                  type="button"
                  onClick={() => setSelectedDay(day)}
                  className={`rounded-[8px] px-3.5 py-2 font-medium-ui text-[13px] transition-colors cursor-pointer ${
                    selectedDay === day
                      ? 'bg-[#40C42C] text-black font-semibold-ui'
                      : 'bg-black text-[#F2F2F2] border border-white/10 hover:border-[#5CFA44]'
                  }`}
                >
                  {day}
                </button>
              ))}
            </div>

            {/* Morning / Evening Toggle */}
            <div className="flex items-center gap-1.5 rounded-[8px] bg-black p-1 border border-white/10">
              {(['All', 'Morning', 'Evening'] as const).map((period) => (
                <button
                  key={period}
                  type="button"
                  onClick={() => setSelectedPeriod(period)}
                  className={`inline-flex items-center gap-1.5 rounded-[6px] px-3 py-1.5 text-[12px] font-medium-ui transition-colors cursor-pointer ${
                    selectedPeriod === period
                      ? 'bg-white text-black font-semibold-ui'
                      : 'text-[#A3A3A3] hover:text-white'
                  }`}
                >
                  {period === 'Morning' && <Sun className="h-3.5 w-3.5 text-[#40C42C]" />}
                  {period === 'Evening' && <Moon className="h-3.5 w-3.5 text-[#8CFA7B]" />}
                  {period}
                </button>
              ))}
            </div>
          </div>

          {/* Category Pills */}
          <div className="flex flex-wrap gap-2 pt-2 border-t border-white/10">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-[8px] px-3.5 py-1.5 text-[12px] font-medium-ui transition-colors cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-white text-black font-semibold-ui'
                    : 'bg-black/60 text-[#A3A3A3] border border-white/10 hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Schedule Grid (Clean cards for both desktop & mobile readability) */}
        {filtered.length === 0 ? (
          <div className="rounded-[12px] border border-white/12 bg-[#141414] p-10 text-center">
            <p className="text-[16px] text-[#A3A3A3]">
              No sample sessions match the selected filters. Try selecting &ldquo;All&rdquo; days or
              categories.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filtered.map((session, idx) => (
              <motion.div
                key={session.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.3, delay: Math.min(idx * 0.03, 0.25) }}
                className="flex flex-col justify-between rounded-[12px] border border-white/12 bg-[#141414] p-5 transition-colors hover:border-[#40C42C]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-[6px] bg-[#40C42C] px-2.5 py-1 font-display text-[12px] uppercase text-black">
                      {session.day} • {session.period}
                    </span>
                    <span className="rounded-[6px] border border-white/15 bg-black px-2.5 py-1 text-[11px] font-medium-ui text-[#8CFA7B]">
                      {session.category}
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-[20px] text-white">
                    {session.className}
                  </h3>

                  <div className="mt-3 space-y-1.5 text-[13px] text-[#F2F2F2]/85">
                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4 text-[#40C42C] shrink-0" />
                      <span>{session.time}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <User className="h-4 w-4 text-[#40C42C] shrink-0" />
                      <span>Coach: {session.coach}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="h-4 w-4 text-[#40C42C] shrink-0" />
                      <span>{session.zone}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
