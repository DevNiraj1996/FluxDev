"use client";

import { useState } from "react";
import { Button } from "@/components/shared/Button";
import { getResumeSectionValue, setResumeSectionValue } from "@/utils/resume-storage";

type ResumeSectionEditorProps = {
  sectionKey: string;
  label: string;
  placeholder: string;
};

export function ResumeSectionEditor({
  sectionKey,
  label,
  placeholder,
}: ResumeSectionEditorProps) {
  const [value, setValue] = useState(() => getResumeSectionValue(sectionKey));
  const [saved, setSaved] = useState(false);

  function handleSave() {
    setResumeSectionValue(sectionKey, value.trim());
    setSaved(true);

    window.setTimeout(() => {
      setSaved(false);
    }, 1200);
  }

  return (
    <div className="rounded-xl border border-[var(--line)] bg-white p-5 shadow-sm">
      <label className="flex flex-col gap-2 text-sm font-medium text-[var(--gray-700)]">
        {label}
        <textarea
          value={value}
          onChange={(event) => setValue(event.target.value)}
          placeholder={placeholder}
          className="min-h-48 rounded-md border border-[var(--line)] bg-white px-4 py-3 text-sm text-[var(--foreground)] outline-none transition focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:border-[var(--primary)]"
        />
      </label>
      <div className="mt-4 flex items-center gap-3">
        <Button type="button" onClick={handleSave}>
          Save section
        </Button>
        {saved ? <span className="text-sm font-medium text-[var(--success)]">Saved</span> : null}
      </div>
    </div>
  );
}