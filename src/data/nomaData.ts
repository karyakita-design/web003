export type SeatingAreaId = 'Open Garden' | 'Hidden Corner' | 'Sunset Terrace';

export type MenuCategory =
  | 'Signature Coffee'
  | 'Artisan Beverages'
  | 'Brunch & Breakfast'
  | 'Main Course'
  | 'Desserts';

export type GalleryCategory = 'All' | 'Architecture' | 'Garden' | 'Culinary';

export const IMAGES = {
  heroGarden: '/src/assets/images/hero_noma_garden_1796632413988.jpg',
  philosophyArch: '/src/assets/images/philosophy_architecture_1796632414088.jpg',
  hiddenCorner: '/src/assets/images/experience_hidden_corner_1796632416435.jpg',
  sunsetTerrace: '/src/assets/images/experience_sunset_terrace_1796632416529.jpg',
  coffeeCraft: '/src/assets/images/culinary_coffee_craft_1796632418645.jpg',
  brunchPlate: '/src/assets/images/culinary_brunch_plate_1796632418429.jpg',
} as const;

export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'story', label: 'Our Story', href: '#story' },
  { id: 'experience', label: 'Experience', href: '#experience' },
  { id: 'menu', label: 'Menu', href: '#menu' },
  { id: 'gallery', label: 'Gallery', href: '#gallery' },
  { id: 'location', label: 'Location', href: '#location' },
];

export interface GardenExperience {
  index: string;
  id: SeatingAreaId;
  title: string;
  subtitle: string;
  description: string;
  detail: string;
  image: string;
  alt: string;
  bestTime: string;
  seatingCapacity: string;
  atmosphere: string;
}

export const GARDEN_EXPERIENCES: GardenExperience[] = [
  {
    index: '01',
    id: 'Open Garden',
    title: 'The Open Garden',
    subtitle: 'Sunlit timber pavilion & living canopy',
    description:
      'An open-air dining area surrounded by lush greenery and mature trees, where reclaimed teak rafters meet hand-laid volcanic stone.',
    detail:
      'Designed to welcome the morning breeze from the Sanggingan valley, tables sit comfortably spaced beneath frangipani branches and dappled sunlight.',
    image: IMAGES.heroGarden,
    alt: 'Open-air timber pavilion dining tables beside lush monstera, mature frangipani trees, and stone pathways at NŌMA Garden',
    bestTime: '07:30 – 14:00',
    seatingCapacity: '2 to 8 guests',
    atmosphere: 'Airy · Dappled light · Botanical canopy',
  },
  {
    index: '02',
    id: 'Hidden Corner',
    title: 'The Hidden Corner',
    subtitle: 'Secluded sanctuary by the reflection pond',
    description:
      'A secluded seating area for intimate conversations and peaceful afternoons, tucked behind bamboo screens and giant elephant ear palms.',
    detail:
      'Low-slung rattan lounge chairs encircle carved river-stone tables beside still water, offering acoustic calm for unhurried reading or quiet company.',
    image: IMAGES.hiddenCorner,
    alt: 'Secluded rattan and teak lounge chairs around a carved stone table beside a tranquil garden reflection pond',
    bestTime: '10:00 – 17:00',
    seatingCapacity: '2 to 4 guests',
    atmosphere: 'Intimate · Filtered shade · Water stillness',
  },
  {
    index: '03',
    id: 'Sunset Terrace',
    title: 'The Sunset Terrace',
    subtitle: 'Golden-hour dining beneath amber lanterns',
    description:
      'An outdoor dining space designed to capture beautiful golden-hour lighting as warm twilight settles across the treetops.',
    detail:
      'Elevated travertine tables sit beneath a slatted timber pergola that shifts from warm sunset streaks to soft lantern illumination after dusk.',
    image: IMAGES.sunsetTerrace,
    alt: 'Twilight outdoor dining terrace with slatted wooden pergola, glowing amber lanterns, and travertine tables surrounded by tropical foliage',
    bestTime: '16:30 – 22:00',
    seatingCapacity: '2 to 10 guests',
    atmosphere: 'Golden hour · Candlelit · Evening breeze',
  },
];

export interface MenuItem {
  id: string;
  name: string;
  category: MenuCategory;
  description: string;
  originNote: string;
  priceIdr: number;
  featured?: boolean;
  image: string;
  imageAlt: string;
}

export const MENU_CATEGORIES: MenuCategory[] = [
  'Signature Coffee',
  'Artisan Beverages',
  'Brunch & Breakfast',
  'Main Course',
  'Desserts',
];

export const MENU_ITEMS: MenuItem[] = [
  // Signature Coffee
  {
    id: 'pandan-espresso-tonic',
    name: 'Pandan & Blood Orange Espresso Tonic',
    category: 'Signature Coffee',
    description:
      'Double ristretto of washed Kintamani Arabica layered over botanical quinine tonic, house-pressed pandan essence, and dehydrated blood orange.',
    originNote: 'Kintamani Highland · Cold Botanical',
    priceIdr: 68000,
    featured: true,
    image: IMAGES.coffeeCraft,
    imageAlt: 'Iced pandan espresso tonic in fluted crystal glass alongside single-origin stoneware coffee cup on limestone table',
  },
  {
    id: 'noma-stone-flat-white',
    name: 'NŌMA Smoked Palm Flat White',
    category: 'Signature Coffee',
    description:
      'Velvety micro-foam steamed with Bali coconut blossom nectar and a bright honey-process Flores Bajawa espresso base.',
    originNote: 'Flores Bajawa · Oat or Jersey Milk',
    priceIdr: 62000,
    featured: true,
    image: IMAGES.coffeeCraft,
    imageAlt: 'Single-origin espresso served in matte speckled stoneware cup on travertine table',
  },
  {
    id: 'kintamani-v60',
    name: 'Single-Origin V60 Pour-Over',
    category: 'Signature Coffee',
    description:
      'Hand-poured seasonal micro-lot revealing jasmine aromatics, crisp green tangerine acidity, and a lingering cane-sugar finish.',
    originNote: 'Bali & Gayo Micro-Lot · Served Warm or Over Clear Ice',
    priceIdr: 72000,
    featured: true,
    image: IMAGES.coffeeCraft,
    imageAlt: 'Hand-poured filter coffee on a sunlit limestone garden table',
  },
  {
    id: 'cardamom-cold-brew',
    name: '18-Hour Black Cardamom Cold Brew',
    category: 'Signature Coffee',
    description:
      'Slow-steeped Java Preanger coffee infused gently with crushed green cardamom pods and served over hand-carved crystal ice.',
    originNote: 'West Java · Slow Steeped',
    priceIdr: 65000,
    image: IMAGES.coffeeCraft,
    imageAlt: 'Artisan cold brew coffee served with botanical garnish in natural garden light',
  },

  // Artisan Beverages
  {
    id: 'lemongrass-yuzu-spritz',
    name: 'Garden Lemongrass & Yuzu Spritz',
    category: 'Artisan Beverages',
    description:
      'Freshly bruised garden lemongrass steeped with cold-pressed Japanese yuzu, kaffir lime leaf oil, and fine sparkling mineral water.',
    originNote: 'Zero Proof · Harvested Daily',
    priceIdr: 64000,
    featured: true,
    image: IMAGES.coffeeCraft,
    imageAlt: 'Sparkling botanical yuzu and pandan glass on travertine stone table in dappled shade',
  },
  {
    id: 'ceremonial-uji-matcha',
    name: 'Ceremonial Uji Matcha & Coconut Cloud',
    category: 'Artisan Beverages',
    description:
      'First-harvest stone-milled Kyoto matcha hand-whisked to order over chilled young coconut water and delicate sea-salt cream.',
    originNote: 'Uji, Kyoto · Hand-Whisked',
    priceIdr: 76000,
    featured: true,
    image: IMAGES.coffeeCraft,
    imageAlt: 'Botanical ceremonial beverage plated with natural foliage accents on stone surface',
  },
  {
    id: 'rosella-hibiscus-infusion',
    name: 'Wild Rosella & Ginger Flower Tea',
    category: 'Artisan Beverages',
    description:
      'Ruby-hued botanical infusion of sun-dried Javanese rosella petals, torch ginger blossom, and wild forest honey.',
    originNote: 'Caffeine Free · Served Hot or Chilled',
    priceIdr: 58000,
    featured: true,
    image: IMAGES.coffeeCraft,
    imageAlt: 'Artisanal herbal botanical drink served in minimal glass and ceramic ware',
  },
  {
    id: 'tamarind-turmeric-elixir',
    name: 'Heirloom Tamarind & Golden Curcuma',
    category: 'Artisan Beverages',
    description:
      'A refined contemporary interpretation of Balinese jamu crafted with young turmeric root, aged tamarind, and cracked black pepper.',
    originNote: 'Cold-Pressed · Local Organic Farm',
    priceIdr: 60000,
    image: IMAGES.coffeeCraft,
    imageAlt: 'Fresh botanical elixir served outdoors amidst lush tropical greenery',
  },

  // Brunch & Breakfast
  {
    id: 'botanical-trout-tartine',
    name: 'Smoked Trout & Herb Ricotta Tartine',
    category: 'Brunch & Breakfast',
    description:
      'Naturally leavened country sourdough crowned with whipped garden-herb ricotta, house-smoked trout, soft-poached farm egg, blistered heirloom tomatoes, and edible blossoms.',
    originNote: 'House Sourdough · Bedugul Herbs',
    priceIdr: 138000,
    featured: true,
    image: IMAGES.brunchPlate,
    imageAlt: 'Artisan sourdough tartine with whipped herb ricotta, poached egg, smoked trout, heirloom tomatoes, and edible flowers on stoneware plate',
  },
  {
    id: 'charred-avocado-brioche',
    name: 'Charred Highland Avocado & Dukkah',
    category: 'Brunch & Breakfast',
    description:
      'Wood-grilled Bali butter avocado over toasted rosemary focaccia with roasted macadamia dukkah, pickled shallots, and lime-cured yolk.',
    originNote: 'Vegetarian · Cold-Pressed Olive Oil',
    priceIdr: 118000,
    featured: true,
    image: IMAGES.brunchPlate,
    imageAlt: 'Garden brunch plate served on handmade dark stoneware ceramic over weathered teak table',
  },
  {
    id: 'foraged-mushroom-omelette',
    name: 'Wild Mushroom & Kemangi Folded Eggs',
    category: 'Brunch & Breakfast',
    description:
      'Three organic free-range eggs softly folded with sautéed king oyster mushrooms, lemon basil, aged goat cheese, and grilled sourdough.',
    originNote: 'Free-Range Organic · Gluten-Free Option',
    priceIdr: 124000,
    featured: true,
    image: IMAGES.brunchPlate,
    imageAlt: 'Artisanal botanical breakfast served in warm morning light at NŌMA Garden',
  },
  {
    id: 'tropical-chia-bircher',
    name: 'Coconut Milk & Passionfruit Bircher',
    category: 'Brunch & Breakfast',
    description:
      'Overnight rolled oats steeped in fresh coconut milk with charred pineapple, mountain passionfruit, toasted cashews, and vanilla bean.',
    originNote: 'Plant-Based · Refined Sugar Free',
    priceIdr: 96000,
    image: IMAGES.brunchPlate,
    imageAlt: 'Seasonal botanical breakfast bowl served in ceramic stoneware outdoors',
  },

  // Main Course
  {
    id: 'wood-fired-barramundi',
    name: 'Wood-Fired Wild Barramundi & Kemangi Oil',
    category: 'Main Course',
    description:
      'Line-caught Indonesian barramundi roasted crisp-skinned over coffee-wood embers, served with charred baby fennel, heirloom tomato broth, and fragrant basil oil.',
    originNote: 'Sustainable Catch · Coffee-Wood Hearth',
    priceIdr: 195000,
    featured: true,
    image: IMAGES.brunchPlate,
    imageAlt: 'Botanical fine dining dish plated with micro-herbs and roasted heirloom tomatoes on dark ceramic',
  },
  {
    id: 'herb-crusted-duck-confit',
    name: 'Lemongrass & Tamarind Duck Confit',
    category: 'Main Course',
    description:
      'Slow-braised organic duck leg glazed in tamarind reduction, accompanied by smoked cassava purée, sautéed fern tips, and pickled torch ginger.',
    originNote: 'Slow Braised 12 Hours · Ubud Terroir',
    priceIdr: 215000,
    featured: true,
    image: IMAGES.brunchPlate,
    imageAlt: 'Contemporary Indonesian-inspired culinary dish plated on artisanal matte ceramic',
  },
  {
    id: 'charred-cauliflower-veloute',
    name: 'Roasted Heirloom Cauliflower & Black Garlic',
    category: 'Main Course',
    description:
      'Whole-roasted Bedugul cauliflower steak brushed with fermented black garlic miso, nestled over cashew-tahini cream and crispy curry leaves.',
    originNote: 'Plant-Based · Fermented In-House',
    priceIdr: 148000,
    featured: true,
    image: IMAGES.brunchPlate,
    imageAlt: 'Seasonal botanical vegetable main course with delicate herbs and natural plating',
  },
  {
    id: 'hand-cut-prawn-tagliolini',
    name: 'Hand-Cut Tagliolini & Wild Jimbaran Prawn',
    category: 'Main Course',
    description:
      'Fresh artisanal egg pasta tossed with grilled sea prawns, confit cherry tomatoes, calamansi zest, and toasted pangrattato.',
    originNote: 'Fresh Pasta · Coastal Harvest',
    priceIdr: 185000,
    image: IMAGES.brunchPlate,
    imageAlt: 'Handmade artisanal dish served on natural teak table in sunlit outdoor dining pavilion',
  },

  // Desserts
  {
    id: 'pandan-burnt-cheesecake',
    name: 'Smoked Pandan Basque Cheesecake',
    category: 'Desserts',
    description:
      'Caramelized crust with a molten pandan-infused center, finished with coconut palm caramel and flaky Bali sea salt.',
    originNote: 'Baked Fresh Each Morning',
    priceIdr: 84000,
    featured: true,
    image: IMAGES.coffeeCraft,
    imageAlt: 'Artisanal dessert pairing served on limestone surface with dappled tropical shadows',
  },
  {
    id: 'single-origin-cacao-tart',
    name: '70% Bali Single-Origin Cacao Tart',
    category: 'Desserts',
    description:
      'Dark Jembrana chocolate ganache in a buckwheat cacao shell, paired with espresso-roasted hazelnut praline and crème fraîche.',
    originNote: 'Jembrana Estate Cacao · Nut-Forward',
    priceIdr: 92000,
    featured: true,
    image: IMAGES.coffeeCraft,
    imageAlt: 'Minimalist stoneware dining presentation at NŌMA Garden',
  },
  {
    id: 'roasted-fig-pavlova',
    name: 'Kaffir Lime Pavlova & Tropical Fruit',
    category: 'Desserts',
    description:
      'Crisp slow-baked meringue filled with kaffir lime chantilly, macerated mango, dragonfruit pearls, and garden mint blossoms.',
    originNote: 'Gluten Free · Seasonal Harvest',
    priceIdr: 86000,
    featured: true,
    image: IMAGES.brunchPlate,
    imageAlt: 'Delicate botanical plating accented with edible tropical flowers and herbs',
  },
];

export interface AtmosphereMoment {
  id: 'morning' | 'afternoon' | 'twilight';
  label: string;
  timeRange: string;
  title: string;
  description: string;
  sensoryNote: string;
  image: string;
  imageAlt: string;
}

export const ATMOSPHERE_MOMENTS: AtmosphereMoment[] = [
  {
    id: 'morning',
    label: 'Morning Dew',
    timeRange: '07:30 – 11:30',
    title: 'Sunlight filtering through mature canopy.',
    description:
      'Early light glides across cool volcanic stone as single-origin pour-overs bloom and the scent of warm sourdough drifts between frangipani trees.',
    sensoryNote: 'Kintamani pour-overs · Crisp morning air · Soft birdsong',
    image: IMAGES.heroGarden,
    imageAlt: 'Morning sunlight filtering through tropical trees onto wooden tables at NŌMA Garden',
  },
  {
    id: 'afternoon',
    label: 'Canopy Shade',
    timeRange: '12:00 – 16:30',
    title: 'Unhurried stillness in the sheltered courtyard.',
    description:
      'As the tropical sun peaks, our limewash walls and dense botanical layers create a naturally cooled microclimate built for long lunches and quiet conversation.',
    sensoryNote: 'Botanical spritzes · Still reflection pond · Dappled stone shadows',
    image: IMAGES.hiddenCorner,
    imageAlt: 'Shaded tropical garden nook with woven rattan chairs beside a reflection pond',
  },
  {
    id: 'twilight',
    label: 'Amber Dusk',
    timeRange: '17:00 – 22:00',
    title: 'Warm lanterns awakening beneath the pergola.',
    description:
      'Golden hour melts into evening as recessed timber lighting and glass candle lanterns glow gently across travertine tables and rustling foliage.',
    sensoryNote: 'Wood-fired dining · Lantern light · Night-blooming jasmine',
    image: IMAGES.sunsetTerrace,
    imageAlt: 'Evening twilight atmosphere under slatted teak pergola illuminated by amber lanterns',
  },
];

export interface GalleryItem {
  id: string;
  title: string;
  category: Exclude<GalleryCategory, 'All'>;
  caption: string;
  detail: string;
  image: string;
  alt: string;
  gridClass: string;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'pavilion-light',
    title: 'The Teak Pavilion at Morning',
    category: 'Architecture',
    caption: 'Board-formed concrete meets hand-joined reclaimed teak along the main garden walk.',
    detail: 'Open Garden · 08:40 WITA',
    image: IMAGES.heroGarden,
    alt: 'Open-air contemporary timber pavilion with dining tables beside dense monstera and volcanic stone walkway',
    gridClass: 'md:col-span-7 md:row-span-2 aspect-[16/11] md:aspect-auto md:h-full',
  },
  {
    id: 'courtyard-arch',
    title: 'Limewash Courtyard Threshold',
    category: 'Architecture',
    caption: 'Stepping stones weave through wild moss toward our hand-troweled limewash arch.',
    detail: 'South Courtyard · 14:15 WITA',
    image: IMAGES.philosophyArch,
    alt: 'Limewash concrete archway surrounded by hanging tropical ferns and stepping stones',
    gridClass: 'md:col-span-5 md:row-span-2 aspect-[3/4] md:aspect-auto md:h-full',
  },
  {
    id: 'coffee-ritual',
    title: 'Botanical Extraction Ritual',
    category: 'Culinary',
    caption: 'Pandan espresso tonic and single-origin stoneware cups resting in palm-filtered light.',
    detail: 'Coffee Bar · Kintamani Single-Origin',
    image: IMAGES.coffeeCraft,
    alt: 'Pandan espresso tonic and ceramic coffee cup on honed limestone table',
    gridClass: 'md:col-span-5 aspect-[4/3]',
  },
  {
    id: 'pond-sanctuary',
    title: 'Reflection Pond Sanctuary',
    category: 'Garden',
    caption: 'Carved river stone and woven rattan nestled quietly beside elephant ear foliage.',
    detail: 'Hidden Corner · Afternoon Shade',
    image: IMAGES.hiddenCorner,
    alt: 'Secluded outdoor seating corner beside tropical reflection pond and lush bamboo',
    gridClass: 'md:col-span-7 aspect-[4/3] md:aspect-[16/10]',
  },
  {
    id: 'twilight-pergola',
    title: 'Golden Hour on the Terrace',
    category: 'Garden',
    caption: 'Warm amber lanterns cast calm reflections across travertine tables as evening arrives.',
    detail: 'Sunset Terrace · 18:10 WITA',
    image: IMAGES.sunsetTerrace,
    alt: 'Golden hour outdoor terrace under slatted wooden pergola with warm lanterns',
    gridClass: 'md:col-span-7 aspect-[16/10]',
  },
  {
    id: 'sourdough-tartine',
    title: 'Garden Harvest Tartine',
    category: 'Culinary',
    caption: 'Naturally leavened sourdough layered with whipped herb ricotta, smoked trout, and edible blossoms.',
    detail: 'Morning Kitchen · Seasonal Menu',
    image: IMAGES.brunchPlate,
    alt: 'Botanical brunch sourdough tartine plated on charcoal ceramic stoneware',
    gridClass: 'md:col-span-5 aspect-[4/3]',
  },
];

export const LOCATION_INFO = {
  brandFull: 'NŌMA Garden',
  addressLine1: 'Jl. Raya Sanggingan No. 88',
  addressLine2: 'Ubud, Gianyar, Bali 80571, Indonesia',
  hoursDaily: 'Monday – Sunday, 07:30 – 22:00 WITA',
  lastOrder: 'Last kitchen order at 21:15',
  phoneDisplay: '+62 361 908 4218',
  whatsappNumber: '6281139804218',
  email: 'reservations@nomagarden.id',
  instagramHandle: '@nomagarden.ubud',
  coordinates: '8°30′04″S 115°15′11″E',
  mapsUrl: 'https://maps.google.com/?q=Jalan+Raya+Sanggingan+Ubud+Bali',
};

export function formatIdr(amount: number): string {
  return `Rp ${amount.toLocaleString('id-ID')}`;
}
