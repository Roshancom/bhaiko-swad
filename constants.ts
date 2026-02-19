import { Flavor, Recipe, MerchItem } from './types';

// REPLACE THIS URL WITH YOUR UPLOADED IMAGE PATH (e.g., '/assets/mascot.png')
export const MASCOT_IMAGE = '/assets/logo.png';

export const FLAVORS: Flavor[] = [
  {
    id: 'steam-momo',
    name: 'STEAM MOMO',
    subTitle: 'The Crowd Favorite',
    description: 'Juicy minced meat dumplings wrapped in thin dough, steamed to perfection and served with our signature spicy tomato achar.',
    price: '$6.50',
    colorTheme: {
      background: 'from-[#8a1c1c] to-[#450a0a]',
      accent: 'bg-[#ff4d4d]',
      text: 'text-red-100',
    },
    assets: {
      mainBowl: '/images/steam-momo.png',
      sideBowlTopLeft: 'https://images.unsplash.com/photo-1541544744-375cf06f7618?w=400&auto=format&fit=crop&q=80', // Spicy Momo Sauce
      sideBowlTopRight: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=400&auto=format&fit=crop&q=80', // Aloo Chop
      decorLeft: 'https://images.unsplash.com/photo-1596450503043-4e3663a88679?w=400&auto=format&fit=crop&q=80',
      decorRight: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400&auto=format&fit=crop&q=80',
    },
  },
  {
    id: 'chowmein',
    name: 'CHOWMEIN',
    subTitle: 'Wok Tossed Goodness',
    description: 'Stir-fried noodles with crunchy vegetables, savory soy sauce, and your choice of buff or chicken. A street staple.',
    price: '$5.50',
    colorTheme: {
      background: 'from-[#6b4c1e] to-[#2e1d05]',
      accent: 'bg-[#fbbf24]',
      text: 'text-yellow-100',
    },
    assets: {
      mainBowl: '/images/chowmein.png',
      sideBowlTopLeft: 'https://images.unsplash.com/photo-1552611052-33e04de081de?w=400&auto=format&fit=crop&q=80', // Laphing
      sideBowlTopRight: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400&auto=format&fit=crop&q=80', // Samosa
      decorLeft: 'https://images.unsplash.com/photo-1623341214825-9f4f963727da?w=400&auto=format&fit=crop&q=80',
      decorRight: 'https://images.unsplash.com/photo-1516685018646-549198525c1b?w=400&auto=format&fit=crop&q=80',
    },
  },
  {
    id: 'chatpatey',
    name: 'CHAT PATEY',
    subTitle: 'Explosion of Flavors',
    description: 'A tangy, spicy, and crunchy mix of puffed rice, instant noodles, fresh onions, chili, and lemon juice.',
    price: '$3.00',
    colorTheme: {
      background: 'from-[#9a3412] to-[#431407]',
      accent: 'bg-[#f97316]',
      text: 'text-orange-100',
    },
    assets: {
      mainBowl: '/images/chatpatey.jpg',
      sideBowlTopLeft: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=400&auto=format&fit=crop&q=80', // Aloo Chop
      sideBowlTopRight: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400&auto=format&fit=crop&q=80', // Samosa
      decorLeft: 'https://images.unsplash.com/photo-1626804475297-411d0c175399?w=400&auto=format&fit=crop&q=80',
      decorRight: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?w=400&auto=format&fit=crop&q=80',
    },
  },
  {
    id: 'sekuwa',
    name: 'SEKUWA',
    subTitle: 'Smoked Perfection',
    description: 'Traditional Nepalese meat skewers, marinated in natural spices and roasted over a natural wood fire.',
    price: '$7.00',
    colorTheme: {
      background: 'from-[#422006] to-[#1a0b01]',
      accent: 'bg-[#d97706]',
      text: 'text-amber-100',
    },
    assets: {
      mainBowl: '/images/sekuwa.jpg',
      sideBowlTopLeft: 'https://images.unsplash.com/photo-1606756790138-7c1341253a5c?w=400&auto=format&fit=crop&q=80', // Kathi Roll
      sideBowlTopRight: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&auto=format&fit=crop&q=80', // Buff Burger
      decorLeft: 'https://images.unsplash.com/photo-1626132647523-66f5bf380027?w=400&auto=format&fit=crop&q=80',
      decorRight: 'https://images.unsplash.com/photo-1597484661643-2f5fef640dd1?w=400&auto=format&fit=crop&q=80',
    },
  },
  {
    id: 'thakali-khana',
    name: 'THAKALI KHANA',
    subTitle: 'The Ultimate Feast',
    description: 'The ultimate Nepalese feast. A balanced set featuring long-grain rice, traditional lentil soup, seasonal vegetables, spicy pickles, and our signature slow-cooked curry.',
    price: '$12.50',
    colorTheme: {
      background: 'from-[#451a03] to-[#1a0b01]',
      accent: 'bg-[#b45309]',
      text: 'text-amber-100',
    },
    assets: {
      mainBowl: '/images/thakali.png',
      sideBowlTopLeft: 'https://images.unsplash.com/photo-1541544744-375cf06f7618?w=400&auto=format&fit=crop&q=80', // Spicy Momo Sauce
      sideBowlTopRight: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=400&auto=format&fit=crop&q=80', // Aloo Chop
      decorLeft: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=400&auto=format&fit=crop&q=80',
      decorRight: 'https://images.unsplash.com/photo-1550950158-d0d960dff51b?w=400&auto=format&fit=crop&q=80',
    },
  },
];

export const RECIPES: Recipe[] = [
  {
    id: 'r1',
    title: 'Aloo Chop',
    description: 'Spiced potato fritters battered in chickpea flour and deep-fried until golden.',
    image: '/images/aloo-chop.png',
    time: '20 min',
    difficulty: 'Easy'
  },
  {
    id: 'r2',
    title: 'Laphing',
    description: 'Cold, spicy mung bean noodles with a savory soy-vinegar sauce. A Tibetan classic.',
    image: '/images/laphing.jpg',
    time: '15 min',
    difficulty: 'Medium'
  },
  {
    id: 'r3',
    title: 'Samosa',
    description: 'Crispy pastry pockets filled with spiced potatoes and peas.',
    image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=800&auto=format&fit=crop&q=80',
    time: '45 min',
    difficulty: 'Medium'
  },
  {
    id: 'r4',
    title: 'Kathi Roll',
    description: 'Skewered roasted kebabs wrapped in a paratha bread with onions and chutney.',
    image: '/images/kathi-roll.jpg',
    time: '30 min',
    difficulty: 'Medium'
  },
  {
    id: 'r5',
    title: 'Buff Burger',
    description: 'Juicy buffalo meat patty with local spices, cheese, and grilled onions.',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800&auto=format&fit=crop&q=80',
    time: '25 min',
    difficulty: 'Easy'
  },
  {
    id: 'r6',
    title: 'Spicy Momo Sauce',
    description: 'The secret sesame and tomato achar recipe to go with your dumplings.',
    image: 'https://images.unsplash.com/photo-1541544744-375cf06f7618?w=800&auto=format&fit=crop&q=80',
    time: '10 min',
    difficulty: 'Easy'
  }
];

export const MERCH: MerchItem[] = [
  {
    id: 'm1',
    name: 'Bhaiko Hoodie',
    price: 45.00,
    category: 'Apparel',
    image: 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?w=800&auto=format&fit=crop&q=80'
  },
  {
    id: 'm2',
    name: 'Clay Curd Bowl',
    price: 18.50,
    category: 'Kitchenware',
    image: 'https://images.unsplash.com/photo-1610701596007-11502861dcfa?w=800&auto=format&fit=crop&q=80'
  },
  {
    id: 'm3',
    name: 'Bamboo Steamer',
    price: 35.00,
    category: 'Utensils',
    image: 'https://images.unsplash.com/photo-1584269619934-1188448eb3a6?w=800&auto=format&fit=crop&q=80'
  },
  {
    id: 'm4',
    name: 'Spice Tote Bag',
    price: 22.00,
    category: 'Accessories',
    image: 'https://images.unsplash.com/photo-1597484661643-2f5fef640dd1?w=800&auto=format&fit=crop&q=80'
  },
  {
    id: 'm5',
    name: 'Momo Pin Set',
    price: 12.00,
    category: 'Collectibles',
    image: 'https://images.unsplash.com/photo-1617134091662-7e9b0475cb39?w=800&auto=format&fit=crop&q=80'
  },
  {
    id: 'm6',
    name: 'Street Cap',
    price: 25.00,
    category: 'Apparel',
    image: 'https://images.unsplash.com/photo-1588850561407-ed78c282e89f?w=800&auto=format&fit=crop&q=80'
  }
];