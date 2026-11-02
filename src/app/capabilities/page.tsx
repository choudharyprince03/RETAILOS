import React, { Suspense } from 'react';
import type { Metadata } from 'next';
import CapabilitiesView from '@/components/CapabilitiesView';

export const metadata: Metadata = {
  title: 'Full Capability Catalog · MOAR RetailOS',
  description:
    'Explore all 26 productized retail capabilities across 10 lifecycle domains with sticky filters, search, and progressive executive briefings.',
};

export default function CapabilitiesPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-[var(--bg-void)]">
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-[#1756d7] border-t-transparent" />
        </div>
      }
    >
      <CapabilitiesView />
    </Suspense>
  );
}
