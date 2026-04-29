'use client';

import { AppShell } from '@/components/AppShell';
import Link from 'next/link';
import { Card, Button, StatusBadge, Table, TableHeader, TableBody, TableRow, TableHead, TableCell, EmptyState } from '@/components/ui';
import { Icons } from '@/components/layout';
import { demoProject, demoVariations } from '@/data/demo';
import { formatCurrency, formatDate } from '@/lib/utils';

export default function VariationsPage() {
  const params = { id: demoProject.id };
  const variations = demoVariations;
  const pendingCount = variations.filter(v => v.status === 'submitted' || v.status === 'draft').length;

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
              <span className="text-ink font-medium">Variations</span>
            </nav>
            <h1 className="text-2xl font-bold text-ink">Variation Log</h1>
            <p className="text-muted mt-1">
              {pendingCount > 0 ? `${pendingCount} variation${pendingCount > 1 ? 's' : ''} awaiting approval` : 'All variations approved'}
            </p>
          </div>
          <Link href={`/projects/${params.id}/variations/new`}>
            <Button variant="primary">
              <Icons.Plus />
              <span className="ml-2">New Variation Order</span>
            </Button>
          </Link>
        </div>

        {/* Variations Table */}
        {variations.length > 0 ? (
          <Card className="!p-0 overflow-hidden">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>No.</TableHead>
                  <TableHead>Title</TableHead>
                  <TableHead>Reason</TableHead>
                  <TableHead>Cost Impact</TableHead>
                  <TableHead>Time Impact</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {variations.map((variation) => (
                  <TableRow 
                    key={variation.id}
                    onClick={() => window.location.href = `/projects/${params.id}/variations/${variation.id}`}
                  >
                    <TableCell>
                      <span className="font-medium text-accent-gold">{variation.variation_no}</span>
                    </TableCell>
                    <TableCell>
                      <p className="font-medium text-ink">{variation.title}</p>
                    </TableCell>
                    <TableCell>
                      <span className="text-sm text-muted">{variation.reason || '—'}</span>
                    </TableCell>
                    <TableCell>
                      <span className={`font-medium ${variation.cost_impact > 0 ? 'text-warning' : 'text-muted'}`}>
                        {variation.cost_impact > 0 ? `+${formatCurrency(variation.cost_impact)}` : '—'}
                      </span>
                    </TableCell>
                    <TableCell>
                      <span className="text-sm text-muted">
                        {variation.time_impact_days > 0 ? `${variation.time_impact_days} days` : '—'}
                      </span>
                    </TableCell>
                    <TableCell>
                      <StatusBadge status={variation.status} />
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Card>
        ) : (
          <Card>
            <EmptyState
              icon={<Icons.ClipboardList />}
              title="No variations yet"
              description="Create a variation order when project scope changes require client approval."
              action={
                <Link href={`/projects/${params.id}/variations/new`}>
                  <Button variant="primary">
                    <Icons.Plus />
                    <span className="ml-2">New Variation Order</span>
                  </Button>
                </Link>
              }
            />
          </Card>
        )}
      </div>
    </AppShell>
  );
}
