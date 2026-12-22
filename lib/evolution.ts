type Point = [x: number, y: number];

/** Size of the line-up artwork, public/evolution/eras.webp. */
export const ART = { width: 1536, height: 775 };

export type Stage = {
  /** Cut-out in public/evolution, and where it sits in the line-up (x, y, width, height). */
  image: string;
  box: [number, number, number, number];
  when: string;
  /** On the outline's label in the scroll story. */
  year: string;
  /**
   *  Scroll story copy. Title and body are each two lines, split at \n where you
   *  would pause. Keep lines under about 36 characters so they fit a phone.
   */
  title: string;
  body: string;
  /** His age when that era started, as the giant pair of digits behind him. */
  digits: [string, string];
  /** Colours for this era: page and pixels. */
  paper: string;
  ink: string;
  /** How much of him is still low-res when the scene settles, 0 to 1. */
  pixels: number;
  /** Middle of his head on the cut-out. No pixels settle here, so his face stays clear. */
  head: Point;
  /** Colour block in the line-up: over his tool, and grown over all of him. */
  tool: Point[];
  full: Point[];
};

export const evolution: Stage[] = [
  {
    image: "/evolution/1.webp",
    box: [17, 242, 221, 517],
    when: "Age 12",
    year: "2016",
    digits: ["1", "2"],
    title: "It started\nwith a phone.",
    body: "I was 12, cutting with my thumbs.\nSmall screen, smaller timeline.",
    paper: "#c6ebc8",
    ink: "#0a5438",
    pixels: 0.5,
    head: [163, 55],
    tool: [[118, 236], [244, 242], [239, 320], [245, 416], [112, 410], [120, 320]],
    full: [[4, 232], [242, 238], [238, 500], [243, 770], [0, 766], [9, 490]],
  },
  {
    image: "/evolution/2.webp",
    box: [251, 146, 316, 613],
    when: "Age 17",
    year: "2022",
    digits: ["1", "7"],
    title: "Then people\npaid for it.",
    body: "I edited and designed for Solfate,\nMok Joshua and Mile High Food Dude.",
    paper: "#cbd7ff",
    ink: "#1a2cc8",
    pixels: 0.32,
    head: [193, 58],
    tool: [[420, 278], [574, 272], [570, 325], [576, 386], [426, 392], [422, 330]],
    full: [[246, 136], [576, 144], [580, 480], [538, 772], [242, 766], [250, 470]],
  },
  {
    image: "/evolution/3.webp",
    box: [545, 106, 306, 655],
    when: "Age 19",
    year: "2024",
    digits: ["1", "9"],
    title: "So I picked up\nthe camera.",
    body: "At Fitnesstalks I shot, I edited,\nand I helped plan what came next.",
    paper: "#ffc6b0",
    ink: "#b81414",
    pixels: 0.18,
    head: [170, 58],
    tool: [[648, 98], [838, 92], [833, 180], [840, 262], [644, 268], [650, 180]],
    full: [[590, 96], [846, 90], [842, 480], [856, 772], [538, 766], [572, 520]],
  },
  {
    image: "/evolution/4.webp",
    box: [857, 27, 320, 735],
    when: "Age 21",
    year: "2025",
    digits: ["2", "1"],
    title: "Then I got\nthe headset.",
    body: "At Happening Design I run the crew,\nthe screens, the websites, the show.",
    paper: "#ffdc85",
    ink: "#6f3c00",
    pixels: 0.07,
    head: [115, 98],
    tool: [[1050, 20], [1182, 14], [1178, 110], [1172, 214], [1054, 220], [1058, 110]],
    full: [[880, 34], [1182, 16], [1166, 250], [1162, 772], [852, 766], [872, 480]],
  },
  {
    image: "/evolution/5.webp",
    box: [1164, 12, 351, 752],
    when: "Age 22",
    year: "2026",
    digits: ["2", "2"],
    title: "Now I build\nwhat’s missing.",
    body: "Lost feedback became ProdBeast.\nHard talks became OffScript.",
    paper: "#ddceff",
    ink: "#3f1d96",
    pixels: 0,
    head: [110, 60],
    tool: [[1318, 26], [1526, 22], [1521, 120], [1527, 212], [1314, 218], [1322, 120]],
    full: [[1172, 6], [1534, 2], [1530, 480], [1536, 774], [1160, 768], [1163, 300]],
  },
];

export const polygon = (points: Point[]) =>
  `polygon(${points
    .map(([x, y]) => `${((x / ART.width) * 100).toFixed(2)}% ${((y / ART.height) * 100).toFixed(2)}%`)
    .join(", ")})`;
