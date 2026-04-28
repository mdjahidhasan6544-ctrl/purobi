import { CategoryPage } from '@/components/pages/CategoryPage';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Rings — Diamond Solitaires & Gold Bands',
  description: 'Explore Purobi Jewellers\' ring collection — diamond solitaires, gold bands, silver filigree and engagement rings.',
};

export default function RingsPage() {
  return <CategoryPage category="Rings" title="Rings" subtitle="Solitaires, stackable bands, and statement rings — each one a symbol of lasting elegance." />;
}
