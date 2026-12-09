'use client';

import React from 'react';

interface PageLoaderProps {
  children: React.ReactNode;
}

// The splash is gone: content renders at once, so it is visible before and without scripting.
export function PageLoader({ children }: PageLoaderProps) {
  return <>{children}</>;
}
