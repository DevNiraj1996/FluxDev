"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { getRecruiterPortalUrl } from "@/utils/portal-links";
import { Button } from "@/components/shared/Button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export function DeveloperRegistrationForm() {
  const router = useRouter();
  const { register } = useAuth();
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    github: "",
    portfolio: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [passwordStrength, setPasswordStrength] = useState<'weak' | 'medium' | 'strong'>('weak');

  function updateField(field: keyof typeof form, value: string) {
    setForm((current) => ({ ...current, [field]: value }));
    
    if (field === 'password') {
      // Simple password strength calculation
      if (value.length < 6) setPasswordStrength('weak');
      else if (value.length < 10 || !/[A-Z]/.test(value) || !/[0-9]/.test(value)) setPasswordStrength('medium');
      else setPasswordStrength('strong');
    }
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (form.password !== form.confirmPassword) {
      setError("Passwords must match.");
      return;
    }

    if (form.password.length < 8) {
      setError("Password must be at least 8 characters long.");
      return;
    }

    setIsSubmitting(true);
    setError(null);

    try {
      await register({
        name: form.name,
        email: form.email,
        password: form.password,
        role: "developer",
        github: form.github || undefined,
        portfolio: form.portfolio || undefined,
      });
      router.push("/login?registered=1");
    } catch (submitError) {
      const message =
        submitError instanceof Error
          ? submitError.message
          : "Unable to register with the current backend response.";
      setError(message);
    } finally {
      setIsSubmitting(false);
    }
  }

  const handleSwitchToRecruiter = () => {
    const recruiterUrl = getRecruiterPortalUrl();
    window.open(recruiterUrl, "_blank");
  };

  const passwordStrengthColor = {
    weak: 'bg-red-200',
    medium: 'bg-yellow-200',
    strong: 'bg-green-200'
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {/* Error Message */}
      {error && (
        <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 flex items-start gap-3">
          <svg className="w-5 h-5 text-[var(--danger)] flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
          </svg>
          <p className="text-sm font-medium text-[var(--danger)]">{error}</p>
        </div>
      )}

      {/* Full Name */}
      <div className="space-y-2">
        <Label htmlFor="full-name">Full Name</Label>
        <Input
          id="full-name"
          type="text"
          value={form.name}
          onChange={(event) => updateField("name", event.target.value)}
          placeholder="John Doe"
          required
          className="h-11"
        />
      </div>

      {/* Email */}
      <div className="space-y-2">
        <Label htmlFor="email">Email Address</Label>
        <Input
          id="email"
          type="email"
          value={form.email}
          onChange={(event) => updateField("email", event.target.value)}
          placeholder="your@email.com"
          required
          className="h-11"
        />
      </div>

      {/* Password */}
      <div className="space-y-2">
        <Label htmlFor="password">Password</Label>
        <Input
          id="password"
          type="password"
          value={form.password}
          onChange={(event) => updateField("password", event.target.value)}
          placeholder="••••••••"
          required
          className="h-11"
        />
        {form.password && (
          <div className="flex items-center gap-2">
            <div className="flex-1 h-1 bg-gray-200 rounded-full overflow-hidden">
              <div 
                className={`h-full ${passwordStrengthColor[passwordStrength]} transition-all`}
                style={{ width: passwordStrength === 'weak' ? '33%' : passwordStrength === 'medium' ? '66%' : '100%' }}
              ></div>
            </div>
            <span className="text-xs font-medium text-[var(--gray-600)] capitalize">{passwordStrength}</span>
          </div>
        )}
      </div>

      {/* Confirm Password */}
      <div className="space-y-2">
        <Label htmlFor="confirm-password">Confirm Password</Label>
        <Input
          id="confirm-password"
          type="password"
          value={form.confirmPassword}
          onChange={(event) => updateField("confirmPassword", event.target.value)}
          placeholder="••••••••"
          required
          className="h-11"
        />
      </div>

      {/* Optional Developer Fields */}
      <div className="border-t border-[var(--line-subtle)] pt-5 mt-5">
        <p className="text-xs font-semibold uppercase tracking-wider text-[var(--gray-600)] mb-4">Profile Links (Optional)</p>
        
        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="github">GitHub Profile</Label>
            <Input
              id="github"
              type="url"
              value={form.github}
              onChange={(event) => updateField("github", event.target.value)}
              placeholder="https://github.com/username"
              className="h-11"
            />
            <p className="text-xs text-[var(--gray-500)]">Link your GitHub to showcase your projects</p>
          </div>

          <div className="space-y-2">
            <Label htmlFor="portfolio">Portfolio Website</Label>
            <Input
              id="portfolio"
              type="url"
              value={form.portfolio}
              onChange={(event) => updateField("portfolio", event.target.value)}
              placeholder="https://yourportfolio.com"
              className="h-11"
            />
            <p className="text-xs text-[var(--gray-500)]">Share your personal portfolio or website</p>
          </div>
        </div>
      </div>

      {/* Sign Up Button */}
      <Button 
        type="submit" 
        disabled={isSubmitting} 
        fullWidth
        size="lg"
        className="mt-6"
      >
        {isSubmitting ? 'Creating account...' : 'Create Developer Account'}
      </Button>

      {/* Sign In Link */}
      <p className="text-center text-sm text-[var(--gray-600)]">
        Already have an account?{' '}
        <Link href="/login" className="font-semibold text-[var(--primary)] hover:text-[var(--primary-light)] transition-colors">
          Sign in
        </Link>
      </p>

      {/* Switch to Recruiter */}
      <div className="border-t border-[var(--line-subtle)] pt-5">
        <p className="text-sm text-[var(--gray-600)] mb-3">Looking to hire developers instead?</p>
        <Button
          type="button"
          onClick={handleSwitchToRecruiter}
          variant="secondary"
          fullWidth
          size="md"
        >
          Register as Recruiter →
        </Button>
      </div>
    </form>
  );
}
