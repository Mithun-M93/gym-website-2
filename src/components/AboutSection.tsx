import { useState } from 'react';
import { motion } from 'framer-motion';
import { Compass, Target, Eye, Award, Building2 } from 'lucide-react';
import { BRAND_CONFIG } from '../data/clubData';

const ABOUT_PILLARS = [
  {
    id: 'story',
    title: 'Our Story',
    icon: Compass,
    heading: 'Built Around Discipline & Community',
    copy: `${BRAND_CONFIG.name} was created to replace crowded, unguided gym floors with an inspiring performance environment where every member has clear direction, clean facilities, and supportive coaching.`,
  },
  {
    id: 'mission',
    title: 'Our Mission',
    icon: Target,
    heading: 'Stronger, Healthier, More Confident',
    copy: 'Our mission is to create a motivating environment where everyone—from first-time lifters to seasoned athletes—can work consistently towards measurable strength, stamina, and lifelong confidence.',
  },
  {
    id: 'vision',
    title: 'Our Vision',
    icon: Eye,
    heading: 'Fitness as a Sustainable Lifestyle',
    copy: 'We envision a community-driven fitness culture where structured programming, sound movement mechanics, and smart recovery make daily training something you look forward to.',
  },
  {
    id: 'training',
    title: 'Professional Training',
    icon: Award,
    heading: 'Guidance Backed by Credentials',
    copy: 'Our certified personal trainers focus on safe biomechanics, progressive overload, and individualized feedback so every session moves you closer to your personal goals.',
  },
  {
    id: 'facilities',
    title: 'Modern Facilities',
    icon: Building2,
    heading: 'Purpose-Built Training Zones',
    copy: 'From calibrated free weights and selectorized strength stations to turf sled lanes, curved cardio machines, and hygienic locker suites, every square foot is engineered for performance.',
  },
];

export default function AboutSection() {
  const [activePillar, setActivePillar] = useState(ABOUT_PILLARS[0].id);
  const selected = ABOUT_PILLARS.find((p) => p.id === activePillar) ?? ABOUT_PILLARS[0];

  return (
    <section
      id="about"
      className="bg-[#F3F3F3] text-[#0A1015] py-20 lg:py-28 bg-architectural-grid-light"
    >
      <div className="mx-auto max-w-[1224px] px-4 lg:px-6">
        {/* Top Row: Editorial Heading + Lead Narrative */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-6"
          >
            <div className="mb-4 flex items-center gap-3">
              <span className="h-[4px] w-10 bg-[#40C42C]" />
              <span className="font-display text-[13px] tracking-[0.16em] text-[#495867] uppercase">
                About Us
              </span>
            </div>

            <h2 className="font-display text-[36px] sm:text-[48px] lg:text-[54px] leading-[1.1] tracking-[-0.02em] text-black uppercase">
              MORE THAN JUST <span className="text-[#40C42C]">A GYM.</span>
            </h2>

            <div className="mt-6 space-y-4 font-light-ui text-[16px] sm:text-[18px] leading-[1.6] text-[#363636]">
              <p>
                At {BRAND_CONFIG.name}, we believe fitness is a lifestyle. Our mission is to
                create a motivating environment where everyone can work towards becoming stronger,
                healthier, and more confident.
              </p>
              <p>
                With modern fitness equipment, experienced trainers, and structured workout
                programs, we help individuals achieve their fitness goals.
              </p>
            </div>

            {/* Interactive Pillar Tabs */}
            <div className="mt-8 flex flex-wrap gap-2">
              {ABOUT_PILLARS.map((pillar) => {
                const Icon = pillar.icon;
                const isActive = pillar.id === activePillar;
                return (
                  <button
                    key={pillar.id}
                    type="button"
                    onClick={() => setActivePillar(pillar.id)}
                    className={`inline-flex items-center gap-2 rounded-[10px] px-4 py-2.5 font-medium-ui text-[13px] sm:text-[14px] transition-all duration-200 cursor-pointer ${
                      isActive
                        ? 'bg-black text-white shadow-sm'
                        : 'bg-white text-[#363636] border border-[#DADCE0] hover:border-[#40C42C] hover:text-black'
                    }`}
                  >
                    <Icon
                      className={`h-4 w-4 ${isActive ? 'text-[#5CFA44]' : 'text-[#40C42C]'}`}
                    />
                    {pillar.title}
                  </button>
                );
              })}
            </div>

            {/* Active Pillar Detail Card */}
            <motion.div
              key={selected.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25 }}
              className="mt-5 rounded-[12px] border border-[#DADCE0] bg-white p-6"
            >
              <div className="flex items-center gap-2.5 text-[#40C42C] font-display text-[13px] uppercase tracking-wider">
                <selected.icon className="h-4 w-4" />
                {selected.title}
              </div>
              <h3 className="mt-2 font-display text-[22px] text-black">
                {selected.heading}
              </h3>
              <p className="mt-2 text-[15px] leading-[1.6] text-[#495867]">
                {selected.copy}
              </p>
            </motion.div>
          </motion.div>

          {/* Right Column: Architectural Club Photo + Quick Pillars Grid */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-6 space-y-5"
          >
            <div className="group relative overflow-hidden rounded-[12px] bg-black aspect-[16/10]">
              <img
                src="/images/about-club.jpg"
                alt={`${BRAND_CONFIG.name} modern workout floor`}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4">
                <div>
                  <span className="inline-block rounded-[6px] bg-[#40C42C] px-2.5 py-1 font-display text-[11px] uppercase tracking-wider text-black">
                    Performance Environment
                  </span>
                  <p className="mt-2 font-display text-[20px] text-white">
                    Structured Training. Modern Equipment. Real Accountability.
                  </p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="rounded-[12px] bg-black p-6 text-white">
                <span className="font-display text-[12px] tracking-[0.14em] text-[#8CFA7B] uppercase">
                  Professional Training
                </span>
                <p className="mt-2 text-[14px] leading-[1.55] text-[#F2F2F2]">
                  Certified coaches guiding form, progression, and recovery for every fitness goal.
                </p>
              </div>
              <div className="rounded-[12px] border border-[#DADCE0] bg-white p-6 text-[#0A1015]">
                <span className="font-display text-[12px] tracking-[0.14em] text-[#40C42C] uppercase">
                  Modern Facilities
                </span>
                <p className="mt-2 text-[14px] leading-[1.55] text-[#495867]">
                  Dedicated strength, cardio, turf, and private coaching spaces kept spotless daily.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
