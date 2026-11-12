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
  /** One sentence for product cards */
  short: string;
  /** The flavour colour: used on the card, detail page, cart, social tiles */
  color: string;
  /** Lifestyle photograph (used until a transparent cutout exists) */
  image: string;
  /** Optional transparent bottle cutout, e.g. '/products/mango-basil-cutout.webp'.
      When set, the hero and cards float the bottle on the flavour colour. */
  cutout?: string;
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
      taste: 'Tart hibiscus, then ripe strawberry, with a dry finish. A bright, juicy bottle for a slow morning, a sketchbook or a window seat.',
      benefit: 'Floral, tart and clean, with a dry finish.',
      ritual: 'Best at golden hour.'
    },
    short: 'Tart hibiscus, sweet strawberry, a dry finish.',
    color: '#B8273F',
    image: '/products/hibiscus-strawberry.webp',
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
      taste: 'Ripe mango with a clean, green basil finish. Our most refreshing bottle for deep work, post-workout or a long lunch.',
      benefit: 'Tropical, balanced and never too sweet. Raw and live, with natural fizz.',
      ritual: 'Best ice-cold after a midday walk.'
    },
    short: 'Ripe mango, clean basil finish. Our most refreshing.',
    color: '#E8A33D',
    image: '/products/mango-basil.webp',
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
      taste: 'Sharp ginger heat, brightened with fresh lemon. The one we drink to start a long day or reset after one.',
      benefit: 'Warming, zesty and crisp, with a real ginger kick.',
      ritual: 'The morning bottle, or the 4pm reset.'
    },
    short: 'Sharp ginger heat, bright lemon. The morning bottle.',
    color: '#9CB83C',
    image: '/products/lemon-ginger.webp',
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
  eta: 'Coming soon',
  description: 'A sophisticated experimental batch featuring the deep sweetness of ripe plums balanced by the warm, citrusy notes of fresh cardamom.',
  color: '#6B3A5B'
};
