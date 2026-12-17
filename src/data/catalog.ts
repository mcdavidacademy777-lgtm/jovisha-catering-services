import {
  MEDIA_SCAN_SUMMARY,
  SCANNED_MEDIA_FILES,
} from './generatedMediaManifest';
import type {
  BrandInfo,
  Product,
  ProductCategory,
  ProductMediaItem,
  ScannedMediaAsset,
  VideoReel,
} from '../types/store';

const AMBIENT_BACKGROUND_FILES = new Set(['hero-celebration-background.mp4']);

const heroBackgroundAsset = SCANNED_MEDIA_FILES.find(
  (asset) => asset.fileName === 'hero-celebration-background.mp4'
);

export const HERO_BACKGROUND_VIDEO_SRC =
  heroBackgroundAsset?.src ?? '/assets/videos/hero-celebration-background.mp4';

const logoAsset = SCANNED_MEDIA_FILES.find(
  (item) => item.folder === 'branding' && item.mediaType === 'image'
);

export const BRAND_INFO: BrandInfo = {
  name: 'Jovisha Catering Services',
  shortName: 'Jovisha',
  tagline: 'Artisan Celebration Cakes, Patisserie Desserts & Ghanaian Event Catering',
  location: 'Adenta, Accra — Ghana',
  phoneDisplay: '024 6521157',
  whatsappUrl: 'https://wa.me/233246521157',
  logoSrc: logoAsset?.src ?? '/assets/branding/jovisha-logo.jpg',
  hours: 'Mon – Sat · 7:30 AM – 7:30 PM (Pre-orders & Events 7 Days)',
};

export const CATALOG_CATEGORIES: {
  id: 'all' | ProductCategory;
  label: string;
  shortLabel: string;
  description: string;
  accentNote: string;
}[] = [
  {
    id: 'all',
    label: 'All Creations',
    shortLabel: 'All Menu',
    description:
      'Complete Jovisha menu of birthday cakes, graduation showpieces, loaf cakes, chilled parfaits, savory pastries, and bridal tiered cakes.',
    accentNote: 'Full Adenta Bakery Catalog',
  },
  {
    id: 'celebration-birthday',
    label: 'Celebration & Birthday Cakes',
    shortLabel: 'Celebration & Birthday',
    description:
      'Hand-piped character cakes, unicorn edible prints, superhero themes, and joyful sprinkle birthday centerpieces.',
    accentNote: 'Custom Inscriptions & Themes',
  },
  {
    id: 'graduation-event',
    label: 'Graduation & Event Cakes',
    shortLabel: 'Graduation & Event',
    description:
      'Milestone 80th celebration cakes, academy crest graduation sheet cakes, and statement event centerpieces.',
    accentNote: 'Milestones & School Crests',
  },
  {
    id: 'loaves-parfaits',
    label: 'Loaf Cakes & Parfait Cups',
    shortLabel: 'Loaf Cakes & Parfaits',
    description:
      'Sealed gourmet bakery loaf cakes (Red Velvet, Chocolate Fudge, Vanilla Marble, Banana) and chilled dome-lid cake parfaits.',
    accentNote: 'Same-Day & Office Treats',
  },
  {
    id: 'pastries-cookies',
    label: 'Savory Pastries & Cookies',
    shortLabel: 'Savory Pastries & Cookies',
    description:
      'Oven-fresh golden Ghanaian meat pies, glazed pastry packs, savory swirl boxes, and crisp baked shortbread cookies.',
    accentNote: 'Party Boxes & Event Trays',
  },
  {
    id: 'wedding-tiered',
    label: 'Wedding & Tiered Cakes',
    shortLabel: 'Wedding & Tiered',
    description:
      'Signature 2-tier, 3-tier, and 4-tier bridal & traditional engagement centerpieces handcrafted for Accra receptions.',
    accentNote: 'Bridal & Engagement Showpieces',
  },
];

export function getCategoryLabel(category: ProductCategory): string {
  return (
    CATALOG_CATEGORIES.find((item) => item.id === category)?.label ?? category
  );
}

function findAssetByFile(fileName: string): ScannedMediaAsset | undefined {
  return SCANNED_MEDIA_FILES.find((asset) => asset.fileName === fileName);
}

function toMediaItem(
  asset: ScannedMediaAsset | undefined,
  caption: string
): ProductMediaItem[] {
  if (!asset) return [];
  return [
    {
      id: asset.id,
      type: asset.mediaType,
      src: asset.src,
      fileName: asset.fileName,
      caption,
    },
  ];
}

function buildCuratedProducts(): {
  products: Product[];
  mappedAssetIds: Set<string>;
} {
  const mappedAssetIds = new Set<string>();

  const claim = (fileName: string, caption: string): ProductMediaItem[] => {
    const asset = findAssetByFile(fileName);
    if (asset) {
      mappedAssetIds.add(asset.id);
    }
    return toMediaItem(asset, caption);
  };

  const wedding2TierMedia = claim(
    'wedding-ivory-2-tier.jpeg',
    '2-Tier Ivory Silk & Gold Leaf Bridal Cake on a champagne-gold stand'
  );
  const wedding3TierMedia = claim(
    'wedding-royal-3-tier.jpeg',
    '3-Tier Royal Traditional & White Wedding Cake with Kente gold embossing and rose cascade'
  );
  const wedding4TierMedia = claim(
    'wedding-grand-4-tier.jpeg',
    '4-Tier Grand Champagne Cascade Centerpiece with handcrafted sugar blooms'
  );

  const products: Product[] = [
    // --- CELEBRATION & BIRTHDAY CAKES ---
    {
      id: 'cake-royal-princess-buttercream',
      slug: 'royal-princess-buttercream-cake',
      name: 'Royal Princess & Bunny Birthday Cake',
      subtitle: 'Lavender whip, berry-pink piping, pearls & gold butterflies',
      category: 'celebration-birthday',
      description:
        'Dreamy pastel lavender buttercream bordered with lush berry-rose ruffles, shimmering edible pearls, delicate golden butterflies, and storybook princess & bunny toppers crafted for unforgettable kids birthdays.',
      priceGhs: 550,
      unitLabel: 'Starting · 8" Character Cake',
      leadTime: '48 hrs notice',
      badge: 'Kids Favorite',
      flavors: ['Vanilla Strawberry', 'Red Velvet', 'Chocolate Swirl'],
      tags: ['Birthday', 'Princess', 'Kids Party', 'Buttercream', 'Edible Pearls'],
      featured: true,
      inStock: true,
      media: claim(
        'princess-bunny-birthday-cake.jpeg',
        'Lavender and berry-rose piped princess & bunny birthday cake'
      ),
      variants: [
        { id: '6-inch', label: '6" Tall Celebration', serves: '8 – 12 guests', priceGhs: 420 },
        { id: '8-inch', label: '8" Double Layer', serves: '14 – 18 guests', priceGhs: 550 },
        { id: '10-inch', label: '10" Party Centerpiece', serves: '24 – 30 guests', priceGhs: 780 },
      ],
    },
    {
      id: 'cake-enchanted-unicorn-print',
      slug: 'enchanted-unicorn-edible-print-cake',
      name: 'Enchanted Unicorn Edible-Print Cake',
      subtitle: 'Custom edible artwork, gold dragees & berry-pink rosettes',
      category: 'celebration-birthday',
      description:
        'Crisp snow-white whipped icing finished with personalized edible-photo unicorn panels, gilded pearl beads, and hand-piped berry-rose borders. Personalize with any name, portrait, or fantasy artwork.',
      priceGhs: 520,
      unitLabel: 'Starting · 8" Edible-Print Cake',
      leadTime: '48 hrs notice',
      badge: 'Personalized Print',
      flavors: ['Vanilla Cream', 'Strawberry Shortcake', 'Red Velvet'],
      tags: ['Unicorn', 'Edible Print', 'Personalized', 'Birthday'],
      featured: true,
      inStock: true,
      media: claim(
        'unicorn-birthday-cake.jpeg',
        'White buttercream cake with unicorn edible print and gold beads'
      ),
      variants: [
        { id: '8-inch', label: '8" Personalized Cake', serves: '14 – 18 guests', priceGhs: 520 },
        { id: '10-inch', label: '10" Personalized Cake', serves: '24 – 30 guests', priceGhs: 740 },
      ],
    },
    {
      id: 'cake-web-hero-kids-theme',
      slug: 'spiderman-web-hero-birthday-cake',
      name: 'Spider-Man Web-Hero Birthday Cake',
      subtitle: 'Hand-piped cobalt & crimson spider-web buttercream',
      category: 'celebration-birthday',
      description:
        'Bold superhero artistry piped by hand in vibrant cobalt blue, crimson red, and cocoa-dark webbing over a fluffy chocolate or vanilla sponge. Built to delight young heroes at school or home parties.',
      priceGhs: 320,
      unitLabel: 'Starting · 6" Hero Cake',
      leadTime: '24 – 48 hrs notice',
      badge: 'Action Theme',
      flavors: ['Rich Chocolate', 'Vanilla Funfetti', 'Marble Swirl'],
      tags: ['Spider-Man', 'Superhero', 'Kids Cake', 'Hand-Piped', 'Bento & 6"'],
      featured: false,
      inStock: true,
      media: claim(
        'spiderman-birthday-cake.jpeg',
        'Blue and red hand-piped Spider-Man web-hero birthday cake on turntable'
      ),
      variants: [
        { id: '6-inch', label: '6" Classic Hero Cake', serves: '8 – 10 guests', priceGhs: 320 },
        { id: '8-inch', label: '8" Party Hero Cake', serves: '14 – 18 guests', priceGhs: 480 },
      ],
    },
    {
      id: 'cake-funfetti-pearl-sprinkles',
      slug: 'nyra-funfetti-pearl-sprinkles-birthday-cake',
      name: 'Funfetti Pearl & Sprinkles Birthday Cake',
      subtitle: 'Whipped snow icing, rainbow sprinkles, edible pearls & wreath topper',
      category: 'celebration-birthday',
      description:
        'Joyful birthday beauty captured in 360° turntable motion — finished with rainbow jimmies, lustrous pearl base border, gold dragees, custom berry-pink script inscription, and a delicate blush wreath topper.',
      priceGhs: 460,
      unitLabel: 'Starting · 8" Birthday Cake',
      leadTime: '24 – 48 hrs notice',
      badge: '360° Video Clip',
      flavors: ['Vanilla Confetti', 'Strawberry Cream', 'Chocolate Chip'],
      tags: ['Sprinkles', 'Birthday', 'Pearl Border', '360° Video', 'Nyra 5th'],
      featured: true,
      inStock: true,
      media: claim(
        'nyra-5th-birthday-cake-showcase.mp4',
        '360-degree showcase of white whipped cream sprinkles and pearl birthday cake'
      ),
      variants: [
        { id: '6-inch', label: '6" Sweet Celebration', serves: '8 – 12 guests', priceGhs: 340 },
        { id: '8-inch', label: '8" Classic Birthday', serves: '14 – 18 guests', priceGhs: 460 },
        { id: '10-inch', label: '10" Grand Party', serves: '24 – 30 guests', priceGhs: 680 },
      ],
    },

    // --- GRADUATION & EVENT CAKES ---
    {
      id: 'cake-graduation-honours-square',
      slug: 'class-of-2025-graduation-sheet-cake',
      name: 'Class of 2025 Graduation Sheet Cake',
      subtitle: 'Custom school crest, gold leaf flecks & royal blue piped trim',
      category: 'graduation-event',
      description:
        'Structured celebration square cake showcased in 360° turntable motion — tailored with edible academy emblems, custom graduation typography, metallic gold leaf accents, and crisp royal-blue buttercream borders.',
      priceGhs: 680,
      unitLabel: 'Starting · 10"×10" Event Sheet',
      leadTime: '48 – 72 hrs notice',
      badge: '360° Video Clip',
      flavors: ['Vanilla Butter', 'Chocolate Fudge', 'Red Velvet'],
      tags: ['Graduation', 'Class of 2025', 'School Crest', 'Square Cake', 'Event'],
      featured: true,
      inStock: true,
      media: claim(
        'graduation-2025-cake-showcase.mp4',
        '360-degree showcase of royal blue and gold leaf Graduation 2025 square cake'
      ),
      variants: [
        { id: '10-square', label: '10" × 10" Square Sheet', serves: '25 – 32 guests', priceGhs: 680 },
        { id: '12-square', label: '12" × 12" Grand Sheet', serves: '40 – 50 guests', priceGhs: 950 },
        { id: '14-square', label: '14" × 14" Banquet Sheet', serves: '60 – 75 guests', priceGhs: 1320 },
      ],
    },
    {
      id: 'cake-golden-milestone-citrus',
      slug: 'golden-milestone-gold-topper-event-cake',
      name: 'Golden Milestone & Anniversary Event Cake',
      subtitle: 'Ivory buttercream, gold pearl dragees, citrus crest & ruby cherries',
      category: 'graduation-event',
      description:
        'An heirloom milestone centerpiece dressed in silky ivory buttercream, hand-placed champagne gold dragees, vibrant citrus buttercream petals, maraschino cherries, and a custom gold acrylic milestone topper.',
      priceGhs: 580,
      unitLabel: 'Starting · 8" Milestone Cake',
      leadTime: '48 hrs notice',
      badge: 'Signature Milestone',
      flavors: ['Vanilla Bean Sponge', 'Citrus Zest', 'Rich Fruit Cake'],
      tags: ['Milestone', '80th Birthday', 'Anniversary', 'Gold Topper', 'Event Cake'],
      featured: true,
      inStock: true,
      media: claim(
        'happy-birthday-gold-topper-cake.jpeg',
        'Ivory buttercream milestone event cake with citrus petals, cherries, and gold topper'
      ),
      variants: [
        { id: '8-inch', label: '8" Double Layer', serves: '14 – 18 guests', priceGhs: 580 },
        { id: '10-inch', label: '10" Double Layer', serves: '24 – 30 guests', priceGhs: 820 },
        { id: '12-inch', label: '12" Grand Celebration', serves: '38 – 45 guests', priceGhs: 1150 },
      ],
    },

    // --- LOAF CAKES & PARFAIT CUPS ---
    {
      id: 'cake-assorted-gourmet-loaves',
      slug: 'assorted-gourmet-loaf-cakes',
      name: 'Assorted Gourmet Bakery Loaf Cakes',
      subtitle: 'Red Velvet, Dark Chocolate Fudge, Vanilla Marble & Banana Spice',
      category: 'loaves-parfaits',
      description:
        'Moist, tender artisan loaf cakes baked fresh daily in sealed clear-dome bakery tins. Switch between the full tray photo and our close-up oven reel — ideal for family tea time, church hampers, and Accra corporate gifting.',
      priceGhs: 95,
      unitLabel: 'Per Loaf · Assorted Flavors',
      leadTime: 'Same-day / 24 hrs',
      badge: 'Photo + Video Reel',
      flavors: ['Red Velvet', 'Dark Chocolate Fudge', 'Vanilla Marble', 'Spiced Banana'],
      tags: ['Loaf Cake', 'Everyday Treat', 'Corporate Box', 'Video Preview'],
      featured: true,
      inStock: true,
      media: [
        ...claim(
          'assorted-loaf-cakes-tray.jpeg',
          'Fresh tray of sealed red velvet, chocolate fudge, marble, and banana loaf cakes'
        ),
        ...claim(
          'loaf-cakes-showcase.mp4',
          'Close-up kitchen reel of freshly baked gourmet loaf cakes'
        ),
      ],
      variants: [
        { id: 'single-loaf', label: 'Single Gourmet Loaf (Choice of Flavor)', serves: '6 – 8 slices', priceGhs: 95 },
        { id: 'duo-pack', label: 'Duo Tasting Pack (2 Loaves)', serves: '12 – 16 slices', priceGhs: 185 },
        { id: 'quartet-box', label: 'Assorted Quartet Tray (4 Flavors)', serves: '24 – 32 slices', priceGhs: 350 },
      ],
    },
    {
      id: 'dessert-chocolate-vanilla-parfait',
      slug: 'chocolate-cream-cake-parfait-cup',
      name: 'Signature Chocolate & Cream Cake Parfait',
      subtitle: 'Layered cocoa sponge, golden vanilla crumb & berry-kissed cream',
      category: 'loaves-parfaits',
      description:
        'Decadent spoonable layers of dark chocolate fudge cake, buttery vanilla sponge, airy whipped chantilly cream, and a blush berry cream crown in a chilled grab-and-go dome cup.',
      priceGhs: 55,
      unitLabel: 'Per Chilled Cup · 12oz',
      leadTime: 'Same-day order',
      badge: 'Bestseller',
      flavors: ['Double Chocolate & Vanilla', 'Berry Cream Swirl'],
      tags: ['Cake Parfait', 'Chilled Dessert', 'Event Cups', 'Same-Day'],
      featured: true,
      inStock: true,
      media: claim(
        'chocolate-cream-cake-parfait-cup.jpeg',
        'Layered chocolate and vanilla cake parfait topped with berry whipped cream'
      ),
      variants: [
        { id: 'single-cup', label: 'Single Chilled Parfait Cup', serves: '1 person', priceGhs: 55 },
        { id: 'pack-6', label: 'Party Pack of 6 Cups', serves: '6 guests', priceGhs: 310 },
        { id: 'catering-20', label: 'Event Dessert Tray (20 Cups)', serves: '20 guests', priceGhs: 980 },
      ],
    },
    {
      id: 'dessert-fruity-velvet-trifle',
      slug: 'vanilla-fruit-cake-parfait-cup',
      name: 'Vanilla Fruit & Red Grape Trifle Parfait',
      subtitle: 'Moist golden sponge, whipped chantilly, sweet grapes & citrus glaze',
      category: 'loaves-parfaits',
      description:
        'Refreshing tropical patisserie trifle combining plush vanilla butter cake, cloud-light chantilly cream, crisp red grapes, and a bright citrus drizzle — chilled and ready for brunches and dessert tables.',
      priceGhs: 60,
      unitLabel: 'Per Chilled Cup · 12oz',
      leadTime: 'Same-day order',
      badge: 'Chilled Fresh',
      flavors: ['Vanilla Chantilly', 'Fresh Red Grape', 'Citrus Glaze'],
      tags: ['Trifle', 'Parfait Cup', 'Fresh Fruit', 'Dessert Table', 'Chilled'],
      featured: true,
      inStock: true,
      media: claim(
        'vanilla-fruit-cake-parfait-cup.jpeg',
        'Chilled vanilla sponge trifle parfait topped with whipped cream and red grapes'
      ),
      variants: [
        { id: 'single-cup', label: 'Single Fruit Parfait Cup', serves: '1 person', priceGhs: 60 },
        { id: 'pack-6', label: 'Brunch Pack of 6 Cups', serves: '6 guests', priceGhs: 340 },
        { id: 'catering-20', label: 'Event Dessert Tray (20 Cups)', serves: '20 guests', priceGhs: 1080 },
      ],
    },

    // --- SAVORY PASTRIES & COOKIES ---
    {
      id: 'pastry-ghanaian-meat-pies',
      slug: 'golden-flaky-ghanaian-meat-pies',
      name: 'Golden Flaky Ghanaian Meat Pies',
      subtitle: 'Egg-washed butter pastry filled with spiced minced beef',
      category: 'pastries-cookies',
      description:
        'Baked to a rich golden sheen in Adenta — tender, crisp shortcrust pockets generously stuffed with slow-simmered seasoned beef, onions, and aromatic Ghanaian spices. View both our tray photo and oven-fresh showcase clip.',
      priceGhs: 180,
      unitLabel: 'Box of 12 · Oven-Fresh',
      leadTime: 'Same-day / 24 hrs',
      badge: 'Photo + Video Reel',
      flavors: ['Spiced Minced Beef', 'Savory Chicken (On Request)', 'Tuna Herb (On Request)'],
      tags: ['Meat Pies', 'Savory Pastries', 'Ghanaian Catering', 'Video Preview'],
      featured: true,
      inStock: true,
      media: [
        ...claim(
          'golden-meat-pies-tray.jpeg',
          'Baking tray of freshly glazed golden Ghanaian meat pies'
        ),
        ...claim(
          'golden-meat-pies-showcase.mp4',
          'Oven-fresh video reel of golden flaky meat pies on catering trays'
        ),
      ],
      variants: [
        { id: 'box-12', label: 'Classic Box of 12 Pies', serves: '6 – 12 guests', priceGhs: 180 },
        { id: 'tray-24', label: 'Party Tray of 24 Pies', serves: '15 – 24 guests', priceGhs: 350 },
        { id: 'catering-50', label: 'Catering Pack of 50 Pies', serves: '35 – 50 guests', priceGhs: 680 },
      ],
    },
    {
      id: 'pastry-oatmeal-raisin-cookies',
      slug: 'glazed-oat-crunch-pastry-pack',
      name: 'Glazed Oat & Cinnamon Pastry Pack',
      subtitle: 'Toasted rolled oats, warm cinnamon & golden caramelized crunch',
      category: 'pastries-cookies',
      description:
        'Wholesome, rustic rolled-oat bakes finished to a light golden glaze with a hearty bakery crunch — sealed fresh in clear clamshell packs for morning coffee, school lunchboxes, or tea hampers.',
      priceGhs: 75,
      unitLabel: 'Clamshell Pack of 8',
      leadTime: 'Same-day order',
      badge: 'Tea-Time Classic',
      flavors: ['Toasted Oats', 'Warm Cinnamon', 'Sweet Raisins'],
      tags: ['Cookies', 'Oatmeal', 'Glazed Pack', 'Snack Pack', 'Gift Hamper'],
      featured: false,
      inStock: true,
      media: claim(
        'glazed-twists-pastry-pack.jpeg',
        'Freshly baked golden oatmeal cookies sealed in a bakery clamshell'
      ),
      variants: [
        { id: 'pack-8', label: 'Clamshell Pack (8 Pieces)', serves: '4 – 6 people', priceGhs: 75 },
        { id: 'bundle-24', label: 'Office & Family Bundle (24 Pieces)', serves: '12 – 18 people', priceGhs: 210 },
      ],
    },
    {
      id: 'pastry-butter-rosette-shortbread',
      slug: 'assorted-swirled-pastry-butter-box',
      name: 'Assorted Swirled Butter Pastry Box',
      subtitle: 'Melt-in-the-mouth piped vanilla & cocoa butter rosettes',
      category: 'pastries-cookies',
      description:
        'Hand-piped golden butter swirls with delicate fluted ridges that dissolve softly on the palate. A beloved Ghanaian celebration box for bridal mornings, corporate coffee breaks, and festive hampers.',
      priceGhs: 85,
      unitLabel: 'Gift Box of 10 Pastries',
      leadTime: 'Same-day / 24 hrs',
      badge: 'Artisan Piped',
      flavors: ['Pure Vanilla Butter', 'Cocoa Espresso Swirl'],
      tags: ['Pastries', 'Butter Rosettes', 'Shortbread', 'Gift Box'],
      featured: false,
      inStock: true,
      media: claim(
        'assorted-savory-pastries-box.jpeg',
        'Golden and cocoa swirled piped butter pastries in clear box'
      ),
      variants: [
        { id: 'box-10', label: 'Bakery Box (10 Pieces)', serves: '4 – 6 people', priceGhs: 85 },
        { id: 'catering-30', label: 'Catering Assortment (30 Pieces)', serves: '15 – 20 people', priceGhs: 240 },
      ],
    },
    {
      id: 'pastry-classic-choc-chip-cookies',
      slug: 'baked-shortbread-choc-chip-cookies-box',
      name: 'Baked Shortbread & Choc-Chip Cookies Box',
      subtitle: 'Thick golden brown-butter biscuits studded with dark cocoa chips',
      category: 'pastries-cookies',
      description:
        'Generously proportioned shortbread-style butter cookies studded with rich semi-sweet chocolate chunks, baked to a lightly toasted golden crust for an irresistible pairing with chilled milk or espresso.',
      priceGhs: 80,
      unitLabel: 'Clamshell Pack of 8',
      leadTime: 'Same-day order',
      badge: 'Fan Favorite',
      flavors: ['Brown Butter Shortbread', 'Semi-Sweet Dark Chocolate'],
      tags: ['Shortbread', 'Chocolate Chip', 'Cookies', 'Bakery Fresh'],
      featured: false,
      inStock: true,
      media: claim(
        'baked-shortbread-cookies-box.jpeg',
        'Thick golden shortbread and chocolate chip butter cookies in bakery clamshell'
      ),
      variants: [
        { id: 'pack-8', label: 'Clamshell Pack (8 Cookies)', serves: '4 – 6 people', priceGhs: 80 },
        { id: 'bundle-24', label: 'Event Cookie Platter (24 Cookies)', serves: '12 – 18 people', priceGhs: 225 },
      ],
    },

    // --- DEDICATED WEDDING & TIERED CAKES ---
    {
      id: 'wedding-2-tier-ivory-gold',
      slug: '2-tier-ivory-gold-leaf-bridal-cake',
      name: '2-Tier Ivory Silk & Gold Leaf Bridal Cake',
      subtitle: 'Intimate weddings, court ceremonies & bridal showers',
      category: 'wedding-tiered',
      description:
        'Refined two-tier wedding cake cloaked in warm ivory Swiss meringue buttercream or satin fondant, accented with hand-applied 24K gold leaf and crisp white garden roses.',
      priceGhs: 2400,
      unitLabel: 'Starting · 2-Tier (6" + 9")',
      leadTime: '2 – 3 weeks notice',
      badge: wedding2TierMedia.length > 0 ? '2-Tier Bridal' : 'Wedding Tier',
      flavors: ['Spiced Ghanaian Fruit Cake', 'Red Velvet & Cream Cheese', 'Champagne Vanilla'],
      tags: ['2-Tier', 'Bridal', 'Gold Leaf', 'Custom Consultation'],
      featured: true,
      inStock: true,
      isPlaceholder: wedding2TierMedia.length === 0,
      placeholderMeta: {
        slotCode: 'WED-01',
        recommendedAssetPath: 'public/assets/cakes/wedding-ivory-2-tier.jpeg',
        tierCount: 2,
        servesRange: '50 – 70 guests',
        designStyle: 'Ivory Satin & 24K Gold Leaf',
      },
      media: wedding2TierMedia,
      variants: [
        { id: '2-tier-buttercream', label: '2-Tier Silk Buttercream (6" + 9")', serves: '50 – 70 guests', priceGhs: 2400 },
        { id: '2-tier-fondant-fruit', label: '2-Tier Satin Fondant + Fruit Tier', serves: '60 – 80 guests', priceGhs: 2950 },
      ],
    },
    {
      id: 'wedding-3-tier-royal-adenta',
      slug: '3-tier-royal-adenta-wedding-cake',
      name: '3-Tier Royal Traditional & White Wedding Cake',
      subtitle: 'Custom Kente-inspired gold accents or timeless floral cascade',
      category: 'wedding-tiered',
      description:
        'Our signature three-tier wedding centerpiece engineered for Accra’s warm climate with reinforced internal doweling, Kente-inspired gold geometric embossing, pearl borders, and white-glove venue setup.',
      priceGhs: 4200,
      unitLabel: 'Starting · 3-Tier (6" + 9" + 12")',
      leadTime: '3 – 4 weeks notice',
      badge: wedding3TierMedia.length > 0 ? '3-Tier Royal' : 'Wedding Tier',
      flavors: ['Traditional Fruit Cake', 'Chocolate Ganache', 'Madagascar Vanilla', 'Red Velvet'],
      tags: ['3-Tier', 'Traditional Engagement', 'White Wedding', 'Venue Setup'],
      featured: true,
      inStock: true,
      isPlaceholder: wedding3TierMedia.length === 0,
      placeholderMeta: {
        slotCode: 'WED-02',
        recommendedAssetPath: 'public/assets/cakes/wedding-royal-3-tier.jpeg',
        tierCount: 3,
        servesRange: '100 – 150 guests',
        designStyle: 'Royal Pearl, Floral & Gold Trim',
      },
      media: wedding3TierMedia,
      variants: [
        { id: '3-tier-classic', label: '3-Tier Classic Mix (6" + 9" + 12")', serves: '100 – 140 guests', priceGhs: 4200 },
        { id: '3-tier-luxury', label: '3-Tier Royal Fondant & Sugar Florals', serves: '120 – 160 guests', priceGhs: 5100 },
      ],
    },
    {
      id: 'wedding-4-tier-grand-champagne',
      slug: '4-tier-grand-champagne-cascade-wedding-cake',
      name: '4-Tier Grand Champagne Cascade Centerpiece',
      subtitle: 'Bespoke luxury reception showpiece with full venue staging',
      category: 'wedding-tiered',
      description:
        'Architectural four-tier ballroom centerpiece blending rich matured fruit cake and velvety sponge tiers, delicate piped lace filigree, sweeping handcrafted sugar blooms, and on-site cake table styling by Jovisha.',
      priceGhs: 6800,
      unitLabel: 'Starting · 4-Tier (6" + 8" + 10" + 14")',
      leadTime: '4 – 6 weeks notice',
      badge: wedding4TierMedia.length > 0 ? '4-Tier Couture' : 'Wedding Tier',
      flavors: ['Aged Rum Fruit Cake', 'Velvet Cocoa', 'Almond Vanilla', 'Lemon Berry'],
      tags: ['4-Tier', 'Grand Reception', 'Luxury Floral', 'Full Setup'],
      featured: false,
      inStock: true,
      isPlaceholder: wedding4TierMedia.length === 0,
      placeholderMeta: {
        slotCode: 'WED-03',
        recommendedAssetPath: 'public/assets/cakes/wedding-grand-4-tier.jpeg',
        tierCount: 4,
        servesRange: '180 – 250 guests',
        designStyle: 'Grand Champagne Cascade & Sugar Blooms',
      },
      media: wedding4TierMedia,
      variants: [
        { id: '4-tier-signature', label: '4-Tier Signature Reception', serves: '180 – 220 guests', priceGhs: 6800 },
        { id: '4-tier-couture', label: '4-Tier Couture + Cupcake Tower (60 pcs)', serves: '240 – 300 guests', priceGhs: 8500 },
      ],
    },
  ];

  // Auto-map any future product assets dropped into public/assets/* (excluding branding & ambient hero backgrounds)
  const unmappedAssets = SCANNED_MEDIA_FILES.filter(
    (asset) =>
      asset.folder !== 'branding' &&
      !AMBIENT_BACKGROUND_FILES.has(asset.fileName) &&
      !mappedAssetIds.has(asset.id)
  );

  unmappedAssets.forEach((asset) => {
    const cleanTitle = asset.fileName
      .replace(/\.[^.]+$/, '')
      .replace(/[_-]+/g, ' ')
      .replace(/\b\w/g, (letter) => letter.toUpperCase());

    const category: ProductCategory =
      asset.folder === 'desserts'
        ? 'loaves-parfaits'
        : asset.folder === 'pastries'
          ? 'pastries-cookies'
          : /(wedding|tier|bridal)/i.test(asset.fileName)
            ? 'wedding-tiered'
            : /(graduation|event|milestone)/i.test(asset.fileName)
              ? 'graduation-event'
              : 'celebration-birthday';

    const basePrice =
      category === 'wedding-tiered'
        ? 2600
        : category === 'graduation-event'
          ? 620
          : category === 'celebration-birthday'
            ? 450
            : category === 'pastries-cookies'
              ? 140
              : 65;

    products.push({
      id: `auto-${asset.id}`,
      slug: asset.id,
      name: cleanTitle,
      subtitle: `Freshly added from Jovisha ${asset.folder} collection`,
      category,
      description: `Automatically discovered ${asset.mediaType} creation from Jovisha Catering Services in Adenta, Accra. Customize flavors, serving size, and delivery date at checkout.`,
      priceGhs: basePrice,
      unitLabel: 'Standard Bakery Portion',
      leadTime: '24 – 48 hrs notice',
      badge: asset.mediaType === 'video' ? 'New Video' : 'Newly Added',
      flavors: ['Signature House Recipe'],
      tags: ['Auto-Scanned', asset.folder],
      featured: false,
      inStock: true,
      media: toMediaItem(asset, cleanTitle),
      variants: [
        {
          id: 'standard',
          label: 'Standard Order',
          serves: 'Standard portion',
          priceGhs: basePrice,
        },
      ],
    });
    mappedAssetIds.add(asset.id);
  });

  return { products, mappedAssetIds };
}

function buildVideoReels(): VideoReel[] {
  const videoAssets = SCANNED_MEDIA_FILES.filter(
    (asset) =>
      asset.mediaType === 'video' &&
      !AMBIENT_BACKGROUND_FILES.has(asset.fileName)
  );

  const loafPhoto = findAssetByFile('assorted-loaf-cakes-tray.jpeg')?.src;
  const meatPiePhoto = findAssetByFile('golden-meat-pies-tray.jpeg')?.src;

  const curatedMeta: Record<
    string,
    Omit<VideoReel, 'id' | 'src' | 'fileName' | 'folder'>
  > = {
    'graduation-2025-cake-showcase.mp4': {
      title: 'Graduation 2025 360° Turntable',
      subtitle: 'Custom edible school crest, gold leaf flecks & royal blue piped borders',
      category: 'graduation-event',
      linkedProductId: 'cake-graduation-honours-square',
      priceHighlightGhs: 680,
      highlightTag: 'Graduation Cake',
    },
    'nyra-5th-birthday-cake-showcase.mp4': {
      title: 'Funfetti & Pearls Birthday Spin',
      subtitle: 'Snowy whipped cream, rainbow sprinkles, pearls & blush wreath topper',
      category: 'celebration-birthday',
      linkedProductId: 'cake-funfetti-pearl-sprinkles',
      priceHighlightGhs: 460,
      highlightTag: 'Birthday Spin',
    },
    'loaf-cakes-showcase.mp4': {
      title: 'Freshly Baked Gourmet Loaf Lineup',
      subtitle: 'Red velvet, dark chocolate fudge, vanilla marble & banana spice loaves',
      category: 'loaves-parfaits',
      posterPhotoSrc: loafPhoto,
      linkedProductId: 'cake-assorted-gourmet-loaves',
      priceHighlightGhs: 95,
      highlightTag: 'Photo + Video',
    },
    'golden-meat-pies-showcase.mp4': {
      title: 'Golden Meat Pies Straight From Oven',
      subtitle: 'Flaky glazed Ghanaian meat pies lined up for Adenta catering orders',
      category: 'pastries-cookies',
      posterPhotoSrc: meatPiePhoto,
      linkedProductId: 'pastry-ghanaian-meat-pies',
      priceHighlightGhs: 180,
      highlightTag: 'Photo + Video',
    },
  };

  return videoAssets.map((asset) => {
    const meta = curatedMeta[asset.fileName];
    if (meta) {
      return {
        id: `reel-${asset.id}`,
        src: asset.src,
        fileName: asset.fileName,
        folder: asset.folder,
        ...meta,
      };
    }

    return {
      id: `reel-${asset.id}`,
      title: asset.fileName.replace(/\.[^.]+$/, ''),
      subtitle: `Kitchen showcase video from ${asset.folder}`,
      category:
        asset.folder === 'pastries'
          ? 'pastries-cookies'
          : 'celebration-birthday',
      src: asset.src,
      fileName: asset.fileName,
      folder: asset.folder,
      highlightTag: 'Kitchen Reel',
    };
  });
}

const builtCatalog = buildCuratedProducts();

export const INITIAL_PRODUCTS: Product[] = builtCatalog.products;
export const VIDEO_REELS: VideoReel[] = buildVideoReels();
export const CATALOG_MEDIA_STATS = {
  ...MEDIA_SCAN_SUMMARY,
  mappedProductCount: INITIAL_PRODUCTS.length,
  weddingPlaceholderCount: INITIAL_PRODUCTS.filter((item) => item.isPlaceholder)
    .length,
};
