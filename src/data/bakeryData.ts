export type PageId =
  | 'home'
  | 'about'
  | 'menu'
  | 'gallery'
  | 'custom-orders'
  | 'contact';

export type MenuCategory =
  | 'Cakes & Cheesecakes'
  | 'Croissants & Pastries'
  | 'Cookies & Brownies'
  | 'Breads'
  | 'Coffee & Beverages'
  | 'Sandwiches & Savoury Snacks';

export interface MenuItem {
  id: string;
  name: string;
  category: MenuCategory;
  description: string;
  priceInr: number;
  image: string;
  note?: string;
  isBestseller?: boolean;
}

export interface GalleryItem {
  id: string;
  title: string;
  category:
    | 'Freshly Baked Cakes'
    | 'Croissants & Pastries'
    | 'Cookies & Brownies'
    | 'Coffee & Beverages'
    | 'Bakery Interiors'
    | 'Behind-the-Scenes';
  image: string;
  caption: string;
  aspect?: 'wide' | 'square' | 'tall';
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  quote: string;
  orderedItem: string;
}

export const BRAND_INFO = {
  name: 'The Whisk Room',
  subtitle: 'Bakery • Café',
  tagline: 'Baked with love, served with joy ♡',
  addressLine1: '14 Chapel Road, Ranwar Village',
  addressLine2: 'Bandra West, Mumbai, Maharashtra 400050',
  phoneDisplay: '+91 22 2640 8192',
  phoneHref: 'tel:+912226408192',
  whatsappNumber: '919820418192',
  whatsappDisplay: '+91 98204 18192',
  email: 'hello@thewhiskroom.in',
  instagramHandle: '@thewhiskroom.cafe',
  instagramUrl: 'https://instagram.com/thewhiskroom.cafe',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Chapel+Road+Bandra+West+Mumbai+400050',
  hours: [
    { days: 'Tuesday – Friday', time: '8:00 AM – 9:30 PM' },
    { days: 'Saturday – Sunday', time: '7:30 AM – 10:30 PM' },
    { days: 'Monday', time: 'Closed for Starter & Dough Prep' },
  ],
};

export const IMAGES = {
  heroCafe: '/src/assets/images/hero_whisk_room_cafe_1796787046945.jpg',
  artisanBaking: '/src/assets/images/about_artisan_baking_1796787047832.jpg',
  sourdoughBreads: '/src/assets/images/menu_sourdough_breads_1796787047079.jpg',
  savorySandwiches: '/src/assets/images/menu_savory_sandwiches_1796787047862.jpg',
  customTierCake: '/src/assets/images/custom_tier_cake_1796787047845.jpg',
  bakeryInterior: '/src/assets/images/gallery_bakery_interior_1796787049324.jpg',
  croissantsTray: '/assets/aistudio/image_13eeed54.png',
  chocolateDripCake: '/assets/aistudio/image_afc14b84.png',
  cookiesBrownies: '/assets/aistudio/image_e20d34bd.png',
  cafeLattes: '/assets/aistudio/image_9215f937.png',
};

export const MENU_CATEGORIES: MenuCategory[] = [
  'Cakes & Cheesecakes',
  'Croissants & Pastries',
  'Cookies & Brownies',
  'Breads',
  'Coffee & Beverages',
  'Sandwiches & Savoury Snacks',
];

export const MENU_ITEMS: MenuItem[] = [
  // 1. Cakes & Cheesecakes
  {
    id: 'cake-belgian-truffle',
    name: 'Belgian Dark Truffle Cake',
    category: 'Cakes & Cheesecakes',
    description:
      'Three layers of moist cocoa sponge enveloped in 54% Belgian chocolate ganache and toasted hazelnut praline crunch.',
    priceInr: 420,
    image: IMAGES.chocolateDripCake,
    note: 'House Bestseller',
    isBestseller: true,
  },
  {
    id: 'cake-berry-chantilly',
    name: 'Madagascar Vanilla & Berry Slice',
    category: 'Cakes & Cheesecakes',
    description:
      'Light sponge layered with whipped mascarpone chantilly cream, wild strawberry compote, and fresh blueberries.',
    priceInr: 390,
    image: IMAGES.heroCafe,
    note: 'Eggless Available',
  },
  {
    id: 'cake-san-sebastian',
    name: 'Burnt Basque Cheesecake',
    category: 'Cakes & Cheesecakes',
    description:
      'Caramelised crust with a velvety, custard-soft cream cheese centre baked fresh every morning.',
    priceInr: 410,
    image: IMAGES.customTierCake,
    note: 'Baked Daily',
  },
  {
    id: 'cake-blueberry-cupcakes',
    name: 'Cocoa Cloud Cupcakes (Box of 2)',
    category: 'Cakes & Cheesecakes',
    description:
      'Rich single-origin chocolate cupcakes crowned with whipped chocolate Swiss meringue and fresh berries.',
    priceInr: 320,
    image: IMAGES.chocolateDripCake,
    note: 'Eggless Available',
  },

  // 2. Croissants & Pastries
  {
    id: 'pastry-butter-croissant',
    name: 'Classic French Butter Croissant',
    category: 'Croissants & Pastries',
    description:
      '72-hour cold-fermented dough laminated with cultured French butter for crisp honeycomb layers.',
    priceInr: 220,
    image: IMAGES.croissantsTray,
    note: 'Baked at 8 AM & 2 PM',
    isBestseller: true,
  },
  {
    id: 'pastry-pain-au-chocolat',
    name: 'Pain au Chocolat',
    category: 'Croissants & Pastries',
    description:
      'Flaky golden pastry folded around two batons of rich 70% dark couverture chocolate.',
    priceInr: 260,
    image: IMAGES.croissantsTray,
    note: 'Warm from Oven',
  },
  {
    id: 'pastry-almond-croissant',
    name: 'Twice-Baked Almond Bostock Croissant',
    category: 'Croissants & Pastries',
    description:
      'Soaked in orange-blossom syrup, filled with roasted almond frangipane, and finished with toasted flakes.',
    priceInr: 295,
    image: IMAGES.heroCafe,
    note: 'Signature Viennoiserie',
  },
  {
    id: 'pastry-cinnamon-morning-bun',
    name: 'Cardamom & Brown Sugar Morning Bun',
    category: 'Croissants & Pastries',
    description:
      'Crisp laminated pastry swirled with Ceylon cinnamon, freshly crushed green cardamom, and citrus zest.',
    priceInr: 245,
    image: IMAGES.artisanBaking,
    note: 'Weekend Favourite',
  },

  // 3. Cookies & Brownies
  {
    id: 'cookie-sea-salt-choc-chip',
    name: 'Brown Butter & Sea Salt Cookie',
    category: 'Cookies & Brownies',
    description:
      'Chewy centre, crisp golden edges, loaded with hand-chopped dark chocolate chunks and Maldon sea salt.',
    priceInr: 175,
    image: IMAGES.cookiesBrownies,
    note: 'Eggless Available',
    isBestseller: true,
  },
  {
    id: 'cookie-double-fudge-brownie',
    name: 'Crackly-Top Espresso Fudge Brownie',
    category: 'Cookies & Brownies',
    description:
      'Dense, fudgy dark chocolate brownie infused with a shot of our house espresso roast.',
    priceInr: 210,
    image: IMAGES.cookiesBrownies,
    note: 'Rich Cocoa',
  },
  {
    id: 'cookie-double-chocolate',
    name: 'Double Cocoa Chunk Cookie',
    category: 'Cookies & Brownies',
    description:
      'Dutch-process cocoa dough studded with bittersweet and milk chocolate wafers.',
    priceInr: 185,
    image: IMAGES.cookiesBrownies,
    note: 'Eggless Available',
  },
  {
    id: 'cookie-almond-biscotti',
    name: 'Roasted Almond & Cranberry Biscotti (3 pcs)',
    category: 'Cookies & Brownies',
    description:
      'Twice-baked crisp Italian biscuits with whole almonds and a subtle white chocolate drizzle, made for dipping.',
    priceInr: 230,
    image: IMAGES.cookiesBrownies,
    note: 'Tea & Coffee Pairing',
  },

  // 4. Breads
  {
    id: 'bread-country-sourdough',
    name: 'Country Levain Sourdough Loaf',
    category: 'Breads',
    description:
      'Naturally leavened 36-hour sourdough with a blistered, caramelised crust and open, tender crumb.',
    priceInr: 340,
    image: IMAGES.sourdoughBreads,
    note: '100% Wild Yeast',
    isBestseller: true,
  },
  {
    id: 'bread-rosemary-focaccia',
    name: 'Rosemary & Sea Salt Olive Oil Focaccia',
    category: 'Breads',
    description:
      'Pillowy, extra-virgin olive oil slab bread dimpled with fresh garden rosemary and flaky sea salt.',
    priceInr: 290,
    image: IMAGES.sourdoughBreads,
    note: 'Vegan',
  },
  {
    id: 'bread-seeded-baguette',
    name: 'Toasted Five-Seed Demi Baguette',
    category: 'Breads',
    description:
      'Crusty French-style baguette rolled in sesame, flax, sunflower, pumpkin seeds, and rolled oats.',
    priceInr: 220,
    image: IMAGES.sourdoughBreads,
    note: 'Baked Fresh',
  },
  {
    id: 'bread-french-brioche',
    name: 'Artisan Butter Brioche Loaf',
    category: 'Breads',
    description:
      'Feather-soft, golden enriched loaf ideal for Sunday morning French toast or teatime.',
    priceInr: 360,
    image: IMAGES.artisanBaking,
    note: 'Pre-order Recommended',
  },

  // 5. Coffee & Beverages
  {
    id: 'coffee-house-flat-white',
    name: 'The Whisk Room Flat White',
    category: 'Coffee & Beverages',
    description:
      'Double ristretto of Chikmagalur single-estate Arabica with velvety micro-foamed milk.',
    priceInr: 230,
    image: IMAGES.cafeLattes,
    note: 'Oat Milk +₹50',
    isBestseller: true,
  },
  {
    id: 'coffee-iced-jaggery-latte',
    name: 'Iced Salted Caramel & Espresso Latte',
    category: 'Coffee & Beverages',
    description:
      'Chilled espresso poured over cold milk, house-made burnt caramel, and a delicate salted rim.',
    priceInr: 270,
    image: IMAGES.cafeLattes,
    note: 'Café Favourite',
  },
  {
    id: 'coffee-belgian-hot-chocolate',
    name: 'Spiced Belgian Hot Chocolate',
    category: 'Coffee & Beverages',
    description:
      'Melted 64% dark chocolate whisked into steamed milk with a hint of Madagascar vanilla and cinnamon.',
    priceInr: 280,
    image: IMAGES.heroCafe,
    note: 'House Whisked',
  },
  {
    id: 'coffee-rose-pistachio-cortado',
    name: 'Cardamom Honey Cortado',
    category: 'Coffee & Beverages',
    description:
      'Equal parts bold espresso and textured warm milk sweetened lightly with wildflower honey and cardamom.',
    priceInr: 240,
    image: IMAGES.cafeLattes,
    note: 'Seasonal Special',
  },

  // 6. Sandwiches & Savoury Snacks
  {
    id: 'savory-avocado-tartine',
    name: 'Heirloom Tomato & Avocado Tartine',
    category: 'Sandwiches & Savoury Snacks',
    description:
      'Thick-cut toasted sourdough layered with crushed avocado, vine-ripened tomatoes, basil pesto, and sea salt.',
    priceInr: 440,
    image: IMAGES.savorySandwiches,
    note: 'All-Day Brunch',
    isBestseller: true,
  },
  {
    id: 'savory-pesto-gruyere-panini',
    name: 'Grilled Focaccia Pesto & Gruyère Panini',
    category: 'Sandwiches & Savoury Snacks',
    description:
      'Warm rosemary focaccia pressed with aged Gruyère, roasted peppers, wild rocket, and house walnut pesto.',
    priceInr: 460,
    image: IMAGES.savorySandwiches,
    note: 'Served Warm',
  },
  {
    id: 'savory-truffle-mushroom-croissant',
    name: 'Truffle Mushroom & Brie Croissant',
    category: 'Sandwiches & Savoury Snacks',
    description:
      'Savoury butter croissant filled with thyme-roasted cremini mushrooms, melted Brie, and caramelised onions.',
    priceInr: 430,
    image: IMAGES.croissantsTray,
    note: 'Chef Special',
  },
  {
    id: 'savory-herb-cheese-quiche',
    name: 'Caramelised Onion & Cheddar Quiche',
    category: 'Sandwiches & Savoury Snacks',
    description:
      'Shortcrust butter pastry filled with slow-cooked sweet onions, aged sharp cheddar, and fresh chives.',
    priceInr: 360,
    image: IMAGES.bakeryInterior,
    note: 'Served with Greens',
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Two-Tier Fig & Rose Celebration Cake',
    category: 'Freshly Baked Cakes',
    image: IMAGES.customTierCake,
    caption: 'Textured ivory Swiss meringue buttercream finished with fresh figs and gold leaf.',
    aspect: 'square',
  },
  {
    id: 'gal-2',
    title: 'Morning Croissant Pull',
    category: 'Croissants & Pastries',
    image: IMAGES.croissantsTray,
    caption: 'First tray of 72-hour laminated butter croissants fresh out of the deck oven.',
    aspect: 'square',
  },
  {
    id: 'gal-3',
    title: 'Sunlit Bandra Café Corner',
    category: 'Bakery Interiors',
    image: IMAGES.bakeryInterior,
    caption: 'Warm plaster walls, walnut pastry counter, and morning light across our oak tables.',
    aspect: 'wide',
  },
  {
    id: 'gal-4',
    title: 'Belgian Drip Cake & Cocoa Cupcakes',
    category: 'Freshly Baked Cakes',
    image: IMAGES.chocolateDripCake,
    caption: 'Hand-piped chocolate ganache swirls for weekend celebrations.',
    aspect: 'square',
  },
  {
    id: 'gal-5',
    title: 'Cookies, Fudge Brownies & Biscotti',
    category: 'Cookies & Brownies',
    image: IMAGES.cookiesBrownies,
    caption: 'Afternoon bake spread of brown-butter chunk cookies and espresso brownies.',
    aspect: 'square',
  },
  {
    id: 'gal-6',
    title: 'Dusting the Laminating Bench',
    category: 'Behind-the-Scenes',
    image: IMAGES.artisanBaking,
    caption: 'Head baker prepping pastry layers and hand-scoring sourdough boules at dawn.',
    aspect: 'square',
  },
  {
    id: 'gal-7',
    title: 'Iced Caramel Lattes & Flat Whites',
    category: 'Coffee & Beverages',
    image: IMAGES.cafeLattes,
    caption: 'Chikmagalur single-estate espresso poured hot and over ice.',
    aspect: 'square',
  },
  {
    id: 'gal-8',
    title: 'Slow-Fermented Country Loaves',
    category: 'Croissants & Pastries',
    image: IMAGES.sourdoughBreads,
    caption: 'Country sourdough, rosemary focaccia, and seeded baguettes on the cooling rack.',
    aspect: 'square',
  },
  {
    id: 'gal-9',
    title: 'Savoury Brunch Tartines',
    category: 'Coffee & Beverages',
    image: IMAGES.savorySandwiches,
    caption: 'Heirloom tomato tartine and pressed focaccia panini served until 6 PM.',
    aspect: 'wide',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    name: 'Ananya Deshmukh',
    role: 'Architect, Bandra West',
    quote:
      'We switched our studio client meetings to The Whisk Room last spring. Their butter croissants shatter cleanly on the first bite, and the flat white is the most consistent cup on Chapel Road.',
    orderedItem: 'French Butter Croissant & Flat White',
  },
  {
    id: 't2',
    name: 'Rohan & Meera Kapoor',
    role: 'Wedding Custom Cake Clients',
    quote:
      'They designed a two-tier vanilla bean and roasted hazelnut cake for our engagement dinner. Every guest asked who baked it—never overly sweet, just pure buttercream and real berries.',
    orderedItem: 'Two-Tier Custom Celebration Cake',
  },
  {
    id: 't3',
    name: 'Devika Nair',
    role: 'Food Stylist, Pali Hill',
    quote:
      'Their country sourdough and rosemary focaccia have become a Sunday ritual in our home. You can taste the patience of slow fermentation in every warm slice.',
    orderedItem: 'Country Levain Sourdough Loaf',
  },
];

export const CUSTOM_CAKE_OPTIONS = {
  cakeTypes: [
    {
      title: 'Signature Celebration Cakes',
      description: 'Single or double-tier sponge cakes tailored for birthdays, milestones, and intimate dinners.',
      serves: 'Serves 6–24 guests',
    },
    {
      title: 'Wedding & Engagement Tiers',
      description: 'Bespoke multi-tier botanical and minimalist buttercream cakes with tasting consultations.',
      serves: 'Serves 30–120+ guests',
    },
    {
      title: 'Eggless & Dietary-Friendly Cakes',
      description: 'Identical depth of flavour crafted completely egg-free, with almond-flour or refined-sugar-light options.',
      serves: 'Available in all sizes',
    },
  ],
  flavours: [
    'Belgian Dark Chocolate & Hazelnut Praline',
    'Madagascar Vanilla Bean & Fresh Berry Compote',
    'Roasted Pistachio, Rose & White Chocolate',
    'Salted Caramel Espresso Mocha',
    'Lemon Curd, Elderflower & Blueberry',
    'Classic Red Velvet with Cream Cheese Frosting',
    'Biscoff Speculoos & Brown Butter Caramel',
  ],
  sizes: [
    '0.5 kg (Serves 4–6)',
    '1 kg (Serves 8–12)',
    '1.5 kg (Serves 14–18)',
    '2 kg (Serves 20–25)',
    'Two-Tier 3 kg+ (Serves 35–50)',
    'Multi-Tier Wedding Bespoke (50+ guests)',
  ],
  occasions: [
    'Birthday',
    'Wedding / Engagement',
    'Anniversary',
    'Baby Shower / Naming',
    'Corporate Gathering',
    'Housewarming / Dinner Party',
  ],
  customisations: [
    'Textured Swiss Meringue Buttercream',
    'Semi-Naked Rustic Finish',
    'Belgian Chocolate Ganache Drip',
    'Pressed Edible Flowers & Fresh Figs',
    '100% Eggless Preparation',
    'Custom Hand-Lettered Chocolate Plaque',
  ],
};
