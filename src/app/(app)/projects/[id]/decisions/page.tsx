'use client';

import { AppShell } from '@/components/AppShell';
import Link from 'next/link';
import { Card, Button, StatusBadge, PriorityBadge, Table, TableHeader, TableBody, TableRow, TableHead, TableCell, EmptyState } from '@/components/ui';
import { Icons } from '@/components/layout';
import { demoProject, demoDecisions } from '@/data/demo';
import { formatCurrency, formatDate, isOverdue } from '@/lib/utils';

export default function DecisionsPage() {
  const params = { id: demoProject.id };
  const decisions = demoDecisions;
  const pendingCount = decisions.filter(d => d.status === 'pending').length;
  const overdueCount = decisions.filter(d => isOverdue(d.due_date) && d.status === 'pending').length;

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
              <span className="text-ink font-medium">Decisions</span>
            </nav>
            <h1 className="text-2xl font-bold text-ink">Decision Log</h1>
            <p className="text-muted mt-1">
              {pendingCount > 0 && `${pendingCount} pending`}
              {pendingCount > 0 && overdueCount > 0 && ' • '}
              {overdueCount > 0 && `${overdueCount} overdue`}
              {pendingCount === 0 && overdueCount === 0 && 'All decisions resolved'}
            </p>
          </div>
          <Link href={`/projects/${params.id}/decisions/new`}>
            <Button variant="primary">
              <Icons.Plus />
              <span className="ml-2">New Decision Request</span>
            </Button>
          </Link>
        </div>

        {/* Filters */}
        <Card className="!p-4">
          <div className="flex flex-wrap gap-4">
            <div className="flex items-center gap-2">
              <StatusBadge status="pending" />
              <span className="text-sm text-muted">{pendingCount} pending</span>
            </div>
            <div className="flex items-center gap-2">
              <StatusBadge status="approved" />
              <span className="text-sm text-muted">{decisions.filter(d => d.status === 'approved').length} approved</span>
            </div>
            <div className="flex items-center gap-2">
              <StatusBadge status="rejected" />
              <span className="text-sm text-muted">{decisions.filter(d => d.status === 'rejected').length} rejected</span>
            </div>
          </div>
        </Card>

        {/* Decisions Table */}
        {decisions.length > 0 ? (
          <Card className="!p-0 overflow-hidden">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Ref No.</TableHead>
                  <TableHead>Title</TableHead>
                  <TableHead>Category</TableHead>
                  <TableHead>Cost Impact</TableHead>
                  <TableHead>Due Date</TableHead>
                  <TableHead>Priority</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {decisions.map((decision) => (
                  <TableRow 
                    key={decision.id}
                    onClick={() => window.location.href = `/projects/${params.id}/decisions/${decision.id}`}
                  >
                    <TableCell>
                      <span className="font-medium text-accent-gold">{decision.ref_no}</span>
                    </TableCell>
                    <TableCell>
                      <p className="font-medium text-ink">{decision.title}</p>
                      <p className="text-xs text-muted">{decision.category}</p>
                    </TableCell>
                    <TableCell>
                      <span className="text-sm text-muted">{decision.category || '—'}</span>
                    </TableCell>
                    <TableCell>
                      <span className={`font-medium ${decision.cost_impact > 0 ? 'text-ink' : 'text-muted'}`}>
                        {formatCurrency(decision.cost_impact)}
                      </span>
                    </TableCell>
                    <TableCell>
                      <span className={`text-sm ${isOverdue(decision.due_date) && decision.status === 'pending' ? 'text-danger' : 'text-muted'}`}>
                        {formatDate(decision.due_date)}
                        {isOverdue(decision.due_date) && decision.status === 'pending' && ' (Overdue)'}
                      </span>
                    </TableCell>
                    <TableCell>
                      <PriorityBadge priority={decision.priority} />
                    </TableCell>
                    <TableCell>
                      <StatusBadge status={decision.status} />
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Card>
        ) : (
          <Card>
            <EmptyState
              icon={<Icons.FileText />}
              title="No decisions yet"
              description="Create your first decision request to track project approvals and client decisions."
              action={
                <Link href={`/projects/${params.id}/decisions/new`}>
                  <Button variant="primary">
                    <Icons.Plus />
                    <span className="ml-2">New Decision Request</span>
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
