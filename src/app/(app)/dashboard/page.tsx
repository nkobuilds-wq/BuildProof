'use client';

import { AppShell } from '@/components/AppShell';
import Link from 'next/link';
import { Card, MetricCard, StatusBadge, Button } from '@/components/ui';
import { Icons, QuickStatsBar, ProjectHeader } from '@/components/layout';
import { demoProject, demoDecisions, demoVariations, demoPaymentMilestones, demoSiteReports, demoStages } from '@/data/demo';
import { formatCurrency, formatDate, formatRelativeDate, isOverdue } from '@/lib/utils';

export default function DashboardPage() {
  const pendingDecisions = demoDecisions.filter(d => d.status === 'pending');
  const pendingVariations = demoVariations.filter(v => v.status === 'submitted' || v.status === 'draft');
  const overduePayments = demoPaymentMilestones.filter(p => p.status === 'overdue');
  const latestReport = demoSiteReports[0];
  const currentStage = demoStages.find(s => s.id === demoProject.current_stage_id);

  const quickStats = [
    { label: 'Contract Sum', value: formatCurrency(demoProject.contract_sum), variant: 'default' as const },
    { label: 'Paid to Date', value: formatCurrency(170000), variant: 'success' as const },
    { label: 'Outstanding', value: formatCurrency(demoProject.contract_sum - 170000), variant: 'warning' as const },
    { label: 'Overdue Payments', value: overduePayments.length, variant: 'danger' as const },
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
              <Link href={`/projects/${demoProject.id}/decisions`} className="text-sm text-accent-gold hover:text-accent-gold/80">
                View all
              </Link>
            </div>
            {pendingDecisions.length > 0 ? (
              <div className="space-y-3">
                {pendingDecisions.map((decision) => (
                  <Link 
                    key={decision.id}
                    href={`/projects/${demoProject.id}/decisions/${decision.id}`}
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
                    <StatusBadge status={decision.priority === 'critical' ? 'pending' : 'pending'} />
                  </Link>
                ))}
              </div>
            ) : (
              <div className="text-center py-8 text-muted">
                <Icons.CheckCircle />
                <p className="mt-2">No pending decisions</p>
              </div>
            )}
            <Link href={`/projects/${demoProject.id}/decisions/new`} className="mt-4 block">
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
              <Link href={`/projects/${demoProject.id}/variations`} className="text-sm text-accent-gold hover:text-accent-gold/80">
                View all
              </Link>
            </div>
            {pendingVariations.length > 0 ? (
              <div className="space-y-3">
                {pendingVariations.map((variation) => (
                  <Link 
                    key={variation.id}
                    href={`/projects/${demoProject.id}/variations/${variation.id}`}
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
            <Link href={`/projects/${demoProject.id}/variations/new`} className="mt-4 block">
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
              <Link href={`/projects/${demoProject.id}/payments`} className="text-sm text-accent-gold hover:text-accent-gold/80">
                View all
              </Link>
            </div>
            {overduePayments.length > 0 ? (
              <div className="space-y-3">
                {overduePayments.map((payment) => (
                  <Link 
                    key={payment.id}
                    href={`/projects/${demoProject.id}/payments`}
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
              <Link href={`/projects/${demoProject.id}/site-reports`} className="text-sm text-accent-gold hover:text-accent-gold/80">
                View all
              </Link>
            </div>
            {latestReport ? (
              <Link 
                href={`/projects/${demoProject.id}/site-reports/${latestReport.id}`}
                className="block p-3 bg-line/30 rounded-lg hover:bg-line/50 transition-colors"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-ink">{latestReport.report_no}</span>
                  <span className="text-xs text-muted">{formatRelativeDate(latestReport.report_date)}</span>
                </div>
                <p className="text-sm text-muted mb-3">{latestReport.weather}</p>
                <p className="text-sm text-ink line-clamp-2">{latestReport.client_visible_summary}</p>
                {latestReport.issues_blockers && (
                  <div className="mt-3 flex items-center gap-2 text-xs text-warning">
                    <Icons.AlertTriangle />
                    <span>{latestReport.issues_blockers}</span>
                  </div>
                )}
              </Link>
            ) : (
              <div className="text-center py-8 text-muted">
                <Icons.Camera />
                <p className="mt-2">No site reports yet</p>
              </div>
            )}
            <Link href={`/projects/${demoProject.id}/site-reports/new`} className="mt-4 block">
              <Button variant="gold" className="w-full">
                <Icons.Camera />
                <span className="ml-2">New Site Report</span>
              </Button>
            </Link>
          </Card>
        </div>

        {/* Project Health & Stage Progress */}
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Project Health */}
          <Card className="flex flex-col items-center justify-center">
            <h3 className="text-lg font-semibold text-ink mb-4">Project Health</h3>
            <div className="relative w-32 h-32">
              <svg className="w-full h-full transform -rotate-90">
                <circle
                  cx="64"
                  cy="64"
                  r="56"
                  strokeWidth="12"
                  fill="none"
                  className="stroke-line"
                />
                <circle
                  cx="64"
                  cy="64"
                  r="56"
                  strokeWidth="12"
                  fill="none"
                  strokeDasharray={`${(demoProject.health_score / 100) * 352} 352`}
                  strokeLinecap="round"
                  className={demoProject.health_score >= 80 ? 'stroke-success' : demoProject.health_score >= 60 ? 'stroke-warning' : 'stroke-danger'}
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className={`text-3xl font-bold ${demoProject.health_score >= 80 ? 'text-success' : demoProject.health_score >= 60 ? 'text-warning' : 'text-danger'}`}>
                  {demoProject.health_score}%
                </span>
              </div>
            </div>
            <p className="text-sm text-muted mt-4 text-center">
              {demoProject.health_score >= 80 ? 'Project is on track' : demoProject.health_score >= 60 ? 'Some items need attention' : 'Immediate action required'}
            </p>
          </Card>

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
            <Link href={`/projects/${demoProject.id}/stages`} className="mt-4 block">
              <Button variant="ghost" className="w-full">
                View All Stages
                <Icons.ChevronRight />
              </Button>
            </Link>
          </Card>

          {/* Activity Timeline */}
          <Card>
            <h3 className="text-lg font-semibold text-ink mb-4">Recent Activity</h3>
            <div className="space-y-4">
              {[
                { action: 'Site report SR-0007 submitted', time: '2 hours ago', icon: Icons.Camera },
                { action: 'Decision DR-0001 status changed to pending', time: '5 days ago', icon: Icons.FileText },
                { action: 'Variation VO-0001 submitted for approval', time: '5 days ago', icon: Icons.ClipboardList },
                { action: 'Payment milestone marked overdue', time: '2 days ago', icon: Icons.DollarSign },
              ].map((activity, index) => (
                <div key={index} className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-line/50 rounded-lg flex items-center justify-center flex-shrink-0">
                    <activity.icon />
                  </div>
                  <div>
                    <p className="text-sm text-ink">{activity.action}</p>
                    <p className="text-xs text-muted">{activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </AppShell>
  );
}
