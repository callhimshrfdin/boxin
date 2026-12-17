// =====================================================================
// SITE-WIDE SETTINGS: business info, links, hours, promo banner.
// Edit this file to change details that appear on every page.
// =====================================================================

const MB = 'https://clients.mindbodyonline.com/classic/ws?studioid=5742662';

export const site = {
  name: 'Bay Breakers Boxing Gym',
  shortName: 'Bay Breakers Boxing',
  url: 'https://www.baybreakersboxing.com', // TODO: confirm www vs. apex domain
  positioning: 'Serious about boxing, without the ego.',
  tagline: 'Be the knockout you know you are.',
  description:
    'Boxing gym in San Francisco for every level: beginner boxing, HIIT, sparring, personal training, youth boxing, sauna and massage on Van Ness.',

  // Text wordmark is used until a logo file is added.
  // TODO: export the logo as SVG (or a 2x PNG/WebP) and set the path, e.g. '/images/logo.svg'.
  logo: null as string | null,

  phone: '(415) 829-3706',
  phoneE164: '+14158293706',
  email: 'info@baybreakersboxing.com',

  address: {
    street: '2001 Van Ness Ave, Suite GR-B',
    city: 'San Francisco',
    region: 'CA',
    postalCode: '94109',
    country: 'US',
    neighborhood: 'Polk Gulch / Nob Hill / Cathedral Hill',
  },
  // TODO: verify coordinates against the Google Business Profile pin.
  geo: { lat: 37.7947, lng: -122.4231 },
  mapsQuery: 'Bay Breakers Boxing Gym, 2001 Van Ness Ave, San Francisco, CA 94109',
  mapsLink: 'https://maps.google.com/?q=Bay+Breakers+Boxing+Gym+2001+Van+Ness+Ave+San+Francisco+CA+94109',

  hours: [
    { days: 'Monday – Friday', open: '7:00 AM', close: '8:00 PM', schema: { dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '07:00', closes: '20:00' } },
    { days: 'Saturday', open: '8:00 AM', close: '1:00 PM', schema: { dayOfWeek: ['Saturday'], opens: '08:00', closes: '13:00' } },
    { days: 'Sunday', open: null, close: null, schema: null },
  ],

  social: {
    instagram: 'https://www.instagram.com/baybreakersboxing',
    tiktok: 'https://www.tiktok.com/@baybreakersboxing', // fixed: old site was missing the @
    facebook: 'https://www.facebook.com/baybreakersboxing',
  },

  // Google review links. TODO: replace with the real Google "read reviews" link
  // (Google Business Profile > Ask for reviews gives the write-review link) and the ClassPass studio page.
  reviewLinks: {
    google: 'https://www.google.com/maps/search/?api=1&query=Bay+Breakers+Boxing+Gym+San+Francisco',
    classpass: 'https://classpass.com/search?q=Bay%20Breakers%20Boxing', // TODO: exact ClassPass studio URL
  },

  // Star rating shown in the proof strip.
  // TODO: confirm with owner from Google Business Profile, then set confirmed: true.
  // The aggregateRating is only added to structured data once confirmed (Google penalizes made-up ratings).
  rating: { value: 4.9, count: 150, source: 'Google', confirmed: false },

  // ---- Mindbody (studio ID 5742662). Every purchase and booking goes here. ----
  mindbody: {
    trial: `${MB}&stype=41&sTG=23&prodId=100028`,
    challenger: `${MB}&stype=40&prodId=100`,
    contender: `${MB}&stype=40&prodId=105`,
    dayPass: `${MB}&stype=41&sTG=23`, // TODO: add the Day Pass prodId for a direct link
    classPack: `${MB}&stype=41&sTG=23`, // TODO: add the 5-Class Pack prodId for a direct link
    youth: `${MB}&stype=40`, // TODO: direct link to the Undercard youth membership
    schedule: `${MB}&stype=-7&sView=week`,
    foundations: `${MB}&stype=-8`, // TODO: direct enrollment link for Foundations Small Group
    personalTraining: `${MB}&stype=-9`, // TODO: confirm appointments tab for personal training
    massage: `${MB}&stype=-9`, // TODO: confirm appointments tab / session type for massage
    bootcamp: `${MB}&stype=-8`, // TODO: direct enrollment link for bootcamp
    // Mindbody Branded Web Tools schedule widget.
    // TODO: create a schedule widget in Mindbody (Marketing > Branded Web Tools) and paste its widget ID.
    // While empty, the Schedule page shows a button to Mindbody instead.
    scheduleWidgetId: '',
  },

  // Google Tag Manager. TODO: paste the container ID (e.g. 'GTM-XXXXXXX'). Empty = no tracking script.
  gtmId: '',

  // Hero video. TODO: get the original training reel from the owner, export a 6–10s
  // muted loop (720p, H.264 MP4 under ~1.5 MB, plus WebM), put it in /public/video/ and set the paths.
  // While empty, the hero shows the poster photo only.
  heroVideo: { mp4: '', webm: '' },
};

// ---------------------------------------------------------------------
// PROMO BANNER: a slim, non-blocking strip at the top of every page.
// Set enabled: false to hide it. It also hides itself after `expires`.
// ---------------------------------------------------------------------
export const promo = {
  enabled: true,
  text: 'New to boxing? Foundations Small Group starts Jan 12. Six coached sessions, $299.',
  linkText: 'Save your spot',
  href: '/new#foundations',
  expires: '2027-01-12', // YYYY-MM-DD, banner disappears after this day
};

export const nav = [
  { label: 'New to Boxing', href: '/new' },
  { label: 'Schedule', href: '/schedule' },
  { label: 'Memberships', href: '/memberships' },
  { label: 'Training', href: '/training' },
  { label: 'Youth', href: '/youth' },
  { label: 'Recovery', href: '/recovery' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
];

export const footerLinks = [
  { label: 'Space Rental', href: '/rental' },
  { label: 'Beginner Boxing in SF', href: '/beginner-boxing-san-francisco' },
  { label: "Women's Boxing in SF", href: '/womens-boxing-san-francisco' },
  { label: 'Youth Boxing in SF', href: '/youth-boxing-san-francisco' },
];

// Button wording is kept identical everywhere.
export const cta = {
  trial: 'Start your $80 trial',
  trialShort: 'Start trial',
  schedule: 'See the schedule',
};
