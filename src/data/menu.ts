export interface CoffeeItem {
  id: string;
  name: string;
  category: 'espresso' | 'artisan' | 'cold' | 'pastry';
  price: number;
  description: string;
  rating: number;
  roast: 'Light' | 'Medium' | 'Dark';
  notes: string[];
  image: string;
  isPopular?: boolean;
}

export const MENU_ITEMS: CoffeeItem[] = [
  {
    id: '1',
    name: 'Artisan Latte Heart',
    category: 'artisan',
    price: 4.80,
    description: 'Freshly pulled double ristretto topped with velvety microfoam poured into intricate heart latte art.',
    rating: 4.9,
    roast: 'Medium',
    notes: ['Caramel', 'Hazelnut', 'Silky Milk'],
    image: '/hero-coffee.jpg',
    isPopular: true
  },
  {
    id: '2',
    name: 'Single Origin Espresso Crema',
    category: 'espresso',
    price: 3.50,
    description: 'Golden crema crowned shot extracted from high-altitude Ethiopian Yirgacheffe beans.',
    rating: 5.0,
    roast: 'Dark',
    notes: ['Dark Cocoa', 'Citrus Peel', 'Brown Sugar'],
    image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=600&q=80',
    isPopular: true
  },
  {
    id: '3',
    name: 'Velvet Flat White',
    category: 'artisan',
    price: 4.50,
    description: 'Expertly steamed whole milk folded gracefully over twin espresso shots for a rich, bold mouthfeel.',
    rating: 4.8,
    roast: 'Medium',
    notes: ['Molasses', 'Almond', 'Cream'],
    image: 'https://images.unsplash.com/photo-1577968897966-3d4325b36b61?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: '4',
    name: 'Cold Drip Nitro Reserve',
    category: 'cold',
    price: 5.50,
    description: 'Slow-dripped for 18 hours through chilled volcanic stone filters and infused with nitrogen foam.',
    rating: 4.9,
    roast: 'Dark',
    notes: ['Smoked Vanilla', 'Black Cherry', 'Malt'],
    image: 'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?auto=format&fit=crop&w=600&q=80',
    isPopular: true
  },
  {
    id: '5',
    name: 'Spanish Cinnamon Cortado',
    category: 'espresso',
    price: 4.20,
    description: 'Equal parts dense espresso and warm silky milk dusted with organic Ceylon roasted cinnamon.',
    rating: 4.7,
    roast: 'Dark',
    notes: ['Warm Spice', 'Toasted Oak', 'Vanilla'],
    image: 'https://images.unsplash.com/photo-1534778101976-62847782c213?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: '6',
    name: 'Belgian Mocha Chocolat',
    category: 'artisan',
    price: 5.20,
    description: 'Melted 70% Single Estate Callebaut dark chocolate blended with espresso and whipped chantilly.',
    rating: 4.9,
    roast: 'Medium',
    notes: ['Bittersweet Cocoa', 'Cream', 'Espresso'],
    image: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: '7',
    name: 'Iced Honey Almond Macchiato',
    category: 'cold',
    price: 5.40,
    description: 'Layered chilled almond milk, wild forest honey drizzle, and concentrated espresso over crystalline ice.',
    rating: 4.8,
    roast: 'Light',
    notes: ['Honey blossom', 'Nutty', 'Sweet finish'],
    image: 'https://images.unsplash.com/photo-1517256064527-09c73fc73e38?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: '8',
    name: 'Artisan Butter Croissant',
    category: 'pastry',
    price: 3.90,
    description: 'Triple laminated French pastry baked fresh every morning with pure Normandy butter.',
    rating: 4.9,
    roast: 'Light',
    notes: ['Flaky', 'Golden Crust', 'Buttery'],
    image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=600&q=80'
  }
];
