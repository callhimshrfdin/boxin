// Class lineup. Shown on the home page and the local landing pages.
// level: 'All levels' | 'Beginner' | 'Intermediate' | 'Advanced'
// image: base name of a file in /public/images (see scripts/images.mjs)

export const classes = [
  {
    name: 'Beginner Boxing',
    level: 'Beginner',
    image: 'class-beginner',
    alt: 'Coach adjusting a new boxer’s stance in class',
    description:
      'Your stance, footwork, punches and defense, taught step by step. No experience needed and no sparring. Loaner gloves available.',
  },
  {
    name: 'HIIT Boxing',
    level: 'All levels',
    image: 'class-hiit',
    alt: 'Group of members doing boxing conditioning drills',
    // TODO: confirm description with owner (old site had no HIIT description).
    description:
      'High-intensity rounds of bag work, combos and conditioning. A hard sweat with real boxing technique, scaled to you.',
  },
  {
    name: 'Intermediate Boxing',
    level: 'Intermediate',
    image: 'class-intermediate',
    alt: 'Boxer working combinations with a coach on pads',
    description:
      'Build skill, conditioning and technique. Longer combinations, defense and movement for people who know the basics. No sparring.',
  },
  {
    name: 'Strength & Conditioning',
    level: 'All levels',
    image: 'class-strength',
    alt: 'Members training strength and conditioning in the gym',
    // TODO: confirm description with owner.
    description:
      'Strength, power and engine work built for boxers. Makes you faster, harder to tire and harder to hurt.',
  },
  {
    name: 'Intro to Sparring',
    level: 'Intermediate',
    image: 'class-sparring-intro',
    alt: 'Two boxers in headgear practicing controlled sparring',
    // TODO: confirm prerequisites (e.g. coach approval, X months of classes) with owner.
    description:
      'Controlled, coach-led partner work for boxers who choose to take the next step. Light contact, protective gear, no egos.',
  },
  {
    name: 'Academy & Sparring',
    level: 'Advanced',
    image: 'class-academy',
    alt: 'Experienced boxers sparring in the ring with a coach watching',
    description:
      'For those who want to go further. Advanced technique, ring IQ and sparring with experienced coaches, including pro-level instruction.',
  },
];
