/**
 * The exhibitions on the gallery landing.
 *
 * A drawing can sit in more than one list. The order here is the order
 * on that collection's wall. To rename Beautifully Strange, change its title.
 * Halloweenies is the favorite-costume series.
 */
export type Collection = {
  id: string;
  slug: string;
  title: string;
  subtitle?: string;
  description?: string;
  enabled: boolean;
  displayOrder: number;
  pieces: string[];
};

export const collections: Collection[] = [
  {
    id: "out-of-this-world",
    slug: "out-of-this-world",
    title: "Out of This World",
    subtitle: "Alien skin and other worlds.",
    description:
      "Alien-skinned characters, otherworldly personalities, and a little science fiction.",
    enabled: true,
    displayOrder: 1,
    pieces: [
      "d-953",
      "bot-boop",
      "gachapon-traveler",
      "bubble-matic",
      "ground-ball",
      "its-a-limited-edition",
      "same-sorta",
      "adjustments-are-possible",
      "did-i-pack-a-towel",
      "ru-ru-rumi-roulette",
    ],
  },
  {
    id: "byom",
    slug: "byom",
    title: "The Show Must Go On!",
    subtitle: "If we are here, there will at least be a spectacle.",
    description: "If we are here, there will at least be a spectacle.",
    enabled: true,
    displayOrder: 2,
    pieces: [
      "guqin",
      "for-dexter",
      "bubble-matic",
      "listening-party",
      "echo-my-location",
      "oh-my-paper-stars",
      "full-service",
      "being-yourself-without-a-net",
      "a-three-ring-situation",
    ],
  },
  {
    id: "beautifully-strange",
    slug: "beautifully-strange",
    title: "Beautifully Strange",
    subtitle: "Fashion, posture, everyday weirdness.",
    description:
      "Expressive characters, unusual fashion, dynamic bodies, and everyday weirdness.",
    enabled: true,
    displayOrder: 3,
    pieces: [
      "jet-set-overspray",
      "too-shear",
      "its-a-limited-edition",
      "ground-ball",
      "bot-boop",
      "d-953",
      "same-sorta",
      "so-youve-arrived",
      "oh-my-paper-stars",
      "mind-the-void",
      "thoughts-in-bloom",
      "emi-glamour-or-bed-head",
      "its-kind-of-a-glow-up",
      "gonna-pout-about-it",
      "just-cut-to-the-cheese",
      "please-adjust-your-set",
      "between-the-cards",
      "i-didnt-anticipate-finger-pistols",
      "both-directions-blow-your-mind",
      "presence-under-the-tree",
      "a-king-of-sorts",
      "sign-says-open",
      "encroaching-winter",
      "lab-rats",
      "did-i-pack-a-towel",
      "the-situation-escalates",
      "we-grow-at-our-own-pace",
      "full-service",
      "one-punch-is-enough",
      "why-are-you-like-this",
      "sneak-attack",
      "a-touch-of-pittsburgh-winter",
      "i-never-go-without-it",
      "sparkle-and-shine",
      "sani-tea",
      "tying-one-off-for-26",
    ],
  },
  {
    id: "halloweenies",
    slug: "halloweenies",
    title: "Halloweenies",
    subtitle: "Favorite Halloween costumes.",
    description: "Favorite Halloween costumes, drawn as family portraits.",
    enabled: true,
    displayOrder: 4,
    pieces: [
      "100-acre-sleepover",
      "burger-and-a-trim",
      "flapper-and-martini",
      "mark-antony-and-cleopatra",
      "the-creed-of-the-assassin",
      "the-lord-and-the-lady",
    ],
  },
  {
    id: "wild-downtown",
    slug: "wild-downtown",
    title: "Wild Downtown",
    subtitle: "What a bunch of Animals.",
    description: "Characters from Wild Downtown.",
    enabled: true,
    displayOrder: 5,
    pieces: ["momo-the-panda-you-need-something", "out-fox-a-fox", "a-three-ring-situation", "lemon-lime-and-shine"],
  },
];
