// ============================================================================
// MITHUNS GYM — Centralized Editable Club Configuration & Sample Data
// Edit brand identity, sample pricing, trainers, timetable, and contact
// placeholders here without touching component code.
// ============================================================================

export const BRAND_CONFIG = {
  name: 'MITHUNS GYM',
  shortName: 'MITHUNS',
  tagline: 'GYM',
  // Set logoUrl to an image path (e.g. '/images/logo.png') to replace the SVG emblem
  logoUrl: '' as string,
  heroHeadlineLine1: 'BUILD YOUR BODY.',
  heroHeadlineLine2: 'TRANSFORM YOUR LIFE.',
  heroSubheading:
    'Your fitness journey starts here. Experience professional coaching, modern equipment, and personalized training programs designed to help you achieve your goals.',
  whatsappNumber: '919876543210', // Placeholder WhatsApp number (digits only with country code)
  whatsappDefaultMessage:
    'Hi MITHUNS GYM, I would like to know more about memberships and booking a free trial.',
};

export interface NavLinkItem {
  label: string;
  href: string;
}

export const NAV_LINKS: NavLinkItem[] = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Programs', href: '#programs' },
  { label: 'Membership', href: '#membership' },
  { label: 'Trainers', href: '#trainers' },
  { label: 'Facilities', href: '#facilities' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
];

export interface ProgramItem {
  id: string;
  title: string;
  tagline: string;
  description: string;
  highlights: string[];
  duration: string;
  level: string;
  image: string;
}

export const PROGRAMS: ProgramItem[] = [
  {
    id: 'strength-training',
    title: 'Strength Training',
    tagline: 'Progressive Overload & Power',
    description:
      'Build muscle, improve strength, and develop physical fitness.',
    highlights: [
      'Periodized compound barbell progressions',
      'Hypertrophy & muscular endurance blocks',
      'Form coaching on competition-grade racks',
    ],
    duration: '60 Min Sessions',
    level: 'All Levels',
    image: '/images/program-strength.jpg',
  },
  {
    id: 'cardio-training',
    title: 'Cardio Training',
    tagline: 'Endurance & Conditioning',
    description:
      'Improve cardiovascular health, stamina, and endurance.',
    highlights: [
      'Heart-rate zone interval conditioning',
      'Curved slat-belt sprints, rowers & ski ergs',
      'VO2 max & stamina progression tracking',
    ],
    duration: '45 Min Sessions',
    level: 'Beginner to Athlete',
    image: '/images/program-cardio.jpg',
  },
  {
    id: 'personal-training',
    title: 'Personal Training',
    tagline: '1-on-1 Dedicated Coaching',
    description:
      'Receive customized workout plans and one-to-one coaching.',
    highlights: [
      'Bespoke biomechanics & movement screening',
      'Dedicated coach accountability every rep',
      'Weekly progress check-ins & macro guidance',
    ],
    duration: '60 Min Private',
    level: 'Tailored to You',
    image: '/images/program-personal.jpg',
  },
  {
    id: 'weight-management',
    title: 'Weight Management',
    tagline: 'Sustainable Fat Loss & Recomp',
    description:
      'Follow structured exercise programs to support weight management.',
    highlights: [
      'Metabolic resistance + low-impact conditioning',
      'Body-composition & waist-to-hip checkpoints',
      'Habit-based sustainable lifestyle coaching',
    ],
    duration: '50 Min Sessions',
    level: 'All Levels',
    image: '/images/program-weight.jpg',
  },
  {
    id: 'functional-training',
    title: 'Functional Training',
    tagline: 'Athletic Mobility & Core',
    description:
      'Improve mobility, flexibility, coordination, and overall fitness.',
    highlights: [
      'Turf sled pushes, kettlebells & TRX work',
      'Joint stability, agility & core resilience',
      'Injury-prevention & posture alignment drills',
    ],
    duration: '50 Min Sessions',
    level: 'All Levels',
    image: '/images/program-functional.jpg',
  },
  {
    id: 'group-fitness',
    title: 'Group Fitness',
    tagline: 'High-Energy Community Sessions',
    description:
      'Train together in energetic and motivating group sessions.',
    highlights: [
      'Coach-led small-group circuit & HIIT blocks',
      'Team accountability & curated playlists',
      'Scalable intensity for every fitness level',
    ],
    duration: '45 Min Classes',
    level: 'Community Friendly',
    image: '/images/program-group.jpg',
  },
];

export interface MembershipPlan {
  id: string;
  tier: string;
  duration: string;
  samplePrice: string;
  perMonthNote: string;
  popular?: boolean;
  features: string[];
  ctaLabel: string;
}

// Note: Sample pricing is illustrative and easy to customize for your club.
export const MEMBERSHIP_PLANS: MembershipPlan[] = [
  {
    id: 'basic',
    tier: 'BASIC',
    duration: '1 Month',
    samplePrice: '₹1,500',
    perMonthNote: 'Sample starter monthly pass',
    features: [
      'Gym access across strength & cardio floors',
      'Basic workout guidance & machine orientation',
      'Locker & changing room access',
    ],
    ctaLabel: 'JOIN MEMBERSHIP',
  },
  {
    id: 'standard',
    tier: 'STANDARD',
    duration: '3 Months',
    samplePrice: '₹4,000',
    perMonthNote: 'Sample ₹1,333 / month equivalent',
    features: [
      'Full gym access all operational hours',
      'Structured workout guidance',
      'Initial fitness assessment & baseline report',
    ],
    ctaLabel: 'JOIN MEMBERSHIP',
  },
  {
    id: 'premium',
    tier: 'PREMIUM',
    duration: '6 Months',
    samplePrice: '₹7,000',
    perMonthNote: 'Sample ₹1,167 / month equivalent',
    popular: true,
    features: [
      'Full gym access & group class eligibility',
      'Personal training consultation & plan setup',
      'Periodic fitness assessment & progress review',
    ],
    ctaLabel: 'JOIN MEMBERSHIP',
  },
  {
    id: 'elite',
    tier: 'ELITE',
    duration: '12 Months',
    samplePrice: '₹12,000',
    perMonthNote: 'Sample ₹1,000 / month equivalent',
    features: [
      'Unlimited all-zone gym access',
      'Personal training options & tailored coaching',
      'Comprehensive fitness assessment',
      'Priority booking for classes & trainer slots',
    ],
    ctaLabel: 'JOIN MEMBERSHIP',
  },
];

export interface TrainerProfile {
  id: string;
  name: string;
  role: string;
  experience: string;
  specializations: string[];
  certifications: string[];
  bio: string;
  image: string;
  socials: {
    instagram: string;
    linkedin: string;
  };
}

// Editable sample trainer profiles
export const TRAINERS: TrainerProfile[] = [
  {
    id: 'arjun-mehta',
    name: 'Arjun Mehta',
    role: 'Head Strength Coach (Sample)',
    experience: '8+ Years Experience',
    specializations: ['Strength Training', 'Muscle Building', 'Personal Coaching'],
    certifications: ['NSCA-CSCS', 'Certified Barbell Specialist'],
    bio: 'Focuses on progressive barbell mechanics, safe strength building, and structured hypertrophy blocks for beginners and competitive lifters.',
    image: '/images/trainer-1.jpg',
    socials: {
      instagram: 'https://instagram.com',
      linkedin: 'https://linkedin.com',
    },
  },
  {
    id: 'ananya-sharma',
    name: 'Ananya Sharma',
    role: 'Functional & Mobility Specialist (Sample)',
    experience: '6+ Years Experience',
    specializations: ['Functional Fitness', 'Personal Coaching', 'Weight Loss'],
    certifications: ['ACE Certified PT', 'TRX Level 2 Coach'],
    bio: 'Builds resilient, pain-free movement through turf conditioning, kettlebell flow, and core stability programs.',
    image: '/images/trainer-2.jpg',
    socials: {
      instagram: 'https://instagram.com',
      linkedin: 'https://linkedin.com',
    },
  },
  {
    id: 'rohan-kapoor',
    name: 'Rohan Kapoor',
    role: 'Transformation & Conditioning Coach (Sample)',
    experience: '7+ Years Experience',
    specializations: ['Weight Loss', 'Strength Training', 'Personal Coaching'],
    certifications: ['NASM-CPT', 'Precision Nutrition L1'],
    bio: 'Designs sustainable fat-loss, metabolic conditioning, and habit-based coaching plans tailored around busy work schedules.',
    image: '/images/trainer-3.jpg',
    socials: {
      instagram: 'https://instagram.com',
      linkedin: 'https://linkedin.com',
    },
  },
  {
    id: 'kavya-nair',
    name: 'Kavya Nair',
    role: 'Hypertrophy & Group Lead (Sample)',
    experience: '5+ Years Experience',
    specializations: ['Muscle Building', 'Functional Fitness', 'Strength Training'],
    certifications: ['ISSA Certified Trainer', 'Pre & Post-Natal Fitness'],
    bio: 'Leads high-energy small-group workouts and tailored physique-sculpting coaching with precision form cues.',
    image: '/images/trainer-4.jpg',
    socials: {
      instagram: 'https://instagram.com',
      linkedin: 'https://linkedin.com',
    },
  },
];

export interface FacilityItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  span?: 'wide' | 'tall' | 'standard';
}

export const FACILITIES: FacilityItem[] = [
  {
    id: 'strength-equipment',
    title: 'Modern Strength Equipment',
    subtitle: 'Biomechanically Engineered Machines',
    description:
      'Plate-loaded and pin-selected strength stations calibrated for smooth resistance curves and joint comfort.',
    image: '/images/facility-strength.jpg',
    span: 'wide',
  },
  {
    id: 'dumbbell-zone',
    title: 'Dumbbell & Free Weight Zone',
    subtitle: 'Olympic Platforms & Knurled Steel',
    description:
      'Full racks of calibrated dumbbells, competition barbells, Olympic lifting platforms, and heavy-duty benches.',
    image: '/images/facility-dumbbells.jpg',
    span: 'standard',
  },
  {
    id: 'cardio-area',
    title: 'Cardio Training Area',
    subtitle: 'Endurance & Heart-Rate Zone',
    description:
      'Commercial curved treadmills, rowers, stair climbers, and air bikes with performance telemetry.',
    image: '/images/program-cardio.jpg',
    span: 'standard',
  },
  {
    id: 'functional-zone',
    title: 'Functional Training Zone',
    subtitle: 'Sprint Turf & Mobility Rig',
    description:
      'Dedicated indoor turf lane with weighted sleds, battle ropes, plyometric boxes, kettlebells, and suspension rigs.',
    image: '/images/program-functional.jpg',
    span: 'standard',
  },
  {
    id: 'pt-space',
    title: 'Personal Training Space',
    subtitle: 'Focused Coaching Studio',
    description:
      'Dedicated semi-private coaching bays built for uninterrupted 1-on-1 form work and fitness assessments.',
    image: '/images/program-personal.jpg',
    span: 'standard',
  },
  {
    id: 'changing-rooms',
    title: 'Changing Rooms',
    subtitle: 'Spa-Grade Hygiene & Privacy',
    description:
      'Spacious, sanitized changing suites with private shower cubicles, grooming stations, and fresh ventilation.',
    image: '/images/facility-lockers.jpg',
    span: 'standard',
  },
  {
    id: 'locker-facilities',
    title: 'Locker Facilities',
    subtitle: 'Secure Keyless Storage',
    description:
      'Individual digital-lock compartments to store gym bags, valuables, and everyday essentials safely while you train.',
    image: '/images/about-club.jpg',
    span: 'wide',
  },
];

export type TimetableCategory =
  | 'All'
  | 'Strength Training'
  | 'Cardio'
  | 'Functional Fitness'
  | 'Group Workouts';

export interface TimetableSession {
  id: string;
  day: 'Mon' | 'Tue' | 'Wed' | 'Thu' | 'Fri' | 'Sat' | 'Sun';
  time: string;
  period: 'Morning' | 'Evening';
  className: string;
  category: Exclude<TimetableCategory, 'All'>;
  coach: string;
  zone: string;
}

// Editable sample weekly workout timings
export const TIMETABLE_SESSIONS: TimetableSession[] = [
  {
    id: 'mon-am-1',
    day: 'Mon',
    time: '06:30 AM – 07:30 AM',
    period: 'Morning',
    className: 'Barbell Foundations',
    category: 'Strength Training',
    coach: 'Arjun Mehta',
    zone: 'Strength Floor',
  },
  {
    id: 'mon-am-2',
    day: 'Mon',
    time: '08:00 AM – 08:45 AM',
    period: 'Morning',
    className: 'Metabolic Burn HIIT',
    category: 'Cardio',
    coach: 'Rohan Kapoor',
    zone: 'Cardio Deck',
  },
  {
    id: 'mon-pm-1',
    day: 'Mon',
    time: '06:30 PM – 07:20 PM',
    period: 'Evening',
    className: 'Turf Mobility & Core',
    category: 'Functional Fitness',
    coach: 'Ananya Sharma',
    zone: 'Functional Turf',
  },
  {
    id: 'tue-am-1',
    day: 'Tue',
    time: '07:00 AM – 07:50 AM',
    period: 'Morning',
    className: 'Athletic Conditioning',
    category: 'Functional Fitness',
    coach: 'Ananya Sharma',
    zone: 'Functional Turf',
  },
  {
    id: 'tue-pm-1',
    day: 'Tue',
    time: '06:00 PM – 07:00 PM',
    period: 'Evening',
    className: 'Upper Body Hypertrophy',
    category: 'Strength Training',
    coach: 'Arjun Mehta',
    zone: 'Free Weight Zone',
  },
  {
    id: 'tue-pm-2',
    day: 'Tue',
    time: '07:30 PM – 08:15 PM',
    period: 'Evening',
    className: 'Mithuns Squad Circuit',
    category: 'Group Workouts',
    coach: 'Kavya Nair',
    zone: 'Group Studio',
  },
  {
    id: 'wed-am-1',
    day: 'Wed',
    time: '06:30 AM – 07:15 AM',
    period: 'Morning',
    className: 'Endurance Intervals',
    category: 'Cardio',
    coach: 'Rohan Kapoor',
    zone: 'Cardio Deck',
  },
  {
    id: 'wed-pm-1',
    day: 'Wed',
    time: '06:30 PM – 07:30 PM',
    period: 'Evening',
    className: 'Total Body Functional',
    category: 'Functional Fitness',
    coach: 'Ananya Sharma',
    zone: 'Functional Turf',
  },
  {
    id: 'thu-am-1',
    day: 'Thu',
    time: '07:00 AM – 08:00 AM',
    period: 'Morning',
    className: 'Lower Body Power',
    category: 'Strength Training',
    coach: 'Arjun Mehta',
    zone: 'Strength Floor',
  },
  {
    id: 'thu-pm-1',
    day: 'Thu',
    time: '07:00 PM – 07:45 PM',
    period: 'Evening',
    className: 'Team Sweat Circuit',
    category: 'Group Workouts',
    coach: 'Kavya Nair',
    zone: 'Group Studio',
  },
  {
    id: 'fri-am-1',
    day: 'Fri',
    time: '06:30 AM – 07:15 AM',
    period: 'Morning',
    className: 'Sled & Kettlebell Flow',
    category: 'Functional Fitness',
    coach: 'Ananya Sharma',
    zone: 'Functional Turf',
  },
  {
    id: 'fri-pm-1',
    day: 'Fri',
    time: '06:00 PM – 06:50 PM',
    period: 'Evening',
    className: 'Cardio Peak & Core',
    category: 'Cardio',
    coach: 'Rohan Kapoor',
    zone: 'Cardio Deck',
  },
  {
    id: 'sat-am-1',
    day: 'Sat',
    time: '08:00 AM – 09:00 AM',
    period: 'Morning',
    className: 'Weekend Team Gauntlet',
    category: 'Group Workouts',
    coach: 'Kavya Nair',
    zone: 'Group Studio',
  },
  {
    id: 'sat-pm-1',
    day: 'Sat',
    time: '05:30 PM – 06:30 PM',
    period: 'Evening',
    className: 'Deadlift & Pull Clinic',
    category: 'Strength Training',
    coach: 'Arjun Mehta',
    zone: 'Strength Floor',
  },
  {
    id: 'sun-am-1',
    day: 'Sun',
    time: '09:00 AM – 10:00 AM',
    period: 'Morning',
    className: 'Recovery Mobility & Stretch',
    category: 'Functional Fitness',
    coach: 'Ananya Sharma',
    zone: 'Functional Turf',
  },
];

export interface TransformationStory {
  id: string;
  memberName: string;
  program: string;
  timeframe: string;
  achievement: string;
  quote: string;
  image: string;
  metrics: { label: string; value: string }[];
}

// Illustrative sample member transformation stories (replace with member-consented photography)
export const TRANSFORMATIONS: TransformationStory[] = [
  {
    id: 'story-1',
    memberName: 'Vikram S. (Sample Member)',
    program: 'Weight Management & Strength',
    timeframe: '16 Weeks',
    achievement: 'Lost 11 kg & doubled barbell squat strength',
    quote:
      'Having a structured training block and coach check-ins kept me consistent even on busy work weeks. The energy on the floor pushes you forward every day.',
    image: '/images/transform-1.jpg',
    metrics: [
      { label: 'Duration', value: '16 Weeks' },
      { label: 'Body Weight', value: '-11 kg' },
      { label: 'Consistency', value: '4 Days/Wk' },
    ],
  },
  {
    id: 'story-2',
    memberName: 'Priya D. (Sample Member)',
    program: 'Personal Training & Functional',
    timeframe: '12 Weeks',
    achievement: 'Improved core strength, posture & 5K stamina',
    quote:
      'I walked in intimidated by free weights. Twelve weeks later, deadlifting and functional turf circuits are my favorite part of the morning.',
    image: '/images/transform-2.jpg',
    metrics: [
      { label: 'Duration', value: '12 Weeks' },
      { label: 'Stamina', value: '5K Under 28m' },
      { label: 'Focus', value: 'Strength & Mobility' },
    ],
  },
  {
    id: 'story-3',
    memberName: 'Siddharth R. (Sample Member)',
    program: 'Strength & Muscle Building',
    timeframe: '20 Weeks',
    achievement: 'Gained 5.5 kg lean mass & fixed shoulder mobility',
    quote:
      'The coaches fixed my form from week one. Clean equipment, zero guesswork, and measurable progression every single month.',
    image: '/images/program-strength.jpg',
    metrics: [
      { label: 'Duration', value: '20 Weeks' },
      { label: 'Lean Mass', value: '+5.5 kg' },
      { label: 'Training Split', value: '5 Days/Wk' },
    ],
  },
];

export interface GalleryItem {
  id: string;
  title: string;
  category:
    | 'All'
    | 'Gym Interiors'
    | 'Training Equipment'
    | 'Personal Training'
    | 'Workout Sessions'
    | 'Group Fitness'
    | 'Fitness Events';
  image: string;
  caption: string;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Main Athletic Floor',
    category: 'Gym Interiors',
    image: '/images/hero-gym.jpg',
    caption: 'Architectural dark steel racks and dramatic overhead lighting across our main floor.',
  },
  {
    id: 'gal-2',
    title: 'Olympic Strength Racks',
    category: 'Training Equipment',
    image: '/images/facility-strength.jpg',
    caption: 'Precision-calibrated power racks and matte black bumper plates.',
  },
  {
    id: 'gal-3',
    title: '1-on-1 Strength Coaching',
    category: 'Personal Training',
    image: '/images/program-personal.jpg',
    caption: 'Dedicated coach spotting and real-time biomechanics feedback.',
  },
  {
    id: 'gal-4',
    title: 'Heavy Deadlift Session',
    category: 'Workout Sessions',
    image: '/images/program-strength.jpg',
    caption: 'Focused peak-intensity barbell training on Olympic lifting platforms.',
  },
  {
    id: 'gal-5',
    title: 'Saturday Squad HIIT',
    category: 'Group Fitness',
    image: '/images/program-group.jpg',
    caption: 'High-energy weekend group conditioning session at MITHUNS GYM.',
  },
  {
    id: 'gal-6',
    title: 'Free Weight & Dumbbell Wall',
    category: 'Training Equipment',
    image: '/images/facility-dumbbells.jpg',
    caption: 'Full range of knurled steel dumbbells and competition benches.',
  },
  {
    id: 'gal-7',
    title: 'Club Endurance Challenge',
    category: 'Fitness Events',
    image: '/images/program-cardio.jpg',
    caption: 'Quarterly sprint & conditioning community event on the curved treadmills.',
  },
  {
    id: 'gal-8',
    title: 'Luxury Locker & Changing Suite',
    category: 'Gym Interiors',
    image: '/images/facility-lockers.jpg',
    caption: 'Clean, spa-inspired changing rooms with digital keyless lockers.',
  },
];

// Placeholder business contact details — replace with actual club details
export const CONTACT_INFO = {
  addressLine1: 'Plot 42, Performance Avenue, Sector 18',
  addressLine2: 'Your City, State 400001 (Placeholder Address)',
  phoneDisplay: '+91 98765 43210 (Placeholder)',
  phoneHref: 'tel:+919876543210',
  email: 'hello@mithunsgym.example',
  hours: [
    { label: 'Monday – Saturday', time: '05:30 AM – 10:30 PM' },
    { label: 'Sunday', time: '07:00 AM – 08:00 PM' },
  ],
  socials: {
    instagram: 'https://instagram.com',
    facebook: 'https://facebook.com',
  },
  mapEmbedUrl:
    'https://www.google.com/maps?q=Mumbai+India&output=embed',
};
