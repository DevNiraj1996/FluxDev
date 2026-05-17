"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import {
  recruiterApi,
  type DeveloperCandidate,
  type SearchDevelopersPayload,
} from "@/services/api";

type SearchState = {
  q: string;
  name: string;
  email: string;
  sortBy: "createdAt" | "name";
  sortOrder: "asc" | "desc";
};

const initialState: SearchState = {
  q: "",
  name: "",
  email: "",
  sortBy: "createdAt",
  sortOrder: "desc",
};

const DEFAULT_PAGE_SIZE = 20;

export function DeveloperSearchPanel() {
  const [filters, setFilters] = useState<SearchState>(initialState);
  const [results, setResults] = useState<DeveloperCandidate[]>([]);
  const [total, setTotal] = useState(0);
  const [offset, setOffset] = useState(0);
  const [pageSize, setPageSize] = useState(DEFAULT_PAGE_SIZE);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const runSearch = useCallback(async (current: SearchState, nextOffset: number, nextPageSize: number) => {
    setIsLoading(true);
    setError(null);

    try {
      const payload: SearchDevelopersPayload = {
        q: current.q || undefined,
        name: current.name || undefined,
        email: current.email || undefined,
        sortBy: current.sortBy,
        sortOrder: current.sortOrder,
        limit: nextPageSize,
        offset: nextOffset,
      };

      const response = await recruiterApi.searchDevelopers(payload);
      setResults(response.items);
      setTotal(response.total);
      setOffset(response.offset);
    } catch (searchError) {
      const message =
        searchError instanceof Error
          ? searchError.message
          : "Failed to load developer search results.";
      setError(message);
      setResults([]);
      setTotal(0);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    void runSearch(initialState, 0, DEFAULT_PAGE_SIZE);
  }, [runSearch]);

  function updateField<Key extends keyof SearchState>(key: Key, value: SearchState[Key]) {
    setFilters((current) => ({ ...current, [key]: value }));
  }

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    await runSearch(filters, 0, pageSize);
  }

  async function handlePreviousPage() {
    if (offset <= 0 || isLoading) {
      return;
    }

    const previousOffset = Math.max(0, offset - pageSize);
    await runSearch(filters, previousOffset, pageSize);
  }

  async function handleNextPage() {
    if (isLoading || offset + pageSize >= total) {
      return;
    }

    await runSearch(filters, offset + pageSize, pageSize);
  }

  async function handlePageSizeChange(event: React.ChangeEvent<HTMLSelectElement>) {
    const nextPageSize = Number(event.target.value);
    setPageSize(nextPageSize);
    await runSearch(filters, 0, nextPageSize);
  }

  const currentPage = Math.floor(offset / pageSize) + 1;
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const visibleStart = total === 0 ? 0 : offset + 1;
  const visibleEnd = total === 0 ? 0 : Math.min(offset + results.length, total);

  return (
    <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-xl font-semibold text-slate-900">Developer Search</h2>
        <span className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-slate-600">
          {total} result{total === 1 ? "" : "s"}
        </span>
      </div>

      <form onSubmit={onSubmit} className="mt-5 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
        <input
          value={filters.q}
          onChange={(event) => updateField("q", event.target.value)}
          placeholder="General keyword"
          className="rounded-md border border-slate-300 bg-slate-50 px-3 py-2 text-sm text-slate-900 outline-none transition-colors focus:border-transparent focus:bg-white focus:ring-2 focus:ring-[var(--accent)]"
        />
        <input
          value={filters.name}
          onChange={(event) => updateField("name", event.target.value)}
          placeholder="Filter by name"
          className="rounded-md border border-slate-300 bg-slate-50 px-3 py-2 text-sm text-slate-900 outline-none transition-colors focus:border-transparent focus:bg-white focus:ring-2 focus:ring-[var(--accent)]"
        />
        <input
          value={filters.email}
          onChange={(event) => updateField("email", event.target.value)}
          placeholder="Filter by email"
          className="rounded-md border border-slate-300 bg-slate-50 px-3 py-2 text-sm text-slate-900 outline-none transition-colors focus:border-transparent focus:bg-white focus:ring-2 focus:ring-[var(--accent)]"
        />
        <select
          value={filters.sortBy}
          onChange={(event) => updateField("sortBy", event.target.value as "createdAt" | "name")}
          className="rounded-md border border-slate-300 bg-slate-50 px-3 py-2 text-sm text-slate-900 outline-none transition-colors focus:border-transparent focus:bg-white focus:ring-2 focus:ring-[var(--accent)]"
        >
          <option value="createdAt">Sort by joined date</option>
          <option value="name">Sort by name</option>
        </select>
        <select
          value={filters.sortOrder}
          onChange={(event) => updateField("sortOrder", event.target.value as "asc" | "desc")}
          className="rounded-md border border-slate-300 bg-slate-50 px-3 py-2 text-sm text-slate-900 outline-none transition-colors focus:border-transparent focus:bg-white focus:ring-2 focus:ring-[var(--accent)]"
        >
          <option value="desc">Descending</option>
          <option value="asc">Ascending</option>
        </select>
        <button
          type="submit"
          disabled={isLoading}
          className="inline-flex items-center justify-center rounded-md bg-[var(--accent)] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[var(--accent-strong)] disabled:pointer-events-none disabled:opacity-60 focus:outline-none focus:ring-2 focus:ring-[var(--accent)] focus:ring-offset-2"
        >
          {isLoading ? "Searching..." : "Search developers"}
        </button>
      </form>

      {error ? (
        <div className="mt-4 rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
          {error}
        </div>
      ) : null}

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2">
        <div className="flex items-center gap-3">
          <p className="text-xs font-medium text-slate-600">
            Showing {visibleStart}-{visibleEnd} of {total}
          </p>
          <label className="flex items-center gap-2 text-xs font-medium text-slate-600">
            Per page
            <select
              value={pageSize}
              onChange={handlePageSizeChange}
              disabled={isLoading}
              className="rounded-md border border-slate-300 bg-white px-2 py-1 text-xs text-slate-700 outline-none focus:border-transparent focus:ring-2 focus:ring-[var(--accent)]"
            >
              <option value={10}>10</option>
              <option value={20}>20</option>
              <option value={50}>50</option>
            </select>
          </label>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handlePreviousPage}
            disabled={isLoading || offset === 0}
            className="rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-100 disabled:pointer-events-none disabled:opacity-50"
          >
            Previous
          </button>
          <span className="text-xs font-medium text-slate-600">
            Page {currentPage} of {totalPages}
          </span>
          <button
            type="button"
            onClick={handleNextPage}
            disabled={isLoading || offset + pageSize >= total}
            className="rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-100 disabled:pointer-events-none disabled:opacity-50"
          >
            Next
          </button>
        </div>
      </div>

      <div className="mt-6 grid gap-3 md:grid-cols-2">
        {!isLoading && results.length === 0 ? (
          <p className="text-sm text-slate-600">No developers match the current filters.</p>
        ) : null}
        {results.map((candidate) => (
          <Link
            key={candidate.id}
            href={`/dashboard/candidates/${candidate.id}`}
            className="rounded-xl border border-slate-200 bg-white p-4 text-left shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-[var(--accent)] focus:ring-offset-2"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-700">
              Developer
            </p>
            <h3 className="mt-2 text-lg font-semibold text-slate-900">{candidate.name}</h3>
            <p className="mt-1 text-sm text-slate-600">{candidate.email}</p>
            <p className="mt-3 text-xs text-slate-500">
              Joined {new Date(candidate.createdAt).toLocaleDateString()}
            </p>
          </Link>
        ))}
      </div>
    </section>
  );
}