import { DeveloperRegistrationForm } from "@/components/auth/DeveloperRegistrationForm";

export const metadata = {
  title: "Developer Registration",
  description: "Create your developer account and start building your portfolio.",
};

export default function RegisterDeveloperPage() {
  return (
    <div className="mx-auto w-full max-w-sm px-6 py-12">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900">Create Your Account</h1>
        <p className="mt-2 text-sm text-slate-600">
          Start building your portfolio and connecting with recruiters.
        </p>
      </div>
      <DeveloperRegistrationForm />
    </div>
  );
}
