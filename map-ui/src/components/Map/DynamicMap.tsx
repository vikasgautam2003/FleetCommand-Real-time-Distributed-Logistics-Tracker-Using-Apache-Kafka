'use client';

import dynamic from 'next/dynamic';
import { useMemo } from 'react';

export default function DynamicMap() {
  const Map = useMemo(
    () =>
      dynamic(() => import('./MapView'), {
        loading: () => (
          <div className="h-screen w-full flex items-center justify-center bg-gray-100 text-2xl font-bold text-gray-500">
            Loading Map...
          </div>
        ),
        ssr: false,
      }),
    []
  );

  return <Map />;
}
