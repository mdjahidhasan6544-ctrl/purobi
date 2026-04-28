import { CategoryPage } from '@/components/pages/CategoryPage';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Necklaces — Gold, Diamond & Silver',
  description: 'Explore our stunning collection of handcrafted necklaces — gold chokers, diamond pendants, bridal sets and more at Purobi Jewellers.',
};

export default function NecklacePage() {
  return <CategoryPage category="Necklace" title="Necklaces" subtitle="From heritage gold to modern diamond pendants — each necklace tells its own timeless story." />;
}
