'use client';

import { AppShell } from '@/components/AppShell';
import Link from 'next/link';
import { Card, Button, StatusBadge, Table, TableHeader, TableBody, TableRow, TableHead, TableCell, EmptyState } from '@/components/ui';
import { Icons } from '@/components/layout';
import { demoProject, demoPaymentMilestones } from '@/data/demo';
import { formatCurrency, formatDate, isOverdue } from '@/lib/utils';

export default function PaymentsPage() {
  const params = { id: demoProject.id };
  const payments = demoPaymentMilestones;
  
  const totalPaid = payments.filter(p => p.status === 'paid').reduce((sum, p) => sum + p.amount_paid, 0);
  const totalOutstanding = payments.filter(p => p.status !== 'paid').reduce((sum, p) => sum + p.amount, 0);
  const totalOverdue = payments.filter(p => p.status === 'overdue').reduce((sum, p) => sum + p.amount, 0);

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
              <span className="text-ink font-medium">Payments</span>
            </nav>
            <h1 className="text-2xl font-bold text-ink">Payment Milestones</h1>
          </div>
          <Button variant="primary">
            <Icons.Plus />
            <span className="ml-2">New Milestone</span>
          </Button>
        </div>

        {/* Summary Cards */}
        <div className="grid sm:grid-cols-4 gap-4">
          <Card className="!p-4">
            <p className="text-sm text-muted mb-1">Contract Sum</p>
            <p className="text-xl font-bold text-ink">{formatCurrency(demoProject.contract_sum)}</p>
          </Card>
          <Card className="!p-4">
            <p className="text-sm text-muted mb-1">Paid to Date</p>
            <p className="text-xl font-bold text-success">{formatCurrency(totalPaid)}</p>
          </Card>
          <Card className="!p-4">
            <p className="text-sm text-muted mb-1">Outstanding</p>
            <p className="text-xl font-bold text-warning">{formatCurrency(totalOutstanding)}</p>
          </Card>
          <Card className="!p-4">
            <p className="text-sm text-muted mb-1">Overdue</p>
            <p className={`text-xl font-bold ${totalOverdue > 0 ? 'text-danger' : 'text-success'}`}>
              {formatCurrency(totalOverdue)}
            </p>
          </Card>
        </div>

        {/* Progress Bar */}
        <Card className="!p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-muted">Payment Progress</span>
            <span className="text-sm font-medium text-ink">
              {formatCurrency(totalPaid)} of {formatCurrency(demoProject.contract_sum)}
            </span>
          </div>
          <div className="h-3 bg-line rounded-full overflow-hidden">
            <div 
              className="h-full bg-success rounded-full transition-all"
              style={{ width: `${(totalPaid / demoProject.contract_sum) * 100}%` }}
            />
          </div>
          <div className="flex justify-between mt-2 text-xs text-muted">
            <span>0%</span>
            <span>{Math.round((totalPaid / demoProject.contract_sum) * 100)}% paid</span>
            <span>100%</span>
          </div>
        </Card>

        {/* Payments Table */}
        {payments.length > 0 ? (
          <Card className="!p-0 overflow-hidden">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Milestone</TableHead>
                  <TableHead>Due Date</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead>Paid</TableHead>
                  <TableHead>Balance</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {payments.map((payment) => (
                  <TableRow key={payment.id}>
                    <TableCell>
                      <div>
                        <p className="font-medium text-ink">{payment.title}</p>
                        {payment.invoice_no && (
                          <p className="text-xs text-muted">Invoice: {payment.invoice_no}</p>
                        )}
                      </div>
                    </TableCell>
                    <TableCell>
                      <span className={`text-sm ${isOverdue(payment.due_date) && payment.status !== 'paid' ? 'text-danger' : 'text-muted'}`}>
                        {formatDate(payment.due_date)}
                        {isOverdue(payment.due_date) && payment.status !== 'paid' && ' (Overdue)'}
                      </span>
                    </TableCell>
                    <TableCell>
                      <span className="font-medium text-ink">{formatCurrency(payment.amount)}</span>
                    </TableCell>
                    <TableCell>
                      <span className="text-success">{formatCurrency(payment.amount_paid)}</span>
                    </TableCell>
                    <TableCell>
                      <span className={payment.amount - payment.amount_paid > 0 ? 'text-warning' : 'text-muted'}>
                        {formatCurrency(payment.amount - payment.amount_paid)}
                      </span>
                    </TableCell>
                    <TableCell>
                      <StatusBadge status={payment.status} />
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Card>
        ) : (
          <Card>
            <EmptyState
              icon={<Icons.DollarSign />}
              title="No payment milestones yet"
              description="Set up payment milestones to track contract sum drawdown."
              action={<Button variant="primary"><Icons.Plus /><span className="ml-2">New Milestone</span></Button>}
            />
          </Card>
        )}
      </div>
    </AppShell>
  );
}
