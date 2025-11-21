import { Navbar } from "@/components/Navbar";
import { LoginForm } from "@/components/LoginForm";
import { BookGrid } from "@/components/BookGrid";
import { getBooks } from "@/lib/books";

export default async function HomePage() {
  const books = await getBooks();

  return (
    <main>
      <Navbar />
      <section className="max-w-5xl mx-auto px-6 py-16 space-y-16">
        <div className="grid gap-10 md:grid-cols-2 items-center">
          <div>
            <p className="text-sm uppercase tracking-[0.2em] text-brand-accent">Now live</p>
            <h1 className="mt-4 text-4xl font-bold text-slate-900">
              One secure workspace for every e-book, reader, and curator.
            </h1>
            <p className="mt-4 text-lg text-slate-600">
              Readers enjoy clutter-free access to curated PDFs while admins upload new titles with role-based controls
              and audit-ready actions.
            </p>
            <div className="mt-6 flex gap-3">
              <a href="/user" className="rounded-full bg-brand-primary text-white px-6 py-3 font-semibold shadow-soft">
                Browse Library
              </a>
              <a
                href="/admin"
                className="rounded-full border border-slate-300 px-6 py-3 font-semibold text-slate-700 hover:border-brand-accent"
              >
                Admin Console
              </a>
            </div>
          </div>
          <LoginForm />
        </div>
        <div className="space-y-4">
          <div>
            <p className="text-sm uppercase tracking-[0.2em] text-brand-accent">Featured titles</p>
            <h2 className="text-2xl font-semibold text-slate-900">Preview the shelf</h2>
          </div>
          <BookGrid books={books.slice(0, 3)} />
        </div>
      </section>
    </main>
  );
}

