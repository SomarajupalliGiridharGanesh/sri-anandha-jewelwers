import { HERO_IMAGE, JEWELRY_CATALOG } from './catalog';
import type { JewelryItem } from '../types';

export interface JewelleryEdit {
  slug: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  description: string;
  image?: string;
  imageAlt?: string;
  imageIsRender?: boolean;
  tone: string;
  motif: string;
  matches: (item: JewelryItem) => boolean;
}
const photo = (id: string) => JEWELRY_CATALOG.find(p => p.id === id)?.imageUrl;
const findPhoto = (name: string) => JEWELRY_CATALOG.find(p => p.name === name)?.imageUrl;
const words = (pattern: RegExp) => (p: JewelryItem) =>
  pattern.test([p.name, p.craft, p.stones, p.collection, ...(p.tags ?? [])].join(' ').toLowerCase());

export const JEWELLERY_EDITS: JewelleryEdit[] = [
  { slug: 'bridal', title: 'The bridal edit', shortTitle: 'Bridal', subtitle: 'Ceremonial splendour',
    description: 'Layered necklaces, sculptural waist belts and expressive earrings come together in a celebration of South Indian bridal form.',
    image: HERO_IMAGE, imageAlt: 'A gold bridal suite arranged on dark fabric', tone: 'garnet', motif: 'Lotus',
    matches: p => p.category === 'Bridal Sets' || p.tags?.includes('Bridal') === true || p.collection === 'South Indian Bridal' },
  { slug: 'temple', title: 'Temple jewellery', shortTitle: 'Temple', subtitle: 'Sculpted narratives',
    description: 'Architectural collars and relief motifs draw on the visual language of temple ornament, with rhythmic forms and rich colour.',
    image: findPhoto('Temple Kemp Addigai Choker'), imageAlt: 'Temple-inspired Kemp collar study', tone: 'bronze', motif: 'Mandala',
    matches: words(/temple/) },
  { slug: 'antique', title: 'Antique gold', shortTitle: 'Antique gold', subtitle: 'A softened lustre',
    description: 'Coin links, chased surfaces and warm antique finishes bring a quiet depth to traditional gold silhouettes.',
    image: photo('kasu-mala-lakshmi'), imageAlt: 'A sculpted coin necklace study', tone: 'bronze', motif: 'Coin',
    matches: words(/antique|coin|kasu/) },
  { slug: 'kundan', title: 'Kundan jewellery', shortTitle: 'Kundan', subtitle: 'Layered settings',
    description: 'Layered bezels and luminous colour define these setting studies, from close collars to delicate pendants.',
    image: findPhoto('Kundan Halo Short Necklace'), imageAlt: 'Kundan-inspired short necklace, 3D concept render', imageIsRender: true,
    tone: 'garnet', motif: 'Bezel', matches: words(/kundan/) },
  { slug: 'polki', title: 'Polki jewellery', shortTitle: 'Polki', subtitle: 'Irregular brilliance',
    description: 'Explore design studies that pair irregular, flat-set stones with intricate gold framing.',
    image: findPhoto('Polki Mosaic Choker'), imageAlt: 'Polki-inspired choker, 3D concept render', imageIsRender: true,
    tone: 'indigo', motif: 'Facet', matches: words(/polki/) },
  { slug: 'contemporary', title: 'Contemporary forms', shortTitle: 'Contemporary', subtitle: 'A modern proportion',
    description: 'Clean lines, brushed surfaces and compact settings reinterpret familiar materials for everyday wear.',
    image: findPhoto('Sapphire Line Short Necklace'), imageAlt: 'Contemporary necklace, 3D concept render', imageIsRender: true,
    tone: 'slate', motif: 'Line', matches: words(/contemporary/) },
  { slug: 'diamond', title: 'Diamond studies', shortTitle: 'Diamond', subtitle: 'Light and precision',
    description: 'Explore clear-stone and pavé-inspired design proposals with a focus on light, proportion and fine settings.',
    image: findPhoto('Diamond Pavé Engagement Ring'), imageAlt: 'Diamond-inspired ring, 3D concept render', imageIsRender: true,
    tone: 'slate', motif: 'Facet', matches: words(/diamond/) },
  { slug: 'pearl', title: 'Pearl studies', shortTitle: 'Pearl', subtitle: 'Soft luminosity',
    description: 'Graduated drops and soft tonal accents bring movement to necklaces, earrings and other ornaments.',
    image: findPhoto('Pearl Cascade Jhumka'), imageAlt: 'Pearl-inspired jhumkas, 3D concept render', imageIsRender: true,
    tone: 'ivory', motif: 'Pearl', matches: words(/pearl/) },
  { slug: 'traditional', title: 'South Indian heritage', shortTitle: 'South Indian', subtitle: 'A familiar language',
    description: 'From jasmine-bud forms to the sweep of a long mala, discover the silhouettes that shape this regional edit.',
    image: findPhoto('Thanjavur Manga Mala'), imageAlt: 'A South Indian mango-motif necklace study', tone: 'bronze', motif: 'Mango',
    matches: p => p.tags?.includes('Heritage') === true || p.collection === 'South Indian Bridal' || words(/nakshi|mullai/)(p) }
];
export const findEdit = (slug: string) => JEWELLERY_EDITS.find(edit => edit.slug === slug);
