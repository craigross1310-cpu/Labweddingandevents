import { img, type Photo } from "./images";

export type Block =
  | { type: "p"; text: string }
  | { type: "h"; text: string }
  | { type: "quote"; text: string }
  | { type: "image"; photo: Photo; caption?: string }
  | { type: "list"; items: string[] };

export type Article = {
  slug: string;
  title: string;
  category: "Styling" | "Planning" | "Signage" | "Details" | "Celebrations";
  excerpt: string;
  cover: Photo;
  readTime: string;
  body: Block[];
};

export const articles: Article[] = [
  {
    slug: "make-your-aisle-florals-work-twice",
    title: "Make your aisle florals work twice",
    category: "Styling",
    excerpt:
      "The flowers you walk past at your ceremony don't need to retire after the vows. Here's how we plan décor that moves with your day.",
    cover: img.ceremonyRoom,
    readTime: "4 min read",
    body: [
      {
        type: "p",
        text: "Some of the most beautiful pieces of your wedding are on show for less than an hour. Aisle displays, floral arches and the arrangements either side of the top of the aisle are designed to frame one moment — and then, so often, they're left behind in an empty ceremony room.",
      },
      {
        type: "p",
        text: "It doesn't have to be that way. When we design your styling, we think about the whole day at once, so the same pieces can be repurposed as reception décor once the ceremony is over.",
      },
      { type: "h", text: "Floral balls: ceremony first, centrepiece second" },
      {
        type: "p",
        text: "Many of our floral ball arrangements are used to line the aisle during the ceremony and then moved onto tall stands as table centrepieces. Guests see them twice, in two completely different settings — and it's one of the simplest ways to make the most of your wedding budget.",
      },
      { type: "image", photo: img.tallCentrepieces, caption: "Floral balls lifted onto clear stands for the reception." },
      { type: "h", text: "End-of-aisle displays become a top table backdrop" },
      {
        type: "p",
        text: "In our Gold collection, the end-of-aisle florals or personalised boards can also be used as your top table backdrop. Placed behind the two of you at dinner, they frame every speech photograph.",
      },
      { type: "h", text: "Plan the turnaround" },
      {
        type: "p",
        text: "The key is timing. Moving décor needs a window between the ceremony and the wedding breakfast, usually while guests are enjoying the drinks reception. Agree this with your venue early, and build it into your timeline so nobody is rushing.",
      },
      {
        type: "quote",
        text: "The best styling isn't about more pieces. It's about the right pieces, working harder.",
      },
      {
        type: "p",
        text: "If you're not sure which parts of your ceremony styling could move, ask us. It's one of the first things we look at when we put a package together.",
      },
    ],
  },
  {
    slug: "acrylic-mirror-or-framed-welcome-signs",
    title: "Acrylic, mirror or framed? Choosing your welcome sign",
    category: "Signage",
    excerpt:
      "Your welcome sign is the first thing guests see. A short guide to the finishes we love — and the weddings each one suits.",
    cover: img.autumnMirror,
    readTime: "5 min read",
    body: [
      {
        type: "p",
        text: "A welcome sign sets the tone from the moment your guests arrive. It's a practical piece — it tells people they're in the right place — but it's also the opening line of your wedding's story. Here's how to choose the finish that suits yours.",
      },
      { type: "h", text: "Mirror" },
      {
        type: "p",
        text: "Mirror signs catch light and reflect the room back at your guests. In a gilded frame, dressed with candles and florals at the base, they feel warm and romantic — perfect for autumn and winter weddings, and for venues with grand staircases or period details.",
      },
      { type: "image", photo: img.beOurGuest, caption: "An arched mirror seating plan, dressed with autumn florals." },
      { type: "h", text: "Clear acrylic" },
      {
        type: "p",
        text: "Clear acrylic is modern and light. Lettering appears to float, which suits minimal, contemporary styling — and it works beautifully layered with white florals, as on our stacked acrylic seating plans.",
      },
      { type: "h", text: "Boards: white, nude, black or embossed" },
      {
        type: "p",
        text: "A tall personalised board is endlessly versatile. In white or nude it's soft and elegant; in black it's bold and graphic. Embossed lettering, where the monogram is raised rather than printed, is one of our favourite understated details.",
      },
      { type: "h", text: "Draped fabric" },
      {
        type: "p",
        text: "A draped personalised display with ribbon, candles, petals and florals at the base feels romantic and soft — lovely for ceremonies with flowing fabric elsewhere in the room.",
      },
      {
        type: "list",
        items: [
          "Match your sign to your colour palette, not just your font",
          "Repeat the same lettering on your seating plan and table names",
          "Think about where it will stand — and how the light falls there",
          "Leave room at the base for florals or candles",
        ],
      },
    ],
  },
  {
    slug: "full-partial-or-on-the-day-planning",
    title: "Full, partial or on-the-day: which planning support is right for you?",
    category: "Planning",
    excerpt:
      "Not every couple needs a planner from day one — but almost every couple needs someone on the day. How to choose the right level of support.",
    cover: img.teamStyling,
    readTime: "6 min read",
    body: [
      {
        type: "p",
        text: "Is it all getting too much? Or is planning simply not your thing? Our sister business, Nola & Co, offers three levels of planning support. Here's how to work out which one fits.",
      },
      { type: "h", text: "Full wedding planning" },
      {
        type: "p",
        text: "For couples who'd like a professional to execute all of their planning. It begins the day you start planning: you'll receive a comprehensive questionnaire before your first meeting, and from there a full categorised plan is created around you. Checklists, a refined diary, budget management and the sourcing of your venue and suppliers are all part of it.",
      },
      { type: "h", text: "Partial wedding planning" },
      {
        type: "p",
        text: "Designed for couples who have already begun planning but are finding it overwhelming. From 12 weeks before your wedding, we step in to confirm final arrangements and timings with your venue and suppliers, and take the pressure off in the lead-up so you can enjoy it.",
      },
      { type: "h", text: "On-the-day coordination" },
      {
        type: "p",
        text: "You take the lead through the exciting phases of planning. From six weeks before the wedding we step in to finalise your arrangements and build a comprehensive event schedule. On the day, we're on site to coordinate every aspect — welcoming suppliers, guests and family.",
      },
      { type: "quote", text: "If any part of the day is delayed, the timeline is adjusted so everything gets back on track — without you ever needing to know." },
      { type: "h", text: "Whichever you choose" },
      {
        type: "p",
        text: "On the day, your planner becomes the main point of contact between your family and friends, the venue and your suppliers. That's the real value: you get to be a guest at your own wedding.",
      },
      {
        type: "p",
        text: "LAB couples receive great discounts on planning with Nola & Co, so décor and planning can be looked after by people who already know your vision.",
      },
    ],
  },
  {
    slug: "mini-vips-kids-corner",
    title: "Mini VIPs: a kids' corner your littlest guests will love",
    category: "Details",
    excerpt:
      "Children at weddings? Absolutely. A beautifully styled kids' corner keeps little ones happy — and lets their parents relax.",
    cover: img.miniVips,
    readTime: "3 min read",
    body: [
      {
        type: "p",
        text: "A wedding day is long, especially if you're five. A dedicated space for children gives them somewhere to play, relax and enjoy the celebration — and it means their parents can fully enjoy your day too.",
      },
      { type: "h", text: "What goes into a kids' corner" },
      {
        type: "list",
        items: [
          "Cosy chill-out teepees with cushions and a rug",
          "A long colouring table with a colouring-sheet runner",
          "Glow sticks and crayons",
          "Personalised kids' boxes",
          "A scavenger hunt with cameras for older children",
        ],
      },
      { type: "image", photo: img.teepees, caption: "Teepees and a colouring table, ready for the mini VIPs." },
      { type: "h", text: "Style it like the rest of your wedding" },
      {
        type: "p",
        text: "A kids' corner doesn't need to look like a play centre. With personalised signage and a palette that matches your décor, it becomes part of the room — just a corner with its own very important guest list.",
      },
    ],
  },
  {
    slug: "why-we-love-an-audio-guestbook",
    title: "Leave us a message: why we love an audio guestbook",
    category: "Details",
    excerpt:
      "A vintage-style telephone, a sign and your guests' voices — recorded and kept. The little detail couples tell us they treasure.",
    cover: img.audioGuestbook,
    readTime: "3 min read",
    body: [
      {
        type: "p",
        text: "A written guestbook is lovely. A recorded one is something else entirely. Guests lift the receiver of a vintage-style telephone and leave you a message — a toast, a story, a bit of advice, the occasional song.",
      },
      {
        type: "quote",
        text: "Years from now, you won't just read their words. You'll hear their voices.",
      },
      { type: "h", text: "Making it work on the day" },
      {
        type: "list",
        items: [
          "Give it its own little spot, with a sign that says exactly what to do",
          "Place it somewhere guests pass often, but away from the dance floor",
          "Ask a friend or your MC to mention it during the evening",
        ],
      },
      {
        type: "p",
        text: "Our audio guestbook is part of our finishing touches range, styled to sit naturally alongside the rest of your décor.",
      },
    ],
  },
  {
    slug: "engagement-and-hen-party-styling",
    title: "Keep the celebrations going: engagement & hen party styling",
    category: "Celebrations",
    excerpt:
      "From disco walls to balloon installations, the celebrations before the wedding deserve styling too.",
    cover: img.slBackdrop,
    readTime: "3 min read",
    body: [
      {
        type: "p",
        text: "The wedding is the main event — but the engagement party and the hen are where the excitement starts. They deserve just as much thought.",
      },
      { type: "h", text: "Engagement parties" },
      {
        type: "p",
        text: "Statement disco walls, bespoke display boards, personalised welcome signs and balloon installations. As a thank you, couples who book their wedding décor with us receive 10% off their engagement party styling.",
      },
      { type: "image", photo: img.sunglassesWall, caption: "A personalised sunglasses wall — a favour and a photo moment in one." },
      { type: "h", text: "Hen parties" },
      {
        type: "p",
        text: "Balloon displays, personalised signage, statement backdrops and bespoke décor tailored to your theme. Enjoy 10% off hen party décor when you book with us.",
      },
      {
        type: "p",
        text: "And it doesn't stop there: we style birthdays, baby showers and corporate events too.",
      },
    ],
  },
];

export function getArticle(slug: string) {
  return articles.find((a) => a.slug === slug);
}
