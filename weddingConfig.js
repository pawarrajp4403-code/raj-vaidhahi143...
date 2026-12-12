import bridePortraitImg from './bride-portrait.jpg';
import galleryMandapImg from './gallery-mandap.jpg';
import galleryHaldiMehendiImg from './gallery-haldi-mehendi.jpg';
import gallerySangeetReceptionImg from './gallery-sangeet-reception.jpg';
import galleryRitualsImg from './gallery-rituals.jpg';
import weddingMusicTrack from './wedding-music.mp3';

/**
 * Centralized Editable Configuration for Raj & Vaidhahi's Wedding Invitation.
 * All unknown details (dates, times, venues, story milestones, family names) use
 * clearly marked editable placeholders until actual details are confirmed.
 * These can also be updated live in the built-in Studio Editor and saved to the backend.
 */
export const DEFAULT_WEDDING_CONFIG = {
  couple: {
    groomName: 'Raj',
    brideName: 'Vaidhahi',
    monogram: 'R & V',
    heroHeadline: 'Two Souls, One Beautiful Journey',
    heroSubtext:
      'Together with our families, we invite you to celebrate the beginning of our forever.',
    envelopePrompt: 'You Are Cordially Invited',
    weddingDateISO: '2027-02-14T18:00:00+05:30',
    weddingDateLabel: 'Wedding Date Placeholder (Editable in Studio)',
    isDateConfirmed: false,
  },

  portraits: {
    groom: {
      name: 'Raj',
      title: 'The Groom',
      subtitle: 'Son of [Groom Parents Placeholder]',
      imageUrl: '', // Empty triggers the bespoke royal ivory-sherwani vector portrait placeholder
      caption:
        'Illustrative royal groom portrait placeholder — upload Raj’s photograph anytime.',
      badge: 'Editable Portrait Slot',
      isPlaceholder: true,
    },
    bride: {
      name: 'Vaidhahi',
      title: 'The Bride',
      subtitle: 'Daughter of [Bride Parents Placeholder]',
      imageUrl: bridePortraitImg,
      caption:
        'Illustrative AI bridal portrait — replace with Vaidhahi’s personal photograph anytime.',
      badge: 'AI Illustrative Portrait • Editable',
      isPlaceholder: true,
    },
  },

  story: {
    heading: 'Two Hearts, One Destiny',
    subheading: 'Our Journey Together',
    milestones: [
      {
        id: 'first-met',
        era: '[Year / Season Placeholder]',
        title: 'How We Met',
        description:
          'Editable placeholder: Share the memorable moment Raj and Vaidhahi first crossed paths — a warm conversation, a shared smile, and the start of something timeless.',
        isPlaceholder: true,
      },
      {
        id: 'special-memories',
        era: '[Special Chapter Placeholder]',
        title: 'Cherished Memories',
        description:
          'Editable placeholder: Add your favourite trips, milestones, family celebrations, or everyday moments that brought your hearts closer together.',
        isPlaceholder: true,
      },
      {
        id: 'engagement',
        era: '[Engagement Date Placeholder]',
        title: 'The Engagement',
        description:
          'Editable placeholder: Describe the ring ceremony, the promise made under golden lights, and the joyous blessings of both families.',
        isPlaceholder: true,
      },
      {
        id: 'forever-begins',
        era: '[Wedding Season Placeholder]',
        title: 'Journey Towards Marriage',
        description:
          'Editable placeholder: As two families unite in love and tradition, we count down the moments until we take the sacred vows together.',
        isPlaceholder: true,
      },
    ],
  },

  ceremonies: [
    {
      id: 'haldi',
      name: 'Haldi Ceremony',
      sanskritTag: 'Sacred Turmeric Blessings',
      date: '[Haldi Date — To Be Announced]',
      time: '[Haldi Time — Editable Placeholder]',
      venue: '[Haldi Venue — Editable Placeholder]',
      description:
        'A vibrant morning filled with golden turmeric blessings, marigold petals, folk melodies, and joyful laughter with loved ones.',
      dressCode: 'Shades of Marigold Yellow & Ivory',
      icon: 'sun',
      isPlaceholder: true,
    },
    {
      id: 'mehendi',
      name: 'Mehendi Ceremony',
      sanskritTag: 'Artistry of Henna & Love',
      date: '[Mehendi Date — To Be Announced]',
      time: '[Mehendi Time — Editable Placeholder]',
      venue: '[Mehendi Venue — Editable Placeholder]',
      description:
        'An afternoon celebration of intricate henna artistry, traditional dholki beats, floral swings, and heartfelt camaraderie.',
      dressCode: 'Emerald Green, Blush Pink & Festive Florals',
      icon: 'sparkles',
      isPlaceholder: true,
    },
    {
      id: 'sangeet',
      name: 'Sangeet Ceremony',
      sanskritTag: 'An Evening of Music & Dance',
      date: '[Sangeet Date — To Be Announced]',
      time: '[Sangeet Time — Editable Placeholder]',
      venue: '[Sangeet Venue — Editable Placeholder]',
      description:
        'A dazzling royal night under crystal chandeliers with choreographed family performances, soulful melodies, and festive celebration.',
      dressCode: 'Royal Burgundy, Champagne Gold & Indo-Western',
      icon: 'music',
      isPlaceholder: true,
    },
    {
      id: 'wedding',
      name: 'Wedding Ceremony',
      sanskritTag: 'Royal Wedding Union',
      date: '[Wedding Date — To Be Announced]',
      time: '[Ceremony Time — Editable Placeholder]',
      venue: '[Wedding Venue — Editable Placeholder]',
      description:
        'The auspicious union of Raj & Vaidhahi amidst timeless rituals, floral garlands, and the warm blessings of our elders.',
      dressCode: 'Traditional Silk Sarees, Lehengas & Bandhgalas',
      icon: 'flame',
      isPlaceholder: true,
    },
    {
      id: 'reception',
      name: 'Grand Reception',
      sanskritTag: 'Celebration Dinner & Blessings',
      date: '[Reception Date — To Be Announced]',
      time: '[Reception Time — Editable Placeholder]',
      venue: '[Reception Ballroom — Editable Placeholder]',
      description:
        'An elegant evening banquet welcoming Raj & Vaidhahi as newlyweds with fine dining, warm toasts, and timeless memories.',
      dressCode: 'Evening Couture & Royal Formals',
      icon: 'crown',
      isPlaceholder: true,
    },
  ],

  venue: {
    heading: 'Find Your Way to Our Celebration',
    venueName: '[Wedding Venue Name — To Be Announced]',
    fullAddress:
      '[Full Venue Street Address, City, State & PIN Code — Editable Placeholder]',
    landmark: '[Nearest Landmark / Arrival Note — Optional Placeholder]',
    mapQuery: '', // Leave blank until actual venue is entered so no fake map is displayed
    googleMapsEmbedUrl: '',
    directionsUrl: '',
    isConfirmed: false,
  },

  invitationMessage: {
    title: 'Blessings & Invitation',
    paragraphs: [
      'With the blessings of our elders and the love of our families, we joyfully invite you to be a part of our wedding celebration.',
      'Your presence and blessings will make our special day even more memorable.',
    ],
  },

  families: {
    groomFamily: {
      heading: "Groom's Family",
      subheading: 'Blessings from Raj’s Family',
      fatherName: "[Father's Name — Editable Placeholder]",
      motherName: "[Mother's Name — Editable Placeholder]",
      members: [
        '[Grandparents / Elders — Editable Placeholder]',
        '[Siblings & Extended Family — Editable Placeholder]',
      ],
      isPlaceholder: true,
    },
    brideFamily: {
      heading: "Bride's Family",
      subheading: 'Blessings from Vaidhahi’s Family',
      fatherName: "[Father's Name — Editable Placeholder]",
      motherName: "[Mother's Name — Editable Placeholder]",
      members: [
        '[Grandparents / Elders — Editable Placeholder]',
        '[Siblings & Extended Family — Editable Placeholder]',
      ],
      isPlaceholder: true,
    },
  },

  gallery: [
    {
      id: 'mandap',
      src: galleryMandapImg,
      title: 'Royal Courtyard Pavilion',
      caption:
        'Illustrative AI Wedding Decor Preview — Twilight palace courtyard draped in ivory silk, burgundy velvet, and marigolds.',
      tag: 'Illustrative Decor Placeholder',
    },
    {
      id: 'haldi-mehendi',
      src: galleryHaldiMehendiImg,
      title: 'Haldi & Mehendi Garden Pavilion',
      caption:
        'Illustrative AI Wedding Decor Preview — Sunlit heritage courtyard with floral jhula swing and brass petal urlis.',
      tag: 'Illustrative Decor Placeholder',
    },
    {
      id: 'sangeet-reception',
      src: gallerySangeetReceptionImg,
      title: 'Grand Sangeet & Reception Hall',
      caption:
        'Illustrative AI Wedding Decor Preview — Candlelit royal burgundy arches and cascading floral chandeliers.',
      tag: 'Illustrative Decor Placeholder',
    },
    {
      id: 'rituals',
      src: galleryRitualsImg,
      title: 'Sacred Wedding Traditions',
      caption:
        'Illustrative AI Wedding Decor Preview — Henna-adorned hands, golden kalire, and glowing brass aarti thali.',
      tag: 'Illustrative Decor Placeholder',
    },
  ],

  music: {
    title: 'Royal Wedding Melody',
    subtitle: 'Raj & Vaidhahi Wedding Soundtrack',
    autoStartOnEnvelopeOpen: true,
    customAudioUrl: weddingMusicTrack,
  },

  closing: {
    signOff: 'With Love,',
    coupleLine: 'RAJ ❤️ VAIDHAHI',
    thankYouText: 'Thank You For Being A Part Of Our Special Journey.',
  },
};
