export type TruthStatement = {
  id: string;
  text: string;
  lie: boolean;
};

export type RoundStatus = "draft" | "published";

export type TruthRound = {
  id: string;
  order: number;
  title: string;
  statements: [TruthStatement, TruthStatement, TruthStatement];
  reveal: readonly string[];
  status: RoundStatus;
};

export type ResultBand = {
  min: number;
  max: number;
  title: string;
  message: string;
};

export const truthGame = {
  correct: "You caught me!",
  incorrect: "Surprisingly, that's true.",
  next: "Next Round",
  results: "See Results",
  again: "Play Again",
  artwork: "Explore the Artwork",
  closing: "Being weird often just means being the person you really want to be.",
} as const;

export const resultBands: readonly ResultBand[] = [
  {
    min: 0,
    max: 2,
    title: "Perfectly Normal. How Unfortunate.",
    message: "Reality is considerably stranger than you think.",
  },
  {
    min: 3,
    max: 4,
    title: "Slightly Suspicious",
    message: "You're beginning to understand the peculiarities.",
  },
  {
    min: 5,
    max: 6,
    title: "Weirdo in Training",
    message: "You've developed a healthy appreciation for the improbable.",
  },
  {
    min: 7,
    max: 8,
    title: "Certified Weirdo",
    message: "You clearly recognize a fellow connoisseur of the unconventional.",
  },
  {
    min: 9,
    max: 10,
    title: "Distinguished Weirdo",
    message: "Either you're exceptionally perceptive, or we've met before.",
  },
];

/**
 * Rounds stay in this order. Statement order inside a round is shuffled
 * when the round is dealt, so a lie is never identified by its position here.
 * A "draft" round stays off the public page.
 */
export const truthRounds: readonly TruthRound[] = [
  {
    id: "saturday-morning",
    order: 1,
    title: "Saturday Morning",
    status: "published",
    statements: [
      {
        id: "tmnt-film",
        lie: false,
        text: "The original Teenage Mutant Ninja Turtles movie is one of my all-time favorite films.",
      },
      {
        id: "sailor-moon",
        lie: true,
        text: "My first manga collection was Sailor Moon.",
      },
      {
        id: "vhs-tapes",
        lie: false,
        text: "I watched anime on copied VHS tapes in high school.",
      },
    ],
    reveal: [
      "I'm an '80s cartoon kid. I discovered Vampire Hunter D, Akira, Ghost in the Shell, and Ranma when anime was still something you largely encountered through copied VHS tapes. And yes, the original Ninja Turtles movie still holds up.",
    ],
  },
  {
    id: "acquired-taste",
    order: 2,
    title: "An Acquired Taste",
    status: "published",
    statements: [
      {
        id: "despise-beans",
        lie: false,
        text: "I absolutely despise beans.",
      },
      {
        id: "made-candy",
        lie: false,
        text: "I spent several years professionally making candy.",
      },
      {
        id: "pastry-classes",
        lie: true,
        text: "I've taken professional pastry-making classes.",
      },
    ],
    reveal: [
      "I worked at Naylor's Candies in Mount Wolf, Pennsylvania, making candy for several years. Most of what I know about cooking, though, comes from experimentation, trying things, and occasionally failing spectacularly.",
      "Gochujang and doenjang are two of my favorite ingredients. Actual beans? No, thank you.",
    ],
  },
  {
    id: "party-tricks",
    order: 3,
    title: "A Few Party Tricks",
    status: "published",
    statements: [
      {
        id: "rubiks-cube",
        lie: false,
        text: "I can solve a Rubik's Cube in under 75 seconds.",
      },
      {
        id: "unicycle",
        lie: true,
        text: "I can ride a unicycle.",
      },
      {
        id: "juggle",
        lie: false,
        text: "I can juggle and perform a few tricks.",
      },
    ],
    reveal: [
      "My best Rubik's Cube time is around 1 minute and 12 seconds. I actually used to teach children how to solve them through an after-school library program. One of my youngest students was so young that her ability to solve the cube earned her a local news article.",
    ],
  },
  {
    id: "across-the-pond",
    order: 4,
    title: "Across the Pond",
    status: "published",
    statements: [
      {
        id: "jazz-switzerland",
        lie: false,
        text: "I've performed jazz in Switzerland.",
      },
      {
        id: "jazz-italy",
        lie: true,
        text: "I've performed jazz in Italy.",
      },
      {
        id: "jazz-germany",
        lie: false,
        text: "I've performed jazz in Germany.",
      },
    ],
    reveal: [
      "Through Ambassadors Abroad, I had the opportunity to perform jazz in Switzerland, Germany, Paris, and London.",
      "I've also traveled around England with a Doctor Who-obsessed friend, visited a Doctor Who exhibition in Cardiff, and acquired a rather lovely walking stick from James Smith & Sons in London.",
    ],
  },
  {
    id: "some-assembly",
    order: 5,
    title: "Some Assembly Required",
    status: "published",
    statements: [
      {
        id: "doll-clothes",
        lie: false,
        text: "I've designed clothing for my own ball-jointed doll.",
      },
      {
        id: "electric-guitar",
        lie: true,
        text: "I've constructed a working electric guitar from scratch.",
      },
      {
        id: "sewing-machines",
        lie: false,
        text: "I own vintage sewing machines.",
      },
    ],
    reveal: [
      "Custom doll making is a hobby I share with my wife. I've rebuilt factory-made dolls and designed clothing for my own ball-jointed doll.",
      "Apparently, my interest in character design and fashion isn't limited to paper.",
    ],
  },
  {
    id: "permanent-pop-culture",
    order: 6,
    title: "Permanent Pop Culture",
    status: "published",
    statements: [
      {
        id: "king-boo",
        lie: false,
        text: "I have a King Boo tattoo.",
      },
      {
        id: "akira-tattoo",
        lie: false,
        text: "I have an Akira tattoo.",
      },
      {
        id: "cowboy-bebop",
        lie: true,
        text: "I have a Cowboy Bebop tattoo.",
      },
    ],
    reveal: [
      "My tattoos also include Teenage Mutant Ninja Turtles, BlazBlue, Lupin III, Shin-chan, and Naruto.",
      "And of all my piercings, my septum is my favorite by a considerable margin.",
    ],
  },
  {
    id: "all-the-worlds-a-stage",
    order: 7,
    title: "All the World's a Stage",
    status: "published",
    statements: [
      {
        id: "wizard-of-oz",
        lie: false,
        text: "I've played the Wizard of Oz on stage.",
      },
      {
        id: "wrote-a-musical",
        lie: false,
        text: "I've written a full musical that was produced on stage.",
      },
      {
        id: "rocky-horror",
        lie: true,
        text: "I've played the lead in a production of The Rocky Horror Show.",
      },
    ],
    reveal: [
      "I've also played Geppetto in Pinocchio and Grandpa Joe in Willy Wonka.",
      "I helped found a nonprofit theatre company called OrangeMite Studios, which continues producing theatre today. I also wrote a community theatre adaptation of Shakespeare's As You Like It that was performed live.",
    ],
  },
  {
    id: "there-be-dragons",
    order: 8,
    title: "There Be Dragons",
    status: "published",
    statements: [
      {
        id: "roller-coaster",
        lie: true,
        text: "I've operated a theme park roller coaster.",
      },
      {
        id: "dragon-porch",
        lie: false,
        text: "I used to hear a dragon roaring from my porch.",
      },
      {
        id: "universal-training",
        lie: false,
        text: "I managed a training department at Universal Orlando.",
      },
    ],
    reveal: [
      "I literally lived behind Diagon Alley at Universal Orlando. I could hear the dragon atop Gringotts roaring from my porch.",
      "My career at Universal took me from vacation planning to managing the training department for Entrance Operations, and eventually into designing and configuring ticketing systems.",
    ],
  },
  {
    id: "learning-to-fall",
    order: 9,
    title: "Learning to Fall",
    status: "published",
    statements: [
      {
        id: "kenpo",
        lie: false,
        text: "I earned a purple belt in American Kenpo Karate.",
      },
      {
        id: "judo-championship",
        lie: true,
        text: "I've competed in a regional judo championship.",
      },
      {
        id: "struck-by-a-truck",
        lie: false,
        text: "I was struck by a truck, thrown several yards through the air, and walked home afterward.",
      },
    ],
    reveal: [
      "I studied American Kenpo Karate for several years and also practiced judo in high school.",
      "One day in Orlando, a truck making a left turn struck me and launched me onto the sidewalk. I instinctively landed using the falling techniques I'd learned through martial arts.",
      "I was badly bruised and scraped, but I walked home. I'm still convinced that knowing how to fall properly saved my life.",
    ],
  },
  {
    id: "not-your-average-vacation",
    order: 10,
    title: "Not Your Average Vacation",
    status: "published",
    statements: [
      {
        id: "clothing-optional",
        lie: false,
        text: "I've been on two clothing-optional cruises.",
      },
      {
        id: "cruise-saxophonist",
        lie: true,
        text: "I've performed professionally as a saxophonist aboard a cruise ship.",
      },
      {
        id: "adult-toys",
        lie: false,
        text: "I've professionally educated people about adult toys.",
      },
    ],
    reveal: [
      "Those last two truths actually belong to the same story.",
      "I went on two clothing-optional, adults-only cruises to educate people about, sell, and merchandise adult toys and products.",
      "Life has taken me in some interesting directions.",
    ],
  },
];

export function playableRounds(rounds: readonly TruthRound[] = truthRounds) {
  const published = rounds
    .filter((round) => round.status === "published")
    .sort((a, b) => a.order - b.order);

  for (const round of published) {
    const lies = round.statements.filter((statement) => statement.lie);
    if (lies.length !== 1) {
      throw new Error(`Round "${round.id}" needs exactly one lie.`);
    }
  }

  return published;
}

export function resultFor(score: number, bands: readonly ResultBand[] = resultBands) {
  return bands.find((band) => score >= band.min && score <= band.max) ?? bands[0];
}
