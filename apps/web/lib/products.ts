import type { Product } from '@/components/ui/ProductCard';

type ApiMedia = {
  url: string;
};

type ApiProduct = {
  id: string;
  slug: string;
  name: string;
  category: string;
  material: string;
  price: number | string;
  discountPrice?: number | string | null;
  stock?: number;
  weight?: number | string | null;
  rating?: number | null;
  reviewCount?: number | null;
  createdAt?: string;
  media?: ApiMedia[];
};

export function mapApiProductToCard(product: ApiProduct): Product {
  const price = Number(product.price ?? 0);
  const discountPrice =
    product.discountPrice === null || product.discountPrice === undefined
      ? undefined
      : Number(product.discountPrice);

  return {
    id: product.id,
    slug: product.slug,
    name: product.name,
    category: formatLabel(product.category),
    material: formatLabel(product.material),
    price,
    discountPrice,
    currency: '৳',
    image: getProductImage(product),
    rating: product.rating ?? 0,
    reviewCount: product.reviewCount ?? 0,
    isNew: product.createdAt
      ? Date.now() - new Date(product.createdAt).getTime() < 1000 * 60 * 60 * 24 * 30
      : false,
    isSale: Boolean(discountPrice && discountPrice < price),
    inStock: (product.stock ?? 0) > 0,
    weight: product.weight ? `${product.weight}g` : undefined,
  };
}

function getProductImage(product: ApiProduct) {
  const image = product.media?.[0]?.url;
  if (!image) {
    throw new Error(`Product ${product.id} is missing media`);
  }
  return image;
}

function formatLabel(value: string) {
  return value
    .toLowerCase()
    .split('_')
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(' ');
}
