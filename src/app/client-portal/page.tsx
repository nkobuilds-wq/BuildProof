'use client';

import Link from 'next/link';
import { Card, Button, StatusBadge, PriorityBadge } from '@/components/ui';
import { Icons } from '@/components/layout';
import { demoProject, demoDecisions, demoVariations, demoPaymentMilestones, demoSiteReports } from '@/data/demo';
import { formatCurrency, formatDate } from '@/lib/utils';

export default function ClientPortalPage() {
  const pendingDecisions = demoDecisions.filter(d => d.status === 'pending');
  const pendingVariations = demoVariations.filter(v => v.status === 'submitted');
  const overduePayments = demoPaymentMilestones.filter(p => p.status === 'overdue');
  const latestReport = demoSiteReports[0];

  const totalPaid = demoPaymentMilestones.filter(p => p.status === 'paid').reduce((sum, p) => sum + p.amount_paid, 0);

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-primary text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <div className="w-8 h-8 bg-white/10 rounded-lg flex items-center justify-center">
                  <span className="font-bold text-sm">BP</span>
                </div>
                <span className="font-heading font-bold text-lg">BuildProof</span>
              </div>
              <h1 className="text-2xl font-bold">{demoProject.name}</h1>
              <p className="text-white/70 text-sm mt-1">Client Portal</p>
            </div>
            <div className="text-right">
              <p className="text-sm text-white/70">Welcome</p>
              <p className="font-medium">{demoProject.client_name}</p>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* Quick Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <Card className="!p-4 text-center">
            <p className="text-sm text-muted mb-1">Contract Sum</p>
            <p className="text-xl font-bold text-ink">{formatCurrency(demoProject.contract_sum)}</p>
          </Card>
          <Card className="!p-4 text-center">
            <p className="text-sm text-muted mb-1">Paid to Date</p>
            <p className="text-xl font-bold text-success">{formatCurrency(totalPaid)}</p>
          </Card>
          <Card className="!p-4 text-center">
            <p className="text-sm text-muted mb-1">Pending Decisions</p>
            <p className={`text-xl font-bold ${pendingDecisions.length > 0 ? 'text-warning' : 'text-success'}`}>
              {pendingDecisions.length}
            </p>
          </Card>
          <Card className="!p-4 text-center">
            <p className="text-sm text-muted mb-1">Overdue Payments</p>
            <p className={`text-xl font-bold ${overduePayments.length > 0 ? 'text-danger' : 'text-success'}`}>
              {overduePayments.length}
            </p>
          </Card>
        </div>

        {/* Action Required */}
        {(pendingDecisions.length > 0 || pendingVariations.length > 0) && (
          <section>
            <h2 className="text-xl font-bold text-ink mb-4">Action Required</h2>
            <div className="grid lg:grid-cols-2 gap-6">
              {/* Pending Decisions */}
              {pendingDecisions.length > 0 && (
                <Card>
                  <div className="flex items-center gap-2 mb-4">
                    <Icons.FileText />
                    <h3 className="text-lg font-semibold text-ink">Pending Decisions</h3>
                  </div>
                  <div className="space-y-3">
                    {pendingDecisions.map((decision) => (
                      <Link 
                        key={decision.id}
                        href={`/client/decisions/${decision.id}`}
                        className="block p-4 bg-amber-50 border border-amber-200 rounded-lg hover:bg-amber-100 transition-colors"
                      >
                        <div className="flex items-center justify-between mb-2">
                          <span className="font-medium text-ink">{decision.ref_no}</span>
                          <PriorityBadge priority={decision.priority} />
                        </div>
                        <p className="text-sm text-ink mb-2">{decision.title}</p>
                        <div className="flex items-center justify-between text-xs text-muted">
                          <span>Cost impact: {formatCurrency(decision.cost_impact)}</span>
                          <span>Due: {formatDate(decision.due_date)}</span>
                        </div>
                      </Link>
                    ))}
                  </div>
                </Card>
              )}

              {/* Pending Variations */}
              {pendingVariations.length > 0 && (
                <Card>
                  <div className="flex items-center gap-2 mb-4">
                    <Icons.ClipboardList />
                    <h3 className="text-lg font-semibold text-ink">Pending Variations</h3>
                  </div>
                  <div className="space-y-3">
                    {pendingVariations.map((variation) => (
                      <div key={variation.id} className="p-4 bg-orange-50 border border-orange-200 rounded-lg">
                        <div className="flex items-center justify-between mb-2">
                          <span className="font-medium text-ink">{variation.variation_no}</span>
                          <StatusBadge status={variation.status} />
                        </div>
                        <p className="text-sm text-ink mb-2">{variation.title}</p>
                        <p className="text-sm text-warning font-medium">
                          Cost impact: {formatCurrency(variation.cost_impact)}
                        </p>
                      </div>
                    ))}
                  </div>
                </Card>
              )}
            </div>
          </section>
        )}

        {/* Latest Report */}
        {latestReport && (
          <section>
            <h2 className="text-xl font-bold text-ink mb-4">Latest Site Report</h2>
            <Card>
              <div className="flex items-center justify-between mb-4">
                <div>
                  <span className="text-lg font-bold text-accent-gold">{latestReport.report_no}</span>
                  <span className="text-sm text-muted ml-2">{formatDate(latestReport.report_date)}</span>
                </div>
                <Link href={`/client/site-reports/${latestReport.id}`}>
                  <Button variant="ghost" size="sm">View All</Button>
                </Link>
              </div>
              <div className="p-4 bg-line/30 rounded-lg">
                <p className="text-ink">{latestReport.client_visible_summary}</p>
              </div>
            </Card>
          </section>
        )}

        {/* Payment Summary */}
        <section>
          <h2 className="text-xl font-bold text-ink mb-4">Payment Summary</h2>
          <Card>
            <div className="space-y-4">
              {demoPaymentMilestones.map((payment) => (
                <div key={payment.id} className="flex items-center justify-between p-3 bg-line/30 rounded-lg">
                  <div>
                    <p className="font-medium text-ink">{payment.title}</p>
                    <p className="text-xs text-muted">{payment.invoice_no || 'No invoice'}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-medium text-ink">{formatCurrency(payment.amount)}</p>
                    <StatusBadge status={payment.status} />
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </section>

        {/* All Clear Message */}
        {pendingDecisions.length === 0 && pendingVariations.length === 0 && overduePayments.length === 0 && (
          <Card className="text-center py-8">
            <div className="w-16 h-16 bg-success/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <Icons.CheckCircle />
            </div>
            <h3 className="text-xl font-bold text-ink mb-2">All Caught Up!</h3>
            <p className="text-muted">No pending approvals or overdue payments. Great job!</p>
          </Card>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-surface border-t border-line py-6 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-sm text-muted">
            Powered by <span className="font-medium text-primary">BuildProof</span>
          </p>
        </div>
      </footer>
    </div>
  );
}
