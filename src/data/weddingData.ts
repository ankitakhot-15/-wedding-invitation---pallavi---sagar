// export type RevealMode = 'wipe-turmeric' | 'wipe-henna' | 'tap-dhol' | 'butterfly';

// export interface CeremonyEvent {
//   key: 'mehendi' | 'sangeet' | 'haldi' | 'wedding';
//   nameEn: string;
//   subtitleEn: string;
//   dayShort: string;
//   dateNumber: string;
//   monthYear: string;
//   fullDateEn: string;
//   timeText: string;
//   quote: string;
//   shortLine: string;
//   venueLine: string;
//   venueSubLine: string;
//   mapUrl: string;
//   cardImage: string;
//   darkSurface: boolean;
//   textPosition: 'bottom-cartouche' | 'center-arch';
//   accentColor: string;
//   reveal: {
//     mode: RevealMode;
//     actionPrompt: string;
//     coachTitle: string;
//     coachSub: string;
//     hint: string;
//   };
//   videoScene: string;
//   videoActionScene: string;
//   videoCaptions: [string, string, string];
// }

// export const WEDDING_CONFIG = {
//   brideEn: 'Pallavi',
//   brideFullEn: 'Pallavi Gajgeshwar',
//   brideLineageEn:
//     'Daughter of Sau. Kamal & Shri. Santosh Ganpati Gajgeshwar · Granddaughter of Late Ganpati Laxman Gajgeshwar',
//   groomEn: 'Sagar',
//   groomFullEn: 'Sagar Parge',
//   groomLineageEn:
//     'Son of Shri. Gopal Eknath Parge · Grandson of Shri. Eknath Kariyappa Parge',
//   blessingEn: 'With the Divine Blessings of Shri Gajanan, Devi Renuka & Shri Ghodeshwar',
//   inviteMessageEn:
//     'This is a joyous celebration in our family’s life. We warmly invite you and your family to grace this auspicious occasion with your presence and bless the couple as they begin their lifelong journey together.',
//   hashtag: '#PallaviWedsSagar',
//   weddingDateISO: '2026-12-31T12:15:00+05:30',
//   weddingDateEn: 'Thursday, 31 December 2026',
//   weddingDateShortEn: '31 December 2026',
//   tithiEn: 'Margashirsha Krishna Ashtami, Shaka 1948',
//   muhurthamEn: '12:15 PM',
//   muhurthamNoteEn: 'Akshataropan Muhurtham',
//   venueNameEn: 'Patil Hall',
//   venueAddressEn: 'Temblaiwadi, Vikramnagar Road, Kolhapur',
//   homeAddressEn: 'Plot No. 7, Samarth Colony, Temblaiwadi, Kolhapur',
//   cityEn: 'Kolhapur',
//   hostsPrimaryEn: 'Sau. Kamal & Shri. Santosh Ganpati Gajgeshwar',
//   hostsFamilyEn: 'Abhishek & Karan Santosh Gajgeshwar · Gajgeshwar Family',
//   mapUrl:
//     'https://www.google.com/maps/dir//Patil+Mangal+karyalaya,+M7W8%2BPJX,+Temblaiwadi,+Uchgaon,+Kolhapur,+Maharashtra+416005/@16.6913334,74.2766183,15z/data=!4m8!4m7!1m0!1m5!1m1!1s0x3bc101f486460577:0x3770dc14d1db00cf!2m2!1d74.2663228!2d16.6969122?entry=ttu&g_ep=EgoyMDI2MTExOC4xIKXMDSoASAFQAw%3D%3D',
//   homeMapUrl:
//     'https://www.google.com/maps/search/?api=1&query=Temblaiwadi,+Uchgaon,+Kolhapur,+Maharashtra+416005',
//   heroImage: '/src/assets/images/hero_courtyard_mandap_1795159549614.jpg',
//   venueImage: '/src/assets/images/mandap_kolhapur_venue_1795152702669.jpg',
//   ganeshImage: '/src/assets/images/ganesh_royal_emblem_1795152701464.jpg',
//   couplePhoto: '/assets/aistudio/image.png',
//   // couplePhoto: '/assets/aistudio/WhatsApp_Image_2026-11-23_at_5.55.59_PM_0ef33ce0.jpeg',
// } as const;

// export const CEREMONY_SCHEDULE: CeremonyEvent[] = [
//   {
//     key: 'mehendi',
//     nameEn: 'Mehendi Ceremony',
//     subtitleEn: 'Henna & Folk Songs',
//     dayShort: 'Tue',
//     dateNumber: '29',
//     monthYear: 'Dec 2026',
//     fullDateEn: 'Tuesday, 29 December 2026',
//     timeText: '7:00 PM onwards',
//     quote: 'Let the colours of mehendi fill our hearts with joy',
//     shortLine:
//       'Hands adorned with intricate henna, hearts full of laughter, folk melodies, and warm family moments.',
//     venueLine: 'Plot No. 7, Samarth Colony, Temblaiwadi, Kolhapur',
//     venueSubLine: 'Home Address · Bride’s Residence',
//     mapUrl:
//       'https://www.google.com/maps/search/?api=1&query=Temblaiwadi,+Uchgaon,+Kolhapur,+Maharashtra+416005',
//     cardImage: '/src/assets/images/card_mehendi_invite_1795159547724.jpg',
//     darkSurface: false,
//     textPosition: 'bottom-cartouche',
//     accentColor: '#4E6B47',
//     reveal: {
//       mode: 'wipe-henna',
//       actionPrompt: 'Scratch Henna',
//       coachTitle: 'Scratch away the henna',
//       coachSub: 'Brush across the card to unveil the Mehendi invite',
//       hint: 'Keep brushing gently to reveal',
//     },
//     videoScene: '/src/assets/images/ghibli_mehendi_couple_1795443863008.jpg',
//     videoActionScene: '/src/assets/images/ghibli_mehendi_action_1795443886633.jpg',
//     videoCaptions: [
//       'Intricate Bridal Henna · Drawing Mehendi',
//       'Pallavi & Sagar · Twilight Celebration',
//       'Tuesday, 29 December 2026 · 7:00 PM',
//     ],
//   },
//   {
//     key: 'sangeet',
//     nameEn: 'Sangeet Ceremony',
//     subtitleEn: 'Music & Celebration',
//     dayShort: 'Tue',
//     dateNumber: '29',
//     monthYear: 'Dec 2026',
//     fullDateEn: 'Tuesday, 29 December 2026',
//     timeText: '8:00 PM onwards',
//     quote: 'An evening of music, dance, and sparkling memories',
//     shortLine:
//       'An evening of joyful beats, family dances, and celebration under festive lights at our residence.',
//     venueLine: 'Plot No. 7, Samarth Colony, Temblaiwadi, Kolhapur',
//     venueSubLine: 'Home Address · Bride’s Residence',
//     mapUrl:
//       'https://www.google.com/maps/search/?api=1&query=Temblaiwadi,+Uchgaon,+Kolhapur,+Maharashtra+416005',
//     cardImage: '/src/assets/images/card_sangeet_invite_1795159550093.jpg',
//     darkSurface: true,
//     textPosition: 'bottom-cartouche',
//     accentColor: '#D3A03E',
//     reveal: {
//       mode: 'tap-dhol',
//       actionPrompt: 'Play the Dhol',
//       coachTitle: 'Play the dhol',
//       coachSub: 'Tap the royal drum twice to strike up the music',
//       hint: 'Tap the dhol twice to unveil',
//     },
//     videoScene: '/src/assets/images/ghibli_sangeet_couple_1795443865347.jpg',
//     videoActionScene: '/src/assets/images/ghibli_sangeet_action_1795443885132.jpg',
//     videoCaptions: [
//       'Sangeet Evening · Dancing to the Royal Dhol',
//       'Pallavi & Sagar · Festive Twirl',
//       'Tuesday, 29 December 2026 · 8:00 PM',
//     ],
//   },
//   {
//     key: 'haldi',
//     nameEn: 'Haldi Ceremony',
//     subtitleEn: 'Golden Turmeric Blessings',
//     dayShort: 'Wed',
//     dateNumber: '30',
//     monthYear: 'Dec 2026',
//     fullDateEn: 'Wednesday, 30 December 2026',
//     timeText: '7:00 PM onwards',
//     quote: 'A splash of turmeric, a shower of warmth and blessings',
//     shortLine:
//       'An evening of golden turmeric, marigold garlands, and joyful family blessings at our residence.',
//     venueLine: 'Plot No. 7, Samarth Colony, Temblaiwadi, Kolhapur',
//     venueSubLine: 'Home Address · Bride’s Residence',
//     mapUrl:
//       'https://www.google.com/maps/search/?api=1&query=Temblaiwadi,+Uchgaon,+Kolhapur,+Maharashtra+416005',
//     cardImage: '/src/assets/images/card_haldi_invite_1795159561580.jpg',
//     darkSurface: false,
//     textPosition: 'bottom-cartouche',
//     accentColor: '#C8891E',
//     reveal: {
//       mode: 'wipe-turmeric',
//       actionPrompt: 'Scratch Turmeric',
//       coachTitle: 'Scratch away the turmeric',
//       coachSub: 'Drag your finger or cursor across the card',
//       hint: 'Keep brushing gently to reveal',
//     },
//     videoScene: '/src/assets/images/ghibli_haldi_couple_1795443862303.jpg',
//     videoActionScene: '/src/assets/images/ghibli_haldi_action_1795443886048.jpg',
//     videoCaptions: [
//       'Auspicious Turmeric · Applying Golden Haldi',
//       'Pallavi & Sagar · Marigold Blessings',
//       'Wednesday, 30 December 2026 · 7:00 PM',
//     ],
//   },
//   {
//     key: 'wedding',
//     nameEn: 'Wedding Ceremony',
//     subtitleEn: 'Auspicious Muhurtham',
//     dayShort: 'Thu',
//     dateNumber: '31',
//     monthYear: 'Dec 2026',
//     fullDateEn: 'Thursday, 31 December 2026',
//     timeText: 'Muhurtham · 12:15 PM',
//     quote: 'Where two hearts unite in love, tradition, and forever',
//     shortLine:
//       'Sacred Akshataropan and wedding vows celebrated with family and loved ones.',
//     venueLine: 'Patil Hall, Temblaiwadi',
//     venueSubLine: 'Vikramnagar Road, Kolhapur',
//     mapUrl:
//       'https://www.google.com/maps/dir//Patil+Mangal+karyalaya,+M7W8%2BPJX,+Temblaiwadi,+Uchgaon,+Kolhapur,+Maharashtra+416005/@16.6913334,74.2766183,15z/data=!4m8!4m7!1m0!1m5!1m1!1s0x3bc101f486460577:0x3770dc14d1db00cf!2m2!1d74.2663228!2d16.6969122?entry=ttu&g_ep=EgoyMDI2MTExOC4xIKXMDSoASAFQAw%3D%3D',
//     cardImage: '/src/assets/images/card_wedding_invite_1795159552994.jpg',
//     darkSurface: false,
//     textPosition: 'center-arch',
//     accentColor: '#9A3340',
//     reveal: {
//       mode: 'butterfly',
//       actionPrompt: 'Release Butterflies',
//       coachTitle: 'Set the butterflies free',
//       coachSub: 'Tap once and watch the golden wings unveil the Muhurtham',
//       hint: 'Tap to let them carry it away',
//     },
//     videoScene: '/src/assets/images/ghibli_wedding_couple_1795443862591.jpg',
//     videoActionScene: '/src/assets/images/ghibli_wedding_action_1795443884912.jpg',
//     videoCaptions: [
//       'Sacred Varmala Exchange · Auspicious Union',
//       'Saptapadi · Seven Steps Around the Sacred Fire',
//       'Thursday, 31 December 2026 · Muhurtham 12:15 PM',
//     ],
//   },
// ];
export type RevealMode = 'wipe-turmeric' | 'wipe-henna' | 'tap-dhol' | 'butterfly';

export interface CeremonyEvent {
  key: 'mehendi' | 'sangeet' | 'haldi' | 'wedding';
  nameEn: string;
  subtitleEn: string;
  dayShort: string;
  dateNumber: string;
  monthYear: string;
  fullDateEn: string;
  timeText: string;
  quote: string;
  shortLine: string;
  venueLine: string;
  venueSubLine: string;
  mapUrl: string;
  cardImage: string;
  darkSurface: boolean;
  textPosition: 'bottom-cartouche' | 'center-arch';
  accentColor: string;
  reveal: {
    mode: RevealMode;
    actionPrompt: string;
    coachTitle: string;
    coachSub: string;
    hint: string;
  };
  videoScene: string;
  videoActionScene: string;
  videoCaptions: [string, string, string];
}

export const WEDDING_CONFIG = {
  brideEn: 'Pallavi',
  brideFullEn: 'Pallavi Gajgeshwar',
  brideLineageEn:
    'Daughter of Sau. Kamal & Shri. Santosh Ganpati Gajgeshwar · Granddaughter of Late Ganpati Laxman Gajgeshwar',
  groomEn: 'Sagar',
  groomFullEn: 'Sagar Parge',
  groomLineageEn:
    'Son of Shri. Gopal Eknath Parge · Grandson of Shri. Eknath Kariyappa Parge',
  blessingEn: 'With the Divine Blessings of Shri Gajanan, Devi Renuka & Shri Ghodeshwar',
  inviteMessageEn:
    'This is a joyous celebration in our family’s life. We warmly invite you and your family to grace this auspicious occasion with your presence and bless the couple as they begin their lifelong journey together.',
  hashtag: '#PallaviWedsSagar',
  weddingDateISO: '2026-12-31T12:15:00+05:30',
  weddingDateEn: 'Thursday, 31 December 2026',
  weddingDateShortEn: '31 December 2026',
  tithiEn: 'Margashirsha Krishna Ashtami, Shaka 1948',
  muhurthamEn: '12:15 PM',
  muhurthamNoteEn: 'Akshataropan Muhurtham',
  venueNameEn: 'Patil Hall',
  venueAddressEn: 'Temblaiwadi, Vikramnagar Road, Kolhapur',
  homeAddressEn: 'Plot No. 7, Samarth Colony, Temblaiwadi, Kolhapur',
  cityEn: 'Kolhapur',
  hostsPrimaryEn: 'Sau. Kamal & Shri. Santosh Ganpati Gajgeshwar',
  hostsFamilyEn: 'Abhishek & Karan Santosh Gajgeshwar · Gajgeshwar Family',
  mapUrl:
    'https://www.google.com/maps/dir//Patil+Mangal+karyalaya,+M7W8%2BPJX,+Temblaiwadi,+Uchgaon,+Kolhapur,+Maharashtra+416005/@16.6913334,74.2766183,15z/data=!4m8!4m7!1m0!1m5!1m1!1s0x3bc101f486460577:0x3770dc14d1db00cf!2m2!1d74.2663228!2d16.6969122?entry=ttu&g_ep=EgoyMDI2MTExOC4xIKXMDSoASAFQAw%3D%3D',
  homeMapUrl:
    'https://www.google.com/maps/search/?api=1&query=Temblaiwadi,+Uchgaon,+Kolhapur,+Maharashtra+416005',
  heroImage: '/src/assets/images/hero_courtyard_mandap_1795159549614.jpg',
  venueImage: '/assets/aistudio/hall_d8115fbe.webp',
  venueImageSources: [
    '/assets/aistudio/hall.webp',
    '/assets/aistudio/hall_d8115fbe.webp',
    '/src/assets/images/mandap_kolhapur_venue_1795152702669.jpg',
  ],
  ganeshImage: '/src/assets/images/ganesh_royal_emblem_1795152701464.jpg',
  couplePhoto: '/assets/aistudio/image.png',
  // couplePhoto: '/assets/aistudio/WhatsApp_Image_2026-11-23_at_5.55.59_PM_0ef33ce0.jpeg',
} as const;

export const CEREMONY_SCHEDULE: CeremonyEvent[] = [
  {
    key: 'mehendi',
    nameEn: 'Mehendi Ceremony',
    subtitleEn: 'Henna & Folk Songs',
    dayShort: 'Tue',
    dateNumber: '29',
    monthYear: 'Dec 2026',
    fullDateEn: 'Tuesday, 29 December 2026',
    timeText: '7:00 PM onwards',
    quote: 'Let the colours of mehendi fill our hearts with joy',
    shortLine:
      'Hands adorned with intricate henna, hearts full of laughter, folk melodies, and warm family moments.',
    venueLine: 'Plot No. 7, Samarth Colony, Temblaiwadi, Kolhapur',
    venueSubLine: 'Home Address · Bride’s Residence',
    mapUrl:
      'https://www.google.com/maps/search/?api=1&query=Temblaiwadi,+Uchgaon,+Kolhapur,+Maharashtra+416005',
    cardImage: '/src/assets/images/card_mehendi_invite_1795159547724.jpg',
    darkSurface: false,
    textPosition: 'bottom-cartouche',
    accentColor: '#4E6B47',
    reveal: {
      mode: 'wipe-henna',
      actionPrompt: 'Scratch Henna',
      coachTitle: 'Scratch away the henna',
      coachSub: 'Brush across the card to unveil the Mehendi invite',
      hint: 'Keep brushing gently to reveal',
    },
    videoScene: '/src/assets/images/ghibli_mehendi_couple_1795443863008.jpg',
    videoActionScene: '/src/assets/images/ghibli_mehendi_action_1795443886633.jpg',
    videoCaptions: [
      'Intricate Bridal Henna · Drawing Mehendi',
      'Pallavi & Sagar · Twilight Celebration',
      'Tuesday, 29 December 2026 · 7:00 PM',
    ],
  },
  {
    key: 'sangeet',
    nameEn: 'Sangeet Ceremony',
    subtitleEn: 'Music & Celebration',
    dayShort: 'Tue',
    dateNumber: '29',
    monthYear: 'Dec 2026',
    fullDateEn: 'Tuesday, 29 December 2026',
    timeText: '8:00 PM onwards',
    quote: 'An evening of music, dance, and sparkling memories',
    shortLine:
      'An evening of joyful beats, family dances, and celebration under festive lights at our residence.',
    venueLine: 'Plot No. 7, Samarth Colony, Temblaiwadi, Kolhapur',
    venueSubLine: 'Home Address · Bride’s Residence',
    mapUrl:
      'https://www.google.com/maps/search/?api=1&query=Temblaiwadi,+Uchgaon,+Kolhapur,+Maharashtra+416005',
    cardImage: '/src/assets/images/card_sangeet_invite_1795159550093.jpg',
    darkSurface: true,
    textPosition: 'bottom-cartouche',
    accentColor: '#D3A03E',
    reveal: {
      mode: 'tap-dhol',
      actionPrompt: 'Play the Dhol',
      coachTitle: 'Play the dhol',
      coachSub: 'Tap the royal drum twice to strike up the music',
      hint: 'Tap the dhol twice to unveil',
    },
    videoScene: '/src/assets/images/ghibli_sangeet_couple_1795443865347.jpg',
    videoActionScene: '/src/assets/images/ghibli_sangeet_action_1795443885132.jpg',
    videoCaptions: [
      'Sangeet Evening · Dancing to the Royal Dhol',
      'Pallavi & Sagar · Festive Twirl',
      'Tuesday, 29 December 2026 · 8:00 PM',
    ],
  },
  {
    key: 'haldi',
    nameEn: 'Haldi Ceremony',
    subtitleEn: 'Golden Turmeric Blessings',
    dayShort: 'Wed',
    dateNumber: '30',
    monthYear: 'Dec 2026',
    fullDateEn: 'Wednesday, 30 December 2026',
    timeText: '7:00 PM onwards',
    quote: 'A splash of turmeric, a shower of warmth and blessings',
    shortLine:
      'An evening of golden turmeric, marigold garlands, and joyful family blessings at our residence.',
    venueLine: 'Plot No. 7, Samarth Colony, Temblaiwadi, Kolhapur',
    venueSubLine: 'Home Address · Bride’s Residence',
    mapUrl:
      'https://www.google.com/maps/search/?api=1&query=Temblaiwadi,+Uchgaon,+Kolhapur,+Maharashtra+416005',
    cardImage: '/src/assets/images/card_haldi_invite_1795159561580.jpg',
    darkSurface: false,
    textPosition: 'bottom-cartouche',
    accentColor: '#C8891E',
    reveal: {
      mode: 'wipe-turmeric',
      actionPrompt: 'Scratch Turmeric',
      coachTitle: 'Scratch away the turmeric',
      coachSub: 'Drag your finger or cursor across the card',
      hint: 'Keep brushing gently to reveal',
    },
    videoScene: '/src/assets/images/ghibli_haldi_couple_1795443862303.jpg',
    videoActionScene: '/src/assets/images/ghibli_haldi_action_1795443886048.jpg',
    videoCaptions: [
      'Auspicious Turmeric · Applying Golden Haldi',
      'Pallavi & Sagar · Marigold Blessings',
      'Wednesday, 30 December 2026 · 7:00 PM',
    ],
  },
  {
    key: 'wedding',
    nameEn: 'Wedding Ceremony',
    subtitleEn: 'Auspicious Muhurtham',
    dayShort: 'Thu',
    dateNumber: '31',
    monthYear: 'Dec 2026',
    fullDateEn: 'Thursday, 31 December 2026',
    timeText: 'Muhurtham · 12:15 PM',
    quote: 'Where two hearts unite in love, tradition, and forever',
    shortLine:
      'Sacred Akshataropan and wedding vows celebrated with family and loved ones.',
    venueLine: 'Patil Hall, Temblaiwadi',
    venueSubLine: 'Vikramnagar Road, Kolhapur',
    mapUrl:
      'https://www.google.com/maps/dir//Patil+Mangal+karyalaya,+M7W8%2BPJX,+Temblaiwadi,+Uchgaon,+Kolhapur,+Maharashtra+416005/@16.6913334,74.2766183,15z/data=!4m8!4m7!1m0!1m5!1m1!1s0x3bc101f486460577:0x3770dc14d1db00cf!2m2!1d74.2663228!2d16.6969122?entry=ttu&g_ep=EgoyMDI2MTExOC4xIKXMDSoASAFQAw%3D%3D',
    cardImage: '/src/assets/images/card_wedding_invite_1795159552994.jpg',
    darkSurface: false,
    textPosition: 'center-arch',
    accentColor: '#9A3340',
    reveal: {
      mode: 'butterfly',
      actionPrompt: 'Release Butterflies',
      coachTitle: 'Set the butterflies free',
      coachSub: 'Tap once and watch the golden wings unveil the Muhurtham',
      hint: 'Tap to let them carry it away',
    },
    videoScene: '/src/assets/images/ghibli_wedding_couple_1795443862591.jpg',
    videoActionScene: '/src/assets/images/ghibli_wedding_action_1795443884912.jpg',
    videoCaptions: [
      'Sacred Varmala Exchange · Auspicious Union',
      'Saptapadi · Seven Steps Around the Sacred Fire',
      'Thursday, 31 December 2026 · Muhurtham 12:15 PM',
    ],
  },
];
