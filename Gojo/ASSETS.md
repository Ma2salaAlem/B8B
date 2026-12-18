# Gojo imagery

The built-in OpenAI image generation tool created the illustrations for this demo. The properties, interiors and views are fictional. Replace them with photos of the actual properties before accepting reservations.

The project uses 51 local WebP files in [public/images](public/images). Each listing has a gallery of three images. Match each numeric prefix to a listing ID in [lib/stays.ts](lib/stays.ts). The images were encoded with Sharp, with each four-image sheet split into separate files and the outer trim removed.

## Hero panorama

[simien.webp](public/images/simien.webp)

```text
Use case: photorealistic-natural. Create a single ultra wide cinematic panoramic landscape PHOTOGRAPH, 3:1 aspect ratio, ideally 3072 x 1024, a luxury travel magazine cover image without text for an Ethiopian vacation rental site. An impossibly beautiful and authentic view over the Simien Mountains of Ethiopia in golden-hour sunlight. WIDE sweeping majestic rugged flat topped basalt pinnacles, immense layers of escarpments with rich olive grass and deep dark forest on the slopes, golden mist catching distant ridgelines. The defining subject on the RIGHT THIRD: a gorgeous luxury Ethiopian lodge perched on a rocky green ridge, TWO round stone tukuls with high conical natural golden straw thatched roofs and wooden finials, dark glass panoramic windows reflecting amber, stone walls, warm ambient lights glowing softly inside, wood decking and wooden railing alongside a flagstone path. The lodge is very legible at a distance, occupying the right 32 percent of the frame, roofs with some sky ABOVE and base visible, picture perfect architecture, between x 64% and 94% and y 24% to 78%. A sculptural flat top acacia silhouetted off the far right. Lovely low warm sun just right of center behind the pinnacles, wisps of luminous pale peach clouds in a hazy gold sky. Left third is the quiet side of the frame, with shadowed cool green rugged mountain slopes falling away into the valley, no structures on left, natural depth for superimposing white type later. Foreground grasses glow in angled light. Rich natural deep greens and golds. Excellent photographic clarity, textures of stone, velvet vegetation and thatch, graceful dynamic range, immersive, earthy and aspirational architectural travel photography, realistic exposure, ultra detailed, professionally color graded. Full bleed. No people, no words, no title, no marks, no UI, no graphics, no borders, no collage.
```

## Gallery prompts

Each gallery sheet used the following shared opening followed by the scene directions below. File links follow reading order from top left to bottom right.

```text
Use case: photorealistic-natural. A precise photo contact sheet for a luxury Ethiopian hospitality collection. One 2560x1920 landscape image, 4:3 ratio, divided into an EXACT 2 by 2 grid of FOUR different, equally sized landscape property photos, touching edge to edge. Zero gutters, no margin, no frame. Each quadrant is its own stunning, highly realistic full color editorial hotel photograph. Lines separating photos are only the hard cuts at exactly 50% horizontally and vertically. No text, no captions, no graphic elements, no people. Each subject centrally framed with bright natural daylight, vivid blue sky, lush greens and rich warm tactile materials. Architectural Digest travel photography quality, high resolution natural details, editorial color, inviting.
```

### Gallery sheet 1

[1-0.webp](public/images/1-0.webp) · [2-0.webp](public/images/2-0.webp) · [3-0.webp](public/images/3-0.webp) · [4-0.webp](public/images/4-0.webp)

```text
TOP LEFT: Stylish luxury high-rise penthouse living room in Addis Ababa, Ethiopia. Full floor-to-ceiling corner windows across background, long urban skyline with towers and hazy hills beyond in late-afternoon sun. Natural light on elegant warm ivory modern sofa and sculptural wooden coffee table, black mullions, leafy plant, warm timber slatted ceiling. Wide view from indoors, chic and spacious.
TOP RIGHT: Beautiful single round Ethiopian tukul cottage in the Lalibela highlands, massive thick rich golden conical thatch roof, round stone walls and dark wooden entry door, large glass windows, well kept garden, golden grass, stone path to door, wonderful mountainous backdrop under blue sky. Three-quarter exterior.
BOTTOM LEFT: Gorgeous modern villa with an open-sided, flat-roofed teak pavilion, white daybeds and a turquoise infinity swimming pool in front directly on lush tropical shores of Lake Hawassa, framed by a palm, watery reflections and soft distant blue mountains beyond. Feel the expansive blue water. Clear bright sky.
BOTTOM RIGHT: A contemporary upscale secluded eco-lodge with sharp triangular A-frame silhouette, full double-height glass facade reflecting trees, warm natural timber, huge deck and bamboo hanging chair, tucked among vivid lush sunlit trees in a green highland forest. Pure inviting exterior architecture photograph.
```

### Gallery sheet 2

[5-0.webp](public/images/5-0.webp) · [6-0.webp](public/images/6-0.webp) · [7-0.webp](public/images/7-0.webp) · [8-0.webp](public/images/8-0.webp)

```text
TOP LEFT: Historic, beautifully restored Gondar estate with arched dark timber windows and cut basalt stone walls, sunlit verdant courtyard with beautiful magenta bougainvillea, distinctive Ethiopian arched wooden doors, outdoor seating. Clear blue sky.
TOP RIGHT: A small and exquisite wooden plantation bungalow with honey colored timber on a working coffee farm in Yirgacheffe Ethiopia. See the deck with cane chairs and linen, and green coffee plants with red berries and tall forest trees in warm morning light.
BOTTOM LEFT: A peaceful exclusive stone-and-thatch lakeside resort bungalow with veranda and white hammock in Bahir Dar on Lake Tana, Ethiopia. Rich green grassy lawn rolling down to water, stunning acacia tree, beautiful broad lake beyond, golden late afternoon sun. Landscape orientation.
BOTTOM RIGHT: Sophisticated airy designer penthouse in Addis Ababa with modern African art, muted sage modern velvet chairs, chic marble dining table, matte dark kitchen, open glass wall, a large open balcony and a view of a blue skyline.
```

### Gallery sheet 3

[9-0.webp](public/images/9-0.webp) · [10-0.webp](public/images/10-0.webp) · [11-0.webp](public/images/11-0.webp) · [12-0.webp](public/images/12-0.webp)

```text
TOP LEFT: Front three-quarter exterior of a remarkable round Ethiopian tukul with golden conical thatch, stone walls and big glass doors looking out onto the plateaus of the Simien mountains at sunset, golden glow from inside.
TOP RIGHT: Traditional Harari courtyard home in Harar Jugol Ethiopia, beautiful light blue limewashed walls, carved wooden turquoise door and patterned rugs, colorful woven baskets and potted plants, sunlit.
BOTTOM LEFT: Vibrant tropical forest coffee retreat in Wondo Genet Ethiopia, veranda with elegant teak and colorful cushions and huge fern fronds, sun shining through trees, framed by green foliage and coffee cherries.
BOTTOM RIGHT: Luxury minimalist ochre stucco modern lake house with an outdoor shaded terrace, wood pergola, Moroccan daybed and a calm, silvery blue lake and distant lush hills visible in the valley around Arba Minch, Ethiopia.
```

### Gallery sheet 4

[1-1.webp](public/images/1-1.webp) · [2-1.webp](public/images/2-1.webp) · [3-1.webp](public/images/3-1.webp) · [4-1.webp](public/images/4-1.webp)

```text
TOP LEFT: Sunlit bedroom inside a luxury Addis Ababa Ethiopia penthouse, white linen king bed black floor-to-ceiling windows looking onto high-rise sunny African city with hills, warm wood bedhead, locally woven textiles.
TOP RIGHT: Atmospheric light inside an upscale round Ethiopian luxury tukul hotel in Lalibela, beautiful conical woven ceiling and stone walls, expansive white bed, romantic lighting, wicker furniture, arched window with hillside view.
BOTTOM LEFT: Warm open-concept contemporary living room in a modern lake villa on Lake Hawassa, white and teal linen couches and teak wood slats, full glass doors looking onto a turquoise swimming pool and a large lake with lush tropical palms.
BOTTOM RIGHT: Beautiful bright cozy sunlit cedar bedroom in a triangular A-frame eco lodge, black steel large triangular window framing sunlit trees, cotton white sheets, African woven cushions, timber ceiling.
```

### Gallery sheet 5

[5-1.webp](public/images/5-1.webp) · [6-1.webp](public/images/6-1.webp) · [7-1.webp](public/images/7-1.webp) · [8-1.webp](public/images/8-1.webp)

```text
TOP LEFT: Inside a beautiful Gondar historic stone villa guest room, original arched windows, textiles handwoven by Ethiopian artisans, contemporary four poster bed white linen against textured stone, warm ochre plaster.
TOP RIGHT: Inside a wooden bungalow on a farm in Yirgacheffe. Golden sunlight through French doors, breakfast table decorated with Ethiopian traditional coffee jebena and cups, lush green coffee plants on hillside outside the house.
BOTTOM LEFT: Luxury bedroom with the glass wall wide open to beautiful calm Lake Tana and an acacia tree view. White linen, light natural timber, cane lamps and a rattan arm chair, thatched ceiling, serene morning light.
BOTTOM RIGHT: Balcony view from a high end penthouse in an Addis Ababa tower, modern cream outdoor sofa and fire table, potted plant, epic Addis Ababa city skyline and green hills in late afternoon light.
```

### Gallery sheet 6

[9-1.webp](public/images/9-1.webp) · [10-1.webp](public/images/10-1.webp) · [11-1.webp](public/images/11-1.webp) · [12-1.webp](public/images/12-1.webp)

```text
TOP LEFT: Gorgeous round Ethiopian thatched stone lodge interior with a white bed and little lanterns, dark timber posts, wide panoramic glass windows framing the spectacular craggy dramatic Simien mountain escarpments at sunset, golden glow.
TOP RIGHT: Beautiful light-filled traditional Harari house salon room interior in Harar Ethiopia, beautiful many colorful woven traditional basket plates hung on white plaster walls, wooden ceiling, red tiered built-in seating, traditional textiles.
BOTTOM LEFT: Master bedroom of a rustic elegant timber cabin for an Ethiopian coffee estate stay with a bed draped in white sheer mosquito netting, earthy thick textiles and a view into rich green tropical forest.
BOTTOM RIGHT: Beautiful understated ochre stucco plaster bedroom under a light wood beam ceiling with traditional terracotta elements and African textiles, cream linens, large open vista of silvery blue lake and far mountains in the valley of Arba Minch Ethiopia.
```

### Gallery sheet 7

[1-2.webp](public/images/1-2.webp) · [2-2.webp](public/images/2-2.webp) · [3-2.webp](public/images/3-2.webp) · [4-2.webp](public/images/4-2.webp)

```text
Capture the art of living in four accommodations, from a closer angle.
TOP LEFT: Addis Ababa penthouse spacious private roof balcony, wooden decking and cushions in cream and terracotta, black glass railing, fabulous skyline of central Addis high rises and mountains in golden evening sun.
TOP RIGHT: Close-up of ceremonial black Ethiopian jebena coffee pot and little white cups on a round outdoor natural woven table on a stone terrace, background is the wonderful distant Lalibela mountain landscape.
BOTTOM LEFT: Medium view of large double bed, teak slatted wood, soft rumpled cream cotton linens, dramatic ceiling pendant and a magnificent view through a palm to Lake Hawassa.
BOTTOM RIGHT: A-frame cedar cabin, view from hanging chair out over its timber deck with outdoor cushioned chairs and fire bowl nestled amongst tall green trees at golden hour.
```

### Gallery sheet 8

[5-2.webp](public/images/5-2.webp) · [6-2.webp](public/images/6-2.webp) · [7-2.webp](public/images/7-2.webp) · [8-2.webp](public/images/8-2.webp)

```text
TOP LEFT: In a courtyard with stone arches and a carved entrance in historic Gondar, pretty small round table set for breakfast with Ethiopian flatbreads, little cups and yellow wild flowers.
TOP RIGHT: Cozy serene neutral toned bedroom with white cotton linen in a wooden timber farm bungalow overlooking a coffee plantation with rich green bushes and patches of red berries through open windows.
BOTTOM LEFT: Beautiful wooden jetty just above the water leading out to a single little rowboat on serene Lake Tana, dramatic golden sunset, papyrus in foreground, completely still broad water.
BOTTOM RIGHT: Light open chic penthouse bedroom in Addis, bright Ethiopian art above bed, sage green throw on white duvet, open glass door with city skyline beyond.
```

### Gallery sheet 9

[9-2.webp](public/images/9-2.webp) · [10-2.webp](public/images/10-2.webp) · [11-2.webp](public/images/11-2.webp) · [12-2.webp](public/images/12-2.webp)

```text
TOP LEFT: A close up of 2 amber lanterns and hand woven striped ochre blankets on comfortable deck chairs on a wooden lodge deck overlooking the sheer cliffs and green peaks in Ethiopian Simien mountains at dusk.
TOP RIGHT: Intricately carved dark wooden bed with white blankets, colorful woven traditional wall baskets and white plaster walls, traditional wooden ceiling and an open teal blue wooden door in a Harari courtyard home.
BOTTOM LEFT: A close luxurious detail still life of a freshly brewed cup of coffee on a timber table with a small branch of red coffee cherries and black Ethiopian jebena clay pot, background is lush foliage on a sunny balcony at a forest cabin.
BOTTOM RIGHT: Blue Lake Chamo in the distance between green hills, view from ochre villa terrace with tropical greenery and a beautiful long narrow infinity pool, overhanging canopy of green trees above, glorious bright early morning.
```

## Events and tour directory

The built-in OpenAI image generation tool created 14 additional illustrations. The first three sheets use a two-by-two grid in reading order. The fourth uses two horizontal panoramas. The following links show the local project assets after conversion to WebP.

### Travel sheet 1

[entoto.webp](public/images/entoto.webp) · [wenchi.webp](public/images/wenchi.webp) · [simien-trek.webp](public/images/simien-trek.webp) · [bale.webp](public/images/bale.webp)

```text
Photorealistic luxury travel editorial photography in Ethiopia. Exactly four equal LANDSCAPE photos in a precise 2 by 2 photographic contact sheet, 2560 x 1706, landscape 3:2. Split precisely at the center lines, flush full bleed images touch edge to edge, no margins, absolutely no gutters, no printed words, no captions, no branding. Center subjects vertically within each quadrant so they can be cropped to 2:1. Cinematic real-world natural sunlight, lush earthy greens, sunlit rusts and gold highlights contrasting cool shadows, beautiful natural clarity and depth, tactile, rich and inviting premium travel magazine quality. Each photo independent. TOP LEFT: hiking trail in Entoto Natural Park, Addis Ababa, sun casting shafts through towering eucalyptus trees on the left, two adult African day hikers from behind one in orange with backpack on trail near the center-left, skyline of downtown Addis Ababa below visible in the gap to the right, stunning view.
TOP RIGHT: vast landscape panorama of deep turquoise circular Wenchi crater lake Oromia from above, tiny lush green island central, rural farms and villages, lush mountain slopes framing, sky and wispy clouds.
BOTTOM LEFT: gelada in profile near cliff edge in the Simien Mountains Ethiopian highlands, lush grassy ridge and distant chiseled near vertical craggy peaks and sunlit layers of escarpment in mist beyond, glorious.
BOTTOM RIGHT: gorgeous Ethiopian wolf with slender fox-like red head, white throat and rust coat walking side-on across the grass and boulders of the Sanetti Plateau of the Bale mountains dotted with spiky giant lobelia plants on a blue-sky day.
```

### Travel sheet 2

[bridge.webp](public/images/bridge.webp) · [ceremony.webp](public/images/ceremony.webp) · [jazz.webp](public/images/jazz.webp) · [weaving.webp](public/images/weaving.webp)

```text
Photorealistic luxury travel editorial photography in Ethiopia. Exactly four equal LANDSCAPE photos in a precise 2 by 2 photographic contact sheet, 2560 x 1706, landscape 3:2. Split precisely at the center lines, flush full bleed images touch edge to edge, no margins, absolutely no gutters, no printed words, no captions, no branding. Center subjects vertically within each quadrant so they can be cropped to 2:1. Cinematic real-world natural sunlight, lush earthy greens, sunlit rusts and gold highlights contrasting cool shadows, beautiful natural clarity and depth, tactile, rich and inviting premium travel magazine quality. Each photo independent. TOP LEFT: the small ancient curved stone and mortar Portuguese footbridge near Debre Libanos, rugged brown historic small arched bridge with single main arch and smaller arches spanning rocky narrow river gorge at a waterfall, lush highlands of northern Ethiopia beyond.
TOP RIGHT: beautiful close shot pouring rich brown coffee from Ethiopian black pottery jebena spout into small white cups on woven tray surrounded by fresh green grass, warm fragrant steam, sunlit wooden courtyard background.
BOTTOM LEFT: Ethiopian jazz atmosphere, an adult male Ethiopian musician in black wearing a cream Ethiopian woven scarf, playing a golden tenor saxophone under moody amber stage lighting in an intimate Addis Ababa jazz club at night. Medium view, candid.
BOTTOM RIGHT: detailed documentary close-up of hands of a Black Ethiopian artisan weaving contemporary white cotton with vibrant traditional Ethiopian diamond bands of red gold green using a wooden handloom in a sunlit artisan workshop.
```

### Travel sheet 3

[lalibela.webp](public/images/lalibela.webp) · [danakil.webp](public/images/danakil.webp) · [rift.webp](public/images/rift.webp) · [guides.webp](public/images/guides.webp)

```text
Photorealistic luxury travel editorial photography in Ethiopia. Exactly four equal LANDSCAPE photos in a precise 2 by 2 photographic contact sheet, 2560 x 1706, landscape 3:2. Split precisely at the center lines, flush full bleed images touch edge to edge, no margins, absolutely no gutters, no printed words, no captions, no branding. Center subjects vertically within each quadrant so they can be cropped to 2:1. Cinematic real-world natural sunlight, lush earthy greens, sunlit rusts and gold highlights contrasting cool shadows, beautiful natural clarity and depth, tactile, rich and inviting premium travel magazine quality. Each photo independent. TOP LEFT: elevated photographic view looking down on the famous cross-shaped monolithic Bete Giyorgis St George rock-hewn church at Lalibela in rich rust red stone, cruciform roof visible in a deep worn rocky trench, rich red earth and trees.
TOP RIGHT: otherworldly sulfur terraces and glowing greenish turquoise acid pools with bright yellow crystalline formations at Dallol in the Danakil Depression under pale sky. Epic landscape, beautiful natural abstract.
BOTTOM LEFT: Rift Valley at sunset in Ethiopia. Flock of pale pink flamingos in the shallow water of a serene blue highland lake, acacia tree on left, misty blue mountain silhouettes in background and pink clouds.
BOTTOM RIGHT: small group of three adult hikers with colorful modern backpacks seen from behind walking a winding grassy ridgeline trail in the Simien Mountains. Rich green cliffs, expansive misty distant valley and immense basalt escarpments in golden morning light.
```

### Travel sheet 4

[events.webp](public/images/events.webp) · [tours.webp](public/images/tours.webp)

```text
A landscape format 3:2 travel photograph diptych comprising TWO separate WIDE full bleed horizontally panoramic photographs stacked VERTICALLY. Top photo takes EXACTLY upper half of the image, bottom photo EXACTLY lower half. Touching at horizontal center with absolutely no border, no frame, no gap, no text or graphic elements. High-end travel magazine cinematic color photography of two different scenes in Ethiopia. Both panoramas are 3:1, keep main focus at 73% of width on right, vertically centered within each photo. Both photos have natural darkness on left for later text, brilliant amber sunlight on right. Crisp, layered distance, captivating, photo-real.
TOP HALF PHOTO above centerline: a wide vista in the lush Ethiopian highlands. Two Ethiopian adults in contemporary hiking attire from behind, one in a burnt orange jacket with a compact hiking pack, taking in the vast landscape from a trail on the RIGHT third of the scene looking across a verdant rolling ridge and terraced farmland to the glittering blue Wenchi Crater Lake below surrounded by green mountains under golden low sun. A dark canopy of forest leaves frames far left and upper left edges.
BOTTOM HALF PHOTO below centerline: Ethiopia landscape of dramatic soaring layered Gheralta rust red sandstone rock spires in Tigray at sunset, the cliff formations rise on the RIGHT of the scene and are a vibrant orange-red, earthy rich tones, hazy lilac distant mountains, a single graceful spreading windswept flat top acacia right of center, small earthen village houses at foot of mountain, foreground on left is dark moody olive shadowed farmland. Beautiful authentic natural landscape, subtle streaks of golden light, epic grand-scale horizon.
```
