export interface Product {
  id: string;                 // internal id
  slug: string;               // URL-friendly id
  name: string;               // display name
  description: string;        // short description
  priceKsh: number;           // price in KES
  currency?: 'KES' | 'USD';   // optional for future-proofing
  image: string;              // image path or URL
  altText: string;            // accessibility
  category: 'cookies' | 'gummies';
  stock: number;              // inventory available
  thcMg: number;              // THC per unit
  flavor?: string;            // flavor description
  tags?: string[];            // extra metadata
  badge?: 'Best Seller' | 'New Arrival'; // Visual conversion booster
  potency: number;            // Moon Meter (1-10)
  ingredients: string[];      // Ingredients list
}

export const products: Product[] = [
  {
    id: 'c1',
    slug: 'moonlight-macaroons',
    name: 'Moonlight Macaroons',
    description: 'Bake the world a better place with these cosmic delights. Light, fluffy, and perfectly infused.',
    priceKsh: 1200,
    currency: 'KES',
    image: '/file.svg',
    altText: 'Moonlight Macaroons - Cosmic THC Cookies',
    category: 'cookies',
    stock: 50,
    thcMg: 20,
    flavor: 'Vanilla chocolate',
    tags: ['THC', 'chill', 'edible'],
    badge: 'Best Seller',
    potency: 7,
    ingredients: ['Flour', 'Sugar', 'Butter', 'Vanilla Extract', 'THC Distillate', 'Sea Salt'],
  },
  {
    id: 'c2',
    slug: 'midnight-munchies',
    name: 'Midnight Munchies',
    description: 'The only cookies you\'ll want to clear are these. Rich chocolate with a twist that helps you drift off.',
    priceKsh: 1500,
    currency: 'KES',
    image: '/file.svg',
    altText: 'Midnight Munchies - Chocolate THC Cookies',
    category: 'cookies',
    stock: 30,
    thcMg: 25,
    flavor: 'Dark Chocolate',
    tags: ['THC', 'sleepy', 'edible'],
    badge: 'New Arrival',
    potency: 9,
    ingredients: ['Dark Chocolate', 'Cocoa Powder', 'Brown Sugar', 'Egg', 'THC Distillate', 'Espresso Powder'],
  },
  {
    id: 'g1',
    slug: 'green-galaxy-gummies',
    name: 'Green Galaxy Gummies',
    description: 'Stay high-drated and well-baked. Sour apple flavor that hits just right for a social night.',
    priceKsh: 1800,
    currency: 'KES',
    image: '/globe.svg',
    altText: 'Green Galaxy Gummies - Sour apple THC Gummies',
    category: 'gummies',
    stock: 100,
    thcMg: 10,
    flavor: 'Sour apple',
    tags: ['THC', 'gummy', 'party'],
    badge: 'Best Seller',
    potency: 5,
    ingredients: ['Gelatin', 'Apple Juice', 'Citric Acid', 'Corn Syrup', 'THC Distillate', 'Natural Green Color'],
  },
  {
    id: 'g2',
    slug: 'cosmic-cherry-clouds',
    name: 'Cosmic Cherry Clouds',
    description: 'Don\'t worry, be gummy. Sweet cherry bliss that takes you to the moon and back.',
    priceKsh: 2000,
    currency: 'KES',
    image: '/globe.svg',
    altText: 'Cosmic Cherry Clouds - Cherry THC Gummies',
    category: 'gummies',
    stock: 80,
    thcMg: 15,
    flavor: 'Cherry',
    tags: ['THC', 'gummy', 'relaxed'],
    potency: 6,
    ingredients: ['Gelatin', 'Cherry Puree', 'Sugar', 'Citric Acid', 'THC Distillate', 'Beet Juice Color'],
  },
];
