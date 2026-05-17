"use client";

import { useEffect, useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { recruiterApi, type AuthProfileResponse } from "@/services/api";
import { Button } from "@/components/shared/Button";

export default function RecruiterProfilePage() {
  const { user, updateUser } = useAuth();
  const [profile, setProfile] = useState<AuthProfileResponse | null>(null);
  const [name, setName] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    let isMounted = true;

    recruiterApi
      .getProfile()
      .then((response) => {
        if (isMounted) {
          setProfile(response);
          setName(response.name ?? "");
          setError(null);
        }
      })
      .catch((loadError: unknown) => {
        if (!isMounted) {
          return;
        }
        const message =
          loadError instanceof Error
            ? loadError.message
            : "Unable to load your profile from the API.";
        setError(message);
      })
      .finally(() => {
        if (isMounted) {
          setIsLoading(false);
        }
      });

    return () => {
      isMounted = false;
    };
  }, []);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!name.trim()) {
      setError("Name is required.");
      return;
    }

    setIsSaving(true);
    setError(null);
    setSuccessMessage(null);

    try {
      const updated = await recruiterApi.updateProfile({ name: name.trim() });
      setProfile(updated);
      if (user) {
        updateUser({
          ...user,
          name: updated.name,
          email: updated.email,
          role: updated.role,
          id: updated.id,
        });
      }
      setSuccessMessage("Profile updated successfully.");
    } catch (saveError) {
      const message =
        saveError instanceof Error
          ? saveError.message
          : "Unable to update profile.";
      setError(message);
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <section>
      <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--accent)]">
        Recruiter Profile
      </p>
      <h2 className="mt-2 text-2xl font-bold text-slate-900">Account Details</h2>
      <p className="mt-2 text-sm text-slate-600">
        This information is used to authorize recruiter-only APIs.
      </p>

      {error ? (
        <div className="mt-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      ) : null}

      {successMessage ? (
        <div className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
          {successMessage}
        </div>
      ) : null}

      <form onSubmit={handleSubmit} className="mt-6 rounded-xl border border-slate-200 bg-white p-4">
        <label className="flex flex-col gap-2 text-sm font-medium text-slate-900">
          Display Name
          <input
            value={name}
            onChange={(event) => setName(event.target.value)}
            className="rounded-md border border-slate-300 bg-white px-3 py-2 text-slate-900 outline-none transition-colors focus:border-transparent focus:ring-2 focus:ring-[var(--accent)]"
            placeholder="Your recruiter display name"
            required
          />
        </label>
        <div className="mt-4">
          <Button type="submit" disabled={isSaving || isLoading}>
            {isSaving ? "Saving..." : "Save Profile"}
          </Button>
        </div>
      </form>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <ProfileField label="Name" value={profile?.name ?? user?.name ?? "-"} loading={isLoading} />
        <ProfileField label="Email" value={profile?.email ?? user?.email ?? "-"} loading={isLoading} />
        <ProfileField label="Role" value={profile?.role ?? user?.role ?? "-"} loading={isLoading} />
        <ProfileField
          label="Member Since"
          value={profile?.createdAt ? new Date(profile.createdAt).toLocaleDateString() : "-"}
          loading={isLoading}
        />
      </div>
    </section>
  );
}

function ProfileField({
  label,
  value,
  loading,
}: {
  label: string;
  value: string;
  loading: boolean;
}) {
  return (
    <article className="rounded-xl border border-slate-200 bg-slate-50 p-4">
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">{label}</p>
      <p className="mt-2 text-sm font-medium text-slate-900">
        {loading ? "Loading..." : value}
      </p>
    </article>
  );
}
