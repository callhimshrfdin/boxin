import { site } from './site';

// Memberships & passes. Order here = order in the comparison table.
// `includes` keys drive the checkmarks in the table.
export const plans = [
  {
    id: 'trial',
    name: '14-Day Unlimited Trial',
    price: '$80',
    per: 'one time',
    blurb: 'Two weeks of everything. The best way to start.',
    includes: { classes: true, openGym: true, sauna: true, showers: true, discounts: false },
    note: 'Unlimited classes, open gym and sauna for 14 days.',
    href: site.mindbody.trial,
    cta: 'Start your $80 trial',
    featured: true,
  },
  {
    id: 'challenger',
    name: 'Challenger Membership',
    price: '$229',
    per: 'per month',
    blurb: 'Most popular. All classes, all access.',
    includes: { classes: true, openGym: true, sauna: true, showers: true, discounts: true },
    note: 'Member discounts on gear, bootcamps and massage.',
    href: site.mindbody.challenger,
    cta: 'Join Challenger',
    featured: false,
  },
  {
    id: 'contender',
    name: 'Contender Membership',
    price: '$150',
    per: 'per month',
    blurb: 'For people who train on their own.',
    includes: { classes: false, openGym: true, sauna: true, showers: true, discounts: false },
    note: 'Open gym and sauna. No classes.',
    href: site.mindbody.contender,
    cta: 'Join Contender',
    featured: false,
  },
  {
    id: 'daypass',
    name: 'Day Pass',
    price: '$40',
    per: 'one day',
    blurb: 'In town or just curious.',
    includes: { classes: true, openGym: true, sauna: true, showers: true, discounts: false },
    note: 'Classes, open gym and sauna for one day.',
    href: site.mindbody.dayPass,
    cta: 'Buy a Day Pass',
    featured: false,
  },
  {
    id: 'pack',
    name: '5-Class Pack',
    price: '$185',
    per: '5 classes',
    blurb: 'Flexible, for a busy schedule.',
    includes: { classes: true, openGym: false, sauna: false, showers: true, discounts: false },
    note: 'Classes only.', // TODO: confirm whether pack holders can use showers/sauna
    href: site.mindbody.classPack,
    cta: 'Buy 5 classes',
    featured: false,
  },
];

export const includeLabels = {
  classes: 'All group classes',
  openGym: 'Open gym',
  sauna: 'Sauna',
  showers: 'Showers',
  discounts: 'Member discounts',
};

export const feesLine = 'No sign-up, annual or cancellation fees.';

// TODO: get exact policies from the owner / Mindbody contract terms.
export const policies = [
  {
    title: 'Cancellation',
    body: 'TODO: Monthly memberships can be cancelled with [X] days’ notice before the next billing date by emailing info@baybreakersboxing.com or at the front desk.',
  },
  {
    title: 'Freezes',
    body: 'TODO: Memberships can be frozen for [X–X] weeks per year for travel or injury. A fee of [$X] may apply.',
  },
  {
    title: 'Pack and pass expiry',
    body: 'TODO: Class packs expire [X] days after purchase. The 14-Day Trial starts on your first visit [or date of purchase] and is for first-time visitors only.',
  },
  {
    title: 'Class cancellations',
    body: 'TODO: Cancel a booked class at least [X] hours ahead to avoid a late-cancel or no-show fee of [$X].',
  },
];
