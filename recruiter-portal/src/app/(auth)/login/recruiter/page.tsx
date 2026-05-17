import { RecruiterLoginForm } from "@/components/auth/RecruiterLoginForm";

export const metadata = {
  title: "Recruiter Login",
  description: "Sign in to your recruiter dashboard.",
};

type PageProps = {
};

export default function RecruiterLoginPage(_: PageProps) {
  return (
    <div className="mx-auto w-full max-w-sm px-6 py-12">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900">Welcome Back</h1>
        <p className="mt-2 text-sm text-slate-600">
          Sign in to continue managing your candidate pipeline.
        </p>
      </div>
      <RecruiterLoginForm nextPath="/dashboard" />
    </div>
  );
}
