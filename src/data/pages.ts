// =====================================================================
// PAGE COPY. One export per page. Edit the text here; the templates in
// src/pages/ only handle layout.
// SEO: every page needs a unique `title` (under ~60 chars) and
// `description` (under ~155 chars).
// =====================================================================
import { site } from './site';

// ---------------------------------------------------------------- HOME
export const home = {
  title: 'San Francisco Boxing Gym for Every Level | Bay Breakers Boxing',
  description:
    'Beginner-friendly boxing gym on Van Ness in San Francisco. Classes for every level, sparring, personal training, youth boxing and sauna. Try 14 days for $80.',
  h1: 'San Francisco boxing gym for every level',
  heroImage: 'hero',
  heroAlt: 'Boxer training on the heavy bag at Bay Breakers Boxing Gym',
  newSteps: [
    { title: 'Book your $80 trial', body: '14 days of unlimited classes, open gym and sauna. Buy it online in a minute.' },
    { title: 'Take Beginner Boxing', body: 'Stance, footwork, punches and defense, taught step by step. No sparring.' },
    { title: 'Grab gloves, or borrow ours', body: 'Bring water and athletic shoes. We have loaner gloves for beginner classes.' },
  ],
  recovery: {
    heading: 'Train hard, recover well',
    body: 'Finish your session in the sauna or book a sports massage with our on-site therapist. Members get sauna access and discounts on massage.',
    items: [
      { title: 'Sauna', body: 'Sweat it out after class. Included with the trial, Challenger and Contender memberships.', href: '/recovery#sauna', image: 'sauna', alt: 'The Bay Breakers sauna' },
      { title: 'Massage therapy', body: 'Sports massage and myofascial release with Kat, our certified massage therapist.', href: '/recovery#massage', image: 'massage', alt: 'Massage therapy room at Bay Breakers' },
    ],
  },
};

// ------------------------------------------------------------- NEW TO BOXING
export const newToBoxing = {
  title: 'New to Boxing? Your First Class at Bay Breakers, SF',
  description:
    'Never boxed before? Here’s what your first class at Bay Breakers looks like, what to bring, and how to start with a 14-day trial or Foundations Small Group.',
  h1: 'New to boxing? Start here.',
  intro:
    'Most of our members walked in having never thrown a punch. Here’s exactly what to expect, so the only thing you have to bring is yourself.',
  firstClass: [
    { title: 'Arrive 10 minutes early', body: 'Check in at the front desk, sign the waiver, stash your things and borrow a pair of gloves.' },
    { title: 'Warm up together', body: 'Jump rope, mobility and shadowboxing to get your body moving. Go at your own pace.' },
    { title: 'Learn the fundamentals', body: 'Your coach breaks down stance, footwork, punches and defense, then helps you put them together.' },
    { title: 'Hit the bags', body: 'Practice your new combinations on the heavy bag in rounds, with your coach correcting form as you go.' },
    { title: 'Finish strong', body: 'A short core and conditioning finisher, a cool-down, and then the sauna if you have a trial or membership.' },
  ],
  bring: [
    'Comfortable workout clothes',
    'Athletic shoes (boxing shoes if you have them)',
    'A water bottle (we have refill stations)',
    'Your own gloves, wraps and jump rope, if you have them',
  ],
  dontNeed: [
    'Gloves: we lend them for beginner classes',
    'Hand wraps: available at the front desk, not required for beginners',
    'Protective gear: not needed for Beginner or Intermediate classes',
    'Any boxing experience, or to be “in shape” first',
  ],
  faqs: [
    { q: 'Do I need to be fit before I start?', a: 'No. Beginner Boxing is built for people starting from zero. Every drill can be scaled, and coaches will meet you where you are. Fitness comes from showing up.' },
    { q: 'What gear do I need?', a: 'Just workout clothes, athletic shoes and water. We lend gloves for beginner classes. If you keep training, we’ll help you pick your own gloves and wraps.' },
    { q: 'Will I get hit?', a: 'No. There is no sparring in Beginner or Intermediate Boxing. Sparring only happens in Intro to Sparring and Academy classes, and only if you choose it.' },
    { q: 'Is boxing a good workout for women?', a: 'Yes, and many of our members and coaches are women. Our gym was founded to be the welcoming boxing gym we couldn’t find ourselves.' },
    { q: 'How old do I need to be?', a: 'Adult classes are 16+ (with parental consent under 18). Kids 6 and up can join our Youth Boxing program.' },
    { q: 'Do you have showers?', a: 'Yes, three showers. Towels are available at the front desk.' },
    { q: 'How often should I come?', a: 'Two or three classes a week is a great start. The 14-day trial is unlimited, so try a few different classes and times.' },
  ],
};

// -------------------------------------------------------------- MEMBERSHIPS
export const memberships = {
  title: 'Boxing Memberships & Pricing in San Francisco | Bay Breakers',
  description:
    'Compare Bay Breakers Boxing memberships: $80 14-day unlimited trial, Challenger $229/mo, Contender $150/mo, $40 day pass and 5-class packs. No sign-up fees.',
  h1: 'Memberships & pricing',
  intro: 'Simple pricing with no sign-up, annual or cancellation fees. New here? Start with the 14-day unlimited trial.',
};

// ------------------------------------------------------------------ SCHEDULE
export const schedule = {
  title: 'Boxing Class Schedule | Bay Breakers Boxing, San Francisco',
  description:
    'See this week’s boxing class schedule at Bay Breakers in San Francisco and book Beginner Boxing, HIIT, Intermediate, Strength & Conditioning and sparring.',
  h1: 'Class schedule',
  intro: 'Book classes through Mindbody. First time? Start with Beginner Boxing and arrive 10 minutes early.',
};

// ------------------------------------------------------------------ TRAINING
export const training = {
  title: 'Personal Training, Bootcamp & Small Group Boxing | Bay Breakers SF',
  description:
    'One-on-one boxing personal training, bootcamps and small group training in San Francisco with USA Boxing certified coaches.',
  h1: 'Personal & small group training',
  intro: 'Want more coaching than a group class? Pick the format that fits your goal.',
  programs: [
    {
      id: 'bootcamp',
      name: 'Bootcamp',
      image: 'bootcamp',
      alt: 'Bootcamp group training at Bay Breakers',
      for: 'Anyone who wants a focused, high-energy push toward a goal over a few weeks.',
      // TODO: confirm bootcamp format, length and dates with owner.
      get: ['A multi-week program with a set start date', 'Boxing conditioning, strength and skills', 'Accountability from a coach and a group', 'Member discount for Challenger members'],
      price: 'TODO: price',
      cta: 'Join the next bootcamp',
      href: site.mindbody.bootcamp,
    },
    {
      id: 'personal-training',
      name: 'Personal Training',
      image: 'personal-training',
      alt: 'Coach holding pads for a client during personal training',
      for: 'Total beginners who want one-on-one attention, boxers sharpening technique for sparring or competition, and anyone with specific fitness goals.',
      get: ['One-on-one sessions with a USA Boxing certified coach', 'A plan built around your goals and schedule', 'Pad work, technique and conditioning', 'Private sparring available if you choose (adults and youth)'],
      price: 'TODO: price per session / packs',
      cta: 'Book personal training',
      href: site.mindbody.personalTraining,
    },
    {
      id: 'small-group-training',
      name: 'Small Group Training',
      image: 'small-group',
      alt: 'Small group of members training together with a coach',
      for: 'Friends, couples, coworkers or teammates who want personal-level coaching at a lower cost per person.',
      // TODO: confirm group size and format.
      get: ['2–4 people with one coach', 'Sessions planned around your group’s level', 'Your choice of times', 'Great for team building'],
      price: 'TODO: price',
      cta: 'Book small group training',
      href: site.mindbody.personalTraining,
    },
  ],
};

// --------------------------------------------------------------------- YOUTH
export const youth = {
  title: 'Youth Boxing Classes & Camps in San Francisco | Bay Breakers',
  description:
    'Non-contact youth boxing classes for kids 6+ and summer camps in San Francisco. Coached by USA Boxing certified coaches and educators. Book a trial class.',
  h1: 'Youth boxing in San Francisco',
  intro:
    'Confidence, discipline and fitness for kids 6 and up, in a safe, non-contact class led by certified coaches and educators.',
  heroImage: 'youth',
  heroAlt: 'Coach teaching a young boxer his stance',
  classes: {
    heading: 'Youth classes',
    details: [
      'Ages 6 and up', // TODO: confirm upper age (and whether kids are split by age)
      'Monday, Wednesday & Friday, 4:30 – 5:30 PM',
      'Non-contact: no sparring in youth classes',
      'Led by Coach Adolfo Velez, USA Boxing certified',
    ],
    bring: 'Boxing gloves, hand wraps and a jump rope. We lend gear for trial classes.',
    pricing: [
      { name: 'Undercard Membership', price: '$175/mo', note: 'Unlimited youth classes', href: site.mindbody.youth },
      { name: '5-Class Pack', price: '$100', note: 'Flexible youth classes', href: site.mindbody.youth }, // TODO: direct link
    ],
    trialNote: 'Want to try a class first? Email us to book a free trial class.', // TODO: confirm trial is free
  },
  camps: {
    heading: 'Youth boxing camps',
    details: [
      'Ages 9 – 15',
      '9:00 AM – 3:00 PM at the gym',
      'Non-contact, no sparring',
      'Limited to 10 campers',
      'Gloves and equipment provided. Bring athletic clothes, sneakers, water, lunch and snacks.',
    ],
    dates: 'TODO: next camp dates and price', // old site said TBD
    director: 'Camps are run by our camp director Bella and coaches who are also educators.', // TODO: Bella's last name / bio
  },
  safety: [
    { title: 'Non-contact', body: 'Youth classes and camps never include sparring. Sparring is only available in private sessions with a personal trainer, with parent approval.' },
    { title: 'Certified coaches', body: 'Classes are led by USA Boxing certified coaches. Several of our coaches are former teachers.' },
    { title: 'Small groups', body: 'Small class sizes so every kid gets real coaching and attention.' }, // TODO: confirm max class size
    { title: 'Character first', body: 'Respect, focus and effort matter as much as the jab. Kids learn to set goals and build confidence.' },
  ],
  faqs: [
    { q: 'Will my child get hit?', a: 'No. Youth classes and camps are non-contact. Kids hit bags and pads, not each other.' },
    { q: 'My child has never done a sport. Is that OK?', a: 'Absolutely. Classes start with the basics and coaches adapt drills for every age and fitness level.' },
    { q: 'What should they bring?', a: 'Boxing gloves, hand wraps and a jump rope, plus water and athletic shoes. We lend gear for trial classes.' },
    { q: 'Can I stay and watch?', a: 'TODO: confirm parent viewing policy.' },
    { q: 'Can my teen join adult classes?', a: 'Teens 16 and up can join adult classes with parental consent.' },
    { q: 'How do I book a trial class?', a: `Email ${site.email} or call ${site.phone} and we’ll get your child on the schedule.` },
  ],
};

// ------------------------------------------------------------------ RECOVERY
export const recovery = {
  title: 'Sauna & Sports Massage in San Francisco | Bay Breakers Boxing',
  description:
    'Recover after training with our sauna and on-site sports massage therapy at Bay Breakers Boxing on Van Ness in San Francisco.',
  h1: 'Sauna & massage therapy',
  intro: 'Training hard is half of it. Recovering well keeps you coming back stronger.',
  sauna: {
    heading: 'Sauna',
    image: 'sauna',
    alt: 'The sauna at Bay Breakers Boxing Gym',
    body: 'Our sauna is open to members during gym hours. Use it after class to loosen up, relax and recover.',
    // TODO: confirm sauna details (capacity, type, any time limits).
    details: [
      'Included with the 14-Day Trial, Challenger and Contender memberships and the Day Pass',
      'Open during gym hours',
      'Showers and towels available',
    ],
    cta: 'Start your $80 trial',
    href: site.mindbody.trial,
  },
  massage: {
    heading: 'Massage therapy',
    image: 'massage',
    alt: 'Massage therapist working with a client',
    body: 'Kat Zhembrovska is a certified massage therapist specializing in sports massage and myofascial release. She knows recovery from the inside, after coming back from her own knee surgery.',
    details: [
      'Sports massage and myofascial release',
      'Open to members and non-members', // TODO: confirm
      'Challenger members get a discount',
      'TODO: session lengths and prices (e.g. 60 / 90 min)',
    ],
    cta: 'Book a massage',
    href: site.mindbody.massage,
  },
};

// -------------------------------------------------------------------- RENTAL
export const rental = {
  title: 'Boxing Gym Space Rental in San Francisco | Bay Breakers',
  description:
    'Rent Bay Breakers Boxing Gym on Van Ness for photo and video shoots, private events, team building and private boxing parties. Send an inquiry.',
  h1: 'Rent the gym',
  intro: 'A real boxing gym with a ring, heavy bags and murals, in the middle of San Francisco. Available outside class times.',
  image: 'rental',
  alt: 'The Bay Breakers gym floor with heavy bags and the ring',
  uses: [
    { title: 'Photo & video shoots', body: 'Brand campaigns, music videos, fitness content and editorial shoots. Gritty, authentic boxing gym backdrop.' },
    { title: 'Private events', body: 'Birthdays, bachelor and bachelorette parties, celebrations with a coached boxing session.' },
    { title: 'Team building', body: 'A private coached class for your team. Everyone hits pads, nobody gets hit.' },
    { title: 'Fitness pros', body: 'Space for trainers and fitness creators who need a boxing setup.' },
  ],
  // TODO: confirm with owner what the space includes, capacity, hourly rate and minimum booking.
  details: ['Available outside class hours', 'Ring, heavy bags and open floor', 'TODO: capacity', 'TODO: hourly rate / minimum'],
};

// -------------------------------------------------------------------- ABOUT
export const aboutPage = {
  title: 'About Bay Breakers Boxing | Founders & Coaches, San Francisco',
  description:
    'Meet the founders and USA Boxing certified coaches of Bay Breakers Boxing, a welcoming, no-ego boxing gym on Van Ness in San Francisco.',
  h1: 'About Bay Breakers',
};

// ------------------------------------------------------------------ CONTACT
export const contact = {
  title: 'Contact & Directions | Bay Breakers Boxing, 2001 Van Ness Ave SF',
  description:
    'Call, text or email Bay Breakers Boxing Gym. Find us at 2001 Van Ness Ave, Suite GR-B, San Francisco: hours, parking and Muni directions.',
  h1: 'Contact us',
  intro: 'Questions about classes, training or youth programs? Call, text or send a message and we’ll get back to you.',
  // TODO: confirm response time with owner.
  responseTime: 'We usually reply within one business day.',
  goals: ['Get fit', 'Learn to box', 'Build confidence', 'Sparring / competition', 'Personal training', 'Youth boxing', 'Something else'],
  levels: ['Never boxed', 'A few classes', 'Intermediate', 'Experienced / competitive'],
};

export const thanks = {
  title: 'Thanks! | Bay Breakers Boxing',
  description: 'Thanks for reaching out to Bay Breakers Boxing.',
  h1: 'Thanks, we got your message',
  body: 'We usually reply within one business day. Want to get started now?',
};

export const notFound = {
  title: 'Page not found | Bay Breakers Boxing',
  description: 'That page doesn’t exist.',
  h1: 'That page slipped the punch',
  body: 'The page you’re looking for doesn’t exist. Try one of these instead.',
};
