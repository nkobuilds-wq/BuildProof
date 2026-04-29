'use client';

import { AppShell } from '@/components/AppShell';
import Link from 'next/link';
import { Card, Button, StatusBadge, HealthScore } from '@/components/ui';
import { Icons } from '@/components/layout';
import { demoProject, demoDecisions, demoVariations, demoPaymentMilestones } from '@/data/demo';
import { formatCurrency, formatDate } from '@/lib/utils';

export default function ProjectsPage() {
  const pendingDecisions = demoDecisions.filter(d => d.status === 'pending').length;
  const pendingVariations = demoVariations.filter(v => v.status === 'submitted').length;
  const overduePayments = demoPaymentMilestones.filter(p => p.status === 'overdue').length;

  const projects = [demoProject];

  return (
    <AppShell>
      <div className="p-4 lg:p-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <h1 className="text-2xl font-bold text-ink">Projects</h1>
            <p className="text-muted mt-1">Manage your construction and professional service projects</p>
          </div>
          <Button variant="primary">
            <Icons.Plus />
            <span className="ml-2">New Project</span>
          </Button>
        </div>

        {/* Project Cards */}
        <div className="grid lg:grid-cols-2 xl:grid-cols-3 gap-6">
          {projects.map((project) => (
            <Link key={project.id} href={`/projects/${project.id}/dashboard`}>
              <Card className="h-full hover:shadow-subtle transition-shadow">
                {/* Project Header */}
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <p className="text-sm text-accent-gold font-medium mb-1">{project.project_code}</p>
                    <h3 className="text-lg font-semibold text-ink">{project.name}</h3>
                    <p className="text-sm text-muted mt-1">{project.location}</p>
                  </div>
                  <StatusBadge status={project.status} />
                </div>

                {/* Project Details */}
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div>
                    <p className="text-xs text-muted">Client</p>
                    <p className="text-sm font-medium text-ink">{project.client_name}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted">Contract Sum</p>
                    <p className="text-sm font-medium text-ink">{formatCurrency(project.contract_sum)}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted">Completion</p>
                    <p className="text-sm font-medium text-ink">
                      {project.planned_completion_date
                        ? formatDate(project.planned_completion_date)
                        : '—'}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-muted">Type</p>
                    <p className="text-sm font-medium text-ink">{project.project_type}</p>
                  </div>
                </div>

                {/* Quick Stats */}
                <div className="flex items-center gap-4 pt-4 border-t border-line">
                  <div className="flex items-center gap-2">
                    <Icons.FileText />
                    <span className="text-sm text-muted">{pendingDecisions} pending</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Icons.ClipboardList />
                    <span className="text-sm text-muted">{pendingVariations} pending</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Icons.DollarSign />
                    <span className={`text-sm ${overduePayments > 0 ? 'text-danger' : 'text-muted'}`}>
                      {overduePayments} overdue
                    </span>
                  </div>
                </div>

                {/* Health Score */}
                <div className="flex items-center justify-between mt-4 pt-4 border-t border-line">
                  <div className="flex items-center gap-2">
                    <HealthScore score={project.health_score} size="sm" showLabel={false} />
                    <div>
                      <p className="text-xs text-muted">Health Score</p>
                      <p className={`text-sm font-medium ${
                        project.health_score >= 80 ? 'text-success' :
                        project.health_score >= 60 ? 'text-warning' : 'text-danger'
                      }`}>
                        {project.health_score >= 80 ? 'Good' : project.health_score >= 60 ? 'Fair' : 'Poor'}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center text-accent-gold text-sm font-medium">
                    Open Project
                    <Icons.ChevronRight />
                  </div>
                </div>
              </Card>
            </Link>
          ))}

          {/* Empty State Card */}
          <Card className="h-full flex flex-col items-center justify-center border-dashed border-2 border-line bg-line/10">
            <div className="w-12 h-12 bg-line/50 rounded-full flex items-center justify-center mb-4">
              <Icons.Plus />
            </div>
            <h3 className="text-lg font-semibold text-ink mb-2">Add New Project</h3>
            <p className="text-sm text-muted text-center mb-4">
              Create a new project to start tracking decisions, variations, and payments.
            </p>
            <Button variant="secondary">
              <span className="ml-2">New Project</span>
            </Button>
          </Card>
        </div>
      </div>
    </AppShell>
  );
}
