import React, { Suspense } from 'react';
import type { Metadata } from 'next';
import ContactView from '@/components/ContactView';

export const metadata: Metadata = {
  title: 'Reach Out · MOAR RetailOS',
  description:
    'Get in touch to discuss a 4–8 week pilot, request a walkthrough, or talk to a MOAR retail specialist.',
};

export default function ContactPage() {
  return (
    <Suspense fallback={null}>
      <ContactView />
    </Suspense>
  );
}
