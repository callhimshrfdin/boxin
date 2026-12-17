import { site } from './site';

// Foundations Small Group: shown on /new and in the promo banner.
// Change nextStart to roll the program forward; the date shows everywhere automatically.
export const foundations = {
  name: 'Foundations Small Group',
  price: '$299',
  format: '2x a week for 3 weeks (6 sessions)',
  days: 'Tuesdays & Thursdays',
  time: '6:30 – 7:15 PM',
  nextStart: '2027-01-12', // YYYY-MM-DD  <-- edit this
  spots: 8, // TODO: confirm max group size
  summary:
    'The fastest way to feel at home in a boxing gym. A small group, one coach, and a plan that takes you from never-boxed to confident in Beginner Boxing in three weeks.',
  includes: [
    'Six coached 45-minute sessions in a small group',
    'Stance, footwork, the six punches and basic defense',
    'Wrapping your hands, using the bags, and gym etiquette',
    'A clear path into regular classes when you finish',
  ],
  href: site.mindbody.foundations,
};

export function formatDate(iso: string) {
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString('en-US', {
    weekday: 'long', month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC',
  });
}
