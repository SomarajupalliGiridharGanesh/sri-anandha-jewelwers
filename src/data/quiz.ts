import { QuizQuestion } from '../types';

export const QUIZ_PASS_SCORE = 4;
export const QUIZ_DISCOUNT_PERCENT = 10;

export const JEWELRY_QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q1-kasu-mala',
    question: 'What defines the unmistakable silhouette of a traditional South Indian Kasu Mala?',
    options: [
      'A row of overlapping gold coins, often embossed with Goddess Lakshmi',
      'Interlocking braided silver chains with turquoise drops',
      'A single solitaire diamond suspended from a velvet ribbon',
      'Square enamelled gold tiles depicting celestial maps'
    ],
    correctIndex: 0,
    explanation:
      '“Kasu” translates to coin in Tamil and Telugu. A Kasu Mala arranges delicately stamped gold coins side by side so they cascade smoothly over bridal silk.',
    heritageNote: 'Coins traditionally invoke prosperity and are handed down across generations.'
  },
  {
    id: 'q2-kemp-stones',
    question: 'Which hallmark gemstone pairing gives South Indian Temple jewelry its classic rich contrast?',
    options: [
      'Pale amethyst and smoky quartz',
      'Deep crimson Kemp rubies and lush emerald green accents',
      'Bright cobalt sapphires and black onyx',
      'Opal cabochons and coral beads'
    ],
    correctIndex: 1,
    explanation:
      'Kemp (deep red cabochon) rubies set beside green emerald accents echo temple architecture and stand out vividly against woven Kanjeevaram zari.',
    heritageNote: 'Originating in the Chola and Pandya eras, Kemp setting remains signature to Nagercoil craft.'
  },
  {
    id: 'q3-oddiyanam',
    question: 'Where is a bridal Oddiyanam (also called Vaddanam) traditionally worn during a wedding ceremony?',
    options: [
      'Across the forehead along the hair parting',
      'Encircling the upper right arm',
      'Around the waist to secure and accent the Kanjeevaram saree pleats',
      'At the ankle paired with silver bells'
    ],
    correctIndex: 2,
    explanation:
      'The Oddiyanam is an heirloom waist belt anchored by a sculptural central medallion (frequently Gajalakshmi or peacocks) that holds the bridal drape gracefully in place.',
    heritageNote: 'Modern adjustable chains allow one heirloom piece to fit across multiple generations.'
  },
  {
    id: 'q4-nakshi',
    question: 'What does the traditional goldsmithing term “Nakshi” describe?',
    options: [
      'Deep hand-embossed relief carving created with fine chisels and pitch',
      'Machine-stamped hollow tubing dipped in rhodium plating',
      'Applying opaque glass enamel over flat copper sheets',
      'Stretching thin gold wire into open geometric cages'
    ],
    correctIndex: 0,
    explanation:
      'Nakshi (repoussé and chasing) involves hammering 22K gold sheets from behind over warm lac pitch, then sculpting intricate deities, peacocks, and lotus petals from the front.',
    heritageNote: 'A single Nakshi bridal kada pair can take master artisans over 180 hours to finish.'
  },
  {
    id: 'q5-mullai-arumbu',
    question: 'The delicate tapered motifs of a classic Mullai Arumbu necklace are inspired by what?',
    options: [
      'Ocean shells harvested along the Coromandel coast',
      'Unopened buds of fragrant Madurai jasmine flowers',
      'Flame shapes from brass temple oil lamps',
      'Peacock crest feathers in monsoon bloom'
    ],
    correctIndex: 1,
    explanation:
      '“Mullai” refers to jasmine and “Arumbu” means bud. Each graduated gold segment mirrors the calm curve of freshly woven jasmine garlands worn by South Indian brides.',
    heritageNote: 'Often layered between a close Addigai choker and a long Manga Mala.'
  }
];
