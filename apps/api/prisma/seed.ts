import { PrismaClient, Category, Material, MediaType, Status } from '@prisma/client';

const prisma = new PrismaClient();

type SeedProduct = {
  name: string;
  slug: string;
  description: string;
  price: number;
  discountPrice?: number;
  category: Category;
  material: Material;
  weight?: number;
  stock: number;
  rating: number;
  reviewCount: number;
  featured?: boolean;
  status?: Status;
  scheduledAt?: Date;
  image: string;
  tags?: string[];
};

const now = Date.now();

const products: SeedProduct[] = [
  {
    name: 'Diamond Choker Necklace',
    slug: 'diamond-choker-necklace',
    description: 'A regal diamond choker handcrafted for statement bridal and occasion wear.',
    price: 120000,
    discountPrice: 99000,
    category: Category.NECKLACE,
    material: Material.DIAMOND,
    weight: 12.4,
    stock: 4,
    rating: 4.9,
    reviewCount: 32,
    featured: true,
    status: Status.LIVE,
    image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=500&h=500&fit=crop&q=80',
    tags: ['necklace', 'diamond', 'bridal'],
  },
  {
    name: '22K Gold Bangle Set',
    slug: '22k-gold-bangle-set',
    description: 'Classic 22K gold bangles with timeless detailing for weddings and celebrations.',
    price: 85000,
    category: Category.BANGLES,
    material: Material.GOLD,
    weight: 42.1,
    stock: 6,
    rating: 4.8,
    reviewCount: 58,
    featured: true,
    status: Status.LIVE,
    image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=500&h=500&fit=crop&q=80',
    tags: ['bangles', 'gold', 'heritage'],
  },
  {
    name: 'Pearl Drop Earrings',
    slug: 'pearl-drop-earrings',
    description: 'Elegant pearl drop earrings designed to complement both festive and daily looks.',
    price: 24500,
    discountPrice: 19900,
    category: Category.EARRINGS,
    material: Material.GOLD,
    weight: 8.2,
    stock: 10,
    rating: 4.7,
    reviewCount: 24,
    featured: true,
    status: Status.LIVE,
    image: 'https://images.unsplash.com/photo-1617038220319-276d3cfab638?w=500&h=500&fit=crop&q=80',
    tags: ['earrings', 'gold', 'pearl'],
  },
  {
    name: 'Silver Filigree Ring',
    slug: 'silver-filigree-ring',
    description: 'A delicate silver filigree ring with refined craftsmanship and airy detail.',
    price: 8500,
    category: Category.RINGS,
    material: Material.SILVER,
    weight: 5.8,
    stock: 12,
    rating: 4.6,
    reviewCount: 17,
    featured: true,
    status: Status.LIVE,
    image: 'https://images.unsplash.com/photo-1603561591411-07134e71a2a9?w=500&h=500&fit=crop&q=80',
    tags: ['ring', 'silver', 'filigree'],
  },
  {
    name: 'Bridal Necklace Set',
    slug: 'bridal-necklace-set',
    description: 'A grand bridal necklace set made to anchor a luxurious wedding ensemble.',
    price: 215000,
    category: Category.NECKLACE,
    material: Material.GOLD,
    weight: 68.3,
    stock: 2,
    rating: 5,
    reviewCount: 12,
    featured: true,
    status: Status.LIVE,
    image: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=500&h=500&fit=crop&q=80',
    tags: ['necklace', 'gold', 'bridal'],
  },
  {
    name: 'Emerald Drop Earrings',
    slug: 'emerald-drop-earrings',
    description: 'Gem-set emerald drop earrings with vibrant color and festive sparkle.',
    price: 45000,
    discountPrice: 38500,
    category: Category.EARRINGS,
    material: Material.MIXED,
    weight: 11.5,
    stock: 5,
    rating: 4.8,
    reviewCount: 9,
    featured: true,
    status: Status.LIVE,
    image: 'https://images.unsplash.com/photo-1620656798579-1984d9e87df7?w=500&h=500&fit=crop&q=80',
    tags: ['earrings', 'emerald', 'mixed'],
  },
  {
    name: 'Gold Coin Pendant',
    slug: 'gold-coin-pendant',
    description: 'A heritage-inspired gold coin pendant with symbolic detailing and lasting appeal.',
    price: 32000,
    category: Category.NECKLACE,
    material: Material.GOLD,
    weight: 14.2,
    stock: 8,
    rating: 4.5,
    reviewCount: 21,
    featured: true,
    status: Status.LIVE,
    image: 'https://images.unsplash.com/photo-1584370848010-d7fe6bc767ec?w=500&h=500&fit=crop&q=80',
    tags: ['pendant', 'gold', 'necklace'],
  },
  {
    name: 'Diamond Solitaire Ring',
    slug: 'diamond-solitaire-ring',
    description: 'A refined solitaire ring featuring a luminous center stone for unforgettable moments.',
    price: 185000,
    category: Category.RINGS,
    material: Material.DIAMOND,
    weight: 7.1,
    stock: 0,
    rating: 5,
    reviewCount: 8,
    featured: true,
    status: Status.LIVE,
    image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=500&h=500&fit=crop&q=80',
    tags: ['ring', 'diamond', 'solitaire'],
  },
  {
    name: 'Twisted Gold Bangle',
    slug: 'gold-bangle-twisted',
    description: 'A contemporary twisted gold bangle crafted for elegant everyday luxury.',
    price: 42000,
    category: Category.BANGLES,
    material: Material.GOLD,
    weight: 28.6,
    stock: 7,
    rating: 4.7,
    reviewCount: 34,
    status: Status.SCHEDULED,
    scheduledAt: new Date(now + 2 * 24 * 60 * 60 * 1000),
    image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=500&h=500&fit=crop&q=80',
    tags: ['bangles', 'gold', 'upcoming'],
  },
  {
    name: 'Ruby Stud Earrings',
    slug: 'ruby-stud-earrings',
    description: 'Bold ruby stud earrings that add festive glamour in a compact silhouette.',
    price: 18500,
    category: Category.EARRINGS,
    material: Material.MIXED,
    weight: 4.3,
    stock: 9,
    rating: 4.4,
    reviewCount: 15,
    status: Status.SCHEDULED,
    scheduledAt: new Date(now + 5 * 24 * 60 * 60 * 1000),
    image: 'https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?w=500&h=500&fit=crop&q=80',
    tags: ['earrings', 'ruby', 'upcoming'],
  },
  {
    name: 'Diamond Tennis Bracelet',
    slug: 'diamond-tennis-bracelet',
    description: 'A diamond tennis bracelet designed to deliver light, movement, and polish.',
    price: 95000,
    discountPrice: 82000,
    category: Category.BANGLES,
    material: Material.DIAMOND,
    weight: 15.2,
    stock: 3,
    rating: 4.9,
    reviewCount: 41,
    status: Status.LIVE,
    image: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=500&h=500&fit=crop&q=80',
    tags: ['bracelet', 'diamond', 'bangles'],
  },
  {
    name: 'Silver Chandelier Earrings',
    slug: 'silver-chandelier-earrings',
    description: 'Statement silver chandelier earrings that bring movement and drama to evening wear.',
    price: 12500,
    category: Category.EARRINGS,
    material: Material.SILVER,
    weight: 9.8,
    stock: 11,
    rating: 4.5,
    reviewCount: 22,
    status: Status.LIVE,
    image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=500&h=500&fit=crop&q=80',
    tags: ['earrings', 'silver', 'statement'],
  },
];

async function main() {
  for (const product of products) {
    const { image, tags, ...productData } = product;

    await prisma.product.upsert({
      where: { slug: product.slug },
      update: {
        ...productData,
        tags: tags ?? [],
        media: {
          deleteMany: {},
          create: [
            {
              url: image,
              type: MediaType.IMAGE,
              alt: product.name,
              caption: product.name,
            },
          ],
        },
      },
      create: {
        ...productData,
        tags: tags ?? [],
        media: {
          create: [
            {
              url: image,
              type: MediaType.IMAGE,
              alt: product.name,
              caption: product.name,
            },
          ],
        },
      },
    });
  }

  console.log(`Seeded ${products.length} products.`);
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });