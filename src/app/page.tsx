// ==========================================
// BuildProof Landing Page - FIXED VERSION
// ==========================================

'use client';

import Link from 'next/link';

export default function LandingPage() {
  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#F8FAF7' }}>
      {/* Header */}
      <header style={{ position: 'fixed', top: 0, left: 0, right: 0, zIndex: 50, backgroundColor: 'rgba(255,255,255,0.8)', backdropFilter: 'blur(8px)', borderBottom: '1px solid #E5E7EB' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '64px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <div style={{ width: '32px', height: '32px', backgroundColor: '#0B1F33', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <span style={{ color: 'white', fontWeight: 'bold', fontSize: '12px' }}>BP</span>
              </div>
              <span style={{ fontWeight: 'bold', fontSize: '18px', color: '#0B1F33' }}>BuildProof</span>
            </div>
            <nav style={{ display: 'flex', alignItems: 'center', gap: '32px' }}>
              <a href="#features" style={{ fontSize: '14px', color: '#6B7280', textDecoration: 'none' }}>Features</a>
              <a href="#modules" style={{ fontSize: '14px', color: '#6B7280', textDecoration: 'none' }}>Modules</a>
              <a href="#pricing" style={{ fontSize: '14px', color: '#6B7280', textDecoration: 'none' }}>Pricing</a>
            </nav>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <Link href="/sign-in" style={{ fontSize: '14px', color: '#6B7280', textDecoration: 'none' }}>
                Sign in
              </Link>
              <Link href="/dashboard" style={{ backgroundColor: '#0B1F33', color: 'white', padding: '8px 16px', borderRadius: '6px', fontSize: '14px', fontWeight: '500', textDecoration: 'none', transition: 'background-color 0.2s' }}>
                Launch Demo
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section style={{ paddingTop: '128px', paddingBottom: '80px', paddingLeft: '16px', paddingRight: '16px' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', maxWidth: '896px', margin: '0 auto' }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '8px 16px', backgroundColor: 'rgba(200,169,106,0.1)', color: '#C8A96A', borderRadius: '9999px', fontSize: '14px', fontWeight: '500', marginBottom: '24px' }}>
              <span style={{ width: '8px', height: '8px', backgroundColor: '#C8A96A', borderRadius: '50%', animation: 'pulse 2s infinite' }}></span>
              Project control built on proof
            </div>
            <h1 style={{ fontSize: '36px', fontWeight: 'bold', color: '#111827', lineHeight: '1.2', marginBottom: '24px' }}>
              Stop chasing approvals.
              <br />
              <span style={{ color: '#0B1F33' }}>Start building proof.</span>
            </h1>
            <p style={{ fontSize: '20px', color: '#6B7280', maxWidth: '672px', margin: '0 auto 40px' }}>
              BuildProof is a professional project control platform for construction and professional service projects in Ghana and Africa. Track decisions, variations, payments, and site progress with evidence-based accountability.
            </p>
            <div style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: '16px' }}>
              <Link href="/dashboard" style={{ backgroundColor: '#0B1F33', color: 'white', padding: '16px 32px', borderRadius: '6px', fontSize: '18px', fontWeight: '500', textDecoration: 'none' }}>
                Launch Demo
              </Link>
              <a href="#features" style={{ backgroundColor: 'white', border: '1px solid #E5E7EB', color: '#111827', padding: '16px 32px', borderRadius: '6px', fontSize: '18px', fontWeight: '500', textDecoration: 'none' }}>
                See Features
              </a>
            </div>
          </div>

          {/* Dashboard Preview */}
          <div style={{ marginTop: '80px', position: 'relative' }}>
            <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, #F8FAF7, transparent 50%)', zIndex: 10, pointerEvents: 'none' }} />
            <div style={{ backgroundColor: 'white', borderRadius: '20px', boxShadow: '0 14px 40px rgba(15, 23, 42, 0.08)', border: '1px solid #E5E7EB', overflow: 'hidden' }}>
              <div style={{ padding: '16px', borderBottom: '1px solid #E5E7EB', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <div style={{ width: '12px', height: '12px', borderRadius: '50%', backgroundColor: '#C2410C' }} />
                <div style={{ width: '12px', height: '12px', borderRadius: '50%', backgroundColor: '#D97706' }} />
                <div style={{ width: '12px', height: '12px', borderRadius: '50%', backgroundColor: '#16845B' }} />
              </div>
              <div style={{ padding: '24px' }}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px', marginBottom: '24px' }}>
                  <div style={{ backgroundColor: 'rgba(229,231,235,0.3)', borderRadius: '12px', padding: '16px' }}>
                    <p style={{ fontSize: '14px', color: '#6B7280', marginBottom: '8px' }}>Project Health</p>
                    <p style={{ fontSize: '24px', fontWeight: 'bold', color: '#16845B' }}>72%</p>
                  </div>
                  <div style={{ backgroundColor: 'rgba(229,231,235,0.3)', borderRadius: '12px', padding: '16px' }}>
                    <p style={{ fontSize: '14px', color: '#6B7280', marginBottom: '8px' }}>Pending Decisions</p>
                    <p style={{ fontSize: '24px', fontWeight: 'bold', color: '#D97706' }}>2</p>
                  </div>
                  <div style={{ backgroundColor: 'rgba(229,231,235,0.3)', borderRadius: '12px', padding: '16px' }}>
                    <p style={{ fontSize: '14px', color: '#6B7280', marginBottom: '8px' }}>Overdue Payments</p>
                    <p style={{ fontSize: '24px', fontWeight: 'bold', color: '#C2410C' }}>1</p>
                  </div>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px', backgroundColor: 'rgba(229,231,235,0.3)', borderRadius: '12px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                      <div style={{ width: '32px', height: '32px', backgroundColor: '#FEF3C7', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg>
                      </div>
                      <div>
                        <p style={{ fontSize: '14px', fontWeight: '500', color: '#111827' }}>DR-0001: Approve marble tile</p>
                        <p style={{ fontSize: '12px', color: '#6B7280' }}>Due in 5 days</p>
                      </div>
                    </div>
                    <span style={{ padding: '4px 8px', backgroundColor: '#FEF3C7', color: '#92400E', borderRadius: '6px', fontSize: '12px', fontWeight: '500' }}>Pending</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px', backgroundColor: 'rgba(229,231,235,0.3)', borderRadius: '12px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                      <div style={{ width: '32px', height: '32px', backgroundColor: '#FFEDD5', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>
                      </div>
                      <div>
                        <p style={{ fontSize: '14px', fontWeight: '500', color: '#111827' }}>VO-0001: Tile upgrade variation</p>
                        <p style={{ fontSize: '12px', color: '#6B7280' }}>GHS 8,500 cost impact</p>
                      </div>
                    </div>
                    <span style={{ padding: '4px 8px', backgroundColor: '#FFEDD5', color: '#9A3412', borderRadius: '6px', fontSize: '12px', fontWeight: '500' }}>Overdue</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Problem Section */}
      <section style={{ padding: '80px 16px', backgroundColor: 'white' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', maxWidth: '768px', margin: '0 auto 64px' }}>
            <h2 style={{ fontSize: '30px', fontWeight: 'bold', color: '#111827', marginBottom: '16px' }}>
              Scattered approvals. WhatsApp chaos. Unpaid variations.
            </h2>
            <p style={{ fontSize: '18px', color: '#6B7280' }}>
              Every construction project generates hundreds of decisions, variations, and payment milestones. Most of them get lost in email threads, WhatsApp messages, and paper files. BuildProof brings it all together.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '32px' }}>
            <div style={{ backgroundColor: 'white', borderRadius: '20px', boxShadow: '0 14px 40px rgba(15, 23, 42, 0.08)', padding: '24px', textAlign: 'center' }}>
              <div style={{ width: '48px', height: '48px', backgroundColor: 'rgba(200,169,106,0.1)', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px' }}>
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#C8A96A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg>
              </div>
              <h3 style={{ fontSize: '18px', fontWeight: '600', color: '#111827', marginBottom: '8px' }}>Decision Fatigue</h3>
              <p style={{ color: '#6B7280' }}>
                Stop chasing clients for approvals. Every decision is tracked, timed, and evidence-backed.
              </p>
            </div>
            <div style={{ backgroundColor: 'white', borderRadius: '20px', boxShadow: '0 14px 40px rgba(15, 23, 42, 0.08)', padding: '24px', textAlign: 'center' }}>
              <div style={{ width: '48px', height: '48px', backgroundColor: 'rgba(200,169,106,0.1)', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px' }}>
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#C8A96A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="8" height="4" x="8" y="2" rx="1" ry="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="M12 11h4"/><path d="M12 16h4"/><path d="M8 11h.01"/><path d="M8 16h.01"/></svg>
              </div>
              <h3 style={{ fontSize: '18px', fontWeight: '600', color: '#111827', marginBottom: '8px' }}>Variation Chaos</h3>
              <p style={{ color: '#6B7280' }}>
                Variations without approval lead to disputes. BuildProof links every variation to its originating decision.
              </p>
            </div>
            <div style={{ backgroundColor: 'white', borderRadius: '20px', boxShadow: '0 14px 40px rgba(15, 23, 42, 0.08)', padding: '24px', textAlign: 'center' }}>
              <div style={{ width: '48px', height: '48px', backgroundColor: 'rgba(200,169,106,0.1)', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px' }}>
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#C8A96A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>
              </div>
              <h3 style={{ fontSize: '18px', fontWeight: '600', color: '#111827', marginBottom: '8px' }}>Payment Gaps</h3>
              <p style={{ color: '#6B7280' }}>
                Track payment milestones from mobilisation to final account. Know what is paid, due, and overdue.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Modules Section */}
      <section id="modules" style={{ padding: '80px 16px', backgroundColor: '#F8FAF7' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', maxWidth: '768px', margin: '0 auto 64px' }}>
            <h2 style={{ fontSize: '30px', fontWeight: 'bold', color: '#111827', marginBottom: '16px' }}>
              Everything you need. Nothing you do not.
            </h2>
            <p style={{ fontSize: '18px', color: '#6B7280' }}>
              BuildProof focuses on the modules that matter most for construction and professional service projects.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px' }}>
            {[
              { title: 'Decision Requests', desc: 'Submit, track, and approve project decisions with full cost and time impact.', icon: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/>' },
              { title: 'Variation Orders', desc: 'Link variations to decisions. Track approval, implementation, and payment status.', icon: '<rect width="8" height="4" x="8" y="2" rx="1" ry="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="M12 11h4"/><path d="M12 16h4"/><path d="M8 11h.01"/><path d="M8 16h.01"/>' },
              { title: 'Payment Milestones', desc: 'Monitor contract sum drawdown. Track what is due, paid, and overdue.', icon: '<line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>' },
              { title: 'Site Reports', desc: 'Mobile-first daily and weekly site reports with photo evidence.', icon: '<path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/><circle cx="12" cy="13" r="3"/>' },
              { title: 'Evidence Library', desc: 'Centralised storage for photos, drawings, receipts, and approvals.', icon: '<rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><circle cx="9" cy="9" r="2"/><path d="m21.15 12.85-.03.03"/><path d="m8 8-.03.03"/><path d="m21.2 8.2-.03.03"/><path d="M12 12v6"/>' },
              { title: 'Report Center', desc: 'Export professional reports for clients, consultants, and stakeholders.', icon: '<path d="M3 3v18h18"/><path d="M18 17V9"/><path d="M13 17V5"/><path d="M8 17v-3"/>' },
            ].map((module, index) => (
              <div key={index} style={{ backgroundColor: 'white', borderRadius: '20px', boxShadow: '0 14px 40px rgba(15, 23, 42, 0.08)', padding: '24px' }}>
                <div style={{ width: '40px', height: '40px', backgroundColor: 'rgba(200,169,106,0.1)', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '16px' }}>
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#C8A96A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" dangerouslySetInnerHTML={{ __html: module.icon }} />
                </div>
                <h3 style={{ fontSize: '18px', fontWeight: '600', color: '#111827', marginBottom: '8px' }}>{module.title}</h3>
                <p style={{ color: '#6B7280' }}>{module.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Who It is For Section */}
      <section style={{ padding: '80px 16px', backgroundColor: 'white' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', maxWidth: '768px', margin: '0 auto 64px' }}>
            <h2 style={{ fontSize: '30px', fontWeight: 'bold', color: '#111827', marginBottom: '16px' }}>
              Built for the Ghana and Africa construction ecosystem.
            </h2>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '24px' }}>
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
              <div key={index} style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '16px', backgroundColor: '#F8FAF7', borderRadius: '12px', border: '1px solid #E5E7EB' }}>
                <div style={{ width: '32px', height: '32px', backgroundColor: 'rgba(22,132,91,0.1)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#16845B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><path d="m9 11 3 3L22 4"/></svg>
                </div>
                <span style={{ fontSize: '14px', fontWeight: '500', color: '#111827' }}>{role}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section style={{ padding: '80px 16px', backgroundColor: '#F8FAF7' }}>
        <div style={{ maxWidth: '768px', margin: '0 auto', textAlign: 'center' }}>
          <h2 style={{ fontSize: '30px', fontWeight: 'bold', color: '#111827', marginBottom: '16px' }}>
            Ready to build proof?
          </h2>
          <p style={{ fontSize: '18px', color: '#6B7280', marginBottom: '32px' }}>
            Start with our demo project. No signup required.
          </p>
          <Link href="/dashboard" style={{ backgroundColor: '#0B1F33', color: 'white', padding: '16px 32px', borderRadius: '6px', fontSize: '18px', fontWeight: '500', textDecoration: 'none' }}>
            Launch BuildProof Demo
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ padding: '48px 16px', borderTop: '1px solid #E5E7EB' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
          <div style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: '16px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <div style={{ width: '32px', height: '32px', backgroundColor: '#0B1F33', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <span style={{ color: 'white', fontWeight: 'bold', fontSize: '12px' }}>BP</span>
              </div>
              <span style={{ fontWeight: 'bold', fontSize: '18px', color: '#0B1F33' }}>BuildProof</span>
            </div>
            <p style={{ fontSize: '14px', color: '#6B7280' }}>
              Project control built on proof.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}