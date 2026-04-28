import type { Metadata } from 'next';
import { AppointmentPage } from '@/components/pages/AppointmentPage';

export const metadata: Metadata = {
  title: 'Book an Appointment',
  description: 'Book a personal jewelry consultation or appointment at Purobi Jewellers. Our expert consultants are here to help.',
};

export default function Page() {
  return <AppointmentPage />;
}
