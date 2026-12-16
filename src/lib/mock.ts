/**
 * Phase 1 mock catalog. Replaced by Supabase in Phase 2 (same shapes).
 *
 * - The first 5 cards are the real Dynasty Letters cards from docs/BRAND.md and use
 *   the photos in public/cards. Their poems, prices, occasions and artist credit are
 *   PLACEHOLDERS until the real values are supplied.
 * - Everything else (artists, the other 19 cards, poems) is placeholder content taken
 *   from design/screens so the pages match the design.
 */

export type Motif =
  | "heart"
  | "branch"
  | "moon"
  | "lily"
  | "balloons"
  | "seal"
  | "birds"
  | "sun";

export type Tone = "romantic" | "funny" | "faith" | "heartfelt";
export type Feeling = "celebrate" | "love" | "comfort" | "thanks" | "holidays";

export type Occasion =
  | "valentines-day"
  | "anniversary"
  | "just-because"
  | "engagement"
  | "wedding"
  | "i-miss-you"
  | "birthday"
  | "graduation"
  | "new-baby"
  | "sympathy"
  | "get-well"
  | "encouragement"
  | "thinking-of-you"
  | "thank-you"
  | "appreciation"
  | "mothers-day"
  | "fathers-day"
  | "christmas";

export type Recipient =
  | "wife"
  | "husband"
  | "girlfriend"
  | "boyfriend"
  | "partner"
  | "mom"
  | "dad"
  | "sister"
  | "brother"
  | "grandma"
  | "grandpa"
  | "friend"
  | "anyone";

export type SizeId = "std" | "lg";

export type CardSize = {
  id: SizeId;
  name: string;
  dim: string;
  priceCents: number;
  favorite?: boolean;
};

export type Artist = {
  slug: string;
  name: string;
  initials: string;
  /** Ink portrait variant 0-5 (ArtistPortrait) */
  portrait: number;
  portraitBg: string;
  /** One line under the name on /artists */
  line: string;
  role: string;
  home: string;
  quote: string;
  bio: string[];
  since: number;
};

export type Card = {
  slug: string;
  title: string;
  artistSlug: string;
  sizes: CardSize[];
  occasions: Occasion[];
  feeling: Feeling;
  recipients: Recipient[];
  tones: Tone[];
  inside: "poem" | "blank";
  /** Drawn cover (design placeholder art) */
  motif: Motif;
  word: string;
  tint: string;
  /** Real card photo. When set, it is used as the cover and the "In hand" view. */
  photo?: string;
  /** True when the photo is a flat front (usable as the cover in the card stage). */
  photoIsFlat?: boolean;
  /** Handwritten line on the inside-left of the card */
  insideLine: string;
  /** Poem printed inside, one string per line. Always real text. */
  poem: string[];
  description: string;
  about: string[];
  isNew?: boolean;
  /** Mock sales rank, lower sells more */
  rank: number;
  /** Mock added order, higher is newer */
  added: number;
};

const sizes = (std: number): CardSize[] => [
  { id: "std", name: "Standard", dim: "5 × 7 in", priceCents: std },
  { id: "lg", name: "Large", dim: "8 × 10 in", priceCents: std + 300, favorite: true },
];

export const artists: Artist[] = [
  {
    slug: "amara-okafor",
    name: "Amara Okafor",
    initials: "AO",
    portrait: 4,
    portraitBg: "#F1E4C2",
    line: "Ink hearts, wax seals and the second outline that makes them feel real.",
    role: "Ink illustrator",
    home: "Houston, TX",
    quote: "I draw every heart twice.",
    bio: [
      "Amara started drawing in the margins of letters to her grandmother, who kept every one in a shoebox. She works with a 0.3 mm pen on cream paper, one drawing at a time, and always leaves the first outline showing underneath the second.",
      "Her cards are for the people you'd write to by hand if you had the time: partners, parents, the friend who always picks up.",
    ],
    since: 2025,
  },
  {
    slug: "jonah-reyes",
    name: "Jonah Reyes",
    initials: "JR",
    portrait: 5,
    portraitBg: "#EFE8DA",
    line: "Birds on wires, sunrises and the small hellos people forget to say.",
    role: "Pen and wash artist",
    home: "Santa Fe, NM",
    quote: "Most love lives in the small hellos.",
    bio: [
      "Jonah sketches from his kitchen window at sunrise, mostly the birds that line up on the wire across the street. He finishes each drawing with a single wash of gold.",
      "His cards are for new beginnings and everyday affection: a new baby, a first apartment, a morning worth remembering.",
    ],
    since: 2025,
  },
  {
    slug: "lena-marsh",
    name: "Lena Marsh",
    initials: "LM",
    portrait: 1,
    portraitBg: "#E9E6E1",
    line: "Night skies and moons for people who love someone far away.",
    role: "Ink illustrator",
    home: "Portland, OR",
    quote: "The same moon is a kind of letter.",
    bio: [
      "Lena drew her first moon card for a sister who moved overseas. She draws late at night, in fine black ink, and adds the stars last.",
      "Her cards are for long distances and quiet comfort, and for anyone counting the days until they see someone again.",
    ],
    since: 2025,
  },
  {
    slug: "priya-nand",
    name: "Priya Nand",
    initials: "PN",
    portrait: 2,
    portraitBg: "#F3E7E3",
    line: "Balloons, milestones and the loud, happy days worth marking.",
    role: "Illustrator",
    home: "Chicago, IL",
    quote: "Big days deserve big lines.",
    bio: [
      "Priya filled sketchbooks with party scenes long before she drew for anyone else. Her linework is bold and her balloons never quite stay in the frame.",
      "Her cards are for birthdays, anniversaries and every milestone that deserves a little noise.",
    ],
    since: 2025,
  },
  {
    slug: "thomas-bell",
    name: "Thomas Bell",
    initials: "TB",
    portrait: 3,
    portraitBg: "#EDE9DA",
    line: "Lilies and quiet lines for the days when words are hardest.",
    role: "Botanical illustrator",
    home: "Nashville, TN",
    quote: "Gentle is still strong.",
    bio: [
      "Thomas draws flowers from life, usually lilies from his own garden. He keeps his lines soft and leaves plenty of room on the page.",
      "His cards are for sympathy, healing and the moments when you want someone to know they are not alone.",
    ],
    since: 2025,
  },
  {
    slug: "mae-whitfield",
    name: "Mae Whitfield",
    initials: "MW",
    portrait: 0,
    portraitBg: "#F1E4C2",
    line: "Branches and morning light for thank-yous and fresh starts.",
    role: "Ink and gold artist",
    home: "Savannah, GA",
    quote: "Thank you is a whole poem.",
    bio: [
      "Mae draws the live oaks near her studio and the light that comes through them in the morning. Every branch is drawn in one continuous line.",
      "Her cards are for gratitude and encouragement: the teacher, the neighbor, the friend who showed up.",
    ],
    since: 2025,
  },
];

export const cards: Card[] = [
  // ---------------------------------------------------------------------------
  // Real cards (docs/BRAND.md). Poems, prices, occasions and artist are placeholders.
  // ---------------------------------------------------------------------------
  {
    slug: "anything-you-want",
    title: "Anything You Want",
    artistSlug: "amara-okafor",
    sizes: sizes(699),
    occasions: ["just-because", "anniversary", "valentines-day"],
    feeling: "love",
    recipients: ["partner", "wife", "husband", "anyone"],
    tones: ["romantic", "heartfelt"],
    inside: "poem",
    motif: "seal",
    word: "anything",
    tint: "#FBF6EA",
    photo: "/cards/anything-you-want.png",
    photoIsFlat: true,
    insideLine: "whatever you need,\nit's yours",
    poem: [
      "If you asked me for the moon tonight,",
      "I'd climb until I found the light.",
      "But all you ask is me, and true,",
      "so anything I have is you.",
    ],
    description:
      "A flat black card with gold lettering for the person you would give anything to. Inside: a four-line poem you can keep or make your own.",
    about: [
      "A quiet black cover with three gold words, made for people who want the card to say less on the outside and more on the inside.",
      "Keep the poem as it is, or change any line before we print.",
    ],
    rank: 3,
    added: 5,
  },
  {
    slug: "crowned-birthday",
    title: "Crowned Birthday",
    artistSlug: "priya-nand",
    sizes: sizes(649),
    occasions: ["birthday"],
    feeling: "celebrate",
    recipients: ["friend", "sister", "brother", "mom", "dad", "anyone"],
    tones: ["heartfelt"],
    inside: "poem",
    motif: "balloons",
    word: "happy birthday",
    tint: "#FBF6EA",
    photo: "/cards/crowned-birthday.png",
    insideLine: "another year,\nanother crown",
    poem: [
      "Another year, another crown,",
      "and still you never let it drown",
      "the joy you give to all of us.",
      "Today we make the loudest fuss.",
    ],
    description:
      "A big red balloon and a hand-lettered Happy Birthday for the person who deserves the crown. Inside: a birthday poem you can make your own.",
    about: [
      "One red balloon, drawn bold so it reads from across the room.",
      "The poem is written to be read out loud at the party. Keep it, or change any line before we print.",
    ],
    rank: 2,
    added: 4,
  },
  {
    slug: "gift-of-affirmations-pink",
    title: "Gift of Affirmations (Pink)",
    artistSlug: "mae-whitfield",
    sizes: sizes(599),
    occasions: ["encouragement", "thinking-of-you", "just-because"],
    feeling: "comfort",
    recipients: ["friend", "sister", "mom", "anyone"],
    tones: ["heartfelt", "faith"],
    inside: "poem",
    motif: "heart",
    word: "you are valued",
    tint: "#F7F0EC",
    photo: "/cards/gift-of-affirmations-pink.png",
    insideLine: "you are valued,\nalways",
    poem: [
      "You are valued, you are seen,",
      "you are more than you have been.",
      "On the days you can't believe,",
      "read this card, and then receive.",
    ],
    description:
      "\"You Are Valued\" in soft pink, for anyone who needs to hear it today. Inside: a short affirmation poem you can keep or rewrite.",
    about: [
      "Bright, simple lettering over a hand-drawn background, made to sit on a desk or a mirror long after it is opened.",
      "Keep the affirmation as it is, or make it personal before we print.",
    ],
    rank: 5,
    added: 3,
  },
  {
    slug: "gift-of-affirmations-purple",
    title: "Gift of Affirmations (Purple)",
    artistSlug: "mae-whitfield",
    sizes: sizes(599),
    occasions: ["encouragement", "thinking-of-you", "just-because"],
    feeling: "comfort",
    recipients: ["friend", "brother", "dad", "anyone"],
    tones: ["heartfelt", "faith"],
    inside: "poem",
    motif: "heart",
    word: "you are valued",
    tint: "#F3EEE6",
    photo: "/cards/gift-of-affirmations-purple.png",
    insideLine: "you are valued,\nalways",
    poem: [
      "You are valued, you are seen,",
      "you are more than you have been.",
      "On the days you can't believe,",
      "read this card, and then receive.",
    ],
    description:
      "\"You Are Valued\" in deep purple, the second colorway of Gift of Affirmations. Inside: a short affirmation poem you can keep or rewrite.",
    about: [
      "The same affirmation as the pink card, in a deeper purple for anyone who prefers it.",
      "Keep the affirmation as it is, or make it personal before we print.",
    ],
    rank: 8,
    added: 2,
  },
  {
    slug: "star-of-wonder",
    title: "Star of Wonder",
    artistSlug: "lena-marsh",
    sizes: sizes(699),
    occasions: ["christmas"],
    feeling: "holidays",
    recipients: ["anyone", "mom", "dad", "friend", "grandma", "grandpa"],
    tones: ["faith", "heartfelt"],
    inside: "poem",
    motif: "moon",
    word: "merry christmas",
    tint: "#F3EEE6",
    photo: "/cards/star-of-wonder.png",
    insideLine: "under the same\nstar tonight",
    poem: [
      "A star of wonder, high and bright,",
      "still leads us home on Christmas night.",
      "May every light upon your tree",
      "bring peace to you and those you see.",
    ],
    description:
      "A gold-starred Christmas tree under a night sky. Inside: a Christmas poem you can keep or make your own.",
    about: [
      "A deep blue sky, a tree full of lights and one gold star on top.",
      "Keep the poem as it is, or change any line before we print.",
    ],
    rank: 4,
    added: 1,
  },

  // ---------------------------------------------------------------------------
  // Placeholder cards (titles, artists, prices and covers from design/screens)
  // ---------------------------------------------------------------------------
  {
    slug: "every-tomorrow-with-you",
    title: "Every Tomorrow With You",
    artistSlug: "amara-okafor",
    sizes: sizes(699),
    occasions: ["valentines-day", "anniversary", "just-because"],
    feeling: "love",
    recipients: ["partner", "wife", "husband", "girlfriend", "boyfriend"],
    tones: ["romantic"],
    inside: "poem",
    motif: "heart",
    word: "always",
    tint: "#FBF6EA",
    insideLine: "for the mornings\nstill to come",
    poem: [
      "I don't need the stars explained,",
      "or every winding road made plain.",
      "I only need your hand in mine,",
      "and one more morning, one more time.",
      "Whatever comes, wherever we go,",
      "every tomorrow is home. I know.",
    ],
    description:
      "A quiet, hopeful love card for the person you'd choose again tomorrow. Amara drew the heart in fine ink, then we pressed it in gold foil on cream cardstock. Inside: a six-line poem you can keep or make your own.",
    about: [
      "Amara Okafor draws every heart twice: once to get the shape, once to get the feeling. This one started as a sketch in the margin of a letter she never mailed. We kept the second outline on purpose, so it reads like ink on paper, not a stamp.",
      "The poem was written for people who say more with \"good morning\" than with grand speeches. Keep it as it is, or change any line before we print.",
    ],
    rank: 1,
    added: 10,
  },
  {
    slug: "still-my-favorite-hello",
    title: "Still My Favorite Hello",
    artistSlug: "jonah-reyes",
    sizes: sizes(649),
    occasions: ["valentines-day", "anniversary", "just-because"],
    feeling: "love",
    recipients: ["partner", "wife", "husband", "girlfriend", "boyfriend"],
    tones: ["romantic", "heartfelt"],
    inside: "poem",
    motif: "birds",
    word: "hello",
    tint: "#F7F0EC",
    insideLine: "hello, again\nand again",
    poem: [
      "Of all the words I've learned to say,",
      "the best one starts the best of days:",
      "it's hello, and it's you, and it's here,",
      "the same small miracle, year after year.",
    ],
    description:
      "Two birds on a wire and the word that starts every good day. Inside: a four-line poem about the hello that never gets old.",
    about: [
      "Jonah drew these two birds from his kitchen window, one early morning in March.",
      "Keep the poem as it is, or change any line before we print.",
    ],
    rank: 2,
    added: 9,
  },
  {
    slug: "under-the-same-moon",
    title: "Under the Same Moon",
    artistSlug: "lena-marsh",
    sizes: sizes(749),
    occasions: ["i-miss-you", "valentines-day", "just-because"],
    feeling: "love",
    recipients: ["partner", "girlfriend", "boyfriend", "friend"],
    tones: ["romantic", "heartfelt"],
    inside: "poem",
    motif: "moon",
    word: "goodnight, love",
    tint: "#F3EEE6",
    insideLine: "wherever you\nare tonight",
    poem: [
      "Wherever you are falling asleep,",
      "the same moon keeps its watch on you,",
      "and I have asked it, as a favor,",
      "to tell you that I love you too.",
    ],
    description:
      "A crescent moon and a scatter of stars for someone far away. Inside: a goodnight poem for long distances.",
    about: [
      "Lena drew this moon for a sister who moved overseas, then kept drawing it for everyone else.",
      "Keep the poem as it is, or change any line before we print.",
    ],
    rank: 3,
    added: 8,
  },
  {
    slug: "sealed-with-everything",
    title: "Sealed With Everything",
    artistSlug: "amara-okafor",
    sizes: sizes(799),
    occasions: ["anniversary", "valentines-day", "engagement"],
    feeling: "love",
    recipients: ["partner", "wife", "husband"],
    tones: ["romantic"],
    inside: "poem",
    motif: "seal",
    word: "yours",
    tint: "#F6EFE2",
    insideLine: "signed, sealed,\nyours",
    poem: [
      "I folded every promise small",
      "and pressed them in this envelope:",
      "the yes, the always, and the all,",
      "sealed with everything I hope.",
    ],
    description:
      "An envelope with a gold wax seal, for the person who has all of you. Inside: a four-line poem you can keep or rewrite.",
    about: [
      "Amara drew the envelope flat and the seal by hand, so no two lines are quite the same.",
      "Keep the poem as it is, or change any line before we print.",
    ],
    rank: 4,
    added: 7,
  },
  {
    slug: "fifty-years-of-yes",
    title: "Fifty Years of Yes",
    artistSlug: "priya-nand",
    sizes: sizes(999),
    occasions: ["anniversary", "wedding"],
    feeling: "love",
    recipients: ["wife", "husband", "partner"],
    tones: ["romantic", "heartfelt"],
    inside: "poem",
    motif: "heart",
    word: "still you",
    tint: "#F7F0EC",
    insideLine: "every year,\nstill yes",
    poem: [
      "You said yes, and then again,",
      "through every season, now and then.",
      "Fifty years and I would choose",
      "the very same, and never lose.",
    ],
    description:
      "A milestone anniversary card for a love that kept saying yes. Inside: a poem for the long haul.",
    about: [
      "Priya drew this heart for her own grandparents' anniversary.",
      "Keep the poem as it is, or change any line before we print.",
    ],
    rank: 9,
    added: 6,
  },
  {
    slug: "just-because-its-you",
    title: "Just Because It's You",
    artistSlug: "thomas-bell",
    sizes: sizes(599),
    occasions: ["just-because", "i-miss-you"],
    feeling: "love",
    recipients: ["partner", "friend", "anyone"],
    tones: ["heartfelt", "funny"],
    inside: "poem",
    motif: "birds",
    word: "just because",
    tint: "#FBF6EA",
    insideLine: "no reason,\njust you",
    poem: [
      "There isn't any holiday,",
      "no date I had to mark,",
      "I only thought of you today",
      "and smiled there in the dark.",
    ],
    description: "A no-reason card for someone who is reason enough. Inside: a short, light poem.",
    about: [
      "Thomas drew these birds as a break from lilies, and kept them.",
      "Keep the poem as it is, or change any line before we print.",
    ],
    rank: 10,
    added: 5,
  },
  {
    slug: "happy-birthday-brightest",
    title: "Happy Birthday, Brightest",
    artistSlug: "priya-nand",
    sizes: sizes(599),
    occasions: ["birthday"],
    feeling: "celebrate",
    recipients: ["friend", "sister", "mom", "anyone"],
    tones: ["funny", "heartfelt"],
    inside: "poem",
    motif: "balloons",
    word: "make a wish",
    tint: "#FBF6EA",
    insideLine: "make it a\nbig one",
    poem: [
      "Make a wish and make it loud,",
      "you've always stood out in a crowd.",
      "Here's to cake and here's to you,",
      "and every wish that's coming true.",
    ],
    description: "Three balloons for the brightest person in the room. Inside: a birthday poem made to be read out loud.",
    about: [
      "Priya's balloons never stay in the frame, and that is the point.",
      "Keep the poem as it is, or change any line before we print.",
    ],
    rank: 5,
    added: 4,
  },
  {
    slug: "with-deepest-sympathy",
    title: "With Deepest Sympathy",
    artistSlug: "thomas-bell",
    sizes: sizes(699),
    occasions: ["sympathy", "thinking-of-you"],
    feeling: "comfort",
    recipients: ["anyone", "friend"],
    tones: ["heartfelt", "faith"],
    inside: "poem",
    motif: "lily",
    word: "with you",
    tint: "#F3EEE6",
    insideLine: "holding you\nin our hearts",
    poem: [
      "There are no words that fill the space,",
      "no line that brings them back to you,",
      "but love remains in every place",
      "they touched, and it will hold you too.",
    ],
    description: "A single lily for the days when words are hardest. Inside: a gentle poem of comfort.",
    about: [
      "Thomas drew this lily from his own garden, the week his father passed.",
      "Keep the poem as it is, or change any line before we print.",
    ],
    rank: 6,
    added: 3,
  },
  {
    slug: "thank-you-truly",
    title: "Thank You, Truly",
    artistSlug: "mae-whitfield",
    sizes: sizes(599),
    occasions: ["thank-you", "appreciation"],
    feeling: "thanks",
    recipients: ["anyone", "friend", "mom", "dad"],
    tones: ["heartfelt"],
    inside: "poem",
    motif: "branch",
    word: "thank you",
    tint: "#F6EFE2",
    insideLine: "for all of it,\nthank you",
    poem: [
      "For every time you showed up first,",
      "for kindness when I needed most,",
      "for all the best and through the worst,",
      "this thank you is a heartfelt toast.",
    ],
    description: "A live oak branch and two honest words. Inside: a thank-you poem for the people who showed up.",
    about: [
      "Mae draws every branch in one continuous line, without lifting the pen.",
      "Keep the poem as it is, or change any line before we print.",
    ],
    rank: 7,
    added: 2,
  },
  {
    slug: "a-new-morning",
    title: "A New Morning",
    artistSlug: "jonah-reyes",
    sizes: sizes(649),
    occasions: ["new-baby"],
    feeling: "celebrate",
    recipients: ["anyone", "friend"],
    tones: ["heartfelt"],
    inside: "poem",
    motif: "sun",
    word: "hello, little one",
    tint: "#FBF6EA",
    insideLine: "welcome to\nthe world",
    poem: [
      "A brand-new sun came up today,",
      "and brought the smallest, sweetest light.",
      "Welcome, little one, we say,",
      "the world is better since last night.",
    ],
    description: "A sunrise for the newest person in the family. Inside: a welcome poem for a new baby.",
    about: [
      "Jonah drew this sunrise the morning his niece was born.",
      "Keep the poem as it is, or change any line before we print.",
    ],
    isNew: true,
    rank: 14,
    added: 24,
  },
  {
    slug: "thinking-of-you-today",
    title: "Thinking of You Today",
    artistSlug: "lena-marsh",
    sizes: sizes(599),
    occasions: ["thinking-of-you", "encouragement", "get-well"],
    feeling: "comfort",
    recipients: ["anyone", "friend"],
    tones: ["heartfelt"],
    inside: "poem",
    motif: "branch",
    word: "thinking of you",
    tint: "#F7F0EC",
    insideLine: "today and\nevery day",
    poem: [
      "I can't be there to sit with you,",
      "so let this card take up a chair.",
      "Whatever you are going through,",
      "I'm thinking of you. I am there.",
    ],
    description: "A quiet branch for someone who needs to know you're near. Inside: a poem that sits with them.",
    about: [
      "Lena drew this branch for a friend in the hospital, and mailed the first one herself.",
      "Keep the poem as it is, or change any line before we print.",
    ],
    isNew: true,
    rank: 15,
    added: 23,
  },
  {
    slug: "brave-heart-better-days",
    title: "Brave Heart, Better Days",
    artistSlug: "mae-whitfield",
    sizes: sizes(649),
    occasions: ["get-well", "encouragement"],
    feeling: "comfort",
    recipients: ["anyone", "friend"],
    tones: ["heartfelt", "faith"],
    inside: "poem",
    motif: "sun",
    word: "better days",
    tint: "#F3EEE6",
    insideLine: "better days\nare coming",
    poem: [
      "The hardest part is almost done,",
      "you've walked through more than most could do.",
      "Tomorrow brings a softer sun,",
      "and better days are meant for you.",
    ],
    description: "Morning light for anyone healing or starting over. Inside: an encouraging poem.",
    about: [
      "Mae drew this sun the morning after a long winter.",
      "Keep the poem as it is, or change any line before we print.",
    ],
    isNew: true,
    rank: 16,
    added: 22,
  },
  {
    slug: "two-coffees-one-table",
    title: "Two Coffees, One Table",
    artistSlug: "mae-whitfield",
    sizes: sizes(649),
    occasions: ["anniversary", "just-because", "valentines-day"],
    feeling: "love",
    recipients: ["partner", "wife", "husband"],
    tones: ["romantic", "funny"],
    inside: "poem",
    motif: "sun",
    word: "good morning",
    tint: "#FBF6EA",
    insideLine: "same table,\nevery morning",
    poem: [
      "Two coffees on the same old table,",
      "one too sweet and one too strong,",
      "I'd make them both while I am able,",
      "every morning, all life long.",
    ],
    description: "Morning light and two cups for the person across the table. Inside: a small, warm poem.",
    about: [
      "Mae drew this one on the back of a café receipt.",
      "Keep the poem as it is, or change any line before we print.",
    ],
    isNew: true,
    rank: 11,
    added: 21,
  },
  {
    slug: "a-letter-i-never-sent",
    title: "A Letter I Never Sent",
    artistSlug: "amara-okafor",
    sizes: sizes(749),
    occasions: ["just-because", "i-miss-you", "anniversary"],
    feeling: "love",
    recipients: ["partner", "anyone"],
    tones: ["romantic", "heartfelt"],
    inside: "poem",
    motif: "seal",
    word: "finally",
    tint: "#F7F0EC",
    insideLine: "finally,\nI'm sending it",
    poem: [
      "I wrote this once and kept it close,",
      "afraid of what the words might mean.",
      "Now here it is, the part that's most:",
      "you're the best thing I have seen.",
    ],
    description: "A sealed envelope for the words you've been holding back. Inside: the letter, finally sent.",
    about: [
      "This is the letter Amara never mailed, the one that started her first heart.",
      "Keep the poem as it is, or change any line before we print.",
    ],
    isNew: true,
    rank: 17,
    added: 20,
  },
  {
    slug: "still-choosing-you",
    title: "Still Choosing You",
    artistSlug: "thomas-bell",
    sizes: sizes(849),
    occasions: ["anniversary", "wedding", "engagement"],
    feeling: "love",
    recipients: ["wife", "husband", "partner"],
    tones: ["romantic", "faith"],
    inside: "poem",
    motif: "birds",
    word: "still",
    tint: "#F6EFE2",
    insideLine: "today, and\nevery day after",
    poem: [
      "I chose you on an ordinary day,",
      "and chose you on the hard ones too.",
      "Whatever else might fall away,",
      "I'm still, and always, choosing you.",
    ],
    description: "Two birds on one branch for a promise that keeps being made. Inside: an anniversary poem.",
    about: [
      "Thomas drew these birds for his own wedding invitations.",
      "Keep the poem as it is, or change any line before we print.",
    ],
    rank: 7,
    added: 12,
  },
  {
    slug: "two-hearts-one-line",
    title: "Two Hearts, One Line",
    artistSlug: "amara-okafor",
    sizes: sizes(649),
    occasions: ["wedding", "engagement", "anniversary"],
    feeling: "love",
    recipients: ["partner", "anyone"],
    tones: ["romantic"],
    inside: "poem",
    motif: "heart",
    word: "together",
    tint: "#F3EEE6",
    insideLine: "two lives,\none line",
    poem: [
      "Two hearts, one line, one steady hand,",
      "a story only you two know.",
      "May every year be as you planned,",
      "and better still, wherever you go.",
    ],
    description: "One continuous line, two hearts. For weddings and engagements. Inside: a blessing poem.",
    about: [
      "Amara drew both hearts without lifting the pen.",
      "Keep the poem as it is, or change any line before we print.",
    ],
    rank: 19,
    added: 11,
  },
  {
    slug: "the-day-you-graduate",
    title: "The Day You Graduate",
    artistSlug: "priya-nand",
    sizes: sizes(599),
    occasions: ["graduation"],
    feeling: "celebrate",
    recipients: ["anyone", "friend", "sister", "brother"],
    tones: ["heartfelt", "funny"],
    inside: "poem",
    motif: "moon",
    word: "you did it",
    tint: "#F3EEE6",
    insideLine: "the sky is\nthe start",
    poem: [
      "The late nights and the early ones,",
      "the doubts you didn't let you win,",
      "today the hardest part is done,",
      "and the best part can begin.",
    ],
    description: "A moon and stars for a big step forward. Inside: a graduation poem.",
    about: [
      "Priya drew this for her brother's graduation and the whole family asked for one.",
      "Keep the poem as it is, or change any line before we print.",
    ],
    rank: 20,
    added: 16,
  },
  {
    slug: "for-mom-with-love",
    title: "For Mom, With Love",
    artistSlug: "mae-whitfield",
    sizes: sizes(649),
    occasions: ["mothers-day", "birthday", "thank-you"],
    feeling: "holidays",
    recipients: ["mom", "grandma"],
    tones: ["heartfelt", "faith"],
    inside: "poem",
    motif: "branch",
    word: "mom",
    tint: "#FBF6EA",
    insideLine: "for every root\nyou gave me",
    poem: [
      "You were the roots before the tree,",
      "the reason I know how to grow.",
      "Whatever good there is in me,",
      "it started with you. You should know.",
    ],
    description: "A strong branch for the person who gave you roots. Inside: a poem for Mom.",
    about: [
      "Mae drew this branch from the oak in her mother's yard.",
      "Keep the poem as it is, or change any line before we print.",
    ],
    rank: 21,
    added: 17,
  },
  {
    slug: "for-dad-steady-as-ever",
    title: "For Dad, Steady as Ever",
    artistSlug: "jonah-reyes",
    sizes: sizes(649),
    occasions: ["fathers-day", "birthday", "thank-you"],
    feeling: "holidays",
    recipients: ["dad", "grandpa"],
    tones: ["heartfelt", "funny"],
    inside: "poem",
    motif: "sun",
    word: "dad",
    tint: "#F6EFE2",
    insideLine: "up before\nthe sun, always",
    poem: [
      "You were up before the sun,",
      "and home before the lights went out.",
      "You never said what you had done.",
      "We saw it. That's what this is about.",
    ],
    description: "An early sunrise for the steadiest person you know. Inside: a poem for Dad.",
    about: [
      "Jonah drew this sunrise for his father, a baker.",
      "Keep the poem as it is, or change any line before we print.",
    ],
    rank: 22,
    added: 18,
  },
];

/** Seasonal delivery copy from the design. Static until shipping dates are calculated (Phase 5). */
export const deliveryPromo = {
  banner: "Valentine's Day is Sunday, Feb 14.",
  bannerShort: "Valentine's Day is Sun, Feb 14.",
  standardBy: "Tue, Feb 9",
  expressBy: "Thu, Feb 11",
  arrivesBy: "Fri, Feb 12",
  cutoffNote: "Order by Tue, Feb 9 for Valentine's Day.",
  megaMenuNote: "Order by Tue, Feb 9 for Valentine's delivery",
};

export const FREE_SHIPPING_MIN_CARDS = 3;
