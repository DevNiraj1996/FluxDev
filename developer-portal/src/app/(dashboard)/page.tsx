import Link from "next/link";
import { Card, CardBody, CardHeader } from "@/components/shared/UI";
import { Button } from "@/components/shared/Button";

export default function DashboardPage() {
  const stats = [
    { label: 'Portfolio Views', value: '1,234', icon: '👁️', change: '+12%', changePositive: true },
    { label: 'Messages Received', value: '42', icon: '💬', change: '+8%', changePositive: true },
    { label: 'Profile Complete', value: '85%', icon: '✓', change: '+5%', changePositive: true },
  ];

  const quickActions = [
    { title: 'Edit Portfolio', href: '/portfolio', icon: '🎨', description: 'Showcase your projects' },
    { title: 'View Messages', href: '/messages', icon: '💌', description: 'Connect with recruiters' },
    { title: 'Build Resume', href: '/resume', icon: '📄', description: 'Create your resume' },
    { title: 'Profile Settings', href: '/settings/profile', icon: '⚙️', description: 'Manage your account' },
  ];

  const features = [
    {
      title: "Portfolio Builder",
      description: "Add flagship projects with GitHub links and live URLs to showcase your best work.",
      icon: '🎨',
      href: '/portfolio',
    },
    {
      title: "Live Messaging",
      description: "See recruiter conversations in real time and reply instantly from your inbox.",
      icon: '💬',
      href: '/messages',
    },
    {
      title: "Resume Manager",
      description: "Structure your profile with sections, themes, and preview your resume.",
      icon: '📄',
      href: '/resume',
    },
    {
      title: "Account Settings",
      description: "Control visibility, metadata, security settings, and privacy preferences.",
      icon: '⚙️',
      href: '/settings/profile',
    },
  ];

  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <div className="relative overflow-hidden rounded-xl bg-gradient-to-br from-[var(--primary)] via-[var(--primary-light)] to-[var(--primary-lighter)] px-6 py-12 sm:p-12 text-white shadow-lg">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl -mr-48 -mt-48"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-white rounded-full blur-3xl -ml-48 -mb-48"></div>
        </div>
        
        <div className="relative z-10">
          <h1 className="text-4xl sm:text-5xl font-bold font-serif mb-4 leading-tight">
            Welcome to Your Developer Profile
          </h1>
          <p className="text-lg text-blue-100 mb-8 max-w-2xl leading-relaxed">
            Build your portfolio, manage your resume, and connect with top tech companies. Get discovered and land your next opportunity.
          </p>
          <Link href="/portfolio">
            <Button size="lg" className="bg-white text-[var(--primary)] hover:bg-blue-50">
              Get Started with Portfolio
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Button>
          </Link>
        </div>
      </div>

      {/* Stats Grid */}
      <div>
        <h2 className="text-2xl font-bold font-serif text-[var(--gray-900)] mb-6">Your Activity</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {stats.map((stat) => (
            <Card key={stat.label} variant="elevated">
              <CardBody className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="text-4xl">{stat.icon}</div>
                  <span className={`text-sm font-semibold px-2 py-1 rounded ${stat.changePositive ? 'bg-green-100 text-[var(--success)]' : 'bg-red-100 text-[var(--danger)]'}`}>
                    {stat.change}
                  </span>
                </div>
                <p className="text-[var(--gray-600)] text-sm font-medium mb-2">{stat.label}</p>
                <p className="text-3xl font-bold text-[var(--gray-900)]">{stat.value}</p>
              </CardBody>
            </Card>
          ))}
        </div>
      </div>

      {/* Quick Actions */}
      <div>
        <h2 className="text-2xl font-bold font-serif text-[var(--gray-900)] mb-6">Quick Actions</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {quickActions.map((action) => (
            <Link key={action.href} href={action.href}>
              <Card 
                variant="default" 
                interactive 
                className="h-full hover:border-[var(--primary)] group"
              >
                <CardBody className="p-5">
                  <div className="text-4xl mb-3 group-hover:scale-110 transition-transform inline-block">{action.icon}</div>
                  <h3 className="font-semibold text-[var(--gray-900)] text-base mb-1">{action.title}</h3>
                  <p className="text-xs text-[var(--gray-600)]">{action.description}</p>
                  <div className="mt-4 pt-4 border-t border-[var(--line-subtle)]">
                    <span className="text-xs font-semibold text-[var(--primary)]">Get Started →</span>
                  </div>
                </CardBody>
              </Card>
            </Link>
          ))}
        </div>
      </div>

      {/* Feature Highlights */}
      <div>
        <h2 className="text-2xl font-bold font-serif text-[var(--gray-900)] mb-6">Platform Features</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {features.map((feature) => (
            <Link key={feature.href} href={feature.href}>
              <Card 
                variant="default"
                interactive
                className="h-full group"
              >
                <CardBody className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="text-5xl group-hover:scale-110 transition-transform flex-shrink-0">{feature.icon}</div>
                    <div className="flex-1">
                      <h3 className="font-bold text-[var(--gray-900)] text-lg group-hover:text-[var(--primary)] transition-colors leading-snug">
                        {feature.title}
                      </h3>
                      <p className="text-[var(--gray-600)] text-sm mt-2 leading-relaxed">{feature.description}</p>
                      <div className="mt-4 pt-4 border-t border-[var(--line-subtle)]">
                        <span className="text-sm font-semibold text-[var(--primary)]">Explore →</span>
                      </div>
                    </div>
                  </div>
                </CardBody>
              </Card>
            </Link>
          ))}
        </div>
      </div>

      {/* Info Section - Backend Status */}
      <Card variant="muted" className="border border-[var(--primary-lightest)]">
        <CardBody className="p-6">
          <div className="flex gap-4">
            <div className="text-3xl flex-shrink-0">🔗</div>
            <div className="flex-1">
              <h3 className="font-bold text-[var(--gray-900)] text-lg">Backend Connected</h3>
              <p className="text-[var(--gray-600)] text-sm mt-2 leading-relaxed">
                Your portal is connected to a NestJS backend running on port 5000. All authentication and API calls are securely routed through the configured endpoint. Your session is automatically managed and token refreshed.
              </p>
              <div className="mt-4 inline-flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-[var(--success)]"></div>
                <span className="text-sm font-medium text-[var(--gray-700)]">System Status: Connected</span>
              </div>
            </div>
          </div>
        </CardBody>
      </Card>
    </div>
  );
}
