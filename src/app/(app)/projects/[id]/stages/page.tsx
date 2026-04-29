'use client';

import { AppShell } from '@/components/AppShell';
import Link from 'next/link';
import { Card, Button } from '@/components/ui';
import { Icons } from '@/components/layout';
import { demoProject, demoStages } from '@/data/demo';
import { formatDate, formatStatus } from '@/lib/utils';

export default function StagesPage() {
  const params = { id: demoProject.id };
  const stages = demoStages;
  const completedCount = stages.filter(s => s.status === 'completed').length;
  const progress = Math.round((completedCount / stages.length) * 100);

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
              <span className="text-ink font-medium">Stages</span>
            </nav>
            <h1 className="text-2xl font-bold text-ink">Project Stages</h1>
            <p className="text-muted mt-1">{completedCount} of {stages.length} stages completed</p>
          </div>
        </div>

        {/* Progress */}
        <Card className="!p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-muted">Overall Progress</span>
            <span className="text-sm font-medium text-ink">{progress}%</span>
          </div>
          <div className="h-3 bg-line rounded-full overflow-hidden">
            <div className="h-full bg-accent-gold rounded-full transition-all" style={{ width: `${progress}%` }} />
          </div>
        </Card>

        {/* Stages Timeline */}
        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-line" />

          <div className="space-y-4">
            {stages.map((stage, index) => {
              const isCompleted = stage.status === 'completed';
              const isInProgress = stage.status === 'in_progress';
              const isCurrent = stage.id === demoProject.current_stage_id;

              return (
                <div key={stage.id} className="relative flex items-start gap-6">
                  {/* Timeline Dot */}
                  <div className={`relative z-10 w-12 h-12 rounded-full flex items-center justify-center ${
                    isCompleted 
                      ? 'bg-success text-white' 
                      : isInProgress 
                        ? 'bg-accent-gold text-white' 
                        : 'bg-line text-muted'
                  }`}>
                    {isCompleted ? (
                      <Icons.CheckCircle />
                    ) : (
                      <span className="text-sm font-bold">{index + 1}</span>
                    )}
                  </div>

                  {/* Stage Card */}
                  <Card className={`flex-1 ${isCurrent ? 'border-2 border-accent-gold' : ''}`}>
                    <div className="flex items-start justify-between">
                      <div>
                        <div className="flex items-center gap-3">
                          <h3 className={`text-lg font-semibold ${isCurrent ? 'text-accent-gold' : 'text-ink'}`}>
                            {stage.name}
                          </h3>
                          {isCurrent && (
                            <span className="px-2 py-0.5 bg-accent-gold/10 text-accent-gold text-xs font-medium rounded">
                              Current
                            </span>
                          )}
                        </div>
                        <div className="flex items-center gap-4 mt-2 text-sm text-muted">
                          {stage.planned_start && stage.planned_end && (
                            <span>Planned: {formatDate(stage.planned_start)} - {formatDate(stage.planned_end)}</span>
                          )}
                        </div>
                        {stage.actual_start && (
                          <div className="flex items-center gap-4 mt-1 text-sm text-muted">
                            <span>Actual: {formatDate(stage.actual_start)}{stage.actual_end ? ` - ${formatDate(stage.actual_end)}` : ' (ongoing)'}</span>
                          </div>
                        )}
                      </div>
                      <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                        isCompleted 
                          ? 'bg-green-100 text-green-800' 
                          : isInProgress 
                            ? 'bg-blue-100 text-blue-800' 
                            : 'bg-gray-100 text-gray-600'
                      }`}>
                        {formatStatus(stage.status)}
                      </span>
                    </div>
                  </Card>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </AppShell>
  );
}
