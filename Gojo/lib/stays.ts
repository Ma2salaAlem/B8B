import {
  Building2,
  Coffee,
  House,
  Landmark,
  Leaf,
  Waves,
  Sun,
  Wifi,
  BatteryCharging,
  Utensils,
  Trees,
  Droplets,
  Mountain,
  AirVent,
  type LucideIcon,
} from "lucide-react";

export type Label = readonly [string, string];
type Feature = { name: Label; icon: LucideIcon };
export const categories = {
  penthouse: { name: ["Modern penthouses", "ዘመናዊ ፔንትሃውሶች"], icon: Building2 },
  lodge: { name: ["Eco-lodges", "ኢኮ ሎጆች"], icon: Leaf },
  tukul: { name: ["Luxury tukuls", "የቅንጦት ጎጆዎች"], icon: House },
  villa: { name: ["Lakefront villas", "የሐይቅ ዳርቻ ቪላዎች"], icon: Waves },
  historic: { name: ["Historic homes", "ታሪካዊ ቤቶች"], icon: Landmark },
  farm: { name: ["Coffee farms", "የቡና እርሻዎች"], icon: Coffee },
} as const satisfies Record<string, Feature>;
export type Category = keyof typeof categories;
export const categoryKeys = Object.keys(categories) as Category[];

export const perks = {
  coffee: { name: ["Coffee ceremony included", "የቡና ሥነ ሥርዓት ተካትቷል"], icon: Coffee },
  wifi: { name: ["High-speed fiber Wi-Fi", "ፈጣን የፋይበር ዋይፋይ"], icon: Wifi },
  solar: { name: ["Solar power", "የፀሐይ ኃይል"], icon: Sun },
  backup: { name: ["Backup generator", "ተጠባባቂ ጀነሬተር"], icon: BatteryCharging },
  breakfast: { name: ["Breakfast included", "ቁርስ ተካትቷል"], icon: Utensils },
  farm: { name: ["Coffee farm tour", "የቡና እርሻ ጉብኝት"], icon: Trees },
  pool: { name: ["Private pool", "የግል መዋኛ ገንዳ"], icon: Droplets },
  lake: { name: ["Lake access", "ወደ ሐይቁ መዳረሻ"], icon: Waves },
  mountain: { name: ["Mountain views", "የተራራ እይታ"], icon: Mountain },
  ac: { name: ["Air conditioning", "የአየር ማቀዝቀዣ"], icon: AirVent },
} as const satisfies Record<string, Feature>;
export type Perk = keyof typeof perks;

export type Stay = {
  id: number;
  title: Label;
  city: Label;
  area: Label;
  type: Category;
  host: Label;
  capacity: number;
  beds: number;
  rating: number;
  reviews: number;
  price: number;
  cleaning: number;
  perks: Perk[];
  description: Label;
};
const addis: Label = ["Addis Ababa", "አዲስ አበባ"];
export const stays: Stay[] = [
  {
    id: 1,
    title: ["Bole Skyline Penthouse", "የቦሌ ስካይላይን ፔንትሃውስ"],
    city: addis,
    area: ["Bole", "ቦሌ"],
    type: "penthouse",
    host: ["Selam", "ሰላም"],
    capacity: 4,
    beds: 2,
    rating: 4.96,
    reviews: 128,
    price: 12500,
    cleaning: 950,
    perks: ["wifi", "backup", "ac"],
    description: [
      "Watch the lights come on across Addis from a private roof terrace. Two bedrooms and a full kitchen make this a comfortable base for exploring Bole.",
      "ከግል የጣሪያ ላይ በረንዳዎ የአዲስ አበባን መብራቶች ይመልከቱ። ቤቱ ሁለት መኝታ ቤቶችና የተሟላ ወጥ ቤት አለው።",
    ],
  },
  {
    id: 2,
    title: ["Lasta Highland Tukul", "የላስታ ደጋ ጎጆ"],
    city: ["Lalibela", "ላሊበላ"],
    area: ["Amhara", "አማራ"],
    type: "tukul",
    host: ["Tigist", "ትዕግስት"],
    capacity: 2,
    beds: 1,
    rating: 4.98,
    reviews: 94,
    price: 6800,
    cleaning: 500,
    perks: ["coffee", "mountain", "breakfast"],
    description: [
      "Follow the garden path to a round stone cottage with a handwoven ceiling. Join Tigist for coffee on the terrace overlooking the Lasta hills.",
      "በአትክልት ስፍራው መንገድ ወደ ክብ የድንጋይ ጎጆ ይግቡ። የላስታን ተራሮች እያዩ ከትዕግስት ጋር ቡና ይጠጡ።",
    ],
  },
  {
    id: 3,
    title: ["Hawassa Lake Villa", "የሐዋሳ ሐይቅ ቪላ"],
    city: ["Hawassa", "ሐዋሳ"],
    area: ["Sidama", "ሲዳማ"],
    type: "villa",
    host: ["Dawit", "ዳዊት"],
    capacity: 6,
    beds: 3,
    rating: 4.95,
    reviews: 76,
    price: 16800,
    cleaning: 1400,
    perks: ["pool", "lake", "backup", "wifi"],
    description: [
      "Open the living room doors straight onto a shaded pool deck. Gather for lunch under the palms or spend the afternoon watching birds along Lake Hawassa.",
      "ሳሎኑ በቀጥታ ወደ መዋኛ ገንዳው ይከፈታል። በዘንባባዎች ጥላ ሥር ምሳ ይብሉ ወይም በሐዋሳ ሐይቅ ዳርቻ ወፎችን ይመልከቱ።",
    ],
  },
  {
    id: 4,
    title: ["Entoto Forest Lodge", "የእንጦጦ ደን ሎጅ"],
    city: addis,
    area: ["Entoto", "እንጦጦ"],
    type: "lodge",
    host: ["Hana", "ሀና"],
    capacity: 3,
    beds: 2,
    rating: 4.93,
    reviews: 112,
    price: 8900,
    cleaning: 700,
    perks: ["solar", "breakfast", "mountain"],
    description: [
      "A glass-fronted cabin above the city with a loft bed and a reading swing on the deck. Start the day with warm bread before walking the forest paths.",
      "ከከተማዋ ከፍ ብሎ የሚገኝ ባለ መስታወት የእንጨት ቤት። በጠዋት ትኩስ ዳቦ በልተው በጫካው መንገዶች ይራመዱ።",
    ],
  },
  {
    id: 5,
    title: ["Fasil Courtyard House", "የፋሲል ግቢ ቤት"],
    city: ["Gondar", "ጎንደር"],
    area: ["Amhara", "አማራ"],
    type: "historic",
    host: ["Meron", "ሜሮን"],
    capacity: 5,
    beds: 3,
    rating: 4.89,
    reviews: 63,
    price: 7450,
    cleaning: 500,
    perks: ["breakfast", "coffee", "wifi"],
    description: [
      "Stone arches open onto a flower-filled courtyard. Settle in with a book in the cool afternoon shade after a morning exploring Gondar.",
      "የድንጋይ ቅስቶች በአበቦች ወደተሞላ ግቢ ይከፈታሉ። ጎንደርን ከጎበኙ በኋላ ጥላ ሥር ሆነው መጽሐፍ ያንብቡ።",
    ],
  },
  {
    id: 6,
    title: ["Yirgacheffe Coffee House", "የይርጋጨፌ ቡና ቤት"],
    city: ["Yirgacheffe", "ይርጋጨፌ"],
    area: ["Gedeo", "ጌዴኦ"],
    type: "farm",
    host: ["Abel", "አቤል"],
    capacity: 2,
    beds: 1,
    rating: 4.99,
    reviews: 81,
    price: 5300,
    cleaning: 350,
    perks: ["farm", "coffee", "solar"],
    description: [
      "Wake up to the sound of birds among the coffee trees. Abel takes guests through the growing plots and roasts beans on the veranda.",
      "በቡና ዛፎች መካከል በወፎች ድምፅ ይነሱ። አቤል የቡናውን እርሻ ያስጎበኛል፣ በበረንዳውም ቡና ይቆላል።",
    ],
  },
  {
    id: 7,
    title: ["Tana Shore Retreat", "የጣና ዳርቻ ማረፊያ"],
    city: ["Bahir Dar", "ባሕር ዳር"],
    area: ["Amhara", "አማራ"],
    type: "villa",
    host: ["Eden", "ኤደን"],
    capacity: 4,
    beds: 2,
    rating: 4.91,
    reviews: 57,
    price: 9700,
    cleaning: 800,
    perks: ["lake", "breakfast", "solar"],
    description: [
      "Step from a private veranda onto lawns that run down to Lake Tana. A quiet wooden jetty makes a good spot to catch the sunset.",
      "ከግል በረንዳዎ እስከ ጣና ሐይቅ ድረስ በሣር ሜዳ ይራመዱ። ፀሐይ ስትጠልቅ ከእንጨት መድረኩ ላይ ይመልከቱ።",
    ],
  },
  {
    id: 8,
    title: ["Kazanchis Terrace Suite", "የካዛንቺስ ስዊት"],
    city: addis,
    area: ["Kazanchis", "ካዛንቺስ"],
    type: "penthouse",
    host: ["Yonas", "ዮናስ"],
    capacity: 2,
    beds: 1,
    rating: 4.87,
    reviews: 49,
    price: 10800,
    cleaning: 750,
    perks: ["backup", "wifi", "ac"],
    description: [
      "A light-filled top floor apartment with local artwork, a quiet workspace and a private balcony above lively Kazanchis.",
      "በካዛንቺስ የሚገኝ ብርሃናማ የላይኛው ፎቅ አፓርታማ። የአገር ውስጥ ሥዕሎች፣ ጸጥ ያለ የሥራ ቦታና የግል በረንዳ አሉት።",
    ],
  },
  {
    id: 9,
    title: ["Simien Ridge Tukul", "የሰሜን ተራሮች ጎጆ"],
    city: ["Simien Mountains", "ሰሜን ተራሮች"],
    area: ["Amhara", "አማራ"],
    type: "tukul",
    host: ["Mulu", "ሙሉ"],
    capacity: 2,
    beds: 1,
    rating: 4.97,
    reviews: 105,
    price: 9500,
    cleaning: 600,
    perks: ["mountain", "solar", "coffee"],
    description: [
      "A stone and thatch hideaway on a high ridge. Wrap up in a woven blanket as the last light moves across the Simien escarpment.",
      "በከፍታ ላይ የሚገኝ በሣር የተከደነ የድንጋይ ጎጆ። ጋቢ ተከናንበው ፀሐይ በሰሜን ተራሮች ላይ ስትጠልቅ ይመልከቱ።",
    ],
  },
  {
    id: 10,
    title: ["Jugol Blue House", "የጀጎል ሰማያዊ ቤት"],
    city: ["Harar", "ሐረር"],
    area: ["Harari", "ሐረሪ"],
    type: "historic",
    host: ["Amal", "አማል"],
    capacity: 4,
    beds: 2,
    rating: 4.94,
    reviews: 72,
    price: 5900,
    cleaning: 400,
    perks: ["coffee", "breakfast", "wifi"],
    description: [
      "Behind a carved door, discover a bright courtyard and a traditional Harari sitting room lined with handwoven baskets.",
      "ከተቀረጸው በር ጀርባ ብርሃናማ ግቢና በእጅ በተሠሩ ቅርጫቶች ያጌጠ ባህላዊ የሐረሪ ሳሎን ያገኛሉ።",
    ],
  },
  {
    id: 11,
    title: ["Wondo Coffee Cabin", "የወንዶ ቡና እርሻ ቤት"],
    city: ["Wondo Genet", "ወንዶ ገነት"],
    area: ["Sidama", "ሲዳማ"],
    type: "farm",
    host: ["Rahel", "ራሔል"],
    capacity: 3,
    beds: 2,
    rating: 4.92,
    reviews: 38,
    price: 4800,
    cleaning: 400,
    perks: ["farm", "coffee", "breakfast"],
    description: [
      "A screened timber porch looks onto the garden. Share freshly roasted Sidama coffee with your host before a walk through the farm.",
      "የእንጨት በረንዳው ወደ አትክልት ስፍራው ያያል። እርሻውን ከመጎብኘትዎ በፊት ከአስተናጋጅዎ ጋር የሲዳማ ቡና ይጠጡ።",
    ],
  },
  {
    id: 12,
    title: ["Chamo Valley Lodge", "የጫሞ ሸለቆ ሎጅ"],
    city: ["Arba Minch", "አርባ ምንጭ"],
    area: ["Gamo", "ጋሞ"],
    type: "lodge",
    host: ["Nahom", "ናሆም"],
    capacity: 6,
    beds: 3,
    rating: 4.9,
    reviews: 87,
    price: 13200,
    cleaning: 900,
    perks: ["solar", "pool", "mountain"],
    description: [
      "A hillside lodge with ochre walls, a shaded dining terrace and a private pool overlooking the waters of Lake Chamo.",
      "በኮረብታ ላይ የሚገኝ ሎጅ። ጥላ ያለው የምግብ በረንዳና የጫሞ ሐይቅን የሚያሳይ የግል መዋኛ ገንዳ አለው።",
    ],
  },
];
export const destinations = [...new Set(stays.map((s) => s.city))];
export const imagePath = (name: string) => `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/${name}.webp`;
export const photo = (id: number, index = 0) => imagePath(`${id}-${index}`);
