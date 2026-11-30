import { img, type Photo } from "./images";

export type ArchiveCategory = "Ceremony" | "Reception" | "Signage" | "Celebrations" | "Details";

export type Story = {
  slug: string;
  number: string;
  title: string;
  /** short italic line shown beneath the title */
  kicker: string;
  type: "Wedding" | "Celebration" | "Styling Study";
  palette: string[];
  cover: Photo;
  /** secondary image used in listings */
  inset: Photo;
  intro: string;
  body: string[];
  /** what LAB provided — only items visible in the photography */
  styled: string[];
  gallery: Photo[];
  video?: { mp4: string; webm: string; poster: Photo };
};

export const stories: Story[] = [
  {
    slug: "ivory-embossed",
    number: "01",
    title: "Ivory, Embossed",
    kicker: "A wedding in layered whites and quiet monograms",
    type: "Wedding",
    palette: ["Ivory", "Pearl", "Soft white", "Clear acrylic"],
    cover: img.gbBoardDetail,
    inset: img.gbCakeWindow,
    intro:
      "A study in restraint: tone-on-tone styling where texture does the talking — an embossed monogram, clouds of ivory blooms and a display cake that carried the couple's initials.",
    body: [
      "For G & B we kept the palette almost entirely white, letting light and texture create the drama. The monogram was embossed rather than printed, so it only reveals itself as the light moves across the board.",
      "Ivory florals were lifted on slim acrylic plinths to frame the backdrop, with petals softening the floor. The same initials appeared on a tall welcome board and on a tiered display cake — a simple thread that tied the day together.",
      "Later, a white sequin wall, balloon garland and neon made the space ready for the evening, without ever breaking from the palette.",
    ],
    styled: [
      "Embossed monogram backdrop",
      "Ivory florals on clear acrylic plinths",
      "Personalised welcome board",
      "Monogrammed display cake",
      "Sequin wall, balloon garland & neon",
    ],
    gallery: [img.gbBoardDetail, img.gbBackdrop, img.gbWelcome, img.gbCakeWindow, img.gbBackdropPlinths, img.gbCakeSequin],
  },
  {
    slug: "down-the-aisle",
    number: "02",
    title: "Down the Aisle",
    kicker: "Ceremony styling, from silk bows to floral arches",
    type: "Styling Study",
    palette: ["Blush silk", "Ivory blooms", "Candlelight", "Teal drapes"],
    cover: img.ceremonyRoom,
    inset: img.chiffonChairs,
    intro:
      "The walk down the aisle is the moment every guest turns to watch. These are some of the ceremony spaces we've dressed — each one shaped around the room, the couple and the feeling they wanted to walk into.",
    body: [
      "In one ceremony room, blush silk bows trailed from every aisle chair, petals in three shades lined a white runner and a full ivory floral arch framed the couple beneath a domed ceiling.",
      "Elsewhere, teal and ivory drapes and fresh greenery softened a wooden arch under a chandelier, while hoops and neon — “Aye Do”, “Just Married”, “Mr & Mrs” — gave couples a backdrop made for photographs.",
      "Many of our aisle arrangements can be repurposed later in the day as reception décor, so the flowers you walk past at the ceremony can carry on into the evening.",
    ],
    styled: [
      "Floral arches & aisle displays",
      "Aisle runners & petals",
      "Chair bows & chiffon drapes",
      "Floating candles for the aisle",
      "Hoop backdrops with neon signs",
    ],
    gallery: [
      img.ceremonyRoom,
      img.drapeArch,
      img.chiffonChairs,
      img.justMarriedHoop,
      img.ayeDoHoop,
      img.mrMrsHoop,
      img.lakesideNeon,
      img.kiltCouple,
    ],
  },
  {
    slug: "take-your-seat",
    number: "03",
    title: "Take Your Seat",
    kicker: "Welcome signs & seating plans that set the tone",
    type: "Styling Study",
    palette: ["Clear acrylic", "Mirror", "Script lettering", "White roses"],
    cover: img.acrylicSeating,
    inset: img.takeYourSeat,
    intro:
      "The first thing guests see — and the one thing every guest reads. Our signage is designed around your names, your wording and your colour palette, then dressed with florals and candlelight.",
    body: [
      "Stacked acrylic boxes, lettered with every guest's name and crowned with ivory roses, turned a practical seating plan into the centrepiece of the drinks reception.",
      "We work in clear and black acrylic, mirror, rigid boards and draped fabric — arched, rectangular or framed — each one personalised and finished with petals, florals or candles at the base.",
      "Done well, a welcome sign is the opening line of the day. It tells your guests exactly what kind of celebration they've arrived at.",
    ],
    styled: [
      "Acrylic seating-plan boxes",
      "Arched & rectangular seating boards",
      "Mirror welcome signs",
      "Easel & draped welcome displays",
      "Florals, petals & candles at the base",
    ],
    gallery: [
      img.acrylicSeating,
      img.takeYourSeat,
      img.ekSeating,
      img.helloBeautiful,
      img.peopleSeating,
      img.ekWelcome,
      img.easelWelcome,
      img.drapedWelcome,
      img.acrylicEasel,
    ],
  },
  {
    slug: "after-dark",
    number: "04",
    title: "S & L, After Dark",
    kicker: "An engagement celebration by candlelight",
    type: "Celebration",
    palette: ["Deep red", "Candle glow", "Exposed brick", "Neon"],
    cover: img.slBackdropNight,
    inset: img.slEngagedNeon,
    intro:
      "Moody, romantic and a little bit playful. For S & L's engagement we filled an industrial space with candlelight, deep red roses and a few surprises for their guests.",
    body: [
      "Guests arrived through a candlelit arched corridor into a room of tall candelabras, festoon lighting and red balloons floating above the tables.",
      "An arched S & L backdrop, cascading with red roses, became the focal point — while a personalised sunglasses wall (“Don't be blinded by our love”) gave everyone a favour to take home.",
      "An “Engaged” neon on a sequin wall finished the night. Proof that the same eye for detail translates beautifully beyond the wedding day.",
    ],
    styled: [
      "Arched monogram backdrop with red roses",
      "Personalised sunglasses favour wall",
      "Candelabra centrepieces",
      "Candle-lined entrance",
      "Sequin wall with “Engaged” neon",
    ],
    gallery: [
      img.slCandleCorridor,
      img.slBackdrop,
      img.slSunglassesNight,
      img.slCandelabra,
      img.sunglassesWall,
      img.slEngagedNeon,
      img.slArch,
      img.slTables,
    ],
    video: {
      mp4: "/video/after-dark.mp4",
      webm: "/video/after-dark.webm",
      poster: img.slCandleCorridor,
    },
  },
  {
    slug: "autumn-gilded",
    number: "05",
    title: "Autumn, Gilded",
    kicker: "Burnt orange, gold frames and reflections",
    type: "Styling Study",
    palette: ["Burnt orange", "Antique gold", "Mirror", "Candlelight"],
    cover: img.autumnMirror,
    inset: img.beOurGuest,
    intro:
      "Warm, rich and glowing — mirrored signage in gilded frames, dressed with burnt-orange florals and clusters of candles.",
    body: [
      "A tall gold-framed mirror welcomed guests at the foot of a sweeping staircase, lettered in white script and anchored with autumn blooms and pillar candles.",
      "An arched mirror seating plan carried the same palette into the room — “Be Our Guest” in script, with every table listed beneath.",
      "A gold hoop with an “Aye Do” neon and matching florals made the perfect photo spot. Mirror catches candlelight like nothing else, which is why we love it for autumn and winter weddings.",
    ],
    styled: ["Gold-framed mirror welcome sign", "Arched mirror seating plan", "Gold hoop with neon", "Autumn florals & candles"],
    gallery: [img.autumnMirror, img.beOurGuest, img.ayeDoHoop, img.floatingCandles],
  },
  {
    slug: "set-the-table",
    number: "06",
    title: "Set the Table",
    kicker: "Centrepieces, top tables and reception styling",
    type: "Styling Study",
    palette: ["Ivory florals", "Clear stands", "Taper candles", "Gold"],
    cover: img.floralsBallroom,
    inset: img.tallCentrepieces,
    intro:
      "Centrepieces give every table its own focal point. From statement floral balls on tall clear stands to candelabras and trios of vases, we style the room so it feels considered from every seat.",
    body: [
      "Tall arrangements lift the eye and keep sightlines clear across the table; low wreaths and floating candles bring warmth to more intimate rooms.",
      "Top tables are dressed with floral runners and candlelight so the two of you are framed beautifully in every photograph.",
      "Many of our floral balls are used during the ceremony first and then repurposed as table centrepieces — a stunning feature that also makes the most of your budget.",
    ],
    styled: [
      "Flowerball centrepieces & candelabras",
      "Top table floral runners",
      "Trios of vases & floating candles",
      "Wreath and low arrangements",
    ],
    gallery: [
      img.floralsBallroom,
      img.tallCentrepieces,
      img.topTable,
      img.candelabra,
      img.floralBalls,
      img.greeneryWreath,
      img.floatingCandles,
      img.redFlorals,
      img.discoVase,
    ],
  },
  {
    slug: "finishing-touches",
    number: "07",
    title: "The Finishing Touches",
    kicker: "The details guests pick up, keep and remember",
    type: "Styling Study",
    palette: ["Personalised", "Satin ribbon", "Black acrylic", "Script"],
    cover: img.audioGuestbook,
    inset: img.personalisedGlass,
    intro:
      "The smallest details are often the ones guests talk about the next day — a name place tied with a bow, a glass with their name on it, a telephone waiting to record a message.",
    body: [
      "Our audio guestbook lets guests pick up a vintage-style telephone and leave you a message — voices you'll be able to play back long after the day.",
      "Name places, table numbers, personalised glasses and favour boxes are styled to match your décor, so every place setting feels part of the same story.",
      "We also create memory tables: a gentle, beautiful space to honour loved ones who are no longer with you. And for the youngest guests, our Mini VIPs corner keeps little ones happy while their parents relax.",
    ],
    styled: [
      "Audio guestbook",
      "Name places & table numbers",
      "Personalised glasses & favour boxes",
      "Memory tables",
      "Mini VIPs kids' corner",
    ],
    gallery: [
      img.audioGuestbook,
      img.personalisedGlass,
      img.namePlace,
      img.tableNumber,
      img.inLovingMemory,
      img.favourBox,
      img.miniVips,
      img.teepees,
    ],
  },
  {
    slug: "celebrate",
    number: "08",
    title: "Celebrate Everything",
    kicker: "Engagements, hens and every party in between",
    type: "Celebration",
    palette: ["Pearl", "Silver", "Sequin", "Neon"],
    cover: img.pearlBalloons,
    inset: img.sequinNeon,
    intro:
      "Not only weddings. From engagement parties and hens to birthdays, baby showers and corporate events, we bring the same care to every celebration.",
    body: [
      "Statement disco walls, bespoke display boards, personalised welcome signs and balloon installations — each designed around the theme of the party.",
      "Couples who book their wedding décor with us receive 10% off their engagement party styling, and we offer 10% off hen party décor when you book with us.",
    ],
    styled: ["Balloon installations", "Sequin & disco walls", "Neon signs", "Personalised welcome boards"],
    gallery: [
      img.pearlBalloons,
      img.sequinNeon,
      img.silverBalloons,
      img.cloudNine,
      img.toBeBackdrop,
      img.henWelcome,
      img.brideToBe,
      img.balloonWelcome,
      img.discoBalls,
    ],
  },
];

export function getStory(slug: string) {
  return stories.find((s) => s.slug === slug);
}

/** Every photograph, tagged for the filterable archive */
export const archive: { photo: Photo; category: ArchiveCategory; story?: string }[] = [
  { photo: img.ceremonyRoom, category: "Ceremony", story: "down-the-aisle" },
  { photo: img.acrylicSeating, category: "Signage", story: "take-your-seat" },
  { photo: img.gbBackdrop, category: "Ceremony", story: "ivory-embossed" },
  { photo: img.floralsBallroom, category: "Reception", story: "set-the-table" },
  { photo: img.audioGuestbook, category: "Details", story: "finishing-touches" },
  { photo: img.slBackdrop, category: "Celebrations", story: "after-dark" },
  { photo: img.autumnMirror, category: "Signage", story: "autumn-gilded" },
  { photo: img.drapeArch, category: "Ceremony", story: "down-the-aisle" },
  { photo: img.gbCakeWindow, category: "Details", story: "ivory-embossed" },
  { photo: img.takeYourSeat, category: "Signage", story: "take-your-seat" },
  { photo: img.tallCentrepieces, category: "Reception", story: "set-the-table" },
  { photo: img.pearlBalloons, category: "Celebrations", story: "celebrate" },
  { photo: img.helloBeautiful, category: "Signage", story: "take-your-seat" },
  { photo: img.justMarriedHoop, category: "Ceremony", story: "down-the-aisle" },
  { photo: img.personalisedGlass, category: "Details", story: "finishing-touches" },
  { photo: img.topTable, category: "Reception", story: "set-the-table" },
  { photo: img.sunglassesWall, category: "Celebrations", story: "after-dark" },
  { photo: img.beOurGuest, category: "Signage", story: "autumn-gilded" },
  { photo: img.chiffonChairs, category: "Ceremony", story: "down-the-aisle" },
  { photo: img.namePlace, category: "Details", story: "finishing-touches" },
  { photo: img.candelabra, category: "Reception", story: "set-the-table" },
  { photo: img.sequinNeon, category: "Celebrations", story: "celebrate" },
  { photo: img.gbWelcome, category: "Signage", story: "ivory-embossed" },
  { photo: img.ayeDoHoop, category: "Ceremony", story: "autumn-gilded" },
  { photo: img.tableNumber, category: "Details", story: "finishing-touches" },
  { photo: img.floralBalls, category: "Reception", story: "set-the-table" },
  { photo: img.slEngagedNeon, category: "Celebrations", story: "after-dark" },
  { photo: img.ekSeating, category: "Signage", story: "take-your-seat" },
  { photo: img.mrMrsHoop, category: "Ceremony", story: "down-the-aisle" },
  { photo: img.inLovingMemory, category: "Details", story: "finishing-touches" },
  { photo: img.greeneryWreath, category: "Reception", story: "set-the-table" },
  { photo: img.silverBalloons, category: "Celebrations", story: "celebrate" },
  { photo: img.easelWelcome, category: "Signage", story: "take-your-seat" },
  { photo: img.lakesideNeon, category: "Ceremony", story: "down-the-aisle" },
  { photo: img.miniVips, category: "Details", story: "finishing-touches" },
  { photo: img.floatingCandles, category: "Reception", story: "set-the-table" },
  { photo: img.cloudNine, category: "Celebrations", story: "celebrate" },
  { photo: img.drapedWelcome, category: "Signage", story: "take-your-seat" },
  { photo: img.kiltCouple, category: "Ceremony", story: "down-the-aisle" },
  { photo: img.favourBox, category: "Details", story: "finishing-touches" },
  { photo: img.redFlorals, category: "Reception", story: "set-the-table" },
  { photo: img.henWelcome, category: "Celebrations", story: "celebrate" },
  { photo: img.ekWelcome, category: "Signage", story: "take-your-seat" },
  { photo: img.gbCakeSequin, category: "Details", story: "ivory-embossed" },
  { photo: img.discoVase, category: "Reception", story: "set-the-table" },
  { photo: img.slCandelabra, category: "Celebrations", story: "after-dark" },
  { photo: img.acrylicEasel, category: "Signage", story: "take-your-seat" },
  { photo: img.teepees, category: "Details", story: "finishing-touches" },
  { photo: img.toBeBackdrop, category: "Celebrations", story: "celebrate" },
  { photo: img.peopleSeating, category: "Signage", story: "take-your-seat" },
  { photo: img.brideToBe, category: "Celebrations", story: "celebrate" },
];

export const archiveCategories: ArchiveCategory[] = ["Ceremony", "Reception", "Signage", "Details", "Celebrations"];
