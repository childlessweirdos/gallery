export type WeirdoImage = {
  file: string;
  alt: string;
  width: number;
  height: number;
};

export type WeirdoPiece = {
  title: string;
  /** The post these pictures come from. */
  url: string;
  images: WeirdoImage[];
};

export type Weirdo = {
  name: string;
  line: string;
  url: string;
  /** A file in public/weirdos, shown beside the link. Display on this page only. */
  banner?: string;
  /** A short set of pictures, shown on this page only. */
  pieces?: WeirdoPiece[];
};

/** People already chosen for the page. Add a row to publish someone. */
export const weirdos: Weirdo[] = [
  {
    name: "Hosiery Illustration",
    line: "Exploring character through clothing, Hosiery Illustration brings a distinctive fashion sensibility to both original characters and familiar faces, with a particular appreciation for hosiery, texture, and the finer details of an outfit.",
    url: "https://www.instagram.com/stockinghunter01/",
    pieces: [
      {
        title: "Kotone Kitagawa",
        url: "https://www.instagram.com/p/Df7QdjuHxqv/",
        images: [
          {
            file: "/weirdos/hosiery-kotone-outfit.jpg",
            alt: "Kotone Kitagawa in a white lace top, black shorts, and loafers, with studies of black stockings and the shoes.",
            width: 1279,
            height: 1600,
          },
          {
            file: "/weirdos/hosiery-kotone-profile.jpg",
            alt: "Profile of Kotone Kitagawa with long black hair, bunny ears, and a chain choker.",
            width: 1279,
            height: 1600,
          },
          {
            file: "/weirdos/hosiery-kotone-studies.jpg",
            alt: "Three head studies of Kotone Kitagawa, labeled with her name.",
            width: 1279,
            height: 1600,
          },
        ],
      },
      {
        title: "Sato Shizue",
        url: "https://www.instagram.com/p/DdZPbKeAjvt/",
        images: [
          {
            file: "/weirdos/hosiery-shizue.jpg",
            alt: "Sato Shizue in an olive mini dress and cream heels, with studies of the dress, inner wear, pantyhose, and shoes.",
            width: 1280,
            height: 1600,
          },
        ],
      },
    ],
  },
];

export function listedWeirdos() {
  return [...weirdos].sort((a, b) => a.name.localeCompare(b.name, "en", { sensitivity: "base" }));
}
