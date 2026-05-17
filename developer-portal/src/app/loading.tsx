import { Spinner } from "@/components/shared/Spinner";

export default function Loading() {
  return (
    <div className="flex min-h-screen items-center justify-center">
      <Spinner label="Loading developer portal" />
    </div>
  );
}
