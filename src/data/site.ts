// Single source of truth for site content.

export const studio = {
  name: 'Grasp the Nettle',
  tagline: 'Tattoo studio · Cardiff',
  location: 'Cardiff, Wales',
  instagram: 'https://www.instagram.com/graspthenettle.tattoo/',
  address: '34-36 Monthermer Rd, Cardiff, CF24 4RA',
  mapUrl: 'https://www.google.com/maps/search/?api=1&query=34-36+Monthermer+Rd+Cardiff+CF24+4RA',
  hours: [
    ['Monday', 'Closed'],
    ['Tuesday', '11am – 6pm'],
    ['Wednesday', '11am – 6pm'],
    ['Thursday', '11am – 6pm'],
    ['Friday', '11am – 6pm'],
    ['Saturday', '11am – 6pm'],
    ['Sunday', 'Closed'],
  ] as [string, string][],
};

export type Artist = {
  id: string;
  name: string;
  handle: string;
  style: string;
  blurb: string;
  specialities: string[];
  instagram: string;
  bookingLabel: string;
  bookingUrl: string;
  bookingNote: string;
  motifs: string[];
  tone: 'green' | 'ink' | 'bright';
};

export const artists: Artist[] = [
  {
    id: 'fowldriptattoo',
    name: 'fowldriptattoo',
    handle: '@fowldriptattoo',
    style: 'Nature-inspired traditional',
    blurb:
      'fowldriptattoo is a tattoo artist based in Cardiff, Wales. The work is mostly inspired by folk art and traditional tattooing. Wildlife and plants are some of the favourite subjects, and one of the goals is to tattoo as many living things from across the British Isles as possible!',
    specialities: ['Folk art & traditional', 'Wildlife & plants', 'Flash & custom', 'Colour'],
    instagram: 'https://www.instagram.com/fowldriptattoo/',
    bookingLabel: 'Email fowldriptattoo',
    bookingUrl: 'mailto:fowldrip@gmail.com',
    bookingNote:
      "Include your name and pronouns, your idea (or ask for suggestions), size and placement. You'll get a reply within a few days with questions and booking info.",
    motifs: ['mushroom', 'frog', 'fern', 'moth'],
    tone: 'green',
  },
  {
    id: 'rodrigops-tattoos',
    name: 'rodrigops_tattoos',
    handle: '@rodrigops_tattoos',
    style: 'Blackwork · vegan tattoo',
    blurb:
      'Blackwork in the style of old engravings: statues, architecture, thorns and mythology, sometimes with a touch of red. Large pieces and repeatable designs, using vegan materials.',
    specialities: ['Blackwork', 'Large pieces', 'Flash & custom', 'Freehand'],
    instagram: 'https://www.instagram.com/rodrigops_tattoos/',
    bookingLabel: 'Send an enquiry',
    bookingUrl: 'https://form.jotform.com/233196035075354',
    bookingNote: 'Enquiries are made through the online form.',
    motifs: ['arch', 'amphora', 'eye', 'goblet'],
    tone: 'ink',
  },
  {
    id: 'me-tattoo-good',
    name: 'me.tattoo.good',
    handle: '@me.tattoo.good',
    style: 'Colourful illustrative',
    blurb:
      'Colourful character and illustrative tattoos: Pokémon, quirky flash and custom designs.',
    specialities: ['Colour illustration', 'Characters', 'Pokémon', 'Flash & custom'],
    instagram: 'https://www.instagram.com/me.tattoo.good/',
    bookingLabel: 'Book online',
    bookingUrl: 'https://forms.gle/NEUoNE7wqhoKq5fQ8',
    bookingNote: 'Bookings are made through the online form.',
    motifs: ['critter', 'owl', 'bolt'],
    tone: 'bright',
  },
];

export const aftercare = [
  {
    title: 'Keep it wrapped',
    body: 'You\'ll leave the studio with your tattoo wrapped. Please leave this on for 3 hours.',
  },
  {
    title: 'Clean hands',
    body: 'When removing the wrap, make sure your hands are clean!',
  },
  {
    title: 'Wash gently',
    body: 'Gently wash with soap and water twice a day, or more if you get sweaty or dirty.',
  },
  {
    title: 'Moisturise',
    body: 'Use the recommended aftercare cream once dry after washing.',
  },
];

export const faqs = [
  {
    q: 'How do I book?',
    a: 'Each artist books individually. Use the booking button on their profile, which opens their enquiry form or email. Include your idea (or ask for suggestions), size and placement, plus your name and pronouns if you\'re emailing. Your artist will reply with questions and booking info.',
  },
  {
    q: 'Do you do flash and custom designs?',
    a: 'Yes, every artist does both. For custom work, send as much detail as you can about your idea and the artist will design it in their own style. If you like a flash design, ask about it when you enquire.',
  },
  {
    q: 'Is a deposit required?',
    a: 'Yes, always. Your appointment is confirmed once we receive the deposit. We\'re a fully cashless studio with no card machines on site, so you pay any remaining balance after your session by bank transfer to the same account you used for the deposit.',
  },
  {
    q: 'How should I prepare for my appointment?',
    a: 'Eat a solid meal, drink plenty of water and be well rested, healthy and not hungover. The area to be tattooed needs to be in reasonable condition, as we can\'t tattoo over sunburn, cuts or damaged skin. Please don\'t use numbing creams or topical anaesthetics, because we can\'t tattoo if they\'ve been applied. Snacks, drinks and headphones are welcome, and there\'s Wi-Fi.',
  },
  {
    q: 'Can I bring someone with me?',
    a: 'You\'re welcome to bring one guest. Just let us know in advance so we can prepare a space for them.',
  },
  {
    q: 'Where are you, and what if I\'m running late?',
    a: 'We\'re at 34-36 Monthermer Rd, Cardiff, CF24 4RA. There\'s some on-street parking nearby (check the signs for permit-only bays), but none dedicated to the shop. Please arrive no earlier than 10 minutes before your appointment, as waiting space is limited. If you\'re going to be late, get in touch as soon as you know. More than 30 minutes late and we may need to reschedule.',
  },
  {
    q: 'Do I need to be a certain age or bring ID?',
    a: 'In the UK you must be at least 18 years old. Please bring valid photo ID, such as a passport or driving licence. We need to copy it for our consent forms and can\'t tattoo without it.',
  },
];
