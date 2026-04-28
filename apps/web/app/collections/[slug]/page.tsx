import { CollectionsPage } from '@/components/pages/CollectionsPage';
import type { Metadata } from 'next';

const COLLECTION_META: Record<string, { title: string; description: string; label: string }> = {
  bridal:        { label: 'Bridal',       title: 'Bridal Collection',     description: 'Complete your bridal look with our handcrafted gold and diamond bridal sets.' },
  festive:       { label: 'Festive',      title: 'Festive Edit',          description: 'Celebrate every occasion with our vibrant festive jewelry collection.' },
  'daily-wear':  { label: 'Daily Wear',   title: 'Daily Wear',            description: 'Effortlessly elegant pieces designed for everyday luxury.' },
  'new-arrivals':{ label: 'New Arrivals', title: 'New Arrivals',          description: 'Discover our freshest designs — the latest from our master craftsmen.' },
};

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const meta = COLLECTION_META[slug] ?? { title: 'Collection', description: 'Purobi Jewellers collection.' };
  return { title: meta.title, description: meta.description } as const;
}

export default async function CollectionSlugPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const meta = COLLECTION_META[slug] ?? { label: slug, title: slug, description: '' };
  return <CollectionsPage activeSlug={slug} label={meta.label} />;
}
