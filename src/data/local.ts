// =====================================================================
// LOCAL LANDING PAGES (SEO). Each page has unique copy, FAQs and a CTA.
// Keep each page's body between ~400 and 600 words.
// To add a page: add an entry here; the route is created automatically
// from `slug` by src/pages/[local].astro.
// =====================================================================

export type LocalPage = {
  slug: string;
  title: string;
  description: string;
  h1: string;
  lede: string;
  image: string;
  alt: string;
  sections: { h2: string; paragraphs: string[]; bullets?: string[] }[];
  faqs: { q: string; a: string }[];
  ctaHeading: string;
  showClasses?: boolean;
};

export const localPages: LocalPage[] = [
  // ---------------------------------------------------------------
  {
    slug: 'beginner-boxing-san-francisco',
    title: 'Beginner Boxing Classes in San Francisco | Bay Breakers',
    description:
      'Learn to box from scratch at Bay Breakers on Van Ness. Beginner boxing classes in San Francisco with certified coaches, loaner gloves and no sparring.',
    h1: 'Beginner boxing classes in San Francisco',
    lede:
      'Never thrown a punch? Perfect. Our Beginner Boxing class teaches real technique from day one, in a gym where nobody cares how “in shape” you are when you walk in.',
    image: 'class-beginner',
    alt: 'Coach teaching a beginner the boxing stance at Bay Breakers',
    sections: [
      {
        h2: 'Real boxing, taught from the ground up',
        paragraphs: [
          'A lot of “boxing” workouts in San Francisco are cardio classes with gloves on. Beginner Boxing at Bay Breakers is different. Our USA Boxing certified coaches teach you how boxers actually move: a balanced stance, footwork that keeps you on your feet, the six basic punches and how to defend. Every class builds on the last, so after a few weeks you will be throwing clean combinations and you will know why they work.',
          'You also get a serious workout. Rounds on the heavy bag, jump rope and core work add up fast, and because you are focused on learning a skill, the hour goes by quicker than any treadmill session.',
        ],
      },
      {
        h2: 'Built for people who are nervous about trying',
        paragraphs: [
          'Walking into a boxing gym for the first time can feel intimidating. Our founders felt the same way when they started, which is exactly why they built Bay Breakers to be welcoming. Coaches learn your name, check your form and scale every drill to your level. The person next to you on the bags was a beginner once too.',
          'And no, you will not get hit. There is no sparring in Beginner Boxing or Intermediate Boxing. Sparring only happens in separate classes, and only if you decide you want to try it.',
        ],
      },
      {
        h2: 'How to start',
        paragraphs: [
          'The easiest way in is our 14-Day Unlimited Trial: $80 for two weeks of unlimited classes, open gym and the sauna. Take Beginner Boxing two or three times a week, try a HIIT Boxing class, and stay after for open gym to practice what you learned.',
          'Prefer a guided start? Foundations Small Group is a three-week program, two evenings a week, that takes a small group from zero to confident before joining regular classes.',
        ],
        bullets: [
          'Arrive 10 minutes early to check in and borrow gloves',
          'Wear workout clothes and athletic shoes, bring water',
          'No experience or fitness test required',
        ],
      },
      {
        h2: 'Easy to get to from anywhere in the city',
        paragraphs: [
          'We are at 2001 Van Ness Ave at Pacific, on the edge of Polk Gulch, Nob Hill and Cathedral Hill. The Van Ness Rapid stops close by, the 19 Polk runs a block away, and there is metered parking on the surrounding streets. Early classes and evening classes on weekdays make it easy to fit training around work in the Financial District, SoMa or downtown.',
        ],
      },
    ],
    faqs: [
      { q: 'I’m out of shape. Should I get fit before I start boxing?', a: 'No. Beginner Boxing is how you get fit. Coaches scale every drill, and you can take breaks whenever you need them.' },
      { q: 'Do I need my own gloves?', a: 'Not for beginner classes. We lend gloves, and hand wraps are available at the front desk if you want them.' },
      { q: 'How long until I can take Intermediate Boxing?', a: 'It depends on how often you train. Many people feel ready after a couple of months of consistent beginner classes. Your coach will tell you when.' },
      { q: 'Is there a minimum age?', a: 'Adult classes are 16 and up (with parental consent under 18). Kids 6 and up can join Youth Boxing.' },
    ],
    ctaHeading: 'Your first class is the hardest step. We’ll make it easy.',
    showClasses: true,
  },
  // ---------------------------------------------------------------
  {
    slug: 'womens-boxing-san-francisco',
    title: 'Boxing Classes for Women in San Francisco | Bay Breakers',
    description:
      'A welcoming, no-ego boxing gym for women in San Francisco. Co-founded by a woman who started as a beginner. Real technique, real community. Try 14 days for $80.',
    h1: 'Boxing for women in San Francisco',
    lede:
      'Bay Breakers was co-founded by a woman who walked into a boxing gym as a total beginner. We built the gym she wished she had found: serious coaching, a strong community, and zero ego.',
    image: 'women-boxing',
    alt: 'Woman training with a coach on pads at Bay Breakers',
    sections: [
      {
        h2: 'A boxing gym where you belong from day one',
        paragraphs: [
          'Plenty of women want to learn to box but are put off by gyms that feel like a members-only club. At Bay Breakers, women train alongside everyone else in every class, from Beginner Boxing to Academy & Sparring. Our reviews say it best: members describe us as a great place for women to grow in the sport.',
          'Co-founder Abbe Skinner started boxing as a new client at a gym where she knew nobody. She is now a USA Boxing certified coach and certified personal trainer, and she leads by example: you do not need to look like a fighter to train like one.',
        ],
      },
      {
        h2: 'Why women love boxing',
        paragraphs: [
          'Boxing works your whole body: legs, core, shoulders and lungs, all in the same round. It builds strength and endurance without feeling like a chore, because every session you are learning a real skill. And there is nothing like landing a clean combination on the heavy bag after a long day.',
          'Members tell us the biggest change is not physical. It is the confidence that comes from learning something hard, doing it well, and knowing you can handle yourself.',
        ],
        bullets: [
          'Full-body strength and conditioning',
          'Stress relief that actually works',
          'Real self-confidence, inside and outside the gym',
          'Sparring only if and when you choose',
        ],
      },
      {
        h2: 'Classes that fit your schedule',
        paragraphs: [
          'We run classes from early morning to evening on weekdays and Saturday mornings, so you can train before work, at lunch or after. Start with Beginner Boxing, add HIIT Boxing or Strength & Conditioning for extra intensity, and move into Intermediate as your skills grow. Prefer one-on-one coaching? Book personal training with a coach who fits your goals.',
          'After class, use the sauna or book a sports massage with Kat, our certified massage therapist. Three showers and towels at the front desk mean you can head straight to work or dinner.',
        ],
      },
      {
        h2: 'Start with a 14-day trial',
        paragraphs: [
          'The best way to find out if boxing is for you is to try it. Our $80 trial gives you 14 days of unlimited classes, open gym and sauna. Bring a friend, come to a few different classes, and see how good it feels.',
        ],
      },
    ],
    faqs: [
      { q: 'Do you have women-only classes?', a: 'TODO: confirm with owner. Currently all classes are mixed, and women train in every class level.' },
      { q: 'Will I have to spar?', a: 'Never, unless you want to. There is no sparring in Beginner or Intermediate Boxing. Intro to Sparring is a separate, opt-in class.' },
      { q: 'Are there female coaches?', a: 'Yes. Co-founder Abbe Skinner is a USA Boxing certified coach and certified personal trainer.' },
      { q: 'Is boxing safe if I’ve never done it?', a: 'Yes. Coaches teach proper technique and hand protection from the first class, and every drill is scaled to your level.' },
    ],
    ctaHeading: 'Be the knockout you know you are.',
    showClasses: false,
  },
  // ---------------------------------------------------------------
  {
    slug: 'youth-boxing-san-francisco',
    title: 'Kids & Youth Boxing Classes in San Francisco | Bay Breakers',
    description:
      'Non-contact youth boxing for kids 6 and up in San Francisco. After-school classes Mon, Wed, Fri and youth camps on Van Ness. Certified coaches and educators.',
    h1: 'Kids’ boxing classes in San Francisco',
    lede:
      'Our youth program gives kids 6 and up a safe, non-contact way to build confidence, focus and fitness, coached by USA Boxing certified coaches and former educators.',
    image: 'youth',
    alt: 'Young boxer practicing with a coach at Bay Breakers youth class',
    sections: [
      {
        h2: 'After-school boxing that builds more than fitness',
        paragraphs: [
          'Youth Boxing meets Monday, Wednesday and Friday from 4:30 to 5:30 PM, a perfect fit right after school. Kids warm up, learn real boxing technique, work on the bags and pads, and finish with games and conditioning. Along the way they practice listening, setting goals, respecting their teammates and pushing through when something is hard.',
          'Parents tell us the changes show up at home and at school: more energy, better focus and a lot more confidence.',
        ],
      },
      {
        h2: 'Safety comes first',
        paragraphs: [
          'Youth classes are completely non-contact. Kids hit bags and coach-held pads, never each other. Sparring is not part of the youth program; it is only available in private sessions with a personal trainer, and only with a parent’s approval.',
          'Our lead youth coach, Adolfo Velez, is a USA Boxing certified coach who started boxing at 18 and fought as an amateur. Bay Breakers co-founder Abbe Skinner spent years as a teacher in public and private schools, and that background shapes how we coach kids.',
        ],
      },
      {
        h2: 'Classes, packs and camps',
        paragraphs: [
          'Families can choose the Undercard Membership for unlimited youth classes, or a 5-class pack for more flexibility. During school breaks we run youth boxing camps for ages 9 to 15, from 9 AM to 3 PM, capped at 10 campers so every kid gets real attention.',
        ],
        bullets: [
          'Ages 6 and up for classes, 9–15 for camps',
          'Mon, Wed, Fri, 4:30–5:30 PM',
          'Bring gloves, wraps and a jump rope (loaners for trial classes)',
          'Teens 16+ can also join adult classes with consent',
        ],
      },
      {
        h2: 'Central and easy to reach',
        paragraphs: [
          'We are at 2001 Van Ness Ave at Pacific, convenient for families in Pacific Heights, Russian Hill, Nob Hill, the Marina and the Tenderloin. The Van Ness Rapid and the 19 Polk stop nearby, and there is metered street parking for pick-up and drop-off.',
        ],
      },
    ],
    faqs: [
      { q: 'What age can my child start?', a: 'Youth classes start at age 6. Camps are for ages 9 to 15.' },
      { q: 'Is it really non-contact?', a: 'Yes. No sparring in youth classes or camps. Kids work on bags and pads with a coach.' },
      { q: 'Can my child try a class first?', a: 'Yes. Email info@baybreakersboxing.com to book a trial class. We lend gloves for the trial.' },
      { q: 'How much does it cost?', a: 'The Undercard Membership is $175 a month for unlimited youth classes, or $100 for a 5-class pack.' },
    ],
    ctaHeading: 'Give your kid a confidence boost that lasts.',
    showClasses: false,
  },
];
