'use client';

import { AppShell } from '@/components/AppShell';
import Link from 'next/link';
import { Card, Button, Input, Select, Avatar } from '@/components/ui';
import { Icons } from '@/components/layout';
import { demoProfile, demoWorkspace } from '@/data/demo';

export default function SettingsPage() {
  return (
    <AppShell>
      <div className="p-4 lg:p-6 max-w-4xl mx-auto space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-2xl font-bold text-ink">Settings</h1>
          <p className="text-muted mt-1">Manage your profile and workspace settings</p>
        </div>

        {/* Profile Section */}
        <Card>
          <h3 className="text-lg font-semibold text-ink mb-4">Profile</h3>
          <div className="flex items-center gap-6 mb-6">
            <Avatar name={demoProfile.full_name} size="lg" />
            <div>
              <Button variant="secondary" size="sm">Change Avatar</Button>
            </div>
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            <Input label="Full Name" defaultValue={demoProfile.full_name} />
            <Input label="Email" type="email" defaultValue={demoProfile.email} />
            <Input label="Phone" type="tel" defaultValue={demoProfile.phone} />
            <Select 
              label="Country"
              options={[
                { value: 'Ghana', label: 'Ghana' },
                { value: 'Nigeria', label: 'Nigeria' },
                { value: 'Kenya', label: 'Kenya' },
                { value: 'South Africa', label: 'South Africa' },
              ]}
            />
          </div>
          <div className="mt-6 flex justify-end">
            <Button variant="primary">Save Changes</Button>
          </div>
        </Card>

        {/* Workspace Section */}
        <Card>
          <h3 className="text-lg font-semibold text-ink mb-4">Workspace</h3>
          <div className="grid sm:grid-cols-2 gap-4">
            <Input label="Workspace Name" defaultValue={demoWorkspace.name} />
            <Select 
              label="Industry"
              options={[
                { value: 'Construction', label: 'Construction' },
                { value: 'Architecture', label: 'Architecture' },
                { value: 'Engineering', label: 'Engineering' },
                { value: 'Interior Design', label: 'Interior Design' },
              ]}
            />
            <Select 
              label="Country"
              options={[
                { value: 'Ghana', label: 'Ghana' },
                { value: 'Nigeria', label: 'Nigeria' },
                { value: 'Kenya', label: 'Kenya' },
                { value: 'South Africa', label: 'South Africa' },
              ]}
            />
            <Select 
              label="Default Currency"
              options={[
                { value: 'GHS', label: 'GHS - Ghana Cedi' },
                { value: 'USD', label: 'USD - US Dollar' },
                { value: 'EUR', label: 'EUR - Euro' },
                { value: 'GBP', label: 'GBP - British Pound' },
              ]}
            />
          </div>
          <div className="mt-6 flex justify-end">
            <Button variant="primary">Save Changes</Button>
          </div>
        </Card>

        {/* Notifications Section */}
        <Card>
          <h3 className="text-lg font-semibold text-ink mb-4">Notifications</h3>
          <div className="space-y-4">
            <label className="flex items-center justify-between p-4 bg-line/30 rounded-lg cursor-pointer">
              <div>
                <span className="font-medium text-ink">Email notifications</span>
                <p className="text-sm text-muted">Receive email updates for pending approvals</p>
              </div>
              <input type="checkbox" className="w-5 h-5 rounded" defaultChecked />
            </label>
            <label className="flex items-center justify-between p-4 bg-line/30 rounded-lg cursor-pointer">
              <div>
                <span className="font-medium text-ink">Decision reminders</span>
                <p className="text-sm text-muted">Get reminded when decisions are due</p>
              </div>
              <input type="checkbox" className="w-5 h-5 rounded" defaultChecked />
            </label>
            <label className="flex items-center justify-between p-4 bg-line/30 rounded-lg cursor-pointer">
              <div>
                <span className="font-medium text-ink">Payment alerts</span>
                <p className="text-sm text-muted">Notifications for overdue payments</p>
              </div>
              <input type="checkbox" className="w-5 h-5 rounded" defaultChecked />
            </label>
          </div>
        </Card>
      </div>
    </AppShell>
  );
}
