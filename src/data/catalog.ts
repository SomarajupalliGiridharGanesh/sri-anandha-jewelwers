import { JewelryItem } from '../types';
import { DESIGN_STUDIES } from './designStudies';
import { PRODUCT_RENDER_IMAGES } from './productImages';

const assetUrls = import.meta.glob('../assets/images/optimized/*.webp', { eager: true, query: '?url', import: 'default' }) as Record<string, string>;
const imageAsset = (stem: string, width: number) => assetUrls[`../assets/images/optimized/${stem}-${width}.webp`];
export const HERO_IMAGE = imageAsset('hero_bridal_suite_1797692265088', 1600);
export const HERO_IMAGE_SRCSET = [480, 960, 1600].map(w => `${imageAsset('hero_bridal_suite_1797692265088', w)} ${w}w`).join(', ');

const BASE_CATALOG: JewelryItem[] = [
  // 1–12: Flagship photographed studio pieces
  {
    id: 'kasu-mala-lakshmi',
    sku: 'SAJ-HR-101',
    name: 'Lakshmi Kasu Mala Haram',
    category: 'Harams',
    priceInr: 548000,
    weightGrams: 68.4,
    purity: '22K BIS 916 Gold',
    origin: 'Coimbatore & Nagercoil Atelier',
    craft: 'Hand-stamped temple coins with deep matte finish',
    stones: 'Burmese-tone Kemp rubies & rice pearl drops',
    featured: true,
    availability: 'In Stock',
    imageUrl: '/src/assets/images/product_kasu_mala_1797692264050.jpg',
    lengthOptions: ['22 in (Mid Haram)', '26 in (Long Bridal)', '30 in (Rani Haram)'],
    description:
      'Overlapping 22K gold coins depicting Goddess Lakshmi seated on a blooming lotus, framed by ruby accents and a hand-finished central pendant edged with natural freshwater pearl drops.',
    symbolism:
      'Historically worn by Tamil, Telugu, and Kerala brides as an invocation of enduring prosperity, harmony, and ancestral blessing.'
  },
  {
    id: 'kemp-addigai-choker',
    sku: 'SAJ-CH-204',
    name: 'Temple Kemp Addigai Choker',
    category: 'Chokers',
    priceInr: 362000,
    weightGrams: 44.8,
    purity: '22K BIS 916 Gold',
    origin: 'Nagercoil Temple Guild',
    craft: 'Hand-set Kemp cabochon masonry in antique gold',
    stones: 'Deep crimson Kemp rubies & emerald accents',
    featured: true,
    availability: 'In Stock',
    imageUrl: '/src/assets/images/product_kemp_choker_1797692265485.jpg',
    lengthOptions: ['14 in (Close Collar)', '15.5 in (Standard)', 'Adjustable Dori'],
    description:
      'A classic close-fitting bridal collar anchored by rhythmic crimson cabochon rubies, twin emerald medallions, and a tiered floral central pendant finished with soft gold bead drops.',
    symbolism:
      'Inspired by the sanctum ornaments of ancient Tamil Nadu temples, traditionally paired directly beneath a long Kasu Mala or Manga Mala.'
  },
  {
    id: 'mayura-temple-jhumkas',
    sku: 'SAJ-ER-308',
    name: 'Mayura Temple Jhumkas',
    category: 'Earrings',
    priceInr: 146000,
    weightGrams: 19.6,
    purity: '22K BIS 916 Gold',
    origin: 'Mylapore Workshop, Chennai',
    craft: 'Hollow-form Nakshi bell carving with screw-back post',
    stones: 'Oval ruby cabochons & clustered pearl fringe',
    featured: true,
    availability: 'In Stock',
    imageUrl: '/src/assets/images/product_temple_jhumkas_1797692263633.jpg',
    lengthOptions: ['Standard Bridal (5.2 cm)', 'Statement (6.4 cm)'],
    description:
      'Bell-shaped bridal ear ornaments sculpted in crisp high-relief temple motifs, crowned by Lakshmi floral studs and edged with a double tier of hand-knotted ivory pearl drops.',
    symbolism:
      'The rhythmic bell silhouette echoes temple lamps and classical Bharatanatyam dance costumes, balancing movement with heirloom presence.'
  },
  {
    id: 'nakshi-peacock-kada',
    sku: 'SAJ-BG-412',
    name: 'Nakshi Peacock Kada Pair',
    category: 'Bangles',
    priceInr: 418000,
    weightGrams: 52.0,
    purity: '22K BIS 916 Gold',
    origin: 'Hyderabad & Kumbakonam Artisans',
    craft: 'Deep repoussé chasing with concealed screw hinge',
    stones: 'Flush-set crimson ruby teardrops',
    featured: true,
    availability: 'In Stock',
    imageUrl: '/src/assets/images/product_vanki_bangles_1797692265469.jpg',
    lengthOptions: ['Size 2.4 (Pair)', 'Size 2.6 (Pair)', 'Size 2.8 (Pair)'],
    description:
      'A substantial matched pair of hinged bridal kadas featuring mirrored peacocks with fanned feathers, granulated gold beading, and ruby accents along a sculpted band.',
    symbolism:
      'Mirrored peacocks signify grace, devotion, and monsoon abundance in South Indian bridal iconography.'
  },
  {
    id: 'gajalakshmi-oddiyanam',
    sku: 'SAJ-OD-501',
    name: 'Gajalakshmi Bridal Oddiyanam',
    category: 'Oddiyanam',
    priceInr: 792000,
    weightGrams: 98.5,
    purity: '22K BIS 916 Gold',
    origin: 'Heritage Master Vault, Chennai',
    craft: 'Articulated woven gold belt with high-relief centerpiece',
    stones: 'Kemp ruby halo & seed pearl borders',
    featured: true,
    availability: 'Made to Order',
    imageUrl: '/src/assets/images/product_oddiyanam_belt_1797692265823.jpg',
    lengthOptions: ['28–34 in Adjustable', '32–38 in Adjustable', 'Custom Fitting'],
    description:
      'A ceremonial waist belt (Vaddanam) centered around a deeply carved Gajalakshmi medallion flanked by paisley vines, dancing peacocks, and flexible woven gold links.',
    symbolism:
      'Worn over Kanjeevaram bridal silk to cinch the drape during the Muhurtham ritual, symbolizing dignity, grace, and rooted strength.'
  },
  {
    id: 'muhurtham-bridal-suite',
    sku: 'SAJ-ST-601',
    name: 'Muhurtham Three-Piece Suite',
    category: 'Bridal Sets',
    priceInr: 995000,
    weightGrams: 126.2,
    purity: '22K BIS 916 Gold',
    origin: 'Sri Anandha Flagship Curated Set',
    craft: 'Coordinated antique matte temple patina',
    stones: 'Matched crimson rubies, emeralds & pearl drops',
    featured: true,
    availability: 'Single Heirloom Piece',
    imageUrl: '/src/assets/images/hero_bridal_suite_1797692265088.jpg',
    lengthOptions: ['Complete 3-Piece Bridal Set'],
    description:
      'Our signature exhibition ensemble uniting a grand Kasu Mala, Kemp ruby-and-emerald collar choker, and paired temple jhumkas toned together in the same antique finish.',
    symbolism:
      'Designed to frame Kanjeevaram zari borders cleanly from collarbone to mid-torso without competing textures.'
  },
  {
    id: 'manga-mala-archive',
    sku: 'SAJ-HR-109',
    name: 'Thanjavur Manga Mala',
    category: 'Harams',
    priceInr: 624000,
    weightGrams: 77.6,
    purity: '22K BIS 916 Gold',
    origin: 'Thanjavur & Kumbakonam',
    craft: 'Paisley mango filigree studded with Kemp cabochons',
    stones: 'Alternating rubies and uncut emeralds',
    featured: true,
    availability: 'Made to Order',
    imageUrl: '/src/assets/images/product_manga_mala_1797693618560.jpg',
    lengthOptions: ['24 in (Standard)', '28 in (Long Bridal)'],
    description:
      'An uninterrupted garland of sculpted mango-paisley units culminating in a grand lotus drop. Each mango leaf is individually jointed to lie flat across pleated silk.',
    symbolism:
      'The mango motif represents fertility, renewal, and sweet companionship across South Indian wedding textiles and goldwork.'
  },
  {
    id: 'mullai-arumbu-collar',
    sku: 'SAJ-CH-212',
    name: 'Mullai Arumbu Jasmine Collar',
    category: 'Chokers',
    priceInr: 284000,
    weightGrams: 35.4,
    purity: '22K BIS 916 Gold',
    origin: 'Madurai Atelier',
    craft: 'Hand-carved tapered jasmine bud links',
    stones: 'Solid antique 22K gold (uncut accent clasp)',
    featured: true,
    availability: 'In Stock',
    imageUrl: '/src/assets/images/product_mullai_arumbu_1797693618438.jpg',
    lengthOptions: ['15 in (Collar)', '17 in (Princess)'],
    description:
      'Inspired by strands of freshly plucked Madurai jasmine buds, graduated gold petals catch soft lamp light with understated botanical symmetry.',
    symbolism:
      'Evokes the fragrance and serenity of morning bridal garlands prepared before dawn.'
  },
  {
    id: 'kemp-nethichutti',
    sku: 'SAJ-HD-704',
    name: 'Kemp Surya Nethichutti',
    category: 'Headpieces',
    priceInr: 128000,
    weightGrams: 16.2,
    purity: '22K BIS 916 Gold',
    origin: 'Mylapore Workshop, Chennai',
    craft: 'Articulated temple forehead ornament with pearl fringe',
    stones: 'Central Kemp ruby starburst & emerald leaf tips',
    featured: true,
    availability: 'In Stock',
    imageUrl: '/src/assets/images/product_nethichutti_1797693618867.jpg',
    lengthOptions: ['Single Forehead Piece', 'With Side Chutti Chains'],
    description:
      'A classic South Indian maang tikka balanced to sit serenely along the central parting, accented by hand-strung pearl fringes that frame the brow.',
    symbolism:
      'Honors the ajna chakra — clarity, warmth, and steady intention at the start of married life.'
  },
  // 10–12: New photographed flagship pieces
  {
    id: 'mayura-vanki-armlet',
    sku: 'SAJ-AR-801',
    name: 'Mayura Vanki Bridal Armlet',
    category: 'Armlets',
    priceInr: 318000,
    weightGrams: 39.2,
    purity: '22K BIS 916 Gold',
    origin: 'Nagercoil & Thanjavur Guild',
    craft: 'Inverted-V temple armlet with articulated side bands',
    stones: 'Kemp ruby border, emerald teardrop & seed pearls',
    featured: true,
    availability: 'In Stock',
    imageUrl: '/src/assets/images/product_vanki_armlet_1797693619074.jpg',
    lengthOptions: ['Adjustable 10–13 in', 'Custom Sleeve Fit'],
    description:
      'An heirloom inverted-V armlet sculpted with twin peacocks, edged with seed pearls, and centered by a suspended pear-shaped emerald drop.',
    symbolism:
      'Traditionally worn on the upper arm over pleated blouse silk, signaling poise and bridal grace during ceremonial rituals.'
  },
  {
    id: 'jimikki-pearl-mattal',
    sku: 'SAJ-ER-314',
    name: 'Jimikki & Triple Mattal Set',
    category: 'Earrings',
    priceInr: 194000,
    weightGrams: 24.8,
    purity: '22K BIS 916 Gold',
    origin: 'Mylapore Workshop, Chennai',
    craft: 'High-relief bell jhumkas paired with linked ear chains',
    stones: 'Freshwater pearl strands, Kemp rubies & emerald centers',
    featured: true,
    availability: 'In Stock',
    imageUrl: '/src/assets/images/product_jimikki_mattal_1797693619512.jpg',
    lengthOptions: ['Standard Bridal Pair', 'Extended 3-Strand Hair Hook'],
    description:
      'Temple bell jimikkis paired seamlessly with triple-strand gold and pearl mattal ear chains that distribute weight gracefully into the braided hair.',
    symbolism:
      'Creates a luminous horizontal frame across the temple and ear while keeping tall heirloom jhumkas comfortable for long ceremonies.'
  },
  {
    id: 'kerala-palakka-mala',
    sku: 'SAJ-HR-116',
    name: 'Kerala Palakka Emerald Mala',
    category: 'Harams',
    priceInr: 342000,
    weightGrams: 41.5,
    purity: '22K BIS 916 Gold',
    origin: 'Thrissur Heritage Atelier',
    craft: 'Individually bezel-beaded leaf links in bright yellow gold',
    stones: 'Glossy emerald-green leaf cabochons',
    featured: true,
    availability: 'In Stock',
    imageUrl: '/src/assets/images/product_palakka_mala_1797693620725.jpg',
    lengthOptions: ['18 in (Mid Necklace)', '22 in (Traditional Mala)'],
    description:
      'Vibrant leaf-shaped green stones encircled in hand-granulated gold frames, articulated to rest effortlessly across ivory Kasavu or crimson silk.',
    symbolism:
      'A quintessential Kerala bridal emblem celebrating verdant landscapes, harmony, and quiet elegance.'
  },

  // 13–34: 22 additional archival exhibition pieces (25 new total!)
  {
    id: 'ashtalakshmi-temple-haram',
    sku: 'SAJ-HR-121',
    name: 'Ashtalakshmi Temple Haram',
    category: 'Harams',
    priceInr: 865000,
    weightGrams: 108.0,
    purity: '22K BIS 916 Gold',
    origin: 'Kumbakonam Nakshi Guild',
    craft: 'High-relief repoussé chain depicting eight goddess forms',
    stones: 'Crimson Kemp rubies & emerald bead drops',
    featured: false,
    availability: 'Made to Order',
    svgMotif: 'haram',
    svgAccent: 'ruby',
    lengthOptions: ['28 in (Long Bridal)', '32 in (Grand Rani Haram)'],
    description:
      'A ceremonial long haram portraying the eight auspicious manifestations of Lakshmi within arched gopuram shrines finished in warm antique patina.',
    symbolism:
      'Invokes courage, learning, nourishment, and enduring family harmony across generations.'
  },
  {
    id: 'nagapadam-cobra-collar',
    sku: 'SAJ-CH-218',
    name: 'Nagapadam Ruby Collar',
    category: 'Chokers',
    priceInr: 312000,
    weightGrams: 38.6,
    purity: '22K BIS 916 Gold',
    origin: 'Travancore & Thrissur Atelier',
    craft: 'Articulated teardrop hood links with silk tassel back',
    stones: 'Deep pigeon-blood ruby glass cabochons',
    featured: false,
    availability: 'In Stock',
    svgMotif: 'nagapadam',
    svgAccent: 'ruby',
    lengthOptions: ['15 in (Classic Collar)', '17 in (Adjustable)'],
    description:
      'Slender hooded ruby teardrops march cleanly across the collarbone, mirroring classic 19th-century Travancore bridal necklaces.',
    symbolism:
      'The Nagapadam silhouette represents protection, intuition, and reverence for sacred groves.'
  },
  {
    id: 'puli-nakham-haram',
    sku: 'SAJ-HR-125',
    name: 'Puli Nakham Heritage Haram',
    category: 'Harams',
    priceInr: 498000,
    weightGrams: 61.2,
    purity: '22K BIS 916 Gold',
    origin: 'Palakkad & Coimbatore',
    craft: 'Sculpted twin-claw gold capsules alternating with beads',
    stones: 'Gold-only motif with subtle emerald finial clasp',
    featured: false,
    availability: 'Made to Order',
    svgMotif: 'nagapadam',
    svgAccent: 'emerald',
    lengthOptions: ['22 in (Standard)', '26 in (Layered)'],
    description:
      'Artisanal tapered crescent units inspired by traditional South Indian talisman necklaces, crafted entirely in sculpted 22K gold.',
    symbolism:
      'Historically bestowed as a blessing of resilience, courage, and steadiness.'
  },
  {
    id: 'navaratna-bridal-haram',
    sku: 'SAJ-HR-129',
    name: 'Navaratna Planetary Haram',
    category: 'Harams',
    priceInr: 924000,
    weightGrams: 112.4,
    purity: '22K BIS 916 Gold',
    origin: 'Jaipur & Chennai Collaboration',
    craft: 'Nine-gemstone bezel setting in matte antique gold',
    stones: 'Ruby, pearl, coral, emerald, sapphire, topaz & zircon',
    featured: false,
    availability: 'Single Heirloom Piece',
    svgMotif: 'navaratna',
    svgAccent: 'navaratna',
    lengthOptions: ['26 in (Exhibition Length)'],
    description:
      'A collector’s exhibition haram balancing all nine classical gemstones in harmonious gold floral clusters linked along a flexible articulated chain.',
    symbolism:
      'Traditional Navaratna ornaments are prized for invoking cosmic equilibrium and vitality.'
  },
  {
    id: 'muthu-mala-five-row',
    sku: 'SAJ-HR-134',
    name: 'Muthu Mala Five-Row Pearl Haram',
    category: 'Harams',
    priceInr: 268000,
    weightGrams: 28.4,
    purity: '22K BIS 916 Gold',
    origin: 'Hyderabad Pearl Guild',
    craft: 'Hand-knotted multi-strand pearls with antique side clasps',
    stones: 'South Sea-tone pearls & emerald cabochon spacers',
    featured: false,
    availability: 'In Stock',
    svgMotif: 'pearl',
    svgAccent: 'emerald',
    lengthOptions: ['20 in (5-Row)', '24 in (5-Row Draped)'],
    description:
      'Five cascading rows of lustrous rounded pearls joined at antique ruby-and-emerald side plaques crafted in 22K yellow gold.',
    symbolism:
      'Softens heavy gold temple collars with cool luminous texture for daytime Muhurtham ceremonies.'
  },
  {
    id: 'kasu-mini-choker',
    sku: 'SAJ-CH-224',
    name: 'Mini Coin Kasu Choker',
    category: 'Chokers',
    priceInr: 236000,
    weightGrams: 29.8,
    purity: '22K BIS 916 Gold',
    origin: 'Coimbatore Atelier',
    craft: 'Overlapping micro-coins on flexible woven gold backing',
    stones: 'Solid 22K antique gold with ruby tie tassel',
    featured: false,
    availability: 'In Stock',
    svgMotif: 'choker',
    svgAccent: 'ruby',
    lengthOptions: ['14 in (Collar)', 'Adjustable Silk Dori'],
    description:
      'A refined scaled-down interpretation of the traditional Kasu Mala tailored to rest cleanly at the hollow of the neck.',
    symbolism:
      'Pairs effortlessly beneath longer harams or alone for reception and engagement evenings.'
  },
  {
    id: 'guttapusalu-fringe-collar',
    sku: 'SAJ-CH-228',
    name: 'Guttapusalu Pearl Fringe Necklace',
    category: 'Chokers',
    priceInr: 446000,
    weightGrams: 54.0,
    purity: '22K BIS 916 Gold',
    origin: 'Coastal Andhra Workshop',
    craft: 'Hand-clustered pearl bunches over gold filigree collar',
    stones: 'Natural rice pearls, uncut polki & emerald drops',
    featured: false,
    availability: 'Made to Order',
    svgMotif: 'pearl',
    svgAccent: 'pearl',
    lengthOptions: ['15.5 in (Standard)', '17 in (Extended)'],
    description:
      'Inspired by the fishing villages of coastal Andhra, dense clusters of ivory pearls cascade like shimmering droplets beneath a scalloped gold collar.',
    symbolism:
      'Celebrates coastal abundance and heirloom Telugu bridal artistry.'
  },
  {
    id: 'kemp-lotus-padakkam',
    sku: 'SAJ-CH-232',
    name: 'Kemp Lotus Padakkam Choker',
    category: 'Chokers',
    priceInr: 298000,
    weightGrams: 37.2,
    purity: '22K BIS 916 Gold',
    origin: 'Nagercoil Temple Guild',
    craft: 'Central blooming lotus medallion with broad Kemp band',
    stones: 'Deep crimson rubies & emerald petal tips',
    featured: false,
    availability: 'In Stock',
    svgMotif: 'choker',
    svgAccent: 'emerald',
    lengthOptions: ['14.5 in (Close)', 'Adjustable Dori'],
    description:
      'Centered on a finely tiered lotus padakkam pendant flanked by curved gold bars set with vibrant crimson rubies.',
    symbolism:
      'The lotus symbolizes clarity, auspicious beginnings, and serene devotion.'
  },
  {
    id: 'pachai-emerald-addigai',
    sku: 'SAJ-CH-236',
    name: 'Pachai Emerald Addigai',
    category: 'Chokers',
    priceInr: 326000,
    weightGrams: 40.4,
    purity: '22K BIS 916 Gold',
    origin: 'Tiruchirappalli Guild',
    craft: 'Hand-set square cabochon emeralds with pearl edge',
    stones: 'Vivid green Pachai emeralds & rice pearls',
    featured: false,
    availability: 'In Stock',
    svgMotif: 'choker',
    svgAccent: 'emerald',
    lengthOptions: ['14 in (Collar)', '15.5 in (Standard)'],
    description:
      'An all-green interpretation of the Tamil Addigai collar designed to contrast against vermilion, maroon, or mustard Kanjeevaram sarees.',
    symbolism:
      'Emerald green evokes fresh mango leaves strung above wedding thresholds.'
  },
  {
    id: 'surya-chandbali-earrings',
    sku: 'SAJ-ER-322',
    name: 'Surya Chandbali Drop Earrings',
    category: 'Earrings',
    priceInr: 138000,
    weightGrams: 17.8,
    purity: '22K BIS 916 Gold',
    origin: 'Hyderabad Atelier',
    craft: 'Hollow crescent moons with delicate pearl fringes',
    stones: 'Uncut ruby cabochons & clustered ivory pearls',
    featured: false,
    availability: 'In Stock',
    svgMotif: 'chandbali',
    svgAccent: 'ruby',
    lengthOptions: ['Standard (5.6 cm)', 'Petite (4.4 cm)'],
    description:
      'Sweeping crescent-moon earrings balancing openwork gold filigree with suspended seed pearls along every curve.',
    symbolism:
      'Unites solar brilliance and lunar calm in one balanced bridal silhouette.'
  },
  {
    id: 'kemp-peacock-maatti',
    sku: 'SAJ-ER-326',
    name: 'Peacock Kemp Ear Cuffs (Maatti)',
    category: 'Earrings',
    priceInr: 96000,
    weightGrams: 12.6,
    purity: '22K BIS 916 Gold',
    origin: 'Madurai Atelier',
    craft: 'Three-tier curved ear-chain cuffs with pearl tassels',
    stones: 'Kemp rubies & emerald eye accents',
    featured: false,
    availability: 'In Stock',
    svgMotif: 'chandbali',
    svgAccent: 'emerald',
    lengthOptions: ['Matched Pair (Universal Hook)'],
    description:
      'Delicate crescent ear cuffs crafted to sweep seamlessly behind the earlobe and pair beneath classic temple jhumkas.',
    symbolism:
      'Echoes royal Pandya court ornaments worn during festive temple processions.'
  },
  {
    id: 'antique-lakshmi-thodu',
    sku: 'SAJ-ER-330',
    name: 'Antique Chettinad Thodu Studs',
    category: 'Earrings',
    priceInr: 84000,
    weightGrams: 10.4,
    purity: '22K BIS 916 Gold',
    origin: 'Karaikudi, Chettinad',
    craft: 'Classic South Indian screw-back floral ear studs',
    stones: 'Eight-petal ruby rosette around central emerald',
    featured: false,
    availability: 'In Stock',
    svgMotif: 'studs',
    svgAccent: 'ruby',
    lengthOptions: ['Classic Diameter (18 mm)', 'Grand (22 mm)'],
    description:
      'Iconic Chettinad floral studs set in deep gold bezels designed for effortless daily heritage wear after the wedding festivities.',
    symbolism:
      'Cherished across Tamil homes as a foundational piece passed from grandmother to bride.'
  },
  {
    id: 'navaratna-bell-jhumkas',
    sku: 'SAJ-ER-335',
    name: 'Navaratna Temple Jhumkas',
    category: 'Earrings',
    priceInr: 158000,
    weightGrams: 20.2,
    purity: '22K BIS 916 Gold',
    origin: 'Mylapore Workshop, Chennai',
    craft: 'Multi-gem bell rim with gold bead ghungroo fringe',
    stones: 'Nine classical gemstones set around lotus dome',
    featured: false,
    availability: 'Made to Order',
    svgMotif: 'studs',
    svgAccent: 'navaratna',
    lengthOptions: ['Standard Bridal (4.8 cm)'],
    description:
      'Versatile heirloom jhumkas ringed in nine luminous gemstones so they harmonize with silk sarees across every bridal hue.',
    symbolism:
      'Balances festive vibrancy with disciplined South Indian temple proportions.'
  },
  {
    id: 'dasavatharam-temple-kada',
    sku: 'SAJ-BG-418',
    name: 'Dasavatharam Nakshi Kada',
    category: 'Bangles',
    priceInr: 384000,
    weightGrams: 47.5,
    purity: '22K BIS 916 Gold',
    origin: 'Kumbakonam Artisans',
    craft: 'Sculpted temple frieze with concealed side screw pin',
    stones: 'Ruby divider dots between relief panels',
    featured: false,
    availability: 'Made to Order',
    svgMotif: 'bangle',
    svgAccent: 'ruby',
    lengthOptions: ['Size 2.4 (Single Kada)', 'Size 2.6 (Single Kada)', 'Size 2.8'],
    description:
      'A broad museum-grade statement kada depicting ten sculpted classical motifs encircled in hand-granulated beaded rims.',
    symbolism:
      'Each hand-chased panel honors traditional storytelling cast in solid 22K gold.'
  },
  {
    id: 'chettinad-coral-bangles',
    sku: 'SAJ-BG-422',
    name: 'Chettinad Coral & Gold Bangles',
    category: 'Bangles',
    priceInr: 292000,
    weightGrams: 36.4,
    purity: '22K BIS 916 Gold',
    origin: 'Karaikudi, Chettinad',
    craft: 'Alternating bead-set coral cabochons in bright yellow gold',
    stones: 'Natural Mediterranean-tone red coral',
    featured: false,
    availability: 'In Stock',
    svgMotif: 'bangle',
    svgAccent: 'coral',
    lengthOptions: ['Size 2.4 (Pair)', 'Size 2.6 (Pair)', 'Size 2.8 (Pair)'],
    description:
      'Warm orange-red coral cabochons shine brightly within sculpted gold galleries designed to stack cleanly beside silk glass bangles.',
    symbolism:
      'Coral (Pavalam) is prized in South India for warmth, vitality, and luminous contrast.'
  },
  {
    id: 'kemp-screw-bangle-pair',
    sku: 'SAJ-BG-428',
    name: 'Kemp Floral Screw Bangles',
    category: 'Bangles',
    priceInr: 268000,
    weightGrams: 33.8,
    purity: '22K BIS 916 Gold',
    origin: 'Nagercoil Temple Guild',
    craft: 'Double-row Kemp ruby band with smooth inner comfort rim',
    stones: 'Crimson Kemp rubies & emerald spacers',
    featured: false,
    availability: 'In Stock',
    svgMotif: 'bangle',
    svgAccent: 'emerald',
    lengthOptions: ['Size 2.4 (Pair)', 'Size 2.6 (Pair)', 'Size 2.8 (Pair)'],
    description:
      'Everyday heirloom elegance: low-profile hinged bangles studded with alternating crimson and green cabochons.',
    symbolism:
      'Frames slender glass Muhurtham bangles neatly on either side of the bridal stack.'
  },
  {
    id: 'gundu-bead-bangles',
    sku: 'SAJ-BG-434',
    name: 'Gundu Bead Bangles (Set of 4)',
    category: 'Bangles',
    priceInr: 344000,
    weightGrams: 43.0,
    purity: '22K BIS 916 Gold',
    origin: 'Coimbatore Atelier',
    craft: 'Hand-soldered hollow gold spheres with matte polish',
    stones: 'Pure 22K BIS 916 gold',
    featured: false,
    availability: 'In Stock',
    svgMotif: 'bangle',
    svgAccent: 'pearl',
    lengthOptions: ['Size 2.4 (Set of 4)', 'Size 2.6 (Set of 4)', 'Size 2.8 (Set of 4)'],
    description:
      'A classic quartet of tactile beaded bangles that add warm rhythmic texture beside heavier carved Nakshi kadas.',
    symbolism:
      'Represent timeless continuity and effortless versatility across festive seasons.'
  },
  {
    id: 'mayura-peacock-oddiyanam',
    sku: 'SAJ-OD-508',
    name: 'Mayura Dancing Peacock Oddiyanam',
    category: 'Oddiyanam',
    priceInr: 745000,
    weightGrams: 92.4,
    purity: '22K BIS 916 Gold',
    origin: 'Heritage Master Vault, Chennai',
    craft: 'Twin-peacock medallion on articulated gold mesh band',
    stones: 'Emerald feather eyes & crimson ruby halo',
    featured: false,
    availability: 'Made to Order',
    svgMotif: 'oddiyanam',
    svgAccent: 'emerald',
    lengthOptions: ['28–34 in Adjustable', '32–38 in Adjustable'],
    description:
      'Sculpted twin peacocks meet above a faceted emerald centerpiece, trailing articulated gold paisley segments around the waist.',
    symbolism:
      'Celebrates grace, joyful music, and monsoon renewal across Southern wedding traditions.'
  },
  {
    id: 'floral-paisley-vaddanam',
    sku: 'SAJ-OD-514',
    name: 'Floral Paisley Vaddanam',
    category: 'Oddiyanam',
    priceInr: 682000,
    weightGrams: 84.8,
    purity: '22K BIS 916 Gold',
    origin: 'Vijayawada & Hyderabad',
    craft: 'Openwork floral lattice belt with pearled drop edge',
    stones: 'Kemp rubies & seed pearl fringe',
    featured: false,
    availability: 'Made to Order',
    svgMotif: 'oddiyanam',
    svgAccent: 'ruby',
    lengthOptions: ['28–34 in Adjustable', 'Custom Fitting'],
    description:
      'A lighter flexible waist belt favoring delicate botanical paisley tracery over heavy sculptural deity motifs.',
    symbolism:
      'Favored by brides seeking heirloom presence with fluid comfort during dancing and rituals.'
  },
  {
    id: 'surya-chandra-rakodi',
    sku: 'SAJ-HD-712',
    name: 'Surya & Chandra Rakodi Pair',
    category: 'Headpieces',
    priceInr: 142000,
    weightGrams: 17.8,
    purity: '22K BIS 916 Gold',
    origin: 'Mylapore Workshop, Chennai',
    craft: 'Sun and crescent hair ornaments with ruby centers',
    stones: 'Crimson Kemp cabochons & emerald leaf trim',
    featured: false,
    availability: 'In Stock',
    svgMotif: 'rakodi',
    svgAccent: 'ruby',
    lengthOptions: ['Matched Pair (Surya & Chandra)'],
    description:
      'Placed symmetrically on either side of the central parting, the sun and crescent moon frame the bridal hairstyle with classical poise.',
    symbolism:
      'Honors celestial witnesses — warmth, clarity, and enduring partnership.'
  },
  {
    id: 'jadai-billai-nine-piece',
    sku: 'SAJ-HD-718',
    name: 'Jadai Billai Nine-Piece Braid Set',
    category: 'Headpieces',
    priceInr: 412000,
    weightGrams: 51.6,
    purity: '22K BIS 916 Gold',
    origin: 'Nagercoil Temple Guild',
    craft: 'Graduated interlocking braid plaques with tassel hook',
    stones: 'Alternating rubies, emeralds & pearl edging',
    featured: false,
    availability: 'Made to Order',
    svgMotif: 'jadai',
    svgAccent: 'emerald',
    lengthOptions: ['9-Piece Standard Braid', '11-Piece Long Braid'],
    description:
      'Graduated temple medallions crafted to descend gracefully along a traditional floral-woven bridal braid.',
    symbolism:
      'Transforms the back silhouette of the Muhurtham look into an intricate gallery of living goldwork.'
  },
  {
    id: 'kemp-vanki-ring',
    sku: 'SAJ-RG-904',
    name: 'Kemp Bridal Vanki Ring',
    category: 'Rings',
    priceInr: 58000,
    weightGrams: 7.2,
    purity: '22K BIS 916 Gold',
    origin: 'Mylapore Workshop, Chennai',
    craft: 'Chevron inverted-V finger ring with adjustable shank',
    stones: 'Crimson Kemp rubies & emerald apex stone',
    featured: false,
    availability: 'In Stock',
    svgMotif: 'ring',
    svgAccent: 'ruby',
    lengthOptions: ['Size 10 (Adjustable)', 'Size 12', 'Size 14'],
    description:
      'Translates the iconic bridal Vanki armlet silhouette into a sculptural chevron ring studded with crimson rubies.',
    symbolism:
      'A subtle daily keepsake echoing the ceremonial jewelry worn on the wedding day.'
  },
  {
    id: 'bridal-gold-kolusu',
    sku: 'SAJ-AK-952',
    name: 'Ceremonial Bridal Kolusu Pair',
    category: 'Anklets',
    priceInr: 184000,
    weightGrams: 24.4,
    purity: '22K Gold-Tone Heritage Alloy / Silver Core',
    origin: 'Salem & Madurai Guild',
    craft: 'Double-row woven payal with muted ghungroo bells',
    stones: 'Subtle ruby-enamel drops & soft antique finish',
    featured: false,
    availability: 'In Stock',
    svgMotif: 'anklet',
    svgAccent: 'coral',
    lengthOptions: ['9.5 in (Pair)', '10.0 in (Pair)', '10.5 in (Pair)'],
    description:
      'Fine heritage bridal anklets crafted with a rich warm antique tone and soft micro-bells that chime quietly with every step.',
    symbolism:
      'Marks the joyful arrival of the bride across the household threshold.'
  },
  {
    id: 'temple-ruby-ring',
    sku: 'SAJ-RG-909',
    name: 'Navaratna Floral Statement Ring',
    category: 'Rings',
    priceInr: 68000,
    weightGrams: 8.6,
    purity: '22K BIS 916 Gold',
    origin: 'Coimbatore Atelier',
    craft: 'Raised floral dome with comfort inner band',
    stones: 'Nine classical gemstones set around central ruby',
    featured: false,
    availability: 'In Stock',
    svgMotif: 'ring',
    svgAccent: 'navaratna',
    lengthOptions: ['Size 10', 'Size 12', 'Size 14', 'Size 16'],
    description:
      'A compact heirloom ring gathering all nine classical planetary gemstones in a delicate scalloped 22K gold flower.',
    symbolism:
      'Traditionally chosen to honor balance, vitality, and timeless craft.'
  },
  {
    id: 'bridal-reception-set',
    sku: 'SAJ-ST-608',
    name: 'Kanjeevaram Reception Two-Piece Set',
    category: 'Bridal Sets',
    priceInr: 528000,
    weightGrams: 64.5,
    purity: '22K BIS 916 Gold',
    origin: 'Sri Anandha Flagship Curated Set',
    craft: 'Matched antique floral collar with drop chandbalis',
    stones: 'Emerald cabochons, uncut rubies & pearl drops',
    featured: false,
    availability: 'Single Heirloom Piece',
    svgMotif: 'haram',
    svgAccent: 'emerald',
    lengthOptions: ['Choker + Chandbali Pair'],
    description:
      'A pared-back coordinated ensemble crafted for evening receptions, blending a close emerald collar with sweeping crescent drop earrings.',
    symbolism:
      'Designed to highlight darker jewel-toned silks with serene antique radiance.'
  }
];

const UNMAPPED_CATALOG: JewelryItem[] = [
  ...BASE_CATALOG.map((item, index) => {
    const stem = item.imageUrl?.split('/').pop()?.replace(/\.jpg$/, '');
    const imageUrl = stem ? imageAsset(stem, 960) : undefined;
    return {
      ...item,
      imageUrl,
      imageSrcSet: stem && imageUrl ? [480, 960, 1600].filter(w => imageAsset(stem, w))
        .map(w => `${imageAsset(stem, w)} ${w}w`).join(', ') : undefined,
      purity: item.purity.replace(/BIS 916 /g, ''),
      demonstration: true,
      subcategory: item.category,
      collection: 'Heritage Edit',
      tags: ['Heritage', 'Bridal', ...(index < 4 ? ['Best seller'] : []), ...(index >= 8 && index < 12 ? ['New arrival'] : [])]
    };
  }),
  ...DESIGN_STUDIES
];

export const JEWELRY_CATALOG: JewelryItem[] = UNMAPPED_CATALOG.map(item => {
  const render = PRODUCT_RENDER_IMAGES[item.id];
  if (render) {
    const images = render.map(url => `${import.meta.env.BASE_URL}${url.slice(1)}`);
    return {
      ...item, imageKind: 'render', imageUrl: images[0], images,
      imageSrcSet: `${images[0].replace('.webp', '-480.webp')} 480w, ${images[0]} 720w`
    };
  }
  return { ...item, imageKind: 'photograph' };
});

export const CATEGORIES = [
  'All',
  'Harams',
  'Chokers',
  'Earrings',
  'Bangles',
  'Oddiyanam',
  'Bridal Sets',
  'Headpieces',
  'Armlets',
  'Rings',
  'Anklets',
  'Necklaces', 'Addigai', 'Chandbalis', 'Stud Earrings', 'Drop Earrings',
  'Ear Cuffs', 'Kada Bracelets', 'Bracelets', 'Engagement Rings', 'Pendants',
  'Gold Chains', 'Vaddanam', 'Vankis', 'Maang Tikka', 'Nethichutti', 'Rakodi',
  'Jadai Accessories', 'Nose Pins', 'Other Ornaments'
] as const;

export function formatInr(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0
  }).format(Math.round(amount));
}
