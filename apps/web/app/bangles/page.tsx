import { CategoryPage } from '@/components/pages/CategoryPage';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Bangles — Gold & Silver Bangle Sets',
  description: 'Discover our exquisite bangle collections — 22K gold sets, silver bangles, and festive bridal stacks at Purobi Jewellers.',
};

export default function BanglesPage() {
  return <CategoryPage category="Bangles" title="Bangles" subtitle="Handcrafted bangle sets in pure 22K gold and sterling silver — perfect for every occasion." />;
}
