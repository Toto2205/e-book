"use client";

import useSWR from "swr";
import { AdminBookForm } from "./AdminBookForm";
import { BookGrid } from "./BookGrid";

const fetcher = (url: string) => fetch(url).then((res) => res.json());

export function AdminDashboard() {
  const { data, isLoading, error, mutate } = useSWR("/api/books", fetcher);

  return (
    <div className="space-y-8">
      <AdminBookForm onBookAdded={() => mutate()} />
      <div className="glass-panel p-6 space-y-4">
        <div>
          <h2 className="text-xl font-semibold text-slate-900">Library inventory</h2>
          <p className="text-sm text-slate-500">
            Manage every book in one place. Newly added books appear instantly.
          </p>
        </div>
        {isLoading && <p className="text-sm text-slate-500">Loading books...</p>}
        {error && <p className="text-sm text-red-500">Unable to fetch books.</p>}
        {data?.data && <BookGrid books={data.data} />}
      </div>
    </div>
  );
}

