import type { Label } from "./stays";
import { events, type Tour, type TourType, type Region } from "./experiences";

const dayTrip: Label = ["Local guide, transfers and lunch", "የአካባቢ መሪ፣ መጓጓዣና ምሳ"];
const trek: Label = [
  "Trekking guide, camping equipment, permits and meals",
  "የጉዞ መሪ፣ የካምፕ መሣሪያ፣ ፈቃድና ምግብ",
];
const circuit: Label = [
  "Local guides, ground transport, lodging and breakfast",
  "የአካባቢ አስጎብኚዎች፣ የየብስ መጓጓዣ፣ ማረፊያና ቁርስ",
];
function offer(
  operator: string,
  id: string,
  title: Label,
  photo: string,
  region: Region,
  types: TourType[],
  price: number,
  included: Label,
  ...itinerary: Label[]
): Tour {
  return {
    operator,
    id: operator + "-" + id,
    title,
    photo,
    region,
    types,
    price,
    included,
    itinerary,
    days: itinerary.length,
  };
}
const simien: Label[] = [
  ["Meet in Debark and walk the Sankaber ridge.", "በደባርቅ ተገናኝተው በሳንካበር ሸንተረር ላይ ይጓዙ።"],
  ["Follow the escarpment to Gich camp.", "የገደሉን አፋፍ ተከትለው ወደ ግጭ ካምፕ ይጓዙ።"],
  ["Take in the view from Imet Gogo before the return transfer.", "ከመመለስዎ በፊት ከእመት ጎጎ የሚታየውን ገጽታ ያድንቁ።"],
];
const bale: Label[] = [
  ["Walk the Dinsho woodlands with a wildlife guide.", "በዲንሾ ጫካ ከዱር እንስሳት መሪ ጋር ይጓዙ።"],
  ["Explore the Sanetti Plateau and look for wolves.", "የሳኔቴ አምባን ያስሱ፤ ቀይ ቀበሮ ለማየት ይሞክሩ።"],
];
const omo: Label[] = [
  ["Meet a local guide at Jinka’s museum.", "በጂንካ ሙዚየም ከአካባቢው አስጎብኚ ጋር ይገናኙ።"],
  ["Join a community-led market visit near Turmi.", "በቱርሚ አቅራቢያ የማኅበረሰቡ አባላት የሚመሩትን የገበያ ጉብኝት ይቀላቀሉ።"],
  ["Visit a craft cooperative and return to Jinka.", "የዕደ ጥበብ ማኅበርን ጎብኝተው ወደ ጂንካ ይመለሱ።"],
];
const salt: Label[] = [
  ["Depart from Semera for the salt flats at Lake Afdera.", "ከሰመራ ወደ አፍዴራ ሐይቅ የጨው ሜዳዎች ይጓዙ።"],
  ["Visit the Dallol landscape with a local guide.", "የዳሎልን የመሬት ገጽታ ከአካባቢው መሪ ጋር ይጎብኙ።"],
  [
    "Watch the light change over the salt pans, then return to Semera.",
    "በጨው ሜዳው ላይ የፀሐይ ብርሃን ሲለዋወጥ ተመልክተው ወደ ሰመራ ይመለሱ።",
  ],
];
export const tours: Tour[] = [
  offer(
    "awaze",
    "lalibela",
    ["Lalibela in a day", "ላሊበላ በአንድ ቀን"],
    "lalibela",
    "amhara",
    ["day", "history", "culture"],
    4800,
    dayTrip,
    [
      "Walk the rock-hewn church courtyards, share lunch and visit Bete Giyorgis.",
      "በውቅር አብያተ ክርስቲያናት ግቢ ውስጥ ተዘዋውረው ምሳ ይብሉና ቤተ ጊዮርጊስን ይጎብኙ።",
    ],
  ),
  offer(
    "awaze",
    "simien",
    ["Simien highlands", "የሰሜን ደጋማ ቦታዎች"],
    "simien-trek",
    "amhara",
    ["hike", "nature"],
    20640,
    trek,
    ...simien,
  ),
  offer(
    "awaze",
    "bale",
    ["Bale wildlife walk", "የባሌ የዱር እንስሳት ጉብኝት"],
    "bale",
    "oromia",
    ["hike", "nature"],
    14400,
    circuit,
    ...bale,
  ),
  offer(
    "awaze",
    "salt",
    ["Danakil salt trails", "የዳናኪል የጨው መንገዶች"],
    "danakil",
    "afar",
    ["nature"],
    31200,
    circuit,
    ...salt,
  ),
  offer(
    "rotate",
    "addis",
    ["Addis, your way", "አዲስ አበባ በምርጫዎ"],
    "ceremony",
    "addis",
    ["culture", "history", "day"],
    3200,
    dayTrip,
    [
      "Choose a museum or a guided market walk, then visit a coffee roaster in the city.",
      "ሙዚየም ወይም በአስጎብኚ የሚመራ የገበያ ጉብኝት ይምረጡ። ከዚያም የቡና መቁያ ይጎብኙ።",
    ],
  ),
  offer(
    "rotate",
    "danakil",
    ["Danakil Depression", "የዳናኪል ዝቅተኛ ስፍራ"],
    "danakil",
    "afar",
    ["nature"],
    29600,
    circuit,
    ...salt,
  ),
  offer(
    "rotate",
    "omo",
    ["Omo markets & makers", "የኦሞ ገበያዎችና የዕደ ጥበብ ባለሙያዎች"],
    "weaving",
    "south",
    ["culture"],
    20800,
    circuit,
    ...omo,
  ),
  offer(
    "rotate",
    "entoto",
    ["Entoto ridge walk", "የእንጦጦ ሸንተረር ጉዞ"],
    "entoto",
    "addis",
    ["day", "hike"],
    3680,
    dayTrip,
    [
      "Follow forest paths to the city lookout and visit Shiro Meda on the way back.",
      "በደን ውስጥ ወደ ከተማዋ መመልከቻ ይጓዙና ሲመለሱ ሽሮ ሜዳን ይጎብኙ።",
    ],
  ),
  offer(
    "alpha",
    "rift",
    ["Rift Valley lakes", "የስምጥ ሸለቆ ሐይቆች"],
    "rift",
    "oromia",
    ["nature", "day"],
    5760,
    dayTrip,
    [
      "Go birdwatching at Lake Ziway, then stop for lunch on the shores of Lake Langano.",
      "በዝዋይ ሐይቅ ወፎችን ይመልከቱ። ከዚያ በላንጋኖ ሐይቅ ዳርቻ ምሳ ይብሉ።",
    ],
  ),
  offer(
    "alpha",
    "north",
    ["Northern Historical Circuit", "የሰሜን ታሪካዊ መስመር"],
    "lalibela",
    "amhara",
    ["history", "culture"],
    21760,
    circuit,
    ["Visit the castles of Gondar.", "የጎንደርን ግንቦች ይጎብኙ።"],
    ["Travel through the highlands to Lalibela.", "በደጋማው አካባቢ አድርገው ወደ ላሊበላ ይጓዙ።"],
    ["Explore the rock-hewn churches with a local guide.", "የውቅር አብያተ ክርስቲያናትን ከአካባቢው መሪ ጋር ይጎብኙ።"],
  ),
  offer(
    "alpha",
    "omo",
    ["South Omo Valley", "የደቡብ ኦሞ ሸለቆ"],
    "weaving",
    "south",
    ["culture"],
    19200,
    circuit,
    ...omo,
  ),
  offer(
    "ethio",
    "wenchi",
    ["Wenchi village walk", "የወንጪ መንደር ጉዞ"],
    "wenchi",
    "oromia",
    ["day", "hike", "nature"],
    3840,
    dayTrip,
    [
      "Meet a village guide, descend to the lake and share a picnic on the shore.",
      "ከመንደሩ መሪ ጋር ተገናኝተው ወደ ሐይቁ ይውረዱ። በዳርቻው ላይ ምሳ ይብሉ።",
    ],
  ),
  offer(
    "ethio",
    "simien",
    ["Simien to Imet Gogo", "ከሰሜን እስከ እመት ጎጎ"],
    "guides",
    "amhara",
    ["hike", "nature"],
    18400,
    trek,
    ...simien,
  ),
  offer(
    "ethio",
    "bale",
    ["Sanetti & the Ethiopian wolf", "ሳኔቴና የኢትዮጵያ ቀይ ቀበሮ"],
    "bale",
    "oromia",
    ["hike", "nature"],
    13600,
    trek,
    ...bale,
  ),
];
export const experiences = [...events, ...tours];
export function matchingTours(operator: string, type: TourType | "", region: Region | "") {
  return tours
    .filter(
      (p) =>
        p.operator === operator && (!type || p.types.includes(type)) && (!region || p.region === region),
    )
    .sort((a, b) => a.price - b.price);
}
