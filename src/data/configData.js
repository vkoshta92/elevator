import { getRandomImage } from "../utils/randomImage";

export const STEPS = [
  "Style",
  "Size",
  "Finishes",
  "Hand Rails",
  "Ceiling",
  "Project Info",
];

export const OPTIONS = {
  Style: [
    { id: "style1", label: "Vertical & Horizontal", image: getRandomImage("style1") },
    { id: "style2", label: "Vertical Panels", image: getRandomImage("style2") },
  ],

  Size: [
    { id: "2100", label: "2100 lbs", image: getRandomImage("2100") },
    { id: "1600", label: "1600 lbs", image: getRandomImage("1600") },
  ],

  Finishes: [
    { id: "white", label: "Designer White", image: getRandomImage("white") },
    { id: "black", label: "Black", image: getRandomImage("black") },
  ],

  "Hand Rails": [
    { id: "ss4rs", label: "SS 4RS", image: getRandomImage("ss4rs") },
    { id: "ss4rv", label: "SS 4RV", image: getRandomImage("ss4rv") },
  ],

  Ceiling: [
    { id: "ss416", label: "SS 416", image: getRandomImage("ss416") },
    { id: "alm", label: "ALM T6L", image: getRandomImage("alm") },
  ],
};
