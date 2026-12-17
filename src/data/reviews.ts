// Reviews shown on the home page (and local pages).
// Quotes 1–3 are from the testimonials on the old site.
// TODO: replace every entry with a real review copied word for word from Google or ClassPass,
// with the reviewer's first name + last initial and the link to that review. Set todo: false once done.
// Never edit a review's wording or publish a review that isn't real.

export type Review = {
  quote: string;
  name: string;
  source: 'Google' | 'ClassPass';
  href: string;
  todo: boolean;
};

const GOOGLE = 'https://www.google.com/maps/search/?api=1&query=Bay+Breakers+Boxing+Gym+San+Francisco';
const CLASSPASS = 'https://classpass.com/search?q=Bay%20Breakers%20Boxing';

export const reviews: Review[] = [
  {
    quote:
      'It’s always a little nerve-racking to try something new, but they’re so welcoming those nerves don’t last long.',
    name: 'TODO: reviewer name',
    source: 'Google',
    href: GOOGLE,
    todo: true,
  },
  {
    quote:
      'Best boxing gym in SF. Kind ownership, attentive coaches, hard workouts. A good place for women to grow in the sport.',
    name: 'TODO: reviewer name',
    source: 'Google',
    href: GOOGLE,
    todo: true,
  },
  {
    quote:
      'TODO: paste the full text of the old site’s third testimonial (the first-timer who was surprised how much instruction the intro class gave).',
    name: 'TODO: reviewer name',
    source: 'ClassPass',
    href: CLASSPASS,
    todo: true,
  },
  {
    quote: 'TODO: paste a real Google review here (ideally one about personal training).',
    name: 'TODO: reviewer name',
    source: 'Google',
    href: GOOGLE,
    todo: true,
  },
  {
    quote: 'TODO: paste a real ClassPass review here (ideally one about HIIT or Strength & Conditioning).',
    name: 'TODO: reviewer name',
    source: 'ClassPass',
    href: CLASSPASS,
    todo: true,
  },
  {
    quote: 'TODO: paste a real Google review here (ideally one from a parent about youth boxing).',
    name: 'TODO: reviewer name',
    source: 'Google',
    href: GOOGLE,
    todo: true,
  },
];
