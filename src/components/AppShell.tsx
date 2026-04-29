'use client';

// ==========================================
// BuildProof App Shell (Client Component)
// ==========================================

import React, { useState } from 'react';
import { Sidebar } from '@/components/layout';

interface AppShellProps {
  children: React.ReactNode;
  projectId?: string;
}

export function AppShell({ children, projectId }: AppShellProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background">
      <Sidebar 
        open={sidebarOpen} 
        onClose={() => setSidebarOpen(false)}
        projectId={projectId}
      />
      <div className="lg:pl-64">
        <div className="sticky top-0 z-30 bg-surface border-b border-line lg:hidden">
          <div className="flex items-center justify-between px-4 py-3">
            <button 
              className="text-muted hover:text-ink"
              onClick={() => setSidebarOpen(true)}
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="4" x2="20" y1="12" y2="12" />
                <line x1="4" x2="20" y1="6" y2="6" />
                <line x1="4" x2="20" y1="18" y2="18" />
              </svg>
            </button>
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 bg-primary rounded flex items-center justify-center">
                <span className="text-white font-bold text-xs">BP</span>
              </div>
              <span className="font-heading font-bold text-sm text-primary">BuildProof</span>
            </div>
          </div>
        </div>
        <main className="min-h-screen">
          {children}
        </main>
      </div>
    </div>
  );
}
