// Content layer. Kept separate from components so this can later be swapped
// for a CMS or API response without touching layout/animation code.

export const stats = [
  { value: 100000, suffix: '+', label: 'Students reached', decimals: 0 },
  { value: 500, suffix: '+', label: 'Partner schools', decimals: 0 },
  { value: 2000, suffix: '+', label: 'Teachers trained', decimals: 0 },
  { value: 18, suffix: '', label: 'Years running', decimals: 0 },
];

// ⚠️ IMAGE PLACEHOLDERS
// Every `image` field below points at picsum.photos (a free placeholder
// photo service) with a fixed seed, so the same "random" photo shows up
// every time instead of changing on refresh. To use your own images:
//   1. Upload your photo somewhere public (your own site, a CDN, S3, etc.)
//   2. Replace the `image: '...'` value with your photo's URL.
// That's it — no other code needs to change.

export const flagshipPrograms = [
  {
    code: '01',
    category: 'Hackathon',
    name: 'PyAIHack',
    description:
      'A national hackathon track for secondary-school students building real projects in Python and applied AI.',
    images: [
      'https://picsum.photos/seed/scci-pyaihack-1/900/700',
      'https://picsum.photos/seed/scci-pyaihack-2/900/700',
      'https://picsum.photos/seed/scci-pyaihack-3/700/1000',
    ],
  },
  {
    code: '02',
    category: 'IoT · Robotics',
    name: 'RoboSensei',
    description:
      'IoT, AI, coding and robotics — a hands-on track for students wiring sensors to logic for the first time.',
    images: [
      'https://picsum.photos/seed/scci-robosensei-1/900/700',
      'https://picsum.photos/seed/scci-robosensei-2/900/700',
      'https://picsum.photos/seed/scci-robosensei-3/700/1000',
    ],
  },
  {
    code: '03',
    category: 'Competition',
    name: 'Robotics League',
    description:
      'A competitive league where school teams design, build, and pit robots against each other for regional titles.',
    images: [
      'https://picsum.photos/seed/scci-league-1/900/700',
      'https://picsum.photos/seed/scci-league-2/900/700',
      'https://picsum.photos/seed/scci-league-3/700/1000',
    ],
  },
  {
    code: '04',
    category: 'Maker Space',
    name: 'Innovation Center',
    description:
      'Physical maker-space partnerships inside partner schools, equipped for sustained project-based learning.',
    images: [
      'https://picsum.photos/seed/scci-center-1/900/700',
      'https://picsum.photos/seed/scci-center-2/900/700',
      'https://picsum.photos/seed/scci-center-3/700/1000',
    ],
  },
];

export const services = [
  {
    number: '01',
    name: 'School Onboarding',
    description:
      'We assess a school and wire up its first computer club — space, equipment list, and a starting curriculum track.',
  },
  {
    number: '02',
    name: 'Teacher Training',
    description:
      'Hands-on professional development so a school\u2019s own teachers can run the club long after we leave.',
  },
  {
    number: '03',
    name: 'Curriculum & Competitions',
    description:
      'Structured coding, robotics, and AI curriculum that feeds directly into regional and national competitions.',
  },
  {
    number: '04',
    name: 'Innovation Center Setup',
    description:
      'A physical maker space inside the school, equipped for sustained, project-based learning beyond the classroom.',
  },
  {
    number: '05',
    name: 'Certification & Recognition',
    description:
      'International certificates that schools can count toward continuing education requirements for staff.',
  },
];

export const challenge = {
  title: 'The Open Innovation Challenge',
  description:
    'Our STEAM exhibition day where students present real projects across categories — judged, awarded, and celebrated.',
  categories: [
    'Coding, AI & Robotics',
    'Smart City Design',
    'Virtual & Augmented Reality',
    'Animation & Cartoon Design',
    'Art-in-STEAM',
    'Game Design',
    'Science Project',
  ],
};

export const gallery = [
  { image: 'https://picsum.photos/seed/scci-gallery-1/800/1000', caption: 'Robotics build session' },
  { image: 'https://picsum.photos/seed/scci-gallery-2/800/600', caption: 'STEAM Summit & Awards' },
  { image: 'https://picsum.photos/seed/scci-gallery-3/800/900', caption: 'Coding club, Lagos' },
  { image: 'https://picsum.photos/seed/scci-gallery-4/800/650', caption: 'Open Innovation Challenge' },
  { image: 'https://picsum.photos/seed/scci-gallery-5/800/1000', caption: 'Girls in STEAM Robotics' },
  { image: 'https://picsum.photos/seed/scci-gallery-6/800/700', caption: 'Teacher training day' },
  { image: 'https://picsum.photos/seed/scci-gallery-7/800/950', caption: 'Animation & design track' },
  { image: 'https://picsum.photos/seed/scci-gallery-8/800/620', caption: 'Robotics League finals' },
];

export const events = [
  {
    year: '2025',
    title: 'SCCI International STEAM Summit & Awards',
    description:
      'The flagship annual gathering of educators, mentors, and students recognising a year of STEAM achievement.',
    tag: 'Summit',
  },
  {
    year: '2025',
    title: 'SCCI Robotics League Competition',
    description:
      'Student teams register and compete with original robotics builds judged by industry mentors.',
    tag: 'Competition',
    cta: { label: 'Register a team', href: 'https://forms.gle/eaNMKnbFJ4Mk5mBw5' },
  },
];

export const partners = [
  'Computer Professionals Registration Council of Nigeria',
  'Nigeria Computer Society',
  'Sidmach',
  'Jidaw',
  'Union Systems',
  'Olufunmilayo Oke Foundation',
  'Upperlink',
  'RoboRAVE',
];

export const contact = {
  email: 'scci@scci.org.ng',
  phones: ['+234 906 704 2555', '+234 802 532 8915'],
  addresses: [
    { region: 'Lagos', line: '32 Akinremi Street, Ikeja, Lagos, Nigeria' },
    {
      region: 'Ogun State',
      line: 'Goddey Complex, Mowe-Ofada Road, Ogun State, Nigeria',
    },
  ],
  social: [
    { label: 'Twitter', href: 'https://twitter.com/scci.org.ng' },
    { label: 'Instagram', href: 'https://instagram.com/scci.org.ng' },
    { label: 'Facebook', href: 'https://www.facebook.com/scci.org.ng' },
    { label: 'YouTube', href: 'https://www.youtube.com/watch?v=CQAd9f_pTGY' },
  ],
};

export const navLinks = [
  { label: 'Programs', href: '#programs' },
  { label: 'Services', href: '#services' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Events', href: '#events' },
  { label: 'Partners', href: '#partners' },
  { label: 'Contact', href: '#contact' },
];
