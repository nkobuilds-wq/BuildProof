'use client';

import { AppShell } from '@/components/AppShell';
import Link from 'next/link';
import { Card, StatusBadge, HealthScore, Button } from '@/components/ui';
import { Icons, QuickStatsBar, ProjectHeader } from '@/components/layout';
import { demoProject, demoStages, demoDecisions, demoVariations, demoPaymentMilestones, demoSiteReports, demoEvidenceFiles } from '@/data/demo';
import { formatCurrency, formatDate } from '@/lib/utils';

export default function ProjectDashboardPage() {
  const params = { id: demoProject.id };
  const currentStage = demoStages.find(s => s.id === demoProject.current_stage_id);
  const pendingDecisions = demoDecisions.filter(d => d.status === 'pending');
  const pendingVariations = demoVariations.filter(v => v.status === 'submitted' || v.status === 'draft');
  const overduePayments = demoPaymentMilestones.filter(p => p.status === 'overdue');
  const latestReport = demoSiteReports[0];
  const recentEvidence = demoEvidenceFiles.slice(0, 4);

  const quickStats = [
    { label: 'Contract Sum', value: formatCurrency(demoProject.contract_sum), variant: 'default' as const },
    { label: 'Paid to Date', value: formatCurrency(170000), variant: 'success' as const },
    { label: 'Outstanding', value: formatCurrency(demoProject.contract_sum - 170000), variant: 'warning' as const },
    { label: 'Health Score', value: `${demoProject.health_score}%`, variant: demoProject.health_score >= 80 ? 'success' as const : demoProject.health_score >= 60 ? 'warning' as const : 'danger' as const },
  ];

  return (
    <AppShell projectId={demoProject.id}>
      <div className="p-4 lg:p-6 space-y-6">
        {/* Project Header */}
        <ProjectHeader project={demoProject} />

        {/* Quick Stats */}
        <QuickStatsBar stats={quickStats} />

        {/* Dashboard Grid */}
        <div className="grid lg:grid-cols-2 gap-6">
          {/* Pending Decisions */}
          <Card>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-ink">Pending Decisions</h3>
              <Link href={`/projects/${params.id}/decisions`} className="text-sm text-accent-gold hover:text-accent-gold/80">
                View all
              </Link>
            </div>
            {pendingDecisions.length > 0 ? (
              <div className="space-y-3">
                {pendingDecisions.map((decision) => (
                  <Link 
                    key={decision.id}
                    href={`/projects/${params.id}/decisions/${decision.id}`}
                    className="flex items-center justify-between p-3 bg-line/30 rounded-lg hover:bg-line/50 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-amber-100 rounded-lg flex items-center justify-center text-amber-800">
                        <Icons.FileText />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-ink">{decision.ref_no}: {decision.title}</p>
                        <p className="text-xs text-muted">
                          Due {formatDate(decision.due_date)} • {formatCurrency(decision.cost_impact)} impact
                        </p>
                      </div>
                    </div>
                    <StatusBadge status="pending" />
                  </Link>
                ))}
              </div>
            ) : (
              <div className="text-center py-8 text-muted">
                <Icons.CheckCircle />
                <p className="mt-2">No pending decisions</p>
              </div>
            )}
            <Link href={`/projects/${params.id}/decisions/new`} className="mt-4 block">
              <Button variant="secondary" className="w-full">
                <Icons.Plus />
                <span className="ml-2">New Decision Request</span>
              </Button>
            </Link>
          </Card>

          {/* Pending Variations */}
          <Card>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-ink">Pending Variations</h3>
              <Link href={`/projects/${params.id}/variations`} className="text-sm text-accent-gold hover:text-accent-gold/80">
                View all
              </Link>
            </div>
            {pendingVariations.length > 0 ? (
              <div className="space-y-3">
                {pendingVariations.map((variation) => (
                  <Link 
                    key={variation.id}
                    href={`/projects/${params.id}/variations/${variation.id}`}
                    className="flex items-center justify-between p-3 bg-line/30 rounded-lg hover:bg-line/50 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-orange-100 rounded-lg flex items-center justify-center text-orange-800">
                        <Icons.ClipboardList />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-ink">{variation.variation_no}: {variation.title}</p>
                        <p className="text-xs text-muted">
                          {variation.status === 'submitted' ? 'Submitted' : 'Draft'} • {formatCurrency(variation.cost_impact)} impact
                        </p>
                      </div>
                    </div>
                    <StatusBadge status={variation.status} />
                  </Link>
                ))}
              </div>
            ) : (
              <div className="text-center py-8 text-muted">
                <Icons.CheckCircle />
                <p className="mt-2">No pending variations</p>
              </div>
            )}
            <Link href={`/projects/${params.id}/variations/new`} className="mt-4 block">
              <Button variant="secondary" className="w-full">
                <Icons.Plus />
                <span className="ml-2">New Variation Order</span>
              </Button>
            </Link>
          </Card>

          {/* Overdue Payments */}
          <Card>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-ink">Overdue Payments</h3>
              <Link href={`/projects/${params.id}/payments`} className="text-sm text-accent-gold hover:text-accent-gold/80">
                View all
              </Link>
            </div>
            {overduePayments.length > 0 ? (
              <div className="space-y-3">
                {overduePayments.map((payment) => (
                  <Link 
                    key={payment.id}
                    href={`/projects/${params.id}/payments`}
                    className="flex items-center justify-between p-3 bg-red-50 rounded-lg hover:bg-red-100 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-red-100 rounded-lg flex items-center justify-center text-red-800">
                        <Icons.DollarSign />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-ink">{payment.title}</p>
                        <p className="text-xs text-danger">
                          Overdue since {formatDate(payment.due_date)} • {formatCurrency(payment.amount)} owed
                        </p>
                      </div>
                    </div>
                    <StatusBadge status="overdue" />
                  </Link>
                ))}
              </div>
            ) : (
              <div className="text-center py-8 text-muted">
                <Icons.CheckCircle />
                <p className="mt-2">No overdue payments</p>
              </div>
            )}
          </Card>

          {/* Latest Site Report */}
          <Card>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-ink">Latest Site Report</h3>
              <Link href={`/projects/${params.id}/site-reports`} className="text-sm text-accent-gold hover:text-accent-gold/80">
                View all
              </Link>
            </div>
            {latestReport ? (
              <Link 
                href={`/projects/${params.id}/site-reports/${latestReport.id}`}
                className="block p-3 bg-line/30 rounded-lg hover:bg-line/50 transition-colors"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-ink">{latestReport.report_no}</span>
                  <span className="text-xs text-muted">{formatDate(latestReport.report_date)}</span>
                </div>
                <p className="text-sm text-muted mb-3">{latestReport.weather}</p>
                <p className="text-sm text-ink line-clamp-2">{latestReport.client_visible_summary}</p>
              </Link>
            ) : (
              <div className="text-center py-8 text-muted">
                <Icons.Camera />
                <p className="mt-2">No site reports yet</p>
              </div>
            )}
            <Link href={`/projects/${params.id}/site-reports/new`} className="mt-4 block">
              <Button variant="gold" className="w-full">
                <Icons.Camera />
                <span className="ml-2">New Site Report</span>
              </Button>
            </Link>
          </Card>
        </div>

        {/* Stage Progress & Evidence */}
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Current Stage */}
          <Card>
            <h3 className="text-lg font-semibold text-ink mb-4">Current Stage</h3>
            {currentStage && (
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-accent-gold/10 rounded-lg flex items-center justify-center">
                    <Icons.Building />
                  </div>
                  <div>
                    <p className="text-lg font-semibold text-ink">{currentStage.name}</p>
                    <StatusBadge status={currentStage.status} />
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted">Planned</span>
                    <span className="text-ink">
                      {currentStage.planned_start && currentStage.planned_end
                        ? `${formatDate(currentStage.planned_start)} - ${formatDate(currentStage.planned_end)}`
                        : '—'}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted">Actual</span>
                    <span className="text-ink">
                      {currentStage.actual_start
                        ? currentStage.actual_end
                          ? `${formatDate(currentStage.actual_start)} - ${formatDate(currentStage.actual_end)}`
                          : `Started ${formatDate(currentStage.actual_start)}`
                        : 'Not started'}
                    </span>
                  </div>
                </div>
              </div>
            )}
            <Link href={`/projects/${params.id}/stages`} className="mt-4 block">
              <Button variant="ghost" className="w-full">
                View All Stages
                <Icons.ChevronRight />
              </Button>
            </Link>
          </Card>

          {/* Evidence Preview */}
          <Card>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-ink">Recent Evidence</h3>
              <Link href={`/projects/${params.id}/evidence`} className="text-sm text-accent-gold hover:text-accent-gold/80">
                View all
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {recentEvidence.map((evidence) => (
                <div key={evidence.id} className="aspect-square bg-line/30 rounded-lg overflow-hidden">
                  <img 
                    src={evidence.file_url} 
                    alt={evidence.caption || evidence.file_name}
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}
            </div>
          </Card>

          {/* Project Health */}
          <Card className="flex flex-col items-center justify-center">
            <h3 className="text-lg font-semibold text-ink mb-4">Project Health</h3>
            <HealthScore score={demoProject.health_score} size="lg" />
            <div className="mt-4 space-y-2 w-full">
              <div className="flex justify-between text-sm">
                <span className="text-muted">Pending Decisions</span>
                <span className="text-warning font-medium">{pendingDecisions.length}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted">Pending Variations</span>
                <span className="text-warning font-medium">{pendingVariations.length}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted">Overdue Payments</span>
                <span className="text-danger font-medium">{overduePayments.length}</span>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </AppShell>
  );
}
