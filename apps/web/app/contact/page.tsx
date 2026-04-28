import type { Metadata } from 'next';
import { ContactPage } from '@/components/pages/ContactPage';

export const metadata: Metadata = {
  title: 'Contact Us',
  description: 'Get in touch with Purobi Jewellers. Visit our stores in Bangladesh or Canada, or send us a message.',
};

export default function Page() {
  return <ContactPage />;
}
