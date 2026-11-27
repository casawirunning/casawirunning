import { Product } from '../types';

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'moncler-black-puffer-vest',
    name: 'Moncler Black Shiny Puffer Vest with Hood',
    brand: 'Moncler',
    category: 'jackets',
    priceMAD: 300,
    image: '/assets/aistudio/image_6f0b1a9e.png',
    isNewDrop: true,
    inStock: true,
    sizes: ['S', 'M', 'L', 'XL', '2XL'],
    colors: [
      {
        name: { fr: 'Noir Brillant', ar: 'أسود لامع', en: 'Shiny Black' },
        hex: '#09090b',
      },
    ],
    description: {
      fr: 'Doudoune sans manches Moncler noir brillant avec capuche intégrée. Légère, chaude et coupe streetwear premium.',
      ar: 'صديرية مونكلير منفوخة باللون الأسود اللامع مع غطاء رأس. خفيفة ودافئة بتصميم ستريت وير فاخر.',
      en: 'Moncler shiny black hooded puffer vest. Lightweight warmth with a sleek urban silhouette.',
    },
    features: {
      fr: ['Finition nylon laqué brillant', 'Capuche ajustable amovible', 'Poches latérales zippées'],
      ar: ['خامة نايلون لامعة مقاومة', 'غطاء رأس مريح', 'جيوب جانبية بسحاب'],
      en: ['Glossy lacquered nylon shell', 'Adjustable hood', 'Zippered side pockets'],
    },
  },
  {
    id: 'under-armour-white-black-tracksuit',
    name: 'Under Armour White & Black Tracksuit Set – Hooded Jacket & Jogger',
    brand: 'Under Armour',
    category: 'jackets',
    priceMAD: 300,
    image: '/assets/aistudio/image_9fad70ab.png',
    isNewDrop: true,
    inStock: true,
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      {
        name: { fr: 'Blanc & Noir', ar: 'أبيض وأسود', en: 'White & Black' },
        hex: '#e4e4e7',
      },
    ],
    description: {
      fr: 'Ensemble survêtement Under Armour veste zippée blanche à capuche et pantalon jogger noir assorti.',
      ar: 'طقم رياضي أندر آرمر مكون من سترة بيضاء بسحاب وغطاء رأس مع سروال رياضي أسود.',
      en: 'Under Armour two-piece tracksuit featuring a crisp white hooded zip jacket and black athletic joggers.',
    },
    features: {
      fr: ['Tissu coupe-vent léger', 'Veste zippée avec capuche', 'Jogger taille élastique avec cordon'],
      ar: ['قماش خفيف مقاوم للرياح', 'سترة بسحاب وغطاء رأس', 'سروال بخصر مطاطي وحبل شد'],
      en: ['Lightweight wind-resistant shell', 'Full-zip hooded jacket', 'Drawcord elastic waist joggers'],
    },
  },
  {
    id: 'nike-phenom-elite-running-pants',
    name: 'Nike Phenom Elite – Pantalon de Running Noir Homme | Collection Sport',
    brand: 'Nike Running',
    category: 'pants',
    priceMAD: 450,
    image: '/assets/aistudio/image_3a253a57.png',
    isNewDrop: true,
    inStock: true,
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      {
        name: { fr: 'Noir Réfléchissant', ar: 'أسود عاكس', en: 'Reflective Black' },
        hex: '#18181b',
      },
    ],
    description: {
      fr: 'Pantalon de running Nike Phenom Elite noir avec bandes réfléchissantes et fermetures zippées aux chevilles.',
      ar: 'سروال الجري نايك فينوم إيليت أسود بأشرطة عاكسة للضوء وسحابات في الجيوب والكاحل.',
      en: 'Nike Phenom Elite black running pants with reflective calf strips, zip pockets, and ankle zippers.',
    },
    features: {
      fr: ['Bandes réfléchissantes de nuit', 'Poches zippées sécurisées', 'Zips aux chevilles pour enfilage facile'],
      ar: ['أشرطة عاكسة للجري الليلي', 'جيوب آمنة بسحاب', 'سحابات في أسفل الساق'],
      en: ['High-visibility reflective strips', 'Secure zip side pockets', 'Zippered ankle cuffs'],
    },
  },
  {
    id: 'nike-waterproof-black-bluegrey-set',
    name: 'Nike Ensemble Imperméable Homme – Veste à Capuche + Pantalon | Noir & Bleu Gris',
    brand: 'Nike',
    category: 'jackets',
    priceMAD: 300,
    image: '/assets/aistudio/image_bc4e941e.png',
    isNewDrop: true,
    inStock: true,
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      {
        name: { fr: 'Noir & Bleu Gris', ar: 'أسود وأزرق رمادي', en: 'Black & Slate Blue' },
        hex: '#334155',
      },
    ],
    description: {
      fr: 'Ensemble imperméable Nike bicolore noir et bleu gris comprenant veste coupe-vent à capuche et pantalon assorti.',
      ar: 'طقم نايك مقاوم للمطر باللون الأسود والأزرق الرمادي، يشمل سترة بغطاء رأس وسروال متناسق.',
      en: 'Nike water-repellent two-tone black and slate blue tracksuit set with hooded windbreaker and matching pants.',
    },
    features: {
      fr: ['Matière déperlante anti-pluie', 'Coupe athlétique confortable', 'Poches zippées pratiques'],
      ar: ['قماش مقاوم للماء والمطر', 'قصة رياضية مريحة', 'جيوب عملية'],
      en: ['Water-repellent shell fabric', 'Athletic comfortable fit', 'Functional side pockets'],
    },
  },
  {
    id: 'nike-tech-fleece-black-set',
    name: 'Nike Tech Fleece – Ensemble Noir avec Veste à Capuche',
    brand: 'Nike Tech Fleece',
    category: 'hoodies',
    priceMAD: 350,
    image: '/assets/aistudio/image_d23d9156.png',
    isNewDrop: true,
    inStock: true,
    sizes: ['S', 'M', 'L', 'XL', '2XL'],
    colors: [
      {
        name: { fr: 'Noir Stealth', ar: 'أسود', en: 'Stealth Black' },
        hex: '#09090b',
      },
    ],
    description: {
      fr: 'Ensemble complet Nike Tech Fleece noir avec veste zippée à chevron signature et jogger assorti.',
      ar: 'طقم نايك تك فليس كامل باللون الأسود مع سترة بسحاب وغطاء رأس وسروال متناسق.',
      en: 'Full black Nike Tech Fleece tracksuit set featuring signature chevron zip hoodie and matching joggers.',
    },
    features: {
      fr: ['Maille Tech Fleece douce et chaude', 'Poche zippée sur la manche', 'Coupe fuselée moderne'],
      ar: ['قماش تك فليس ناعم ودافئ', 'جيب بسحاب على الكم', 'قصة عصرية مريحة'],
      en: ['Soft thermal Tech Fleece knit', 'Bonded sleeve zip pocket', 'Modern tapered fit'],
    },
  },
  {
    id: 'nike-tech-fleece-grey-set',
    name: 'Ensemble Nike Tech Fleece Gris',
    brand: 'Nike Tech Fleece',
    category: 'hoodies',
    priceMAD: 350,
    image: '/assets/aistudio/image_0be05330.png',
    isNewDrop: true,
    inStock: true,
    sizes: ['S', 'M', 'L', 'XL', '2XL'],
    colors: [
      {
        name: { fr: 'Gris Chiné', ar: 'رمادي', en: 'Heather Grey' },
        hex: '#9ca3af',
      },
    ],
    description: {
      fr: 'Ensemble Nike Tech Fleece gris chiné avec détails noirs contrastés, veste à capuche et pantalon jogger.',
      ar: 'طقم نايك تك فليس باللون الرمادي مع تفاصيل سوداء أنيقة، سترة بغطاء رأس وسروال رياضي.',
      en: 'Heather grey Nike Tech Fleece set with contrast black chevron taping, zip hoodie, and joggers.',
    },
    features: {
      fr: ['Tissu Tech Fleece respirant', 'Bandes noires contrastantes', 'Finitions soignées aux poignets'],
      ar: ['قماش تك فليس عالي الجودة', 'خطوط سوداء متباينة', 'أطراف محكمة ومريحة'],
      en: ['Breathable Tech Fleece cotton blend', 'Contrast black seam taping', 'Clean ribbed trims'],
    },
  },
  {
    id: 'nike-emerald-green-gilet',
    name: 'Nike Gilet Sans Manches Homme – Vert Émeraude | Léger & Sportif',
    brand: 'Nike',
    category: 'jackets',
    priceMAD: 500,
    image: '/assets/aistudio/image_a3310f9f.png',
    isNewDrop: true,
    inStock: true,
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      {
        name: { fr: 'Vert Émeraude', ar: 'أخضر زمردي', en: 'Emerald Green' },
        hex: '#10b981',
      },
    ],
    description: {
      fr: 'Gilet sans manches Nike vert émeraude matelassé léger, idéal pour le running et le layering urbain.',
      ar: 'صديرية نايك بدون أكمام باللون الأخضر الزمردي خفيفة الوزن ومناسبة للجري والإطلالات اليومية.',
      en: 'Lightweight quilted Nike men’s sleeveless vest in emerald green, built for running and everyday layering.',
    },
    features: {
      fr: ['Matelassage léger isolant', 'Col montant protecteur', 'Fermeture éclair intégrale'],
      ar: ['تبطين خفيف عازل للبرودة', 'ياقة مرتفعة للحماية', 'سحاب أمامي كامل'],
      en: ['Lightweight quilted insulation', 'Protective stand-up collar', 'Full-length front zip'],
    },
  },
];
