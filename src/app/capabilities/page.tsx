import React from 'react';
import type { Metadata } from 'next';
import CapabilitiesView from '@/components/CapabilitiesView';

export const metadata: Metadata = {
  title: 'Capabilities · MOAR RetailOS',
  description:
    'Five capability groups: store and space planning, catalogue intelligence, location intelligence, AI product imagery and AI avatar for social selling.',
};

export default function CapabilitiesPage() {
  return <CapabilitiesView />;
}
