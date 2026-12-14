import type { Metadata } from 'next';

import '../thankyou.css';

export const metadata: Metadata = {
  title: 'WAIT! Confirm Your Strategy Call',
  description: 'Your strategy call is not confirmed yet. Connect on WhatsApp for the next step.',
  robots: { index: false, follow: false },
};

export default function ThankYouLayout({ children }: { children: React.ReactNode }) {
  return children;
}
