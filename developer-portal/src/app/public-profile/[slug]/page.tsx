import Link from "next/link";

type PageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return [{ slug: "demo-profile" }];
}

const withBasePath = (pathname: string) => {
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH?.replace(/\/$/, "") ?? "";

  if (!basePath) {
    return pathname;
  }

  if (pathname === "/") {
    return basePath;
  }

  return `${basePath}${pathname.startsWith("/") ? pathname : `/${pathname}`}`;
};

export default async function PublicProfilePage({ params }: PageProps) {
  const { slug } = await params;

  return (
    <div className="mx-auto flex min-h-screen max-w-4xl flex-col justify-center px-4 py-12 sm:px-6">
      <div className="rounded-xl border border-[var(--line)] bg-white p-8 shadow-lg">
        <p className="text-xs font-semibold uppercase tracking-wider text-[var(--primary)]">
          Public profile
        </p>
        <h1 className="mt-4 font-serif text-4xl font-bold text-[var(--gray-900)]">
          {slug.replace(/-/g, " ")}
        </h1>
        <p className="mt-4 max-w-2xl text-sm leading-7 text-[var(--gray-600)]">
          This GitHub Pages build publishes the portal shell. The live public resume route needs the
          API backend, so the exported site keeps this page as a static placeholder.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href={withBasePath("/")}
            className="inline-flex items-center justify-center rounded-md bg-[var(--primary)] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[var(--primary-light)]"
          >
            Visit Developer Platform
          </Link>
        </div>
      </div>
    </div>
  );
}