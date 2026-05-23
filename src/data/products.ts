export interface ProductVariant {
  id: string;
  packSize: '500ml' | '6pk' | 'keg';
  price: number;
  inventoryCount: number;
}

export interface ProductSKU {
  id: string; // Base ID for the flavor
  name: string;
  description: {
    taste: string;
    benefit: string;
    ritual: string;
  };
  color: string;
  image: string;
  benefit: 'Focus' | 'Glow' | 'Digest';
  batchStatus: {
    daysInPrimary: number;
    bottlingDate: string;
    totalBottles: number;
  };
  variants: ProductVariant[];
  wholesale?: {
    case12Price: number;
    case6Price: number;
    kegAvailable: boolean;
    moq: number;
    inventory: {
      ready: number;
      maturing: number;
      nextReadyDate: string;
    }
  };
}

export const PRODUCTS: ProductSKU[] = [
  {
    id: 'hibiscus-strawberry',
    name: 'Hibiscus & Strawberry',
    description: {
      taste: 'A moment of creative pause. "For when your mind is buzzing and you need a burst of bright, juicy clarity. Steep yourself in a sunset-hued glass of this blend—a vibrant companion to your morning journaling, a sketch break, or simply watching the city move from your window."',
      benefit: 'Antioxidant-rich glow. A botanical infusion designed to brighten your complexion.',
      ritual: 'Your moment, brewed. Best enjoyed at golden hour.'
    },
    color: '#FF6B6B',
    image: '/products/hibiscus-strawberry.png',
    benefit: 'Glow',
    batchStatus: {
      daysInPrimary: 12,
      bottlingDate: '2024-05-15',
      totalBottles: 48
    },
    variants: [
      { id: 'hibiscus-strawberry-500ml', packSize: '500ml', price: 250, inventoryCount: 25 },
      { id: 'hibiscus-strawberry-6pk', packSize: '6pk', price: 1200, inventoryCount: 15 },
    ],
    wholesale: {
      case12Price: 2400,
      case6Price: 1600,
      kegAvailable: false,
      moq: 2,
      inventory: {
        ready: 4,
        maturing: 20,
        nextReadyDate: '2024-05-22'
      }
    }
  },
  {
    id: 'mango-basil',
    name: 'Mango & Basil',
    description: {
      taste: 'Fuel for the forward momentum. "When your to-do list is a challenge you can\'t wait to conquer. The lush sweetness of mango meets the crisp, herbaceous focus of basil—your crisp, herbal co-pilot for powering through deep work, your post-workout cool-down, or pre-presentation prep."',
      benefit: 'Digestive harmony. A living ferment that supports gut health.',
      ritual: 'Best served ice-cold after a midday yoga session.'
    },
    color: '#FFD93D',
    image: '/products/mango-basil.png',
    benefit: 'Digest',
    batchStatus: {
      daysInPrimary: 9,
      bottlingDate: '2024-05-12',
      totalBottles: 36
    },
    variants: [
      { id: 'mango-basil-500ml', packSize: '500ml', price: 250, inventoryCount: 40 },
      { id: 'mango-basil-6pk', packSize: '6pk', price: 1200, inventoryCount: 20 },
    ],
    wholesale: {
      case12Price: 2400,
      case6Price: 1600,
      kegAvailable: true,
      moq: 2,
      inventory: {
        ready: 8,
        maturing: 15,
        nextReadyDate: '2024-05-18'
      }
    }
  },
  {
    id: 'lemon-ginger',
    name: 'Lemon & Ginger',
    description: {
      taste: 'Ritual of resilience. "For mornings that demand you show up, or for a gentler reset after a long day. This blend’s bright, sharp zest and warming kick is a daily reset button—bold enough for your morning routine, comforting enough for evening wind-down."',
      benefit: 'Immunity ritual. Packed with live cultures and gingerols.',
      ritual: 'The ultimate morning reset or the perfect afternoon pick-me-up.'
    },
    color: '#F4CE14',
    image: '/products/lemon-ginger.png',
    benefit: 'Focus',
    batchStatus: {
      daysInPrimary: 14,
      bottlingDate: '2024-05-10',
      totalBottles: 60
    },
    variants: [
      { id: 'lemon-ginger-500ml', packSize: '500ml', price: 250, inventoryCount: 55 },
      { id: 'lemon-ginger-6pk', packSize: '6pk', price: 1200, inventoryCount: 30 },
    ],
    wholesale: {
      case12Price: 2400,
      case6Price: 1600,
      kegAvailable: true,
      moq: 2,
      inventory: {
        ready: 12,
        maturing: 10,
        nextReadyDate: '2024-05-20'
      }
    }
  }
];

export const COMING_SOON = {
  name: 'Plum & Cardamom',
  flavorProfile: 'Stone Fruit & Aromatic Spice',
  eta: 'June 2026',
  description: 'A sophisticated experimental batch featuring the deep sweetness of ripe plums balanced by the warm, citrusy notes of fresh cardamom.',
  color: '#6B3A5B'
};
