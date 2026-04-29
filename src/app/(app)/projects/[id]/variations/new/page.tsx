'use client';

import { AppShell } from '@/components/AppShell';
import Link from 'next/link';
import { Card, Button, Input, Textarea, Select } from '@/components/ui';
import { Icons } from '@/components/layout';
import { demoProject } from '@/data/demo';

export default function NewVariationPage() {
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
          <Link href={`/projects/${params.id}/variations`} className="text-muted hover:text-ink">Variations</Link>
          <span className="text-muted">/</span>
          <span className="text-ink font-medium">New Variation Order</span>
        </nav>

        {/* Header */}
        <div>
          <h1 className="text-2xl font-bold text-ink">New Variation Order</h1>
          <p className="text-muted mt-1">Submit a variation order for scope changes requiring approval</p>
        </div>

        {/* Form */}
        <Card>
          <form className="space-y-6">
            {/* Basic Info */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-ink">Variation Information</h3>
              <div className="grid sm:grid-cols-2 gap-4">
                <Input 
                  label="Variation Title"
                  placeholder="e.g., Upgrade guest washroom wall finish"
                  required
                />
                <Select 
                  label="Reason"
                  options={[
                    { value: '', label: 'Select reason' },
                    { value: 'client_request', label: 'Client request' },
                    { value: 'design_change', label: 'Design change' },
                    { value: 'site_condition', label: 'Site condition' },
                    { value: 'regulatory', label: 'Regulatory requirement' },
                    { value: 'error_omission', label: 'Error or omission' },
                    { value: 'other', label: 'Other' },
                  ]}
                />
              </div>
            </div>

            {/* Scope Description */}
            <div className="space-y-4 pt-4 border-t border-line">
              <h3 className="text-lg font-semibold text-ink">Scope Description</h3>
              <Textarea 
                label="Describe the variation scope"
                placeholder="Provide a detailed description of the work to be done or changed..."
                rows={4}
                required
              />
            </div>

            {/* Impact Assessment */}
            <div className="space-y-4 pt-4 border-t border-line">
              <h3 className="text-lg font-semibold text-ink">Impact Assessment</h3>
              <div className="grid sm:grid-cols-2 gap-4">
                <Input 
                  label="Cost Impact (GHS)"
                  type="number"
                  placeholder="0"
                  hint="Additional cost to the contract sum"
                />
                <Input 
                  label="Time Impact (days)"
                  type="number"
                  placeholder="0"
                  hint="Additional time required"
                />
              </div>
              <Textarea 
                label="Programme Impact Note"
                placeholder="Describe any programme implications..."
                rows={2}
              />
            </div>

            {/* Payment Condition */}
            <div className="space-y-4 pt-4 border-t border-line">
              <h3 className="text-lg font-semibold text-ink">Payment Condition</h3>
              <label className="flex items-center gap-3 p-4 bg-line/30 rounded-lg cursor-pointer">
                <input type="checkbox" className="w-5 h-5 rounded" />
                <div>
                  <span className="font-medium text-ink">Payment required before work commences</span>
                  <p className="text-sm text-muted">Variation payment must be received before any work begins</p>
                </div>
              </label>
            </div>

            {/* Linked Decision */}
            <div className="space-y-4 pt-4 border-t border-line">
              <h3 className="text-lg font-semibold text-ink">Linked Decision (Optional)</h3>
              <Select 
                label="Related Decision"
                options={[
                  { value: '', label: 'Select decision (if applicable)' },
                  { value: 'dec-001', label: 'DR-0001: Approve marble tile option' },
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
                hint="The person who needs to approve this variation"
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
              <Link href={`/projects/${params.id}/variations`}>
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
