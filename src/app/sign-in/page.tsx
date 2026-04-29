'use client';

import { AppShell } from '@/components/AppShell';
import Link from 'next/link';
import { Card, Button, Input } from '@/components/ui';
import { Icons } from '@/components/layout';
import { demoProject } from '@/data/demo';

export default function SignInPage() {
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
          <h1 className="text-2xl font-bold text-ink text-center mb-2">Welcome back</h1>
          <p className="text-muted text-center mb-6">Sign in to your account to continue</p>

          <form className="space-y-4">
            <Input label="Email" type="email" placeholder="you@example.com" />
            <Input label="Password" type="password" placeholder="Enter your password" />
            
            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2">
                <input type="checkbox" className="rounded" />
                <span className="text-sm text-muted">Remember me</span>
              </label>
              <Link href="/forgot-password" className="text-sm text-accent-gold hover:text-accent-gold/80">
                Forgot password?
              </Link>
            </div>

            <Button variant="primary" className="w-full">
              Sign In
            </Button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-sm text-muted">
              Don't have an account?{' '}
              <Link href="/sign-up" className="text-accent-gold hover:text-accent-gold/80 font-medium">
                Sign up
              </Link>
            </p>
          </div>

          <div className="mt-6 pt-6 border-t border-line">
            <Link href="/dashboard" className="block">
              <Button variant="secondary" className="w-full">
                Continue to Demo
              </Button>
            </Link>
          </div>
        </Card>
      </div>
    </div>
  );
}
