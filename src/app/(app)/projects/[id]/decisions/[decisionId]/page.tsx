'use client';

import { AppShell } from '@/components/AppShell';
import Link from 'next/link';
import { Card, Button, StatusBadge, PriorityBadge } from '@/components/ui';
import { Icons } from '@/components/layout';
import { demoProject, demoDecisions } from '@/data/demo';
import { formatCurrency, formatDate, formatDateTime } from '@/lib/utils';

export default function DecisionDetailPage() {
  const params = { id: demoProject.id };
  const decision = demoDecisions[0]; // Demo decision

  return (
    <AppShell projectId={demoProject.id}>
      <div className="p-4 lg:p-6 space-y-6">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm">
          <Link href="/projects" className="text-muted hover:text-ink">Projects</Link>
          <span className="text-muted">/</span>
          <Link href={`/projects/${params.id}/dashboard`} className="text-muted hover:text-ink">{demoProject.name}</Link>
          <span className="text-muted">/</span>
          <Link href={`/projects/${params.id}/decisions`} className="text-muted hover:text-ink">Decisions</Link>
          <span className="text-muted">/</span>
          <span className="text-ink font-medium">{decision.ref_no}</span>
        </nav>

        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <span className="text-lg font-bold text-accent-gold">{decision.ref_no}</span>
              <StatusBadge status={decision.status} />
              <PriorityBadge priority={decision.priority} />
            </div>
            <h1 className="text-2xl font-bold text-ink">{decision.title}</h1>
            <p className="text-muted mt-1">{decision.category}</p>
          </div>
          <div className="flex items-center gap-3">
            {decision.status === 'pending' && (
              <>
                <Button variant="primary">Approve</Button>
                <Button variant="secondary">Reject</Button>
                <Button variant="ghost">Request Revision</Button>
              </>
            )}
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Decision Details */}
            <Card>
              <h3 className="text-lg font-semibold text-ink mb-4">Decision Details</h3>
              <div className="space-y-4">
                <div>
                  <p className="text-sm text-muted mb-1">What decision is required?</p>
                  <p className="text-ink">{decision.decision_required}</p>
                </div>
                {decision.recommended_option && (
                  <div>
                    <p className="text-sm text-muted mb-1">Recommended Option</p>
                    <div className="p-3 bg-accent-gold/10 border border-accent-gold/20 rounded-lg">
                      <p className="text-ink font-medium">{decision.recommended_option}</p>
                    </div>
                  </div>
                )}
              </div>
            </Card>

            {/* Options */}
            {decision.options && decision.options.length > 0 && (
              <Card>
                <h3 className="text-lg font-semibold text-ink mb-4">Options</h3>
                <div className="space-y-3">
                  {decision.options.map((option) => (
                    <div 
                      key={option.id}
                      className={`p-4 border rounded-lg ${
                        option.is_recommended 
                          ? 'border-accent-gold bg-accent-gold/5' 
                          : 'border-line'
                      }`}
                    >
                      <div className="flex items-start justify-between">
                        <div>
                          <div className="flex items-center gap-2">
                            <p className="font-medium text-ink">{option.label}</p>
                            {option.is_recommended && (
                              <span className="px-2 py-0.5 bg-accent-gold/20 text-accent-gold text-xs font-medium rounded">
                                Recommended
                              </span>
                            )}
                          </div>
                          {option.description && (
                            <p className="text-sm text-muted mt-1">{option.description}</p>
                          )}
                        </div>
                        <div className="text-right text-sm">
                          {option.cost_impact > 0 && (
                            <p className="text-ink font-medium">+{formatCurrency(option.cost_impact)}</p>
                          )}
                          {option.time_impact_days > 0 && (
                            <p className="text-muted">+{option.time_impact_days} days</p>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            )}

            {/* Cost & Time Impact */}
            <Card>
              <h3 className="text-lg font-semibold text-ink mb-4">Impact Assessment</h3>
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="p-4 bg-line/30 rounded-lg">
                  <p className="text-sm text-muted mb-1">Cost Impact</p>
                  <p className={`text-xl font-bold ${decision.cost_impact > 0 ? 'text-warning' : 'text-success'}`}>
                    {decision.cost_impact > 0 ? `+${formatCurrency(decision.cost_impact)}` : 'No impact'}
                  </p>
                </div>
                <div className="p-4 bg-line/30 rounded-lg">
                  <p className="text-sm text-muted mb-1">Time Impact</p>
                  <p className={`text-xl font-bold ${decision.time_impact_days > 0 ? 'text-warning' : 'text-success'}`}>
                    {decision.time_impact_days > 0 ? `+${decision.time_impact_days} days` : 'No impact'}
                  </p>
                </div>
              </div>
            </Card>

            {/* Approval History */}
            {decision.approval_note && (
              <Card>
                <h3 className="text-lg font-semibold text-ink mb-4">Approval Decision</h3>
                <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <StatusBadge status="approved" />
                    <span className="text-sm text-muted">{formatDateTime(decision.approved_at)}</span>
                  </div>
                  <p className="text-ink">{decision.approval_note}</p>
                </div>
              </Card>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Meta Info */}
            <Card>
              <h3 className="text-lg font-semibold text-ink mb-4">Details</h3>
              <div className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-muted">Due Date</span>
                  <span className="text-ink font-medium">{formatDate(decision.due_date)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted">Requested By</span>
                  <span className="text-ink">Kwame Asante</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted">Approver</span>
                  <span className="text-ink">{decision.approver_email}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted">Created</span>
                  <span className="text-ink">{formatDate(decision.created_at)}</span>
                </div>
              </div>
            </Card>

            {/* Actions */}
            {decision.status === 'pending' && (
              <Card>
                <h3 className="text-lg font-semibold text-ink mb-4">Take Action</h3>
                <div className="space-y-3">
                  <Button variant="primary" className="w-full">Approve Decision</Button>
                  <Button variant="secondary" className="w-full">Reject</Button>
                  <Button variant="ghost" className="w-full">Request Revision</Button>
                </div>
              </Card>
            )}
          </div>
        </div>
      </div>
    </AppShell>
  );
}
