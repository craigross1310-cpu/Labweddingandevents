import { img, type Photo } from "./images";

export type DecorService = {
  id: string;
  title: string;
  italic: string;
  image: Photo;
  detail: Photo;
  description: string[];
  idealFor: string;
  includes: string[];
  from?: string;
};

/** Décor & styling services — wording drawn from LAB's 2026 brochure */
export const decorServices: DecorService[] = [
  {
    id: "welcome-signs",
    title: "Welcome Signs",
    italic: "the first impression",
    image: img.autumnMirror,
    detail: img.ekWelcome,
    description: [
      "Set the tone from the moment your guests arrive. A beautifully dressed welcome sign is the first thing anyone sees — and a stylish focal point at the venue entrance.",
      "Our collection ranges from modern acrylic and mirror signs to classic framed styles, each personalised to reflect your theme, colours and overall styling.",
    ],
    idealFor: "Every wedding — it's where the story starts.",
    includes: [
      "Easel with personalised board, candles, petals & florals",
      "6ft personalised boards in white, nude or mirror",
      "Draped personalised fabric displays with ribbon",
      "Acrylic, mirror, blackboard or clear finishes",
    ],
    from: "£120",
  },
  {
    id: "backdrops",
    title: "Ceremony & Backdrops",
    italic: "for the moment you say “I do”",
    image: img.ceremonyRoom,
    detail: img.justMarriedHoop,
    description: [
      "A range of aisle décor to suit every style — romantic floral arrangements and elegant lanterns, modern aisle markers and statement displays.",
      "Designs are tailored to your theme and colour palette, and many aisle arrangements can be repurposed later in the day as reception décor, so you make the most of your styling.",
    ],
    idealFor: "Couples who want a ceremony that photographs beautifully.",
    includes: [
      "White floral arches & wooden arches with voile",
      "Floral hoops with LED neon signs",
      "Pampas hoops with voile drape",
      "Duo rectangle and draped arched boards",
      "Neon: Just married · Aye do · Mr & Mrs · Engaged · Let's celebrate",
    ],
    from: "£200",
  },
  {
    id: "seating-plans",
    title: "Seating Plans",
    italic: "practical, and quietly stunning",
    image: img.acrylicSeating,
    detail: img.beOurGuest,
    description: [
      "Help your guests find their seats effortlessly. Our seating plans are customised to your theme, colour palette and table layout.",
      "From modern designs to elegant mirror displays and classic frames, a seating plan becomes a focal point in its own right — and adds a touch of elegance to your reception.",
    ],
    idealFor: "Receptions of every size.",
    includes: [
      "Mirror seating plans with florals, candles & petals",
      "Duo and trio board seating plans",
      "6ft rectangle seating plans",
      "Blackboard plans with foliage & candles",
    ],
    from: "£160",
  },
  {
    id: "centrepieces",
    title: "Centrepieces",
    italic: "a focal point for every table",
    image: img.tallCentrepieces,
    detail: img.candelabra,
    description: [
      "Designed to elevate your reception and give each table its own moment. Choose from statement floral balls, elegant candelabras and contemporary trios of vases.",
      "Many floral ball arrangements are used during the ceremony and then repurposed as table centrepieces — a stunning feature that also makes the most of your budget.",
    ],
    idealFor: "Couples who want the room to feel finished from every seat.",
    includes: [
      "Clear acrylic 8-head & silver 3-head candelabras",
      "Flowerball centrepieces & floral rings",
      "Cylinder vase trios with candles",
      "Top table runners & foliage runners",
      "Disco-ball vases & white ostrich feathers",
    ],
    from: "£3.50",
  },
  {
    id: "extra-displays",
    title: "Extra Displays",
    italic: "fun, picturesque moments",
    image: img.sunglassesWall,
    detail: img.gbCakeSequin,
    description: [
      "Add something special with display features designed for photographs — disco walls, sunglasses walls, balloon installations and cake backdrops.",
      "We love creating bespoke pieces tailored to your theme, including display (“fake”) cakes, helping bring your vision to life with those unique finishing touches.",
    ],
    idealFor: "Couples who want their guests talking (and posting).",
    includes: [
      "Mirror displays with florals & candles",
      "Duo display boards with sunglasses or favours",
      "Sequin walls with balloons, florals & LED sign",
      "Black arch with LED sign",
      "Display cakes & cake plinths",
    ],
    from: "£90",
  },
  {
    id: "kids-corner",
    title: "Kids' Corner",
    italic: "for our mini VIPs",
    image: img.miniVips,
    detail: img.teepees,
    description: [
      "Keep younger guests entertained with a beautifully styled kids' corner — a fun, relaxing space for children during your wedding.",
      "Cosy chill-out teepees, colouring tables and activity areas give little guests somewhere to play, and let their parents relax and fully enjoy your day.",
    ],
    idealFor: "Weddings with little ones on the guest list.",
    includes: [
      "Two teepees with cushions, rug & long colouring table",
      "Colouring table with sheet runner, glow sticks & crayons",
      "Personalised kids' boxes",
      "Kids' scavenger hunt with cameras",
    ],
    from: "£8",
  },
  {
    id: "finishing-touches",
    title: "Finishing Touches",
    italic: "thoughtful, personal, kept",
    image: img.audioGuestbook,
    detail: img.namePlace,
    description: [
      "From beautifully designed name places and audio guestbooks to personalised table numbers, each detail is created to complement your wedding theme.",
      "We also style memory tables — a meaningful space to honour loved ones who are no longer with you, and a special moment of remembrance.",
    ],
    idealFor: "Everyone. The details are what guests remember.",
    includes: [
      "Audio guestbook",
      "Name places, table names & numbers",
      "Personalised glasses, cups, hangers & boxes",
      "Memory tables",
      "Chair covers, drapes, tablecloths & runners",
    ],
    from: "£4",
  },
];

export type Collection = {
  name: string;
  price: string;
  note: string;
  items: string[];
  image: Photo;
};

/** Package contents as listed in the 2026 brochure */
export const collections: Collection[] = [
  {
    name: "Bronze",
    price: "£750",
    note: "The essentials, beautifully done",
    image: img.floralBalls,
    items: [
      "Welcome board",
      "Floral arch for aisle / top table",
      "Petals for aisle",
      "8 flowerball centrepieces / candelabras",
    ],
  },
  {
    name: "Silver",
    price: "£1,000",
    note: "Ceremony to reception, styled",
    image: img.takeYourSeat,
    items: [
      "Welcome board",
      "Aisle runner & petals for aisle",
      "Floral arch for aisle / top table",
      "8 flowerball centrepieces / candelabras",
      "Top table floral runner",
      "Seating plan",
    ],
  },
  {
    name: "Gold",
    price: "£1,750",
    note: "Every detail, day into night",
    image: img.ceremonyRoom,
    items: [
      "Welcome board",
      "Aisle runner & petals for aisle",
      "Floating trio of candles for aisle",
      "Top table floral runner",
      "End-of-aisle florals or personalised boards (can also be used as a top table backdrop)",
      "Seating plan",
      "8 flowerball centrepieces / candelabras",
      "Extra personalised backdrop display for the night",
      "Table names or numbers",
      "80 name places",
      "80 white glow sticks & basket",
    ],
  },
];

export type PlanningPackage = {
  name: string;
  begins: string;
  forYouIf: string;
  summary: string;
  includes: string[];
  price: string;
};

/** Planning is delivered by Nola & Co, LAB's sister business — details from nola-andco.com */
export const planning: PlanningPackage[] = [
  {
    name: "Full Wedding Planning",
    begins: "From the day you start planning",
    forYouIf: "You'd like a professional to execute all of your planning and bring your ideas to life.",
    summary:
      "A comprehensive questionnaire before your first meeting, then a full categorised plan — and support every step of the way.",
    includes: [
      "Online planning profile & wedding website set-up",
      "Intricate checklists, appointment & budget management, guest list tracker",
      "Sourcing of venue and suppliers, with regular updates",
      "Site walk-through 6–8 weeks before your wedding",
      "Unlimited phone and email support",
      "The Day-of Wedding Master Planner",
      "Overseeing the ceremony and reception on the day",
    ],
    price: "10% of your overall budget · from £4,995",
  },
  {
    name: "Partial Wedding Planning",
    begins: "From 12 weeks before your wedding",
    forYouIf: "You've started planning but it's getting a tad overwhelming, and you'd like someone you trust to take over.",
    summary:
      "We step in to confirm final arrangements and timings with your venue and suppliers, and check off every to-do list.",
    includes: [
      "Online planning profile",
      "Confirming arrangements with venue & suppliers",
      "Site walk-through 6–8 weeks before your wedding",
      "Unlimited phone and email support",
      "The Day-of Wedding Master Planner",
      "Main point of contact for suppliers, family & guests on the day",
    ],
    price: "10% of your overall budget · from £2,595",
  },
  {
    name: "On-the-Day Coordination",
    begins: "From 6 weeks before your wedding",
    forYouIf: "You'd like someone there on the day to coordinate every aspect seamlessly, so you can simply enjoy it.",
    summary:
      "You lead the exciting phases of planning; six weeks out we step in to finalise everything and build a comprehensive event schedule.",
    includes: [
      "Finalising your arrangements",
      "A comprehensive event schedule",
      "On site all day to welcome suppliers, guests & family",
      "Timeline adjusted on the day if anything runs late",
    ],
    price: "Price on enquiry",
  },
];

export const celebrations = [
  {
    title: "Engagement Parties",
    text: "Disco walls, bespoke display boards, personalised welcome signs and balloon installations. Couples who book their wedding décor with us receive 10% off engagement party styling.",
    image: img.slBackdrop,
  },
  {
    title: "Hen Parties",
    text: "Balloon displays, personalised signage, statement backdrops and bespoke décor tailored to your theme — with 10% off hen party décor when you book with us.",
    image: img.sequinNeon,
  },
  {
    title: "Birthdays, Baby Showers & Corporate",
    text: "Not only weddings — we cover all types of events, from birthdays and baby showers to corporate occasions.",
    image: img.cloudNine,
  },
];

export const faqs = [
  {
    q: "Do you offer bespoke packages?",
    a: "Yes. Alongside our Bronze, Silver and Gold collections, we create bespoke packages to suit your style — and we offer 10% off bespoke packages. Get in touch and we'll build something around you.",
  },
  {
    q: "Can our ceremony décor be reused at the reception?",
    a: "Very often, yes. Many of our aisle arrangements and floral balls are designed to be repurposed as reception décor or table centrepieces later in the day, so your styling works twice as hard.",
  },
  {
    q: "Is everything personalised?",
    a: "Our signage — welcome signs, seating plans, table names, name places and more — is customised to your names, wording, theme and colour palette.",
  },
  {
    q: "Who will be at our wedding if we book planning?",
    a: "With Nola & Co, our sister planning business, Bronte is the person on site on your wedding day — with the right number of assistants for the size of your wedding.",
  },
  {
    q: "Is there a payment plan for planning?",
    a: "Yes. For planning with Nola & Co, a non-refundable deposit of £250 secures your date, and the balance is split into two instalments before your wedding. Other instalment options are available.",
  },
  {
    q: "Do you only do weddings?",
    a: "Not at all. We style engagement parties, hen parties, birthdays, baby showers and corporate events too.",
  },
];
