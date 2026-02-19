export type View = 'home' | 'story' | 'recipes' | 'merch' | 'contact';

export interface CartItem {
  cartId: string; // Unique ID for the cart entry
  id: string;     // Product ID
  name: string;
  price: number;
  image: string;
  quantity: number;
}

export interface Flavor {
  id: string;
  name: string;
  subTitle: string;
  description: string;
  price: string;
  colorTheme: {
    background: string; // Tailwind bg class
    accent: string;
    text: string;
  };
  assets: {
    mainBowl: string;
    sideBowlTopLeft: string;
    sideBowlTopRight: string;
    decorLeft: string;
    decorRight: string;
  };
}

export interface Recipe {
  id: string;
  title: string;
  description: string;
  image: string;
  time: string;
  difficulty: string;
}

export interface MerchItem {
  id: string;
  name: string;
  price: number;
  image: string;
  category: string;
}