'use client';

import { AppShell } from '@/components/AppShell';
import Link from 'next/link';
import { Card, Button } from '@/components/ui';
import { Icons } from '@/components/layout';
import { demoProject } from '@/data/demo';

export default function ReportsPage() {
  const params = { id: demoProject.id };

  const reports = [
    {
      id: 'weekly',
      title: 'Weekly Project Report',
      description: 'Summary of project progress, decisions, variations, and site activities for the week.',
      icon: Icons.FileText,
    },
    {
      id: 'decisions',
      title: 'Decision Log Report',
      description: 'Complete log of all decisions with status, cost/time impact, and approval history.',
      icon: Icons.FileText,
    },
    {
      id: 'variations',
      title: 'Variation Log Report',
      description: 'All variations with cost impact, status, and payment tracking.',
      icon: Icons.ClipboardList,
    },
    {
      id: 'payments',
      title: 'Payment Status Report',
      description: 'Payment milestone status showing paid, due, and overdue amounts.',
      icon: Icons.DollarSign,
    },
    {
      id: 'health',
      title: 'Project Health Report',
      description: 'Project health score breakdown with risk flags and recommendations.',
      icon: Icons.BarChart3,
    },
  ];

  return (
    <AppShell projectId={demoProject.id}>
      <div className="p-4 lg:p-6 space-y-6">
        {/* Header */}
        <div>
          <nav className="flex items-center gap-2 text-sm mb-2">
            <Link href="/projects" className="text-muted hover:text-ink">Projects</Link>
            <span className="text-muted">/</span>
            <Link href={`/projects/${params.id}/dashboard`} className="text-muted hover:text-ink">{demoProject.name}</Link>
            <span className="text-muted">/</span>
            <span className="text-ink font-medium">Reports</span>
          </nav>
          <h1 className="text-2xl font-bold text-ink">Report Center</h1>
          <p className="text-muted mt-1">Generate professional reports for stakeholders</p>
        </div>

        {/* Reports Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reports.map((report) => (
            <Card key={report.id} className="hover:shadow-subtle transition-shadow">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-accent-gold/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <report.icon />
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-ink mb-1">{report.title}</h3>
                  <p className="text-sm text-muted mb-4">{report.description}</p>
                  <Button variant="secondary" size="sm" onClick={() => window.print()}>
                    Generate Report
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Export Options */}
        <Card>
          <h3 className="text-lg font-semibold text-ink mb-4">Export Options</h3>
          <div className="flex flex-wrap gap-3">
            <Button variant="secondary">
              <Icons.FileText />
              <span className="ml-2">Print All Reports</span>
            </Button>
            <Button variant="secondary">
              <span className="ml-2">Export to PDF (Coming Soon)</span>
            </Button>
          </div>
        </Card>
      </div>
    </AppShell>
  );
}
