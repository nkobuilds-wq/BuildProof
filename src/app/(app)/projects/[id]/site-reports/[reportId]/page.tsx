'use client';

import { AppShell } from '@/components/AppShell';
import Link from 'next/link';
import { Card, Button, StatusBadge } from '@/components/ui';
import { Icons } from '@/components/layout';
import { demoProject, demoSiteReports, demoStages } from '@/data/demo';
import { formatDate } from '@/lib/utils';

export default function SiteReportDetailPage() {
  const params = { id: demoProject.id };
  const report = demoSiteReports[0];
  const stage = demoStages.find(s => s.id === report.stage_id);

  return (
    <AppShell projectId={demoProject.id}>
      <div className="p-4 lg:p-6 space-y-6">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm">
          <Link href="/projects" className="text-muted hover:text-ink">Projects</Link>
          <span className="text-muted">/</span>
          <Link href={`/projects/${params.id}/dashboard`} className="text-muted hover:text-ink">{demoProject.name}</Link>
          <span className="text-muted">/</span>
          <Link href={`/projects/${params.id}/site-reports`} className="text-muted hover:text-ink">Site Reports</Link>
          <span className="text-muted">/</span>
          <span className="text-ink font-medium">{report.report_no}</span>
        </nav>

        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <span className="text-2xl font-bold text-accent-gold">{report.report_no}</span>
              <StatusBadge status={report.status} />
            </div>
            <p className="text-muted">{report.reporting_period}</p>
          </div>
          <div className="flex items-center gap-2 no-print">
            <Button variant="secondary" onClick={() => window.print()}>
              <Icons.FileText />
              <span className="ml-2">Print Report</span>
            </Button>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Summary */}
            <Card>
              <h3 className="text-lg font-semibold text-ink mb-4">Client Summary</h3>
              <div className="p-4 bg-accent-gold/5 border border-accent-gold/20 rounded-lg">
                <p className="text-ink">{report.client_visible_summary}</p>
              </div>
            </Card>

            {/* Work Completed */}
            <Card>
              <h3 className="text-lg font-semibold text-ink mb-4">Work Completed</h3>
              {report.work_completed && (
                <div className="mb-4">
                  <p className="text-sm text-muted mb-1">Work Completed</p>
                  <p className="text-ink">{report.work_completed}</p>
                </div>
              )}
              <div className="grid sm:grid-cols-2 gap-4">
                {report.labour_on_site && (
                  <div>
                    <p className="text-sm text-muted mb-1">Labour on Site</p>
                    <p className="text-ink">{report.labour_on_site}</p>
                  </div>
                )}
                {report.materials_delivered && (
                  <div>
                    <p className="text-sm text-muted mb-1">Materials Delivered</p>
                    <p className="text-ink">{report.materials_delivered}</p>
                  </div>
                )}
                {report.equipment_used && (
                  <div>
                    <p className="text-sm text-muted mb-1">Equipment Used</p>
                    <p className="text-ink">{report.equipment_used}</p>
                  </div>
                )}
              </div>
            </Card>

            {/* Issues */}
            {(report.issues_blockers || report.decisions_needed) && (
              <Card>
                <h3 className="text-lg font-semibold text-ink mb-4">Issues & Decisions</h3>
                {report.issues_blockers && (
                  <div className="mb-4">
                    <p className="text-sm text-muted mb-1">Issues / Blockers</p>
                    <p className="text-warning">{report.issues_blockers}</p>
                  </div>
                )}
                {report.decisions_needed && (
                  <div>
                    <p className="text-sm text-muted mb-1">Decisions Needed</p>
                    <p className="text-ink">{report.decisions_needed}</p>
                  </div>
                )}
              </Card>
            )}

            {/* Observations */}
            {(report.safety_observations || report.quality_observations) && (
              <Card>
                <h3 className="text-lg font-semibold text-ink mb-4">Observations</h3>
                {report.safety_observations && (
                  <div className="mb-4">
                    <p className="text-sm text-muted mb-1">Safety Observations</p>
                    <p className="text-ink">{report.safety_observations}</p>
                  </div>
                )}
                {report.quality_observations && (
                  <div>
                    <p className="text-sm text-muted mb-1">Quality Observations</p>
                    <p className="text-ink">{report.quality_observations}</p>
                  </div>
                )}
              </Card>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Report Details */}
            <Card>
              <h3 className="text-lg font-semibold text-ink mb-4">Report Details</h3>
              <div className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-muted">Date</span>
                  <span className="text-ink font-medium">{formatDate(report.report_date)}</span>
                </div>
                {stage && (
                  <div className="flex justify-between text-sm">
                    <span className="text-muted">Stage</span>
                    <span className="text-ink">{stage.name}</span>
                  </div>
                )}
                {report.weather && (
                  <div className="flex justify-between text-sm">
                    <span className="text-muted">Weather</span>
                    <span className="text-ink">{report.weather}</span>
                  </div>
                )}
                <div className="flex justify-between text-sm">
                  <span className="text-muted">Prepared By</span>
                  <span className="text-ink">Kwame Asante</span>
                </div>
              </div>
            </Card>

            {/* Print Button */}
            <Card className="no-print">
              <h3 className="text-lg font-semibold text-ink mb-4">Export</h3>
              <Button variant="secondary" className="w-full" onClick={() => window.print()}>
                <Icons.FileText />
                <span className="ml-2">Print Report</span>
              </Button>
            </Card>
          </div>
        </div>
      </div>

      {/* Print-only header */}
      <div className="hidden print:block p-8">
        <div className="text-center border-b pb-4 mb-4">
          <h1 className="text-2xl font-bold">{demoProject.name}</h1>
          <p className="text-muted">{demoProject.project_code} | {demoProject.client_name}</p>
          <h2 className="text-xl font-semibold mt-4">Site Report: {report.report_no}</h2>
          <p className="text-muted">{report.reporting_period} - {formatDate(report.report_date)}</p>
        </div>
      </div>
    </AppShell>
  );
}
