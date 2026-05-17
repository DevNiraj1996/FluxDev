"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Card, CardBody } from "@/components/shared/UI";
import { recruiterApi, type RecruiterOverviewResponse } from "@/services/api";

const quickActions = [
  { title: 'Search Candidates', href: '/dashboard/candidates', icon: '🔍', description: 'Find qualified developers' },
  { title: 'Send Message', href: '/dashboard/messages', icon: '✉️', description: 'Connect with candidates' },
  { title: 'View Profile', href: '/dashboard/profile', icon: '📊', description: 'Review recruiter details' },
  { title: 'Manage Profile', href: '/dashboard/profile', icon: '⚙️', description: 'Update account details' },
];

const features = [
  {
    title: "Smart Candidate Search",
    description: "Use advanced filters and recruiter-only tools to discover the perfect fit for your roles.",
    icon: '👥',
    href: '/dashboard/candidates',
  },
  {
    title: "Real-Time Messaging",
    description: "Communicate with candidates instantly and maintain organized conversation logs.",
    icon: '💬',
    href: '/dashboard/messages',
  },
  {
    title: "Hiring Analytics",
    description: "Track pipeline metrics, conversion rates, and optimize your hiring workflow.",
    icon: '📈',
    href: '/dashboard/profile',
  },
  {
    title: "Team Collaboration",
    description: "Coordinate with your recruiting team and share candidate profiles seamlessly.",
    icon: '👨‍💼',
    href: '/dashboard/candidates',
  },
];

export default function RecruiterDashboardPage() {
  const [overview, setOverview] = useState<RecruiterOverviewResponse | null>(null);
  const [isLoadingOverview, setIsLoadingOverview] = useState(true);
  const [overviewError, setOverviewError] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;

    recruiterApi
      .getOverview()
      .then((response) => {
        if (!isMounted) {
          return;
        }

        setOverview(response);
        setOverviewError(null);
      })
      .catch((error: unknown) => {
        if (!isMounted) {
          return;
        }

        const message =
          error instanceof Error
            ? error.message
            : "Unable to load dashboard overview metrics.";
        setOverviewError(message);
      })
      .finally(() => {
        if (isMounted) {
          setIsLoadingOverview(false);
        }
      });

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <div className="space-y-6">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-lg px-6 py-8 sm:p-10 text-white">
        <h1 className="text-3xl sm:text-4xl font-bold mb-3">
          Find Your Next Great Hire
        </h1>
        <p className="text-lg text-blue-100 mb-6 max-w-2xl">
          Access a network of talented developers, manage conversations, and streamline your hiring process all in one platform.
        </p>
        <Link href="/dashboard/candidates" className="inline-flex items-center gap-2 bg-white text-blue-600 font-semibold px-6 py-3 rounded-lg hover:bg-blue-50 transition-colors">
          Search Candidates Now
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </Link>
      </div>

      {/* Error Alert */}
      {overviewError ? (
        <div className="mt-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {overviewError}
        </div>
      ) : null}

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardBody className="text-center">
            <p className="text-slate-600 text-sm font-medium">Total Developers</p>
            <p className="text-3xl font-bold text-slate-900 mt-2">
              {isLoadingOverview ? "..." : overview?.totals.developers ?? 0}
            </p>
          </CardBody>
        </Card>
        <Card>
          <CardBody className="text-center">
            <p className="text-slate-600 text-sm font-medium">Active Recruiters</p>
            <p className="text-3xl font-bold text-slate-900 mt-2">
              {isLoadingOverview ? "..." : overview?.totals.recruiters ?? 0}
            </p>
          </CardBody>
        </Card>
        <Card>
          <CardBody className="text-center">
            <p className="text-slate-600 text-sm font-medium">Admin Accounts</p>
            <p className="text-3xl font-bold text-slate-900 mt-2">
              {isLoadingOverview ? "..." : overview?.totals.admins ?? 0}
            </p>
          </CardBody>
        </Card>
        <Card>
          <CardBody className="text-center">
            <p className="text-slate-600 text-sm font-medium">Platform Users</p>
            <p className="text-3xl font-bold text-slate-900 mt-2">
              {isLoadingOverview ? "..." : overview?.totals.users ?? 0}
            </p>
          </CardBody>
        </Card>
      </div>

      {/* Quick Actions */}
      <div>
        <h2 className="text-xl font-bold text-slate-900 mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {quickActions.map((action) => (
            <Link
              key={`${action.href}-${action.title}`}
              href={action.href}
              className="p-4 bg-white border border-slate-200 rounded-lg hover:border-blue-300 hover:shadow-md transition-all group"
            >
              <div className="text-3xl mb-3 group-hover:scale-110 transition-transform">{action.icon}</div>
              <h3 className="font-semibold text-slate-900 text-sm">{action.title}</h3>
              <p className="text-xs text-slate-600 mt-1">{action.description}</p>
            </Link>
          ))}
        </div>
      </div>

      {/* Feature Cards */}
      <div>
        <h2 className="text-xl font-bold text-slate-900 mb-4">What You Can Do</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {features.map((feature) => (
            <Link
              key={`${feature.href}-${feature.title}`}
              href={feature.href}
              className="bg-white border border-slate-200 rounded-lg p-6 hover:shadow-lg hover:border-blue-200 transition-all group"
            >
              <div className="flex items-start gap-4">
                <div className="text-4xl group-hover:scale-110 transition-transform flex-shrink-0">{feature.icon}</div>
                <div className="flex-1">
                  <h3 className="font-bold text-slate-900 group-hover:text-blue-600 transition-colors">{feature.title}</h3>
                  <p className="text-slate-600 text-sm mt-2">{feature.description}</p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
