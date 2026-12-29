export const CAFE_INFO = {
  name: 'Harusaki Coffee',
  tagline: 'Small-Batch Coffee & Artisan Patisserie',
  category: 'Cafe & Restaurant',
  phoneDisplay: '+91 99651 59651',
  phoneHref: 'tel:+919965159651',
  whatsappHref: 'https://wa.me/919965159651',
  addressLine1: '1393/1, Avinashi Rd, 1st Floor (above Dominos)',
  addressLine2: 'Peelamedu, Coimbatore, Tamil Nadu 641004, India',
  fullAddress:
    '1393/1, Avinashi Rd, above Dominos, Peelamedu, Coimbatore, Tamil Nadu 641004, India',
  hours: 'Daily · 11:00 AM – 10:30 PM',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Secret+Confections+1393%2F1+Avinashi+Rd+Peelamedu+Coimbatore+641004',
} as const;

export const ASSETS = {
  cremaTexture: '/src/assets/images/coffee_espresso_crema_texture_1798532065106.jpg',
  latteArtPour: '/src/assets/images/reel_latte_art_pour_1798532064197.jpg',
  espressoExtraction: '/src/assets/images/reel_espresso_extraction_1798532066575.jpg',
  belgianWaffle: '/src/assets/images/reel_belgian_waffle_1798532066407.jpg',
  nutellaBrownie: '/src/assets/images/reel_nutella_brownie_1798532065617.jpg',
  coldBrewIce: '/src/assets/images/reel_cold_brew_ice_1798532067236.jpg',
} as const;

export interface RibbonCardItem {
  id: string;
  title: string;
  subtitle: string;
  category: 'Coffee & Espresso' | 'Waffles' | 'Brownies & Cakes' | 'Textures';
  price: number;
  image: string;
  objectPosition: string;
  imageScale?: number;
  roastOrBake: string;
  textureNote: string;
  tastingNotes: string;
  pairing: string;
}

export const RIBBON_CARDS: RibbonCardItem[] = [
  {
    id: 'rosetta-latte',
    title: 'Velvet Oat Rosetta',
    subtitle: 'Double espresso & silky micro-foam',
    category: 'Coffee & Espresso',
    price: 195,
    image: ASSETS.latteArtPour,
    objectPosition: '50% 62%',
    roastOrBake: 'Medium-Dark House Roast',
    textureNote: 'Glossy 62°C micro-foam with fine crema lacing across the rim.',
    tastingNotes: 'Toasted almond, caramelised brown sugar, rounded cacao finish.',
    pairing: 'Pair with a warm Belgian Hazelnut Waffle.',
  },
  {
    id: 'tiger-espresso',
    title: 'Single-Origin Pull',
    subtitle: 'Syrupy bottomless extraction',
    category: 'Coffee & Espresso',
    price: 145,
    image: ASSETS.espressoExtraction,
    objectPosition: '50% 50%',
    roastOrBake: '9-Bar Precision Extraction · 28s',
    textureNote: 'Dense tiger-striped crema with a heavy, velvety body.',
    tastingNotes: 'Dark bittersweet cocoa, roasted hazelnut, crisp dried fig.',
    pairing: 'Pair with a molten Nutella Fudge Brownie.',
  },
  {
    id: 'belgian-waffle',
    title: 'Espresso Ganache Waffle',
    subtitle: 'Crisp pocketed batter & mascarpone',
    category: 'Waffles',
    price: 265,
    image: ASSETS.belgianWaffle,
    objectPosition: '50% 58%',
    roastOrBake: 'Baked Fresh to Order · 190°C',
    textureNote: 'Caramelised crisp exterior giving way to a tender honeycomb center.',
    tastingNotes: 'Warm dark chocolate espresso drizzle, toasted hazelnuts, vanilla cream.',
    pairing: 'Pair with our Marbled Cold Brew.',
  },
  {
    id: 'nutella-brownie',
    title: 'Molten Nutella Brownie',
    subtitle: 'Crackled crust & Dutch cocoa dust',
    category: 'Brownies & Cakes',
    price: 185,
    image: ASSETS.nutellaBrownie,
    objectPosition: '50% 48%',
    roastOrBake: 'Small-Batch Hearth Bake',
    textureNote: 'Paper-thin flaky crust over dense, satin-fudgy hazelnut chocolate.',
    tastingNotes: 'Roasted Piedmont-style hazelnut, espresso salt flake, dark cacao.',
    pairing: 'Pair with a Single-Origin Espresso Pull.',
  },
  {
    id: 'crema-swirl-macro',
    title: 'Artisan Crema Study',
    subtitle: 'Real micro-bubble espresso surface',
    category: 'Textures',
    price: 165,
    image: ASSETS.cremaTexture,
    objectPosition: '36% 45%',
    imageScale: 1.08,
    roastOrBake: 'Roasted Coffee Palette · #3C2214',
    textureNote: 'Natural CO2 micro-foam suspending aromatic coffee oils in amber swirls.',
    tastingNotes: 'Defines our exact branding tone — warm roasted mocha to deep espresso.',
    pairing: 'Featured across every hot cup poured at Harusaki Coffee.',
  },
  {
    id: 'marbled-cold-brew',
    title: 'Marbled Iced Cold Brew',
    subtitle: '18-hour steep with chilled milk ribbons',
    category: 'Coffee & Espresso',
    price: 215,
    image: ASSETS.coldBrewIce,
    objectPosition: '50% 52%',
    roastOrBake: '18-Hour Slow Immersion',
    textureNote: 'Silky marbled milk swirl cascading over crystal-clear artisan ice.',
    tastingNotes: 'Sweet dark chocolate, toasted pecan, remarkably smooth low-acid finish.',
    pairing: 'Pair with a Smoked Paneer Sandwich or Waffle.',
  },
  {
    id: 'house-roast-crema',
    title: 'French Roast Velvet',
    subtitle: 'Deep chocolate & amber oil sheen',
    category: 'Textures',
    price: 175,
    image: ASSETS.cremaTexture,
    objectPosition: '76% 62%',
    imageScale: 1.18,
    roastOrBake: 'Dark Roast Tone · #24130B',
    textureNote: 'Satin tiger-striping rich with natural lipid sheen and hazelnut foam.',
    tastingNotes: 'Bittersweet nibs, smoky caramel, lingering warm spice.',
    pairing: 'Ask our baristas for an extra ristretto shot on top.',
  },
  {
    id: 'mocha-latte-detail',
    title: 'Barista Pour Reserve',
    subtitle: 'Hand-poured latte in stoneware',
    category: 'Coffee & Espresso',
    price: 210,
    image: ASSETS.latteArtPour,
    objectPosition: '49% 76%',
    imageScale: 1.24,
    roastOrBake: 'Double Ristretto Base',
    textureNote: 'Tight velvety micro-foam poured freehand into speckled ceramic.',
    tastingNotes: 'Honeycomb sweetness balanced by roasted coffee intensity.',
    pairing: 'Pair with a slice of Signature Fudge Cake.',
  },
];

export interface CoffeeSwatch {
  name: string;
  hex: string;
  role: string;
  note: string;
  darkText: boolean;
}

export const COFFEE_SWATCHES: CoffeeSwatch[] = [
  {
    name: 'French Roast',
    hex: '#24130B',
    role: 'Primary Ink & Deep Contrast',
    note: 'Darkest oil-kissed espresso bean shadow.',
    darkText: false,
  },
  {
    name: 'Espresso Bean',
    hex: '#3C2214',
    role: 'Core Brand Accent & CTAs',
    note: 'Exact roasted coffee bean tone anchoring identity.',
    darkText: false,
  },
  {
    name: 'Roasted Mocha',
    hex: '#6F4E37',
    role: 'Classic Coffee Mid-Tone',
    note: 'Warm brewed coffee shade for metadata & dividers.',
    darkText: false,
  },
  {
    name: 'Caramel Crema',
    hex: '#9C6239',
    role: 'Warm Highlight & Hover State',
    note: 'Golden amber edge inside freshly pulled crema.',
    darkText: false,
  },
  {
    name: 'Hazelnut Foam',
    hex: '#C8A882',
    role: 'Hairlines & Tactile Trim',
    note: 'Soft marbled foam across steamed espresso.',
    darkText: true,
  },
  {
    name: 'Steamed Oat',
    hex: '#F6EFE5',
    role: 'Primary Parchment Canvas',
    note: 'Warm unbleached cafe parchment & oat milk base.',
    darkText: true,
  },
];

export type MenuCategory =
  | 'All'
  | 'Coffee & Espresso'
  | 'Waffles'
  | 'Brownies & Cakes'
  | 'Savories';

export interface MenuItem {
  id: string;
  name: string;
  category: Exclude<MenuCategory, 'All'>;
  price: number;
  note: string;
  signature?: boolean;
}

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'm1',
    name: 'Double Espresso Pull',
    category: 'Coffee & Espresso',
    price: 145,
    note: 'Rich tiger-striped extraction from our medium-dark house blend.',
    signature: true,
  },
  {
    id: 'm2',
    name: 'Velvet Oat Latte',
    category: 'Coffee & Espresso',
    price: 195,
    note: 'Hand-poured rosetta micro-foam over double espresso.',
    signature: true,
  },
  {
    id: 'm3',
    name: 'Marbled Cold Brew',
    category: 'Coffee & Espresso',
    price: 215,
    note: '18-hour slow-steeped brew finished with swirling chilled milk.',
    signature: true,
  },
  {
    id: 'm4',
    name: 'Hazelnut Mocha',
    category: 'Coffee & Espresso',
    price: 225,
    note: 'Dark cacao ganache melted into double espresso and steamed milk.',
  },
  {
    id: 'm5',
    name: 'Classic Cappuccino',
    category: 'Coffee & Espresso',
    price: 175,
    note: 'Equal thirds espresso, textured milk, and airy crema cap.',
  },
  {
    id: 'm6',
    name: 'Espresso Ganache Belgian Waffle',
    category: 'Waffles',
    price: 265,
    note: 'Warm dark chocolate espresso drizzle, toasted hazelnuts & mascarpone.',
    signature: true,
  },
  {
    id: 'm7',
    name: 'Triple Chocolate Waffle',
    category: 'Waffles',
    price: 255,
    note: 'Dark, milk & white couverture ribbons over crisp golden pockets.',
  },
  {
    id: 'm8',
    name: 'Classic Honey Butter Waffle',
    category: 'Waffles',
    price: 210,
    note: 'Whipped cultured butter, forest honey & a pinch of cinnamon.',
  },
  {
    id: 'm9',
    name: 'Molten Nutella Brownie',
    category: 'Brownies & Cakes',
    price: 185,
    note: 'Warm fudgy brownie with crackled crust & hazelnut chocolate center.',
    signature: true,
  },
  {
    id: 'm10',
    name: 'Brownie Espresso Affogato',
    category: 'Brownies & Cakes',
    price: 245,
    note: 'Warm brownie base, vanilla bean scoop & a hot espresso shot poured table-side.',
  },
  {
    id: 'm11',
    name: 'Dark Chocolate Truffle Slice',
    category: 'Brownies & Cakes',
    price: 195,
    note: 'Layered Dutch-process sponge finished with glossy satin ganache.',
  },
  {
    id: 'm12',
    name: 'Tandoori Paneer Burger',
    category: 'Savories',
    price: 220,
    note: 'Char-grilled spiced paneer, house mint aioli & toasted brioche bun.',
  },
  {
    id: 'm13',
    name: 'Crispy Chicken Burger',
    category: 'Savories',
    price: 240,
    note: 'Golden spiced fillet, crisp slaw & smoked pepper mayo.',
  },
  {
    id: 'm14',
    name: 'Steamed Herb Momos (6 pcs)',
    category: 'Savories',
    price: 165,
    note: 'Served hot with roasted red chilli sesame dip.',
  },
];
