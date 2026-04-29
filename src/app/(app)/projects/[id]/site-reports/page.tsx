'use client';

import { AppShell } from '@/components/AppShell';
import Link from 'next/link';
import { Card, Button, StatusBadge, EmptyState } from '@/components/ui';
import { Icons } from '@/components/layout';
import { demoProject, demoSiteReports } from '@/data/demo';
import { formatDate, formatRelativeDate } from '@/lib/utils';

export default function SiteReportsPage() {
  const params = { id: demoProject.id };
  const reports = demoSiteReports;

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
              <span className="text-ink font-medium">Site Reports</span>
            </nav>
            <h1 className="text-2xl font-bold text-ink">Site Reports</h1>
            <p className="text-muted mt-1">{reports.length} report{reports.length !== 1 ? 's' : ''} submitted</p>
          </div>
          <Link href={`/projects/${params.id}/site-reports/new`}>
            <Button variant="gold">
              <Icons.Camera />
              <span className="ml-2">New Site Report</span>
            </Button>
          </Link>
        </div>

        {/* Reports Grid */}
        {reports.length > 0 ? (
          <div className="grid md:grid-cols-2 gap-4">
            {reports.map((report) => (
              <Link key={report.id} href={`/projects/${params.id}/site-reports/${report.id}`}>
                <Card className="hover:shadow-subtle transition-shadow">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <span className="text-lg font-bold text-accent-gold">{report.report_no}</span>
                      <StatusBadge status={report.status} className="ml-2" />
                    </div>
                    <span className="text-sm text-muted">{formatRelativeDate(report.report_date)}</span>
                  </div>
                  
                  <div className="space-y-2 mb-4">
                    <div className="flex items-center gap-2 text-sm">
                      <Icons.Calendar />
                      <span className="text-muted">{formatDate(report.report_date)}</span>
                    </div>
                    {report.weather && (
                      <div className="flex items-center gap-2 text-sm">
                        <span className="text-muted">Weather:</span>
                        <span className="text-ink">{report.weather}</span>
                      </div>
                    )}
                    {report.reporting_period && (
                      <div className="flex items-center gap-2 text-sm">
                        <span className="text-muted">Period:</span>
                        <span className="text-ink">{report.reporting_period}</span>
                      </div>
                    )}
                  </div>

                  <div className="p-3 bg-line/30 rounded-lg">
                    <p className="text-sm text-ink line-clamp-2">{report.client_visible_summary}</p>
                  </div>

                  {report.issues_blockers && (
                    <div className="mt-3 flex items-center gap-2 text-sm text-warning">
                      <Icons.AlertTriangle />
                      <span>{report.issues_blockers}</span>
                    </div>
                  )}
                </Card>
              </Link>
            ))}
          </div>
        ) : (
          <Card>
            <EmptyState
              icon={<Icons.Camera />}
              title="No site reports yet"
              description="Start documenting site progress with daily or weekly reports."
              action={
                <Link href={`/projects/${params.id}/site-reports/new`}>
                  <Button variant="gold">
                    <Icons.Camera />
                    <span className="ml-2">New Site Report</span>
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
