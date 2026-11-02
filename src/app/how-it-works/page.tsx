import React from 'react';
import type { Metadata } from 'next';
import HowItWorksView from '@/components/HowItWorksView';

export const metadata: Metadata = {
  title: 'How It Works · MOAR RetailOS',
  description:
    'Explore the MOAR four-phase operating model, the nine connected retail value chain stages, five global delivery centers, and enterprise leadership FAQ.',
};

export default function HowItWorksPage() {
  return <HowItWorksView />;
}
