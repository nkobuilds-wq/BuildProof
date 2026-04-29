'use client';

import { AppShell } from '@/components/AppShell';
import Link from 'next/link';
import { Card, Button, Input, Textarea, Select } from '@/components/ui';
import { Icons } from '@/components/layout';
import { demoProject } from '@/data/demo';

export default function NewDecisionPage() {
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
          <Link href={`/projects/${params.id}/decisions`} className="text-muted hover:text-ink">Decisions</Link>
          <span className="text-muted">/</span>
          <span className="text-ink font-medium">New Decision Request</span>
        </nav>

        {/* Header */}
        <div>
          <h1 className="text-2xl font-bold text-ink">New Decision Request</h1>
          <p className="text-muted mt-1">Submit a decision request for client approval</p>
        </div>

        {/* Form */}
        <Card>
          <form className="space-y-6">
            {/* Basic Info */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-ink">Decision Information</h3>
              <div className="grid sm:grid-cols-2 gap-4">
                <Input 
                  label="Decision Title"
                  placeholder="e.g., Approve marble tile option for guest washroom"
                  required
                />
                <Select 
                  label="Category"
                  options={[
                    { value: '', label: 'Select category' },
                    { value: 'finishes', label: 'Finishes' },
                    { value: 'structure', label: 'Structure' },
                    { value: 'mep', label: 'MEP' },
                    { value: 'design', label: 'Design' },
                    { value: 'programme', label: 'Programme' },
                    { value: 'other', label: 'Other' },
                  ]}
                />
              </div>
              <Textarea 
                label="What decision is required?"
                placeholder="Describe the decision that needs to be made..."
                rows={4}
                required
              />
            </div>

            {/* Options */}
            <div className="space-y-4 pt-4 border-t border-line">
              <h3 className="text-lg font-semibold text-ink">Options</h3>
              <p className="text-sm text-muted">Add the options the approver can choose from. Mark the recommended option.</p>
              
              <div className="space-y-3">
                {/* Option 1 */}
                <div className="p-4 bg-line/30 rounded-lg space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-ink">Option 1</span>
                    <label className="flex items-center gap-2 text-sm text-muted">
                      <input type="checkbox" className="rounded" /> Recommended
                    </label>
                  </div>
                  <Input placeholder="Option label" />
                  <Textarea placeholder="Description (optional)" rows={2} />
                  <div className="grid sm:grid-cols-2 gap-4">
                    <Input label="Cost Impact (GHS)" type="number" placeholder="0" />
                    <Input label="Time Impact (days)" type="number" placeholder="0" />
                  </div>
                </div>

                {/* Option 2 */}
                <div className="p-4 bg-line/30 rounded-lg space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-ink">Option 2</span>
                    <label className="flex items-center gap-2 text-sm text-muted">
                      <input type="checkbox" className="rounded" /> Recommended
                    </label>
                  </div>
                  <Input placeholder="Option label" />
                  <Textarea placeholder="Description (optional)" rows={2} />
                  <div className="grid sm:grid-cols-2 gap-4">
                    <Input label="Cost Impact (GHS)" type="number" placeholder="0" />
                    <Input label="Time Impact (days)" type="number" placeholder="0" />
                  </div>
                </div>
              </div>

              <Button variant="ghost" type="button">
                <Icons.Plus />
                <span className="ml-2">Add Another Option</span>
              </Button>
            </div>

            {/* Impact & Timeline */}
            <div className="space-y-4 pt-4 border-t border-line">
              <h3 className="text-lg font-semibold text-ink">Impact & Timeline</h3>
              <div className="grid sm:grid-cols-3 gap-4">
                <Input label="Total Cost Impact (GHS)" type="number" placeholder="0" />
                <Input label="Total Time Impact (days)" type="number" placeholder="0" />
                <Input label="Due Date" type="date" />
              </div>
              <Select 
                label="Priority"
                options={[
                  { value: 'low', label: 'Low' },
                  { value: 'normal', label: 'Normal' },
                  { value: 'high', label: 'High' },
                  { value: 'critical', label: 'Critical' },
                ]}
              />
            </div>

            {/* Approver */}
            <div className="space-y-4 pt-4 border-t border-line">
              <h3 className="text-lg font-semibold text-ink">Approver</h3>
              <Input 
                label="Approver Email"
                type="email"
                placeholder="client@example.com"
                hint="The person who needs to make this decision"
                required
              />
            </div>

            {/* Attachments */}
            <div className="space-y-4 pt-4 border-t border-line">
              <h3 className="text-lg font-semibold text-ink">Attachments</h3>
              <div className="border-2 border-dashed border-line rounded-lg p-8 text-center">
                <Icons.Image />
                <p className="text-muted mt-2 mb-4">Drag and drop files here, or click to browse</p>
                <Button variant="secondary" type="button">
                  Browse Files
                </Button>
              </div>
            </div>

            {/* Actions */}
            <div className="flex items-center justify-end gap-3 pt-4 border-t border-line">
              <Link href={`/projects/${params.id}/decisions`}>
                <Button variant="secondary">Cancel</Button>
              </Link>
              <Button variant="secondary">Save as Draft</Button>
              <Button variant="primary">Submit for Approval</Button>
            </div>
          </form>
        </Card>
      </div>
    </AppShell>
  );
}
