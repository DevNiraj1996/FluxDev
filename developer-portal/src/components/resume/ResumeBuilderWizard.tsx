"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/shared/Button";
import { resumeApi } from "@/services/api";
import type { EducationEntry, ExperienceEntry, PersonalInfo } from "@/types/resume";

const personalInitial: PersonalInfo = {
  fullName: "",
  contactNumber: "",
  emailAddress: "",
  location: "",
};

const educationInitial: EducationEntry = {
  degree: "",
  institution: "",
  startDate: "",
  endDate: "",
  gradeOrPercentage: "",
};

const experienceInitial: ExperienceEntry = {
  companyName: "",
  jobTitle: "",
  joiningDate: "",
  endDate: "",
  description: "",
  techStack: [],
};

const steps = ["Personal Information", "Educational Information", "Work Experience"] as const;

export function ResumeBuilderWizard() {
  const router = useRouter();
  const [stepIndex, setStepIndex] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [status, setStatus] = useState<string | null>(null);

  const [personalInfo, setPersonalInfo] = useState<PersonalInfo>(personalInitial);
  const [educationEntries, setEducationEntries] = useState<EducationEntry[]>([{ ...educationInitial }]);
  const [experienceEntries, setExperienceEntries] = useState<ExperienceEntry[]>([{ ...experienceInitial }]);

  useEffect(() => {
    let cancelled = false;

    async function loadResume() {
      try {
        const resume = await resumeApi.getMyResume();
        if (cancelled) {
          return;
        }

        if (resume.personalInfo) {
          setPersonalInfo({
            fullName: String(resume.personalInfo.fullName ?? ""),
            contactNumber: String(resume.personalInfo.contactNumber ?? ""),
            emailAddress: String(resume.personalInfo.emailAddress ?? ""),
            location: String(resume.personalInfo.location ?? ""),
          });
        }

        if (Array.isArray(resume.educationEntries) && resume.educationEntries.length > 0) {
          setEducationEntries(
            resume.educationEntries.map((entry) => ({
              degree: entry.degree,
              institution: entry.institution,
              startDate: entry.startDate,
              endDate: entry.endDate,
              gradeOrPercentage: entry.gradeOrPercentage,
            })),
          );
        }

        if (Array.isArray(resume.experienceEntries) && resume.experienceEntries.length > 0) {
          setExperienceEntries(
            resume.experienceEntries.map((entry) => ({
              companyName: entry.companyName,
              jobTitle: entry.jobTitle,
              joiningDate: entry.joiningDate,
              endDate: entry.endDate,
              description: entry.description,
              techStack: Array.isArray(entry.techStack) ? entry.techStack : [],
            })),
          );
        }

        if (typeof resume.completedStep === "number" && resume.completedStep > 0) {
          setStepIndex(Math.min(resume.completedStep - 1, 2));
        }
      } catch (loadError) {
        if (!cancelled) {
          const message =
            loadError instanceof Error ? loadError.message : "Could not load resume draft.";
          setError(message);
        }
      } finally {
        if (!cancelled) {
          setIsLoading(false);
        }
      }
    }

    void loadResume();

    return () => {
      cancelled = true;
    };
  }, []);

  const canSave = useMemo(() => {
    if (stepIndex === 0) {
      return Boolean(
        personalInfo.fullName.trim() &&
          personalInfo.contactNumber.trim() &&
          personalInfo.emailAddress.trim() &&
          personalInfo.location.trim(),
      );
    }

    if (stepIndex === 1) {
      return educationEntries.every(
        (entry) =>
          entry.degree.trim() &&
          entry.institution.trim() &&
          entry.startDate &&
          entry.endDate &&
          entry.gradeOrPercentage.trim(),
      );
    }

    return experienceEntries.every(
      (entry) =>
        entry.companyName.trim() &&
        entry.jobTitle.trim() &&
        entry.joiningDate &&
        entry.endDate &&
        entry.description.trim() &&
        entry.techStack.length > 0,
    );
  }, [educationEntries, experienceEntries, personalInfo, stepIndex]);

  function clearAlerts() {
    setError(null);
    setStatus(null);
  }

  async function saveDraft() {
    clearAlerts();
    setIsSaving(true);

    try {
      if (stepIndex === 0) {
        await resumeApi.savePersonalStep({ personalInfo });
      } else if (stepIndex === 1) {
        await resumeApi.saveEducationStep({ educationEntries });
      } else {
        await resumeApi.saveExperienceStep({ experienceEntries });
      }

      setStatus("Draft saved successfully.");
    } catch (saveError) {
      const message = saveError instanceof Error ? saveError.message : "Could not save draft.";
      setError(message);
    } finally {
      setIsSaving(false);
    }
  }

  async function saveAndAdvance() {
    if (!canSave) {
      setError("Complete all required fields before continuing.");
      return;
    }

    clearAlerts();
    setIsSaving(true);

    try {
      if (stepIndex === 0) {
        await resumeApi.savePersonalStep({ personalInfo });
        setStepIndex(1);
        setStatus("Personal information saved.");
        return;
      }

      if (stepIndex === 1) {
        await resumeApi.saveEducationStep({ educationEntries });
        setStepIndex(2);
        setStatus("Education details saved.");
        return;
      }

      await resumeApi.saveExperienceStep({ experienceEntries });
      await resumeApi.publishResume();
      router.push("/resume/preview");
    } catch (saveError) {
      const message =
        saveError instanceof Error ? saveError.message : "Could not save the current step.";
      setError(message);
    } finally {
      setIsSaving(false);
    }
  }

  function updateEducation(index: number, key: keyof EducationEntry, value: string) {
    setEducationEntries((prev) =>
      prev.map((entry, entryIndex) =>
        entryIndex === index ? { ...entry, [key]: value } : entry,
      ),
    );
  }

  function updateExperience(index: number, key: keyof ExperienceEntry, value: string | string[]) {
    setExperienceEntries((prev) =>
      prev.map((entry, entryIndex) =>
        entryIndex === index ? { ...entry, [key]: value } : entry,
      ),
    );
  }

  if (isLoading) {
    return <div className="rounded-3xl border border-[var(--line)] bg-white p-6 text-sm">Loading...</div>;
  }

  return (
    <div className="space-y-6">
      <ol className="grid gap-2 md:grid-cols-3">
        {steps.map((label, index) => {
          const active = index === stepIndex;
          const completed = index < stepIndex;
          return (
            <li
              key={label}
              className={`rounded-2xl border px-4 py-3 text-sm font-medium ${
                active
                  ? "border-[var(--accent)] bg-[var(--surface-strong)]"
                  : completed
                    ? "border-emerald-300 bg-emerald-50 text-emerald-800"
                    : "border-[var(--line)] bg-white"
              }`}
            >
              Step {index + 1}: {label}
            </li>
          );
        })}
      </ol>

      <div className="rounded-3xl border border-[var(--line)] bg-white p-5">
        {stepIndex === 0 ? (
          <div className="grid gap-4 md:grid-cols-2">
            <label className="flex flex-col gap-2 text-sm font-medium text-black/75">
              Full Name
              <input
                value={personalInfo.fullName}
                onChange={(event) =>
                  setPersonalInfo((prev) => ({ ...prev, fullName: event.target.value }))
                }
                className="rounded-2xl border border-[var(--line)] px-4 py-3 outline-none focus:border-[var(--accent)]"
              />
            </label>
            <label className="flex flex-col gap-2 text-sm font-medium text-black/75">
              Contact Number
              <input
                value={personalInfo.contactNumber}
                onChange={(event) =>
                  setPersonalInfo((prev) => ({ ...prev, contactNumber: event.target.value }))
                }
                className="rounded-2xl border border-[var(--line)] px-4 py-3 outline-none focus:border-[var(--accent)]"
              />
            </label>
            <label className="flex flex-col gap-2 text-sm font-medium text-black/75">
              Email Address
              <input
                type="email"
                value={personalInfo.emailAddress}
                onChange={(event) =>
                  setPersonalInfo((prev) => ({ ...prev, emailAddress: event.target.value }))
                }
                className="rounded-2xl border border-[var(--line)] px-4 py-3 outline-none focus:border-[var(--accent)]"
              />
            </label>
            <label className="flex flex-col gap-2 text-sm font-medium text-black/75">
              Location
              <input
                value={personalInfo.location}
                onChange={(event) =>
                  setPersonalInfo((prev) => ({ ...prev, location: event.target.value }))
                }
                className="rounded-2xl border border-[var(--line)] px-4 py-3 outline-none focus:border-[var(--accent)]"
              />
            </label>
          </div>
        ) : null}

        {stepIndex === 1 ? (
          <div className="space-y-4">
            {educationEntries.map((entry, index) => (
              <div key={`education-${index}`} className="rounded-2xl border border-[var(--line)] p-4">
                <div className="grid gap-4 md:grid-cols-2">
                  <label className="flex flex-col gap-2 text-sm font-medium text-black/75">
                    Course/Degree
                    <input
                      value={entry.degree}
                      onChange={(event) => updateEducation(index, "degree", event.target.value)}
                      className="rounded-2xl border border-[var(--line)] px-4 py-3 outline-none focus:border-[var(--accent)]"
                    />
                  </label>
                  <label className="flex flex-col gap-2 text-sm font-medium text-black/75">
                    School/University
                    <input
                      value={entry.institution}
                      onChange={(event) => updateEducation(index, "institution", event.target.value)}
                      className="rounded-2xl border border-[var(--line)] px-4 py-3 outline-none focus:border-[var(--accent)]"
                    />
                  </label>
                  <label className="flex flex-col gap-2 text-sm font-medium text-black/75">
                    Start Date
                    <input
                      type="date"
                      value={entry.startDate}
                      onChange={(event) => updateEducation(index, "startDate", event.target.value)}
                      className="rounded-2xl border border-[var(--line)] px-4 py-3 outline-none focus:border-[var(--accent)]"
                    />
                  </label>
                  <label className="flex flex-col gap-2 text-sm font-medium text-black/75">
                    End Date
                    <input
                      type="date"
                      value={entry.endDate}
                      onChange={(event) => updateEducation(index, "endDate", event.target.value)}
                      className="rounded-2xl border border-[var(--line)] px-4 py-3 outline-none focus:border-[var(--accent)]"
                    />
                  </label>
                  <label className="flex flex-col gap-2 text-sm font-medium text-black/75 md:col-span-2">
                    Grade/Percentage
                    <input
                      value={entry.gradeOrPercentage}
                      onChange={(event) =>
                        updateEducation(index, "gradeOrPercentage", event.target.value)
                      }
                      className="rounded-2xl border border-[var(--line)] px-4 py-3 outline-none focus:border-[var(--accent)]"
                    />
                  </label>
                </div>
                <div className="mt-3 flex justify-end">
                  <Button
                    type="button"
                    variant="ghost"
                    onClick={() =>
                      setEducationEntries((prev) =>
                        prev.length > 1 ? prev.filter((_, itemIndex) => itemIndex !== index) : prev,
                      )
                    }
                    disabled={educationEntries.length <= 1}
                  >
                    Remove entry
                  </Button>
                </div>
              </div>
            ))}
            <Button
              type="button"
              variant="secondary"
              onClick={() => setEducationEntries((prev) => [...prev, { ...educationInitial }])}
            >
              Add Education
            </Button>
          </div>
        ) : null}

        {stepIndex === 2 ? (
          <div className="space-y-4">
            {experienceEntries.map((entry, index) => (
              <div key={`experience-${index}`} className="rounded-2xl border border-[var(--line)] p-4">
                <div className="grid gap-4 md:grid-cols-2">
                  <label className="flex flex-col gap-2 text-sm font-medium text-black/75">
                    Company Name
                    <input
                      value={entry.companyName}
                      onChange={(event) => updateExperience(index, "companyName", event.target.value)}
                      className="rounded-2xl border border-[var(--line)] px-4 py-3 outline-none focus:border-[var(--accent)]"
                    />
                  </label>
                  <label className="flex flex-col gap-2 text-sm font-medium text-black/75">
                    Job Title
                    <input
                      value={entry.jobTitle}
                      onChange={(event) => updateExperience(index, "jobTitle", event.target.value)}
                      className="rounded-2xl border border-[var(--line)] px-4 py-3 outline-none focus:border-[var(--accent)]"
                    />
                  </label>
                  <label className="flex flex-col gap-2 text-sm font-medium text-black/75">
                    Joining Date
                    <input
                      type="date"
                      value={entry.joiningDate}
                      onChange={(event) => updateExperience(index, "joiningDate", event.target.value)}
                      className="rounded-2xl border border-[var(--line)] px-4 py-3 outline-none focus:border-[var(--accent)]"
                    />
                  </label>
                  <label className="flex flex-col gap-2 text-sm font-medium text-black/75">
                    Release/End Date
                    <input
                      type="date"
                      value={entry.endDate}
                      onChange={(event) => updateExperience(index, "endDate", event.target.value)}
                      className="rounded-2xl border border-[var(--line)] px-4 py-3 outline-none focus:border-[var(--accent)]"
                    />
                  </label>
                  <label className="flex flex-col gap-2 text-sm font-medium text-black/75 md:col-span-2">
                    Job Description
                    <textarea
                      value={entry.description}
                      onChange={(event) => updateExperience(index, "description", event.target.value)}
                      className="min-h-28 rounded-2xl border border-[var(--line)] px-4 py-3 outline-none focus:border-[var(--accent)]"
                    />
                  </label>
                  <label className="flex flex-col gap-2 text-sm font-medium text-black/75 md:col-span-2">
                    Tech Stack/Skills (comma-separated)
                    <input
                      value={entry.techStack.join(", ")}
                      onChange={(event) =>
                        updateExperience(
                          index,
                          "techStack",
                          event.target.value
                            .split(",")
                            .map((item) => item.trim())
                            .filter(Boolean),
                        )
                      }
                      className="rounded-2xl border border-[var(--line)] px-4 py-3 outline-none focus:border-[var(--accent)]"
                    />
                  </label>
                </div>
                <div className="mt-3 flex justify-end">
                  <Button
                    type="button"
                    variant="ghost"
                    onClick={() =>
                      setExperienceEntries((prev) =>
                        prev.length > 1 ? prev.filter((_, itemIndex) => itemIndex !== index) : prev,
                      )
                    }
                    disabled={experienceEntries.length <= 1}
                  >
                    Remove entry
                  </Button>
                </div>
              </div>
            ))}
            <Button
              type="button"
              variant="secondary"
              onClick={() => setExperienceEntries((prev) => [...prev, { ...experienceInitial }])}
            >
              Add Work Experience
            </Button>
          </div>
        ) : null}

        {error ? <p className="mt-4 text-sm text-red-600">{error}</p> : null}
        {status ? <p className="mt-4 text-sm text-[var(--success)]">{status}</p> : null}

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <Button type="button" variant="secondary" onClick={saveDraft} disabled={isSaving}>
            Save as Draft
          </Button>
          {stepIndex > 0 ? (
            <Button
              type="button"
              variant="ghost"
              onClick={() => {
                clearAlerts();
                setStepIndex((prev) => Math.max(0, prev - 1));
              }}
              disabled={isSaving}
            >
              Previous
            </Button>
          ) : null}
          <Button type="button" onClick={saveAndAdvance} disabled={isSaving || !canSave}>
            {isSaving ? "Saving..." : stepIndex === 2 ? "Final Save" : "Next"}
          </Button>
        </div>
      </div>
    </div>
  );
}
