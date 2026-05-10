'use client';

import { ReactNode } from 'react';
import { useFeatureFlag } from '../hooks/useFeatureFlag';

interface FeatureGuardProps {
  flag: string;
  children: ReactNode;
  fallback?: ReactNode;
}

export function FeatureGuard({ flag, children, fallback = null }: FeatureGuardProps) {
  const isEnabled = useFeatureFlag(flag);

  if (!isEnabled) {
    return <>{fallback}</>;
  }

  return <>{children}</>;
}
