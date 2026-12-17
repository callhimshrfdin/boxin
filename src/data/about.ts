// About page: founders' story, values and team.
// Bios are condensed from the old About Us page. TODO: have each coach approve their bio.

export const story = {
  heading: 'We fell in love with boxing. Then we built a gym.',
  paragraphs: [
    'Abbe and Daniel met at a boxing gym. Abbe was a brand-new client, Daniel was working the front desk, and both were new to the sport. They got hooked on the training, the people and the way boxing makes you feel when you walk out the door.',
    'What they didn’t love was how intimidating a lot of boxing gyms felt, especially for beginners and for women. So when COVID closed their gym, they decided to build the one they had always wanted: serious coaching and real boxing, without the ego.',
    'Bay Breakers opened on Van Ness as a place where first-timers and fighters train side by side. Their son Evander has since joined the team, and the gym has grown into a community of people who push each other and look out for each other.',
  ],
  image: 'about-founders',
  imageAlt: 'Bay Breakers founders Abbe Skinner and Daniel Rodriguez-Mendez in the gym',
};

export const values = [
  {
    title: 'Everyone is welcome',
    body: 'Every age, gender, body and background. Most of our members walked in having never thrown a punch.',
  },
  {
    title: 'No ego',
    body: 'We take boxing seriously and ourselves less so. Nobody gets hit unless they choose to spar.',
  },
  {
    title: 'Technique first',
    body: 'USA Boxing certified coaches who teach real fundamentals, not just a workout to music.',
  },
  {
    title: 'Confidence that carries over',
    body: 'The real knockout happens outside the gym: more energy, more focus, more belief in yourself.',
  },
];

// image: base name in /public/images. TODO: get a headshot for each coach (same crop and background).
export const team = [
  {
    name: 'Abbe Skinner',
    role: 'Co-founder & Owner',
    image: 'coach-abbe',
    bio: 'Former public and private school educator, certified personal trainer and USA Boxing certified coach.',
  },
  {
    name: 'Daniel Rodriguez-Mendez',
    role: 'Co-founder & Owner',
    image: 'coach-daniel',
    bio: 'San Francisco native who went from the front desk to owning the gym. USA Boxing certified coach.',
  },
  {
    name: 'Will “The Thrill” Shaw',
    role: 'Coach',
    image: 'coach-will',
    bio: 'Bay Area professional boxer with 20 pro fights and world-championship experience. Leads advanced technique and sparring.',
  },
  {
    name: 'Adolfo Velez',
    role: 'Coach · Youth Program',
    image: 'coach-adolfo',
    bio: 'From Guadalajara, started boxing at 18 and fought as an amateur in the US. USA Boxing certified coach and lead youth coach.',
  },
  {
    name: 'Andres “El Gallo” Hernandez',
    role: 'Coach',
    image: 'coach-andres',
    bio: 'San Francisco native whose coaching builds mental, emotional and physical toughness.',
  },
  {
    name: 'Jalen Clark',
    role: 'Coach',
    image: 'coach-jalen',
    bio: 'Amateur boxer with 15 years in the sport and 15+ fights, preparing to turn pro.',
  },
  {
    name: 'Kat Zhembrovska',
    role: 'Massage Therapist',
    image: 'coach-kat',
    bio: 'Certified massage therapist specializing in sports massage and myofascial release.',
  },
];
