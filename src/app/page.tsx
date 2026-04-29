// ==========================================
// BuildProof Landing Page
// ==========================================

'use client';

import Link from 'next/link';
import { Icons } from '@/components/layout';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-surface/80 backdrop-blur-sm border-b border-line">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">BP</span>
              </div>
              <span className="font-heading font-bold text-lg text-primary">BuildProof</span>
            </div>
            <nav className="hidden md:flex items-center gap-8">
              <Link href="#features" className="text-sm text-muted hover:text-ink">Features</Link>
              <Link href="#modules" className="text-sm text-muted hover:text-ink">Modules</Link>
              <Link href="#pricing" className="text-sm text-muted hover:text-ink">Pricing</Link>
            </nav>
            <div className="flex items-center gap-3">
              <Link href="/sign-in" className="text-sm text-muted hover:text-ink">
                Sign in
              </Link>
              <Link href="/dashboard" className="btn-primary text-sm">
                Launch Demo
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-accent-gold/10 text-accent-gold rounded-full text-sm font-medium mb-6">
              <span className="w-2 h-2 bg-accent-gold rounded-full animate-pulse"></span>
              Project control built on proof
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-ink leading-tight mb-6">
              Stop chasing approvals.
              <br />
              <span className="text-primary">Start building proof.</span>
            </h1>
            <p className="text-xl text-muted max-w-2xl mx-auto mb-10">
              BuildProof is a professional project control platform for construction and professional service projects in Ghana and Africa. Track decisions, variations, payments, and site progress with evidence-based accountability.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/dashboard" className="btn-primary text-lg px-8 py-4">
                Launch Demo
              </Link>
              <Link href="#features" className="btn-secondary text-lg px-8 py-4">
                See Features
              </Link>
            </div>
          </div>

          {/* Dashboard Preview */}
          <div className="mt-20 relative">
            <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent z-10 pointer-events-none" />
            <div className="bg-surface rounded-card shadow-card border border-line overflow-hidden">
              <div className="p-4 border-b border-line flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-danger" />
                <div className="w-3 h-3 rounded-full bg-warning" />
                <div className="w-3 h-3 rounded-full bg-success" />
              </div>
              <div className="p-6">
                <div className="grid grid-cols-3 gap-4 mb-6">
                  <div className="bg-line/30 rounded-lg p-4">
                    <p className="text-sm text-muted mb-2">Project Health</p>
                    <p className="text-2xl font-bold text-success">72%</p>
                  </div>
                  <div className="bg-line/30 rounded-lg p-4">
                    <p className="text-sm text-muted mb-2">Pending Decisions</p>
                    <p className="text-2xl font-bold text-warning">2</p>
                  </div>
                  <div className="bg-line/30 rounded-lg p-4">
                    <p className="text-sm text-muted mb-2">Overdue Payments</p>
                    <p className="text-2xl font-bold text-danger">1</p>
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 bg-line/30 rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-amber-100 rounded-lg flex items-center justify-center">
                        <Icons.FileText />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-ink">DR-0001: Approve marble tile</p>
                        <p className="text-xs text-muted">Due in 5 days</p>
                      </div>
                    </div>
                    <span className="px-2 py-1 bg-amber-100 text-amber-800 rounded text-xs font-medium">Pending</span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-line/30 rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-orange-100 rounded-lg flex items-center justify-center">
                        <Icons.DollarSign />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-ink">VO-0001: Tile upgrade variation</p>
                        <p className="text-xs text-muted">GHS 8,500 cost impact</p>
                      </div>
                    </div>
                    <span className="px-2 py-1 bg-orange-100 text-orange-800 rounded text-xs font-medium">Overdue</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Problem Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-surface">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-ink mb-4">
              Scattered approvals. WhatsApp chaos. Unpaid variations.
            </h2>
            <p className="text-lg text-muted">
              Every construction project generates hundreds of decisions, variations, and payment milestones. Most of them get lost in email threads, WhatsApp messages, and paper files. BuildProof brings it all together.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="card text-center">
              <div className="w-12 h-12 bg-accent-gold/10 rounded-xl flex items-center justify-center mx-auto mb-4">
                <Icons.FileText />
              </div>
              <h3 className="text-lg font-semibold text-ink mb-2">Decision Fatigue</h3>
              <p className="text-muted">
                Stop chasing clients for approvals. Every decision is tracked, timed, and evidence-backed.
              </p>
            </div>
            <div className="card text-center">
              <div className="w-12 h-12 bg-accent-gold/10 rounded-xl flex items-center justify-center mx-auto mb-4">
                <Icons.ClipboardList />
              </div>
              <h3 className="text-lg font-semibold text-ink mb-2">Variation Chaos</h3>
              <p className="text-muted">
                Variations without approval lead to disputes. BuildProof links every variation to its originating decision.
              </p>
            </div>
            <div className="card text-center">
              <div className="w-12 h-12 bg-accent-gold/10 rounded-xl flex items-center justify-center mx-auto mb-4">
                <Icons.DollarSign />
              </div>
              <h3 className="text-lg font-semibold text-ink mb-2">Payment Gaps</h3>
              <p className="text-muted">
                Track payment milestones from mobilisation to final account. Know what is paid, due, and overdue.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Modules Section */}
      <section id="modules" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-ink mb-4">
              Everything you need. Nothing you do not.
            </h2>
            <p className="text-lg text-muted">
              BuildProof focuses on the modules that matter most for construction and professional service projects.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: Icons.FileText, title: 'Decision Requests', desc: 'Submit, track, and approve project decisions with full cost and time impact.' },
              { icon: Icons.ClipboardList, title: 'Variation Orders', desc: 'Link variations to decisions. Track approval, implementation, and payment status.' },
              { icon: Icons.DollarSign, title: 'Payment Milestones', desc: 'Monitor contract sum drawdown. Track what is due, paid, and overdue.' },
              { icon: Icons.Camera, title: 'Site Reports', desc: 'Mobile-first daily and weekly site reports with photo evidence.' },
              { icon: Icons.Image, title: 'Evidence Library', desc: 'Centralised storage for photos, drawings, receipts, and approvals.' },
              { icon: Icons.BarChart3, title: 'Report Center', desc: 'Export professional reports for clients, consultants, and stakeholders.' },
            ].map((module, index) => (
              <div key={index} className="card hover:shadow-subtle transition-shadow">
                <div className="w-10 h-10 bg-accent-gold/10 rounded-lg flex items-center justify-center mb-4">
                  <module.icon />
                </div>
                <h3 className="text-lg font-semibold text-ink mb-2">{module.title}</h3>
                <p className="text-muted">{module.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Who It is For Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-surface">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-ink mb-4">
              Built for the Ghana and Africa construction ecosystem.
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              'Architects',
              'Project Managers',
              'Contractors',
              'Clients',
              'Quantity Surveyors',
              'Interior Designers',
              'Engineering Consultants',
              'Professional Service Firms',
            ].map((role, index) => (
              <div key={index} className="flex items-center gap-3 p-4 bg-background rounded-lg border border-line">
                <div className="w-8 h-8 bg-success/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <Icons.CheckCircle />
                </div>
                <span className="text-sm font-medium text-ink">{role}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-ink mb-4">
            Ready to build proof?
          </h2>
          <p className="text-lg text-muted mb-8">
            Start with our demo project. No signup required.
          </p>
          <Link href="/dashboard" className="btn-primary text-lg px-8 py-4">
            Launch BuildProof Demo
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 sm:px-6 lg:px-8 border-t border-line">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">BP</span>
              </div>
              <span className="font-heading font-bold text-lg text-primary">BuildProof</span>
            </div>
            <p className="text-sm text-muted">
              Project control built on proof.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
