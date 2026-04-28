import { CartPage } from '@/components/pages/CartPage';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Your Cart',
  description: 'Review your selected Purobi Jewellers pieces before checkout.',
};

export default function Cart() {
  return <CartPage />;
}
