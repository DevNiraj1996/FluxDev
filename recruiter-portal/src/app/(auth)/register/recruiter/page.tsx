import { RecruiterRegistrationForm } from "@/components/auth/RecruiterRegistrationForm";

export const metadata = {
  title: "Recruiter Registration",
  description: "Create your recruiter account and start hiring top developers.",
};

export default function RegisterRecruiterPage() {
  return (
    <div className="mx-auto w-full max-w-sm px-6 py-12">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900">Create Your Account</h1>
        <p className="mt-2 text-sm text-slate-600">
          Sign up as a recruiter and start finding top talent.
        </p>
      </div>
      <RecruiterRegistrationForm />
    </div>
  );
}
