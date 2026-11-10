import React from 'react';
import type { Metadata } from 'next';
import HowItWorksView from '@/components/HowItWorksView';

export const metadata: Metadata = {
  title: 'How It Works · MOAR RetailOS',
  description:
    'See one workflow run, how a pilot unfolds, and how RetailOS connects to the systems you already use.',
};

export default function HowItWorksPage() {
  return <HowItWorksView />;
}
