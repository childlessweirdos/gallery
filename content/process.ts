export const processPage = {
  title: "Process",
  lede: "My illustrations are traditional mixed-media drawings on paper. I work between digital visual development and physical drawing, combining references, experimenting with materials, and refining each piece as I go.",
  sections: [
    {
      title: "Working Out the Picture",
      paragraphs: [
        "Generative AI is part of my visual development process. I use it to explore character design, anatomy, pose, expression, clothing, perspective, and composition.",
        "I collage multiple reference studies and partially trace them, primarily to establish form, proportion, and structure. I draw additional elements, make anatomical and compositional corrections, and develop the image further on paper.",
        "The finished piece is the physical drawing.",
      ],
      image: "desk",
      caption: "A figure worked out on the sheet, with the tools beside it.",
    },
    {
      title: "Materials & Tools",
      paragraphs: [
        "I work with a variety of traditional media, often combining several within a single illustration.",
      ],
      materials: [
        {
          name: "Graphite",
          detail: "Pencils of varying hardness",
          note: "This sheet, in graphite. Faber-Castell 2H, B, and 2B.",
          image: "graphite",
        },
        {
          name: "Markers",
          detail: "Alcohol-based and water-based",
          note: "Alcohol markers. Artify Y423, R503, G406. Ohuhu YR107.\nWater-based markers, all Tombow. 173, 925, 055, 245, 985, 133, 803.",
          image: "markers",
        },
        {
          name: "Dip pens",
          detail: "G-pen and A-pen with Deleter inks",
          note: "Linework with a G-pen (Gペン) and an A-pen (丸ペンA〈硬筆〉), in Deleter Black 4 (デリーターブラック4).",
          images: ["g-pen", "a-pen"],
        },
        {
          name: "Colored pencils",
          detail: "Wax-based Prismacolor and watercolor pencils",
          note: "Prismacolor Premier. Wax-based.\nCezanne. Wax-based.\nDragon.\nJunesix. Watercolor pencils.",
          image: "colored-pencils",
        },
        { name: "Watercolor", detail: "Washes, accents, and highlights" },
        { name: "Paint markers", detail: "POSCA" },
        { name: "Additional media", detail: "Acrylics and other materials as the piece calls for them" },
        { name: "Paper", detail: "Primarily Canson mixed-media paper" },
      ],
      close: "The combination varies from piece to piece. The materials used in each illustration are listed alongside the work.",
      image: "materials",
      caption: "Markers, graphite, and colored pencils.",
    },
    {
      title: "Drawing & Rendering",
      paragraphs: [
        "I generally begin with graphite construction, followed by broad areas of marker color. Dip-pen ink establishes the contours, line weight, and finer details.",
        "Colored pencils introduce additional color, texture, depth, and softer transitions. Watercolor, white ink, paint markers, and other media are used selectively throughout the rendering process.",
        "The order is not always fixed. I move between materials depending on what the drawing needs.",
      ],
    },
    {
      title: "From Paper to Print",
      paragraphs: [
        "The images presented here are photographs of the finished physical illustrations.",
        "I develop these photographs for screen presentation and print using software built specifically for this work. An AI assistant helped design and develop that software.",
        "The physical drawing remains the source of the published image and its corresponding prints.",
      ],
    },
  ],
} as const;
