import { Navbar } from "@/components/Navbar";
import { SecureRoute } from "@/components/SecureRoute";
import { AdminDashboard } from "@/components/AdminDashboard";

export default function AdminPage() {
  return (
    <main>
      <Navbar />
      <section className="max-w-5xl mx-auto px-6 py-12 space-y-6">
        <div className="space-y-2">
          <p className="text-sm uppercase tracking-[0.2em] text-brand-accent">Admin control</p>
          <h1 className="text-3xl font-bold text-slate-900">Upload and curate the catalogue</h1>
          <p className="text-slate-600">
            Add fresh PDFs, tag them for discovery, and instantly publish them to every reader workspace.
          </p>
        </div>
        <SecureRoute role="admin">
          <AdminDashboard />
        </SecureRoute>
      </section>
    </main>
  );
}

