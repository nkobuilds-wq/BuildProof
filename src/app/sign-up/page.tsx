'use client';

import { AppShell } from '@/components/AppShell';
import Link from 'next/link';
import { Card, Button, Input, Select } from '@/components/ui';
import { Icons } from '@/components/layout';
import { demoProject } from '@/data/demo';

export default function SignUpPage() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-3">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">BP</span>
            </div>
            <span className="font-heading font-bold text-2xl text-primary">BuildProof</span>
          </Link>
        </div>

        <Card>
          <h1 className="text-2xl font-bold text-ink text-center mb-2">Create your account</h1>
          <p className="text-muted text-center mb-6">Start managing your projects with BuildProof</p>

          <form className="space-y-4">
            <Input label="Full Name" type="text" placeholder="Your full name" />
            <Input label="Email" type="email" placeholder="you@example.com" />
            <Input label="Password" type="password" placeholder="Create a strong password" />
            <Select 
              label="Country"
              options={[
                { value: '', label: 'Select your country' },
                { value: 'Ghana', label: 'Ghana' },
                { value: 'Nigeria', label: 'Nigeria' },
                { value: 'Kenya', label: 'Kenya' },
                { value: 'South Africa', label: 'South Africa' },
                { value: 'Other', label: 'Other' },
              ]}
            />

            <Button variant="primary" className="w-full">
              Create Account
            </Button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-sm text-muted">
              Already have an account?{' '}
              <Link href="/sign-in" className="text-accent-gold hover:text-accent-gold/80 font-medium">
                Sign in
              </Link>
            </p>
          </div>
        </Card>
      </div>
    </div>
  );
}
