'use client';

import { AppShell } from '@/components/AppShell';
import Link from 'next/link';
import { Card, Button, Avatar } from '@/components/ui';
import { Icons } from '@/components/layout';
import { demoProject, demoProjectMembers } from '@/data/demo';

export default function PeoplePage() {
  const params = { id: demoProject.id };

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
              <span className="text-ink font-medium">People</span>
            </nav>
            <h1 className="text-2xl font-bold text-ink">Project Team</h1>
            <p className="text-muted mt-1">{demoProjectMembers.length} member{demoProjectMembers.length !== 1 ? 's' : ''}</p>
          </div>
          <Button variant="primary">
            <Icons.Plus />
            <span className="ml-2">Invite Member</span>
          </Button>
        </div>

        {/* Team Members */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {demoProjectMembers.map((member) => (
            <Card key={member.id}>
              <div className="flex items-start gap-4">
                <Avatar name={member.name} size="lg" />
                <div className="flex-1">
                  <p className="font-semibold text-ink">{member.name}</p>
                  <p className="text-sm text-muted">{member.email}</p>
                  <div className="flex items-center gap-2 mt-2">
                    <span className="px-2 py-1 bg-line/50 text-xs font-medium text-ink rounded capitalize">
                      {member.project_role.replace('_', ' ')}
                    </span>
                    {member.can_approve && (
                      <span className="px-2 py-1 bg-success/10 text-xs font-medium text-success rounded">
                        Can Approve
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </Card>
          ))}

          {/* Invite Card */}
          <Card className="flex flex-col items-center justify-center border-dashed border-2 border-line bg-line/10 hover:border-accent-gold/50 transition-colors cursor-pointer">
            <div className="w-12 h-12 bg-line/50 rounded-full flex items-center justify-center mb-4">
              <Icons.Plus />
            </div>
            <p className="text-sm font-medium text-ink">Invite Team Member</p>
          </Card>
        </div>
      </div>
    </AppShell>
  );
}
