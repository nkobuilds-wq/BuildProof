'use client';

import { AppShell } from '@/components/AppShell';
import Link from 'next/link';
import { Card, Button, StatusBadge } from '@/components/ui';
import { Icons } from '@/components/layout';
import { demoProject, demoVariations, demoDecisions } from '@/data/demo';
import { formatCurrency, formatDate, formatDateTime } from '@/lib/utils';

export default function VariationDetailPage() {
  const params = { id: demoProject.id };
  const variation = demoVariations[0];
  const linkedDecision = demoDecisions.find(d => d.id === variation.linked_decision_id);

  return (
    <AppShell projectId={demoProject.id}>
      <div className="p-4 lg:p-6 space-y-6">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm">
          <Link href="/projects" className="text-muted hover:text-ink">Projects</Link>
          <span className="text-muted">/</span>
          <Link href={`/projects/${params.id}/dashboard`} className="text-muted hover:text-ink">{demoProject.name}</Link>
          <span className="text-muted">/</span>
          <Link href={`/projects/${params.id}/variations`} className="text-muted hover:text-ink">Variations</Link>
          <span className="text-muted">/</span>
          <span className="text-ink font-medium">{variation.variation_no}</span>
        </nav>

        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <span className="text-lg font-bold text-accent-gold">{variation.variation_no}</span>
              <StatusBadge status={variation.status} />
            </div>
            <h1 className="text-2xl font-bold text-ink">{variation.title}</h1>
          </div>
          <div className="flex items-center gap-3">
            {variation.status === 'submitted' && (
              <>
                <Button variant="primary">Approve</Button>
                <Button variant="secondary">Reject</Button>
              </>
            )}
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Scope Description */}
            <Card>
              <h3 className="text-lg font-semibold text-ink mb-4">Scope Description</h3>
              <p className="text-ink">{variation.scope_description}</p>
            </Card>

            {/* Reason */}
            <Card>
              <h3 className="text-lg font-semibold text-ink mb-4">Reason for Variation</h3>
              <p className="text-ink">{variation.reason || 'No reason specified'}</p>
            </Card>

            {/* Programme Impact */}
            {variation.programme_impact_note && (
              <Card>
                <h3 className="text-lg font-semibold text-ink mb-4">Programme Impact</h3>
                <p className="text-ink">{variation.programme_impact_note}</p>
              </Card>
            )}

            {/* Payment Condition */}
            <Card>
              <h3 className="text-lg font-semibold text-ink mb-4">Payment Condition</h3>
              <div className="p-4 bg-line/30 rounded-lg">
                {variation.payment_required_before_work ? (
                  <div className="flex items-center gap-3 text-warning">
                    <Icons.AlertTriangle />
                    <span className="font-medium">Payment required before work commences</span>
                  </div>
                ) : (
                  <div className="flex items-center gap-3 text-muted">
                    <Icons.CheckCircle />
                    <span>Payment can be made after work completion</span>
                  </div>
                )}
              </div>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Impact Summary */}
            <Card>
              <h3 className="text-lg font-semibold text-ink mb-4">Impact Summary</h3>
              <div className="space-y-4">
                <div className="p-4 bg-warning/10 rounded-lg">
                  <p className="text-sm text-muted mb-1">Cost Impact</p>
                  <p className="text-2xl font-bold text-warning">+{formatCurrency(variation.cost_impact)}</p>
                </div>
                <div className="p-4 bg-line/30 rounded-lg">
                  <p className="text-sm text-muted mb-1">Time Impact</p>
                  <p className="text-xl font-bold text-ink">
                    {variation.time_impact_days > 0 ? `+${variation.time_impact_days} days` : 'None'}
                  </p>
                </div>
              </div>
            </Card>

            {/* Linked Decision */}
            {linkedDecision && (
              <Card>
                <h3 className="text-lg font-semibold text-ink mb-4">Linked Decision</h3>
                <Link 
                  href={`/projects/${params.id}/decisions/${linkedDecision.id}`}
                  className="p-3 bg-line/30 rounded-lg hover:bg-line/50 transition-colors block"
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-accent-gold">{linkedDecision.ref_no}</span>
                    <StatusBadge status={linkedDecision.status} />
                  </div>
                  <p className="text-sm text-ink">{linkedDecision.title}</p>
                </Link>
              </Card>
            )}

            {/* Meta Info */}
            <Card>
              <h3 className="text-lg font-semibold text-ink mb-4">Details</h3>
              <div className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-muted">Submitted By</span>
                  <span className="text-ink">Kwame Asante</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted">Approver</span>
                  <span className="text-ink">{variation.approver_email}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted">Created</span>
                  <span className="text-ink">{formatDate(variation.created_at)}</span>
                </div>
                {variation.approved_at && (
                  <div className="flex justify-between text-sm">
                    <span className="text-muted">Approved</span>
                    <span className="text-ink">{formatDateTime(variation.approved_at)}</span>
                  </div>
                )}
              </div>
            </Card>

            {/* Actions */}
            {variation.status === 'submitted' && (
              <Card>
                <h3 className="text-lg font-semibold text-ink mb-4">Take Action</h3>
                <div className="space-y-3">
                  <Button variant="primary" className="w-full">Approve Variation</Button>
                  <Button variant="secondary" className="w-full">Reject</Button>
                </div>
              </Card>
            )}
          </div>
        </div>
      </div>
    </AppShell>
  );
}
