import type { JewelryItem, JewelryCategory } from '../types';

type Category = Exclude<JewelryCategory, 'All'>;
// Each form has a distinct construction and silhouette. Treatments specify the
// setting, surface and palette used in each illustrative design proposal.
const forms: [Category, string, string, number, string[]][] = [
  ['Harams', 'Haram', 'graduated coin links with a central drop', 62, ['22 in', '26 in', '30 in']],
  ['Necklaces', 'Long Necklace', 'a graduated chain with an articulated medallion', 38, ['20 in', '24 in']],
  ['Necklaces', 'Short Necklace', 'a shallow collar of alternating leaf links', 24, ['15 in', '17 in']],
  ['Chokers', 'Choker', 'a close collar with scalloped lower edges', 32, ['14 in', '15 in']],
  ['Addigai', 'Addigai', 'a layered neck band with a hanging floral fringe', 27, ['14 in', '16 in']],
  ['Earrings', 'Jhumka', 'a domed bell suspended from a floral stud', 16, ['5 cm', '6 cm']],
  ['Chandbalis', 'Chandbali', 'an open crescent with a moving bead fringe', 14, ['4 cm', '5 cm']],
  ['Stud Earrings', 'Studs', 'a compact cluster of radial petals', 5, ['Small', 'Medium']],
  ['Drop Earrings', 'Drops', 'a hinged pear-shaped drop below a petite stud', 9, ['3 cm', '4 cm']],
  ['Ear Cuffs', 'Ear Cuff', 'an open curved band with an ascending motif', 4, ['Small', 'Medium']],
  ['Bangles', 'Bangle', 'a continuous engraved circular band', 20, ['2.4', '2.6', '2.8']],
  ['Kada Bracelets', 'Kada', 'a hinged broad cuff with a raised center', 31, ['2.4', '2.6', '2.8']],
  ['Bracelets', 'Bracelet', 'a flexible row of articulated openwork links', 12, ['6 in', '7 in']],
  ['Bridal Sets', 'Bridal Set', 'a coordinated necklace and drop earring pair', 76, ['Standard', 'Long']],
  ['Rings', 'Ring', 'a sculpted floral face on a rounded shank', 7, ['10', '12', '14', '16']],
  ['Engagement Rings', 'Engagement Ring', 'a raised center setting with tapered shoulders', 5, ['10', '12', '14', '16']],
  ['Pendants', 'Pendant', 'a framed central motif with a hidden bail', 8, ['Small', 'Large']],
  ['Gold Chains', 'Chain', 'a woven repeating link with a box clasp', 15, ['16 in', '20 in', '24 in']],
  ['Anklets', 'Kolusu', 'a flexible double row with bell drops', 22, ['9.5 in', '10 in']],
  ['Oddiyanam', 'Oddiyanam', 'an articulated waist band with a central relief', 85, ['28–34 in', '32–38 in']],
  ['Vaddanam', 'Vaddanam', 'a broad woven waist belt with side medallions', 72, ['28–34 in', '32–38 in']],
  ['Vankis', 'Vanki', 'a V-shaped upper arm band with a raised apex', 23, ['Small', 'Medium', 'Large']],
  ['Armlets', 'Armlet', 'a flexible upper arm band with a central plaque', 19, ['Small', 'Medium', 'Large']],
  ['Maang Tikka', 'Tikka', 'a forehead drop on a fine central chain', 8, ['Standard', 'Long']],
  ['Nethichutti', 'Nethichutti', 'a forehead medallion with twin side chains', 13, ['Standard', 'Bridal']],
  ['Rakodi', 'Rakodi', 'a circular hair ornament with a pin fastening', 17, ['Small', 'Large']],
  ['Jadai Accessories', 'Jadai', 'a graduated series of braid-mounted plates', 28, ['5 plates', '7 plates']],
  ['Nose Pins', 'Nose Pin', 'a miniature floral stud with a fine post', 2, ['Small', 'Medium']],
  ['Other Ornaments', 'Hair Brooch', 'a curved hair clip with an openwork face', 10, ['Small', 'Large']]
];

const treatments = [
  ['Lakshmi Relief', '22K gold', 'Kemp red accents', 'deep repoussé with a matte ground', 1.28, 'Temple'],
  ['Mayura Fan', '22K gold', 'emerald-tone accents', 'engraved fan ribs and polished edges', 1.18, 'Antique'],
  ['Lotus Filigree', '22K gold', 'no stones', 'fine wire filigree with open petals', 0.82, 'Filigree'],
  ['Ruby Petal', '22K gold', 'ruby-tone cabochons', 'beaded bezels with rounded petal edges', 1.12, 'Kemp'],
  ['Pearl Cascade', '18K gold', 'pearl-tone drops', 'linked graduated drops and satin finish', 0.94, 'Pearl'],
  ['Polki Mosaic', '18K gold', 'polki-style clear stones', 'irregular flat settings with a closed back', 1.24, 'Polki'],
  ['Kundan Halo', '22K gold', 'emerald-tone center and clear accents', 'foiled-style layered bezels', 1.21, 'Kundan'],
  ['Lotus Vine', '22K gold', 'no stones', 'hand-chased curling vine engraving', 0.98, 'Nakshi'],
  ['Sapphire Line', '18K gold', 'sapphire-tone accents', 'linear channel settings and brushed gold', 0.88, 'Contemporary'],
  ['Diamond Pavé', '18K gold', 'diamond-style clear accents', 'fine pavé-style surface with polished rims', 0.91, 'Diamond'],
  ['Coral Sunburst', '22K gold', 'coral-tone accents', 'radial fluting and contrasting matte recesses', 1.06, 'South Indian Bridal'],
  ['Navaratna Orbit', '18K gold', 'nine-color gemstone palette', 'alternating round and square bezels', 1.15, 'Gemstone']
] as const;

export const DESIGN_STUDIES: JewelryItem[] = forms.flatMap(([category, form, construction, weight, sizes], fi) =>
  treatments.map(([title, material, stones, finish, factor, collection], ti) => {
    const number = fi * treatments.length + ti + 1;
    const grams = Math.round(weight * factor * 10) / 10;
    return {
      id: `study-${number}`, sku: `SAJ-D${String(number).padStart(3, '0')}`,
      name: `${title} ${form}`, category, subcategory: form,
      priceInr: Math.round((grams * (material === '22K gold' ? 7300 : 6100) + 12000 + ti * 1800) / 100) * 100,
      weightGrams: grams, purity: material, origin: 'Design study',
      craft: `${finish}; ${construction}`, stones, collection,
      tags: [collection, 'Design study', ti % 2 ? 'Everyday' : 'Ceremony'],
      featured: false, availability: 'Made to Order' as const, lengthOptions: sizes,
      demonstration: true,
      description: `A ${form.toLowerCase()} concept built around ${construction}, with ${finish}. The proposed palette uses ${stones}. Dimensions and pricing are illustrative.`,
      symbolism: `Part of the ${collection} design study collection.`
    };
  })
);
