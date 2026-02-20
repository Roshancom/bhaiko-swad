import { Flavor, Recipe, MerchItem } from './types';

export const MASCOT_IMAGE = '/assets/logo.png';

export const FLAVORS: Flavor[] = [
  {
    id: 'steam-momo',
    name: 'STEAM MOMO',
    subTitle: 'The Crowd Favorite',
    description: 'Juicy minced meat dumplings wrapped in thin dough, steamed to perfection and served with our signature spicy tomato achar.',
    price: 'Rs. 250',
    prepTime: '20 mins',
    difficulty: 'Medium',
    recipe: {
      ingredients: [
        '500g Minced Meat (Chicken/Buff)',
        '2 cups All-purpose Flour',
        '1 cup Finely chopped Onion',
        '2 tbsp Ginger-Garlic paste',
        '1 tsp Momo Masala',
        'Salt and Pepper to taste',
        '2 tbsp Vegetable Oil'
      ],
      instructions: [
        'Knead the flour with water to make a smooth, firm dough. Let it rest for 30 minutes.',
        'In a bowl, mix minced meat, chopped onions, ginger-garlic paste, momo masala, oil, salt, and pepper.',
        'Divide the dough into small balls and roll them into thin circles.',
        'Place a spoonful of meat mixture in the center and pleat the edges to seal.',
        'Steam the momos in a greased steamer for 15-20 minutes until the dough is translucent.',
        'Serve hot with spicy tomato achar.'
      ]
    },
    colorTheme: {
      background: 'from-[#8a1c1c] to-[#450a0a]',
      accent: 'bg-[#ff4d4d]',
      text: 'text-red-100',
    },
    assets: {
      mainBowl: '/images/steam-momo.png',
      sideBowlTopLeft: '/images/20200413_211422-1-1.webp', // Spicy Momo Sauce
      sideBowlTopRight: '/images/aloo-chop.png',
      decorLeft: '/images/sekuwa.jpg',
      decorRight: '/images/chatpatey.jpg',
    },
  },
  {
    id: 'laphing',
    name: 'LAPHING',
    subTitle: 'Spicy Tibetan Soul',
    description: 'Cold, spicy mung bean noodles with a savory soy-vinegar sauce and chili oil. A refreshing burst of Himalayan street flavor.',
    price: 'Rs. 150',
    prepTime: '15 mins',
    difficulty: 'Medium',
    recipe: {
      ingredients: [
        '1 cup Mung Bean Starch',
        '2 cups Water',
        '2 tbsp Soy Sauce',
        '1 tbsp Vinegar',
        '2 tbsp Chili Oil',
        '1 tsp Minced Garlic',
        'Fresh Cilantro'
      ],
      instructions: [
        'Mix mung bean starch and water. Cook over low heat, stirring constantly until thick and clear.',
        'Pour into a flat tray and let it cool completely until it sets into a firm jelly.',
        'Slice the jelly into long noodles or sheets.',
        'Whisk together soy sauce, vinegar, garlic, and chili oil for the sauce.',
        'Toss the noodles with the sauce and garnish with cilantro and extra chili oil if desired.',
        'Serve cold for the best street-style experience.'
      ]
    },
    colorTheme: {
      background: 'from-[#d97706] to-[#78350f]',
      accent: 'bg-[#fbbf24]',
      text: 'text-yellow-100',
    },
    assets: {
      mainBowl: '/images/laphing.jpg',
      sideBowlTopLeft: '/images/20200413_211422-1-1.webp', // Spicy Momo Sauce
      sideBowlTopRight: '/images/aloo-chop.png',
      decorLeft: '/images/steam-momo.png',
      decorRight: '/images/chowmein.png',
    },
  },
  {
    id: 'chowmein',
    name: 'CHOWMEIN',
    subTitle: 'Wok Tossed Goodness',
    description: 'Stir-fried noodles with crunchy vegetables, savory soy sauce, and your choice of buff or chicken. A street staple.',
    price: 'Rs. 200',
    prepTime: '15 mins',
    difficulty: 'Easy',
    recipe: {
      ingredients: [
        '250g Flat Noodles',
        '1 cup Shredded Cabbage',
        '1/2 cup Sliced Carrots',
        '1/2 cup Sliced Bell Peppers',
        '3 tbsp Soy Sauce',
        '1 tbsp Vinegar',
        '1 tbsp Chili Sauce',
        '1/2 tsp Salt'
      ],
      instructions: [
        'Boil noodles until al-dente, then drain and toss with a little oil.',
        'Heat a wok at high temperature and add oil.',
        'Stir-fry vegetables (cabbage, carrots, peppers) for 2 minutes until slightly softened but crunchy.',
        'Add the noodles and toss vigorously.',
        'Add soy sauce, vinegar, chili sauce, and salt.',
        'Stir-fry for another 3 minutes on high heat and serve while piping hot.'
      ]
    },
    colorTheme: {
      background: 'from-[#6b4c1e] to-[#2e1d05]',
      accent: 'bg-[#fbbf24]',
      text: 'text-yellow-100',
    },
    assets: {
      mainBowl: '/images/chowmein.png',
      sideBowlTopLeft: '/images/laphing.jpg',
      sideBowlTopRight: '/images/steam-momo.png',
      decorLeft: '/images/aloo-chop.png',
      decorRight: '/images/chatpatey.jpg',
    },
  },
  {
    id: 'chatpatey',
    name: 'CHAT PATEY',
    subTitle: 'Explosion of Flavors',
    description: 'A tangy, spicy, and crunchy mix of puffed rice, instant noodles, fresh onions, chili, and lemon juice.',
    price: 'Rs. 100',
    prepTime: '5 mins',
    difficulty: 'Easy',
    recipe: {
      ingredients: [
        '2 cups Puffed Rice (Bhui)',
        '1 packet Instant Noodles (crushed)',
        '1 medium Onion (chopped)',
        '1 Tomato (chopped)',
        '2 Green Chilies',
        '1 tbsp Lemon Juice',
        '1 tsp Chaat Masala',
        'Boiled Potatoes (optional)'
      ],
      instructions: [
        'In a large bowl, combine puffed rice and crushed instant noodles.',
        'Add chopped onions, tomatoes, chilies, and boiled potato chunks.',
        'Sprinkle chaat masala and salt.',
        'Drizzle lemon juice over the mixture.',
        'Toss quickly to mix everything well. Serve immediately before it gets soggy.'
      ]
    },
    colorTheme: {
      background: 'from-[#9a3412] to-[#431407]',
      accent: 'bg-[#f97316]',
      text: 'text-orange-100',
    },
    assets: {
      mainBowl: '/images/chatpatey.jpg',
      sideBowlTopLeft: '/images/aloo-chop.png',
      sideBowlTopRight: '/images/20200413_211422-1-1.webp',
      decorLeft: '/images/laphing.jpg',
      decorRight: '/images/sekuwa.jpg',
    },
  },
  {
    id: 'sekuwa',
    name: 'SEKUWA',
    subTitle: 'Smoked Perfection',
    description: 'Traditional Nepalese meat skewers, marinated in natural spices and roasted over a natural wood fire.',
    price: 'Rs. 450',
    prepTime: '25 mins',
    difficulty: 'Hard',
    recipe: {
      ingredients: [
        '500g Sliced Meat (Goat/Lamb/Pork)',
        '2 tbsp Ginger-Garlic paste',
        '1 tsp Cumin Powder',
        '1 tsp Coriander Powder',
        '1/2 tsp Turmeric',
        '1/2 cup Mustard Oil',
        'Szechuan Pepper (Timmur) to taste'
      ],
      instructions: [
        'Marinate the meat slices with all spices, mustard oil, and ginger-garlic paste. Leave for at least 4 hours.',
        'Prepare a charcoal or wood fire grill.',
        'Skewer the meat tightly.',
        'Roast the skewers over the fire, turning frequently to prevent burning.',
        'Baste with mustard oil occasionally for extra flavor.',
        'Cook until the meat is tender and has a smoky charred finish.'
      ]
    },
    colorTheme: {
      background: 'from-[#422006] to-[#1a0b01]',
      accent: 'bg-[#d97706]',
      text: 'text-amber-100',
    },
    assets: {
      mainBowl: '/images/sekuwa.jpg',
      sideBowlTopLeft: '/images/kathi-roll.jpg',
      sideBowlTopRight: '/images/chowmein.png',
      decorLeft: '/images/steam-momo.png',
      decorRight: '/images/aloo-chop.png',
    },
  },
  {
    id: 'thakali-khana',
    name: 'THAKALI KHANA',
    subTitle: 'The Ultimate Feast',
    description: 'The ultimate Nepalese feast. A balanced set featuring long-grain rice, traditional lentil soup, seasonal vegetables, spicy pickles, and our signature slow-cooked curry.',
    price: 'Rs. 650',
    prepTime: '40 mins',
    difficulty: 'Hard',
    recipe: {
      ingredients: [
        '2 cups Basmati Rice',
        '1 cup Black Lentils (Dal)',
        '300g Chicken or Mutton Curry',
        '1 cup Saag (Spinach)',
        'Gundruk Achar',
        'Ghee (Clarified Butter)'
      ],
      instructions: [
        'Cook the rice separately until fluffy.',
        'Prepare the black dal with ghee, fried jimbu (Himalayan herb), and garlic.',
        'Cook your meat curry with traditional spices until slow-cooked and tender.',
        'Stir-fry fresh seasonal greens with garlic and chilies.',
        'Prepare small servings of various achars (pickles).',
        'Serve everything together on a large platter with a dollop of ghee on the rice.'
      ]
    },
    colorTheme: {
      background: 'from-[#451a03] to-[#1a0b01]',
      accent: 'bg-[#b45309]',
      text: 'text-amber-100',
    },
    assets: {
      mainBowl: '/images/thakali.png',
      sideBowlTopLeft: '/images/20200413_211422-1-1.webp',
      sideBowlTopRight: '/images/aloo-chop.png',
      decorLeft: '/images/laphing.jpg',
      decorRight: '/images/sekuwa.jpg',
    },
  },
];

export const RECIPES: Recipe[] = [
  {
    id: 'r1',
    title: 'Aloo Chop',
    description: 'Spiced potato fritters battered in chickpea flour and deep-fried until golden.',
    image: '/images/aloo-chop.png',
    price: 60,
    time: '20 min',
    difficulty: 'Easy'
  },
  {
    id: 'r2',
    title: 'Laphing',
    description: 'Cold, spicy mung bean noodles with a savory soy-vinegar sauce. A Tibetan classic.',
    image: '/images/laphing.jpg',
    price: 150,
    time: '15 min',
    difficulty: 'Medium'
  },
  {
    id: 'r3',
    title: 'Samosa',
    description: 'Crispy pastry pockets filled with spiced potatoes and peas.',
    image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=800&auto=format&fit=crop&q=80',
    price: 50,
    time: '45 min',
    difficulty: 'Medium'
  },
  {
    id: 'r4',
    title: 'Kathi Roll',
    description: 'Skewered roasted kebabs wrapped in a paratha bread with onions and chutney.',
    image: '/images/kathi-roll.jpg',
    price: 250,
    time: '30 min',
    difficulty: 'Medium'
  },
  {
    id: 'r5',
    title: 'Buff Burger',
    description: 'Juicy buffalo meat patty with local spices, cheese, and grilled onions.',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800&auto=format&fit=crop&q=80',
    price: 350,
    time: '25 min',
    difficulty: 'Easy'
  },
  {
    id: 'r6',
    title: 'Spicy Momo Sauce',
    description: 'The secret sesame and tomato achar recipe to go with your dumplings.',
    image: '/images/20200413_211422-1-1.webp',
    price: 80,
    time: '10 min',
    difficulty: 'Easy'
  }
];

export const MERCH: MerchItem[] = [
  {
    id: 'm1',
    name: 'Himalayan Trekking Poles',
    price: 2500,
    category: 'Equipment',
    image: 'https://images.unsplash.com/photo-1551632811-561732d1e306?w=800&auto=format&fit=crop&q=80'
  },
  {
    id: 'm2',
    name: 'Bhaiko Peak Windbreaker',
    price: 4800,
    category: 'Apparel',
    image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=800&auto=format&fit=crop&q=80'
  },
  {
    id: 'm3',
    name: 'High-Altitude Sleeping Bag',
    price: 12000,
    category: 'Camping',
    image: 'https://images.unsplash.com/photo-1517641281043-a09312f07227?w=800&auto=format&fit=crop&q=80'
  },
  {
    id: 'm4',
    name: 'EBC Edition Backpack',
    price: 8500,
    category: 'Equipment',
    image: 'https://images.unsplash.com/photo-1553062407-98eeb94c6a62?w=800&auto=format&fit=crop&q=80'
  },
  {
    id: 'm5',
    name: 'Merino Trekking Socks',
    price: 1200,
    category: 'Apparel',
    image: 'https://images.unsplash.com/photo-1582966298438-641ff5097bc7?w=800&auto=format&fit=crop&q=80'
  },
  {
    id: 'm6',
    name: 'Bhaiko Insulated Bottle',
    price: 1800,
    category: 'Accessories',
    image: 'https://images.unsplash.com/photo-1602143307185-84e0c84dd2e3?w=800&auto=format&fit=crop&q=80'
  }
];