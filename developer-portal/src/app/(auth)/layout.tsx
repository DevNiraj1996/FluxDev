export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden px-4 py-12 sm:px-6">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-[var(--primary-lightest)] via-white to-[var(--secondary-lighter)]/5" />
      
      {/* Decorative Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-64 h-64 bg-[var(--primary-lightest)] rounded-full blur-3xl opacity-40"></div>
        <div className="absolute bottom-20 right-10 w-64 h-64 bg-[var(--secondary-lighter)] rounded-full blur-3xl opacity-30"></div>
      </div>

      {/* Auth Card */}
      <div className="relative z-10 w-full max-w-md">
        <div className="rounded-xl bg-white border border-[var(--line)] shadow-xl p-8 sm:p-10">
          {/* Header */}
          <div className="mb-8 text-center">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-lg bg-[var(--primary)] text-white mb-4">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[var(--primary)] mb-3">
              Developer Portal
            </p>
            <h1 className="font-serif text-3xl font-bold text-[var(--gray-900)] leading-snug">
              Create Your Professional Profile
            </h1>
            <p className="mt-3 text-sm text-[var(--gray-600)] leading-relaxed">
              Showcase your skills, connect with recruiters, and land your next opportunity.
            </p>
          </div>

          {/* Form Content */}
          <div className="mt-8">
            {children}
          </div>

          {/* Footer */}
          <div className="mt-6 text-center text-xs text-[var(--gray-600)]">
            <p>This platform is built for modern developers.</p>
          </div>
        </div>

        {/* Social Proof */}
        <div className="mt-6 text-center">
          <p className="text-xs text-[var(--gray-500)]">
            Join thousands of developers already on the platform
          </p>
        </div>
      </div>
    </div>
  );
}
