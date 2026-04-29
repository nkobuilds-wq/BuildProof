'use client';

import { AppShell } from '@/components/AppShell';
import { useParams } from 'next/navigation';
import { ReactNode } from 'react';

export default function ProjectLayout({ children }: { children: ReactNode }) {
  const params = useParams();
  const projectId = params.id as string;

  return <AppShell projectId={projectId}>{children}</AppShell>;
}
