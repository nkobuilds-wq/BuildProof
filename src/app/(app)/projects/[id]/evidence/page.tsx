'use client';

import { AppShell } from '@/components/AppShell';
import Link from 'next/link';
import { Card, Button, StatusBadge, EmptyState } from '@/components/ui';
import { Icons } from '@/components/layout';
import { demoProject, demoEvidenceFiles } from '@/data/demo';

export default function EvidencePage() {
  const params = { id: demoProject.id };
  const evidence = demoEvidenceFiles;
  
  const photoCount = evidence.filter(e => e.file_type === 'photo').length;
  const drawingCount = evidence.filter(e => e.file_type === 'drawing').length;
  const receiptCount = evidence.filter(e => e.file_type === 'receipt').length;

  return (
    <AppShell projectId={demoProject.id}>
      <div className="p-4 lg:p-6 space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <nav className="flex items-center gap-2 text-sm mb-2">
              <Link href="/projects" className="text-muted hover:text-ink">Projects</Link>
              <span className="text-muted">/</span>
              <Link href={`/projects/${params.id}/dashboard`} className="text-muted hover:text-ink">{demoProject.name}</Link>
              <span className="text-muted">/</span>
              <span className="text-ink font-medium">Evidence</span>
            </nav>
            <h1 className="text-2xl font-bold text-ink">Evidence Library</h1>
            <p className="text-muted mt-1">{evidence.length} file{evidence.length !== 1 ? 's' : ''} uploaded</p>
          </div>
          <Button variant="primary">
            <Icons.Plus />
            <span className="ml-2">Upload Evidence</span>
          </Button>
        </div>

        {/* Summary */}
        <div className="grid sm:grid-cols-4 gap-4">
          <Card className="!p-4">
            <p className="text-sm text-muted mb-1">Total Files</p>
            <p className="text-xl font-bold text-ink">{evidence.length}</p>
          </Card>
          <Card className="!p-4">
            <p className="text-sm text-muted mb-1">Photos</p>
            <p className="text-xl font-bold text-ink">{photoCount}</p>
          </Card>
          <Card className="!p-4">
            <p className="text-sm text-muted mb-1">Drawings</p>
            <p className="text-xl font-bold text-ink">{drawingCount}</p>
          </Card>
          <Card className="!p-4">
            <p className="text-sm text-muted mb-1">Receipts</p>
            <p className="text-xl font-bold text-ink">{receiptCount}</p>
          </Card>
        </div>

        {/* Evidence Grid */}
        {evidence.length > 0 ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {evidence.map((item) => (
              <Card key={item.id} className="!p-0 overflow-hidden">
                <div className="aspect-square bg-line/30 relative">
                  <img 
                    src={item.file_url} 
                    alt={item.caption || item.file_name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-2 right-2">
                    <StatusBadge status="approved" />
                  </div>
                </div>
                <div className="p-3">
                  <p className="text-sm font-medium text-ink truncate">{item.caption || item.file_name}</p>
                  <div className="flex items-center justify-between mt-2 text-xs text-muted">
                    <span>{item.file_type}</span>
                    <span>{item.uploaded_at ? new Date(item.uploaded_at).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' }) : ''}</span>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        ) : (
          <Card>
            <EmptyState
              icon={<Icons.Image />}
              title="No evidence uploaded yet"
              description="Upload photos, drawings, receipts, and other project evidence."
              action={
                <Button variant="primary">
                  <Icons.Plus />
                  <span className="ml-2">Upload Evidence</span>
                </Button>
              }
            />
          </Card>
        )}
      </div>
    </AppShell>
  );
}
