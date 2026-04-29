'use client';

import { AppShell } from '@/components/AppShell';
import Link from 'next/link';
import { Card, Button, Input, Textarea, StatusBadge } from '@/components/ui';
import { Icons } from '@/components/layout';
import { demoProject, demoStages } from '@/data/demo';

export default function NewSiteReportPage() {
  const params = { id: demoProject.id };

  return (
    <AppShell projectId={demoProject.id}>
      <div className="p-4 lg:p-6 max-w-4xl mx-auto space-y-6">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm">
          <Link href="/projects" className="text-muted hover:text-ink">Projects</Link>
          <span className="text-muted">/</span>
          <Link href={`/projects/${params.id}/dashboard`} className="text-muted hover:text-ink">{demoProject.name}</Link>
          <span className="text-muted">/</span>
          <Link href={`/projects/${params.id}/site-reports`} className="text-muted hover:text-ink">Site Reports</Link>
          <span className="text-muted">/</span>
          <span className="text-ink font-medium">New Site Report</span>
        </nav>

        {/* Header */}
        <div>
          <h1 className="text-2xl font-bold text-ink">New Site Report</h1>
          <p className="text-muted mt-1">Document today's site progress and observations</p>
        </div>

        {/* Form */}
        <Card>
          <form className="space-y-6">
            {/* Basic Info */}
            <div className="grid sm:grid-cols-3 gap-4">
              <Input label="Report Date" type="date" defaultValue="2026-04-29" required />
              <Input label="Reporting Period" placeholder="Week 4, April 2026" />
              <Input label="Weather" placeholder="Partly cloudy, dry" />
            </div>

            {/* Work Completed */}
            <div className="space-y-4 pt-4 border-t border-line">
              <h3 className="text-lg font-semibold text-ink">Work Completed</h3>
              <Textarea 
                label="Work completed today/this week"
                placeholder="Describe the work completed..."
                rows={3}
              />
              <Textarea 
                label="Labour on Site"
                placeholder="e.g., Masons: 6, Carpenters: 3, Labourers: 5"
              />
              <Textarea 
                label="Materials Delivered"
                placeholder="e.g., Cement, quarry dust, blocks"
              />
              <Textarea 
                label="Equipment Used"
                placeholder="e.g., Concrete mixer, block cutter"
              />
            </div>

            {/* Issues & Decisions */}
            <div className="space-y-4 pt-4 border-t border-line">
              <h3 className="text-lg font-semibold text-ink">Issues & Decisions</h3>
              <Textarea 
                label="Issues / Blockers"
                placeholder="Any issues or blockers encountered..."
                rows={2}
              />
              <Textarea 
                label="Decisions Needed"
                placeholder="Any decisions requiring client/consultant input..."
                rows={2}
              />
            </div>

            {/* Observations */}
            <div className="space-y-4 pt-4 border-t border-line">
              <h3 className="text-lg font-semibold text-ink">Observations</h3>
              <Textarea 
                label="Safety Observations"
                placeholder="Safety-related observations..."
                rows={2}
              />
              <Textarea 
                label="Quality Observations"
                placeholder="Quality-related observations..."
                rows={2}
              />
            </div>

            {/* Client Summary */}
            <div className="space-y-4 pt-4 border-t border-line">
              <h3 className="text-lg font-semibold text-ink">Client-Visible Summary</h3>
              <Textarea 
                label="Summary for client"
                placeholder="A brief summary the client can see..."
                hint="This will be visible to the client in their portal"
                rows={3}
              />
            </div>

            {/* Photos */}
            <div className="space-y-4 pt-4 border-t border-line">
              <h3 className="text-lg font-semibold text-ink">Photos</h3>
              <div className="border-2 border-dashed border-line rounded-lg p-8 text-center">
                <Icons.Camera />
                <p className="text-muted mt-2 mb-4">Tap to add photos or drag and drop</p>
                <Button variant="secondary" type="button">
                  Add Photos
                </Button>
              </div>
            </div>

            {/* Actions */}
            <div className="flex items-center justify-end gap-3 pt-4 border-t border-line">
              <Link href={`/projects/${params.id}/site-reports`}>
                <Button variant="secondary">Cancel</Button>
              </Link>
              <Button variant="secondary">Save as Draft</Button>
              <Button variant="gold">Publish Report</Button>
            </div>
          </form>
        </Card>
      </div>
    </AppShell>
  );
}
