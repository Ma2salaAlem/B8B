import type { Label } from "./stays";

export const travelPhoto = (name: string) => "/images/" + name + ".webp";
export const regions = {
  addis: ["Addis Ababa", "አዲስ አበባ"],
  oromia: ["Oromia", "ኦሮሚያ"],
  amhara: ["Amhara", "አማራ"],
  afar: ["Afar", "አፋር"],
  south: ["South Ethiopia", "ደቡብ ኢትዮጵያ"],
} as const;
export const levels = {
  easy: ["Easy", "ቀላል"],
  moderate: ["Moderate", "መካከለኛ"],
  challenging: ["Challenging", "ከባድ"],
} as const;
export const eventTypes = {
  hiking: ["Hiking", "የእግር ጉዞ"],
  coffee: ["Food & coffee", "ምግብና ቡና"],
  music: ["Music", "ሙዚቃ"],
  art: ["Workshops", "የሙያ ስልጠናዎች"],
} as const;
export const tourTypes = {
  hike: ["Hiking & Trekking", "የእግርና የተራራ ጉዞ"],
  history: ["Historical", "ታሪካዊ ጉዞ"],
  culture: ["Cultural & Tribes", "ባህልና ብሔረሰቦች"],
  nature: ["Wildlife & Nature", "የዱር እንስሳትና ተፈጥሮ"],
  day: ["Day Trips", "የአንድ ቀን ጉዞዎች"],
} as const;
export type Region = keyof typeof regions;
export type Level = keyof typeof levels;
export type TourType = keyof typeof tourTypes;
export type EventType = keyof typeof eventTypes;
type Experience = {
  id: string;
  title: Label;
  photo: string;
  price: number;
  region: Region;
  days: number;
};
export type LocalEvent = Experience & {
  category: EventType;
  duration: Label;
  description: Label;
  trail?: { levels: Level[]; altitude: number };
};
export const events: LocalEvent[] = [
  {
    id: "entoto",
    photo: "entoto",
    title: ["Entoto Forest & City View Loop", "የእንጦጦ ደንና የከተማ ዕይታ ዙር"],
    category: "hiking",
    region: "addis",
    duration: ["4 hours", "4 ሰዓታት"],
    days: 1,
    price: 1280,
    trail: { levels: ["easy", "moderate"], altitude: 3000 },
    description: [
      "Follow eucalyptus paths to a lookout above Addis Ababa, then loop back through the forest.",
      "በባሕር ዛፎች መካከል በማለፍ አዲስ አበባን ከከፍታ ይመልከቱ። በደኑ ውስጥ ዙረው ወደ መነሻዎ ይመለሱ።",
    ],
  },
  {
    id: "wenchi",
    photo: "wenchi",
    title: ["Wenchi Crater Lake Hike & Village Tour", "የወንጪ ሐይቅ የእግር ጉዞና የመንደር ጉብኝት"],
    category: "hiking",
    region: "oromia",
    duration: ["Full day", "ሙሉ ቀን"],
    days: 1,
    price: 3520,
    trail: { levels: ["moderate"], altitude: 2885 },
    description: [
      "Walk from the crater rim to lakeside villages. Add a boat trip or a horseback ride on site.",
      "ከጉድጓዱ አፋፍ እስከ ሐይቁ ዳርቻ መንደሮች ይጓዙ። ከፈለጉ በጀልባ ወይም በፈረስ ይዘዋወሩ።",
    ],
  },
  {
    id: "simien",
    photo: "simien-trek",
    title: ["Simien Mountains Escarpment Trek", "የሰሜን ተራሮች የገደል አፋፍ ጉዞ"],
    category: "hiking",
    region: "amhara",
    duration: ["4 days", "4 ቀናት"],
    days: 4,
    price: 22400,
    trail: { levels: ["challenging"], altitude: 3926 },
    description: [
      "Trek from Sankaber to Chenek via Imet Gogo. Look out for gelada baboons and Walia ibex on the cliffs.",
      "ከሳንካበር በእመት ጎጎ አድርገው ወደ ቸነክ ይጓዙ። በገደሉ አፋፍ ጭላዳና ዋልያ ሊያዩ ይችላሉ።",
    ],
  },
  {
    id: "bale",
    photo: "bale",
    title: ["Bale Mountains & Sanetti Plateau Trek", "የባሌ ተራሮችና የሳኔቴ አምባ ጉዞ"],
    category: "hiking",
    region: "oromia",
    duration: ["3 days", "3 ቀናት"],
    days: 3,
    price: 16800,
    trail: { levels: ["moderate", "challenging"], altitude: 4000 },
    description: [
      "Cross open moorland dotted with giant lobelia and watch for Ethiopian wolves on the plateau.",
      "በግዙፍ ጅብራ ተክሎች መካከል በማለፍ በአምባው ላይ የኢትዮጵያን ቀይ ቀበሮ ይፈልጉ።",
    ],
  },
  {
    id: "libanos",
    photo: "bridge",
    title: ["Debre Libanos & Blue Nile Gorge Hike", "የደብረ ሊባኖስና የዓባይ ሸለቆ የእግር ጉዞ"],
    category: "hiking",
    region: "oromia",
    duration: ["Full day", "ሙሉ ቀን"],
    days: 1,
    price: 2880,
    trail: { levels: ["moderate"], altitude: 2500 },
    description: [
      "See Debre Libanos Monastery from the trail and walk to the Portuguese Bridge above the Jemma gorge.",
      "የደብረ ሊባኖስ ገዳምን ከመንገዱ ላይ ይመልከቱ። ከጀማ ሸለቆ በላይ ወዳለው የፖርቱጋል ድልድይ ይጓዙ።",
    ],
  },
  {
    id: "buna",
    photo: "ceremony",
    title: ["Coffee in the Courtyard", "በግቢ ውስጥ የቡና ሥነ ሥርዓት"],
    category: "coffee",
    region: "addis",
    duration: ["2 hours", "2 ሰዓታት"],
    days: 1,
    price: 960,
    description: [
      "Roast fresh beans with your host, then share three rounds of jebena coffee in a shaded courtyard.",
      "ከአስተናጋጅዎ ጋር ቡና ይቁሉና በጥላ ሥር ከአቦል እስከ በረካ የጀበና ቡና ይጠጡ።",
    ],
  },
  {
    id: "jazz",
    photo: "jazz",
    title: ["An Evening of Ethio-jazz", "የኢትዮ ጃዝ ምሽት"],
    category: "music",
    region: "addis",
    duration: ["3 hours", "3 ሰዓታት"],
    days: 1,
    price: 1600,
    description: [
      "Hear an Addis quartet play classic Ethio-jazz and new compositions in a small club in Kazanchis.",
      "በካዛንቺስ በሚገኝ ትንሽ ክለብ አራት ሙዚቀኞች የሚያቀርቧቸውን የኢትዮ ጃዝ ድሮና አዲስ ሥራዎች ያዳምጡ።",
    ],
  },
  {
    id: "tilet",
    photo: "weaving",
    title: ["Weave a Tilet Border", "የጥለት ሽመና ስልጠና"],
    category: "art",
    region: "addis",
    duration: ["3 hours", "3 ሰዓታት"],
    days: 1,
    price: 1920,
    description: [
      "Join a local weaver in Shiro Meda, choose your threads and weave a small diamond border to take home.",
      "በሽሮ ሜዳ ከሸማኔ ጋር ክር ይምረጡ። ትንሽ የአልማዝ ቅርጽ ያለው ጥለት ሸምነው ይዘው ይሂዱ።",
    ],
  },
];

export type Tour = Experience & {
  operator: string;
  types: TourType[];
  itinerary: Label[];
  included: Label;
};
export type Operator = {
  id: string;
  name: Label;
  base: Label;
  photo: string;
  rating: number;
  specialties: Label[];
  contact: string;
  directory?: boolean;
};
const addis = regions.addis,
  danakil: Label = ["Danakil", "ዳናኪል"],
  omo: Label = ["Omo Valley", "የኦሞ ሸለቆ"];
export const operators: Operator[] = [
  {
    id: "awaze",
    name: ["Awaze Tours", "አዋዜ ቱርስ"],
    base: addis,
    rating: 4.96,
    photo: "lalibela",
    contact: "https://www.awazetours.com/about.html",
    specialties: [["Historical", "ታሪካዊ"], ["Cultural", "ባህላዊ"], ["Simien & Bale", "ሰሜንና ባሌ"], danakil],
  },
  {
    id: "rotate",
    name: ["Rotate Ethiopia Tours", "ሮቴት ኢትዮጵያ ቱርስ"],
    base: addis,
    rating: 4.93,
    photo: "danakil",
    contact: "https://www.rotateethiopiatours.com/contact-us/",
    specialties: [["Custom city tours", "በምርጫዎ የከተማ ጉብኝት"], omo, danakil, ["Trekking", "የተራራ ጉዞ"]],
  },
  {
    id: "alpha",
    name: ["Alpha Tour and Travel Agency", "አልፋ ቱር ኤንድ ትራቭል ኤጀንሲ"],
    base: addis,
    rating: 4.89,
    photo: "rift",
    contact: "https://www.2merkato.com/directory/17112-alpha-tour-and-travel-agency",
    directory: true,
    specialties: [
      ["Northern Historical Circuit", "የሰሜን ታሪካዊ መስመር"],
      ["Rift Valley Lakes", "የስምጥ ሸለቆ ሐይቆች"],
      ["South Omo Valley", "የደቡብ ኦሞ ሸለቆ"],
    ],
  },
  {
    id: "ethio",
    name: ["Ethio Hiking Tour", "ኢትዮ ሃይኪንግ ቱር"],
    base: addis,
    rating: 4.98,
    photo: "guides",
    contact: "https://ethiohikingtours.com/contact-us/",
    specialties: [
      ["Guided hiking", "በመሪ የሚመራ የእግር ጉዞ"],
      ["Mountain treks", "የተራራ ጉዞዎች"],
      ["Wildlife", "የዱር እንስሳት"],
    ],
  },
];
