import { CategoryPage } from '@/components/pages/CategoryPage';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Earrings — Pearl, Diamond & Gold',
  description: 'Shop our handcrafted earring collection — pearl drops, diamond studs, gold chandeliers and more. Purobi Jewellers.',
};

export default function EarringsPage() {
  return <CategoryPage category="Earrings" title="Earrings" subtitle="From delicate pearl drops to bold chandelier styles — earrings crafted to frame your beauty." />;
}
