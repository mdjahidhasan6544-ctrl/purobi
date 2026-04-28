import { SignInPage } from '@/components/pages/SignInPage';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Sign In — Your Account',
  description: 'Sign in to your Purobi Jewellers account to track orders, save wishlist items, and access exclusive member offers.',
};

export default function SignIn() {
  return <SignInPage />;
}
