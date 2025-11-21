import { Navbar } from "@/components/Navbar";
import { BookGrid } from "@/components/BookGrid";
import { SecureRoute } from "@/components/SecureRoute";
import { getBooks } from "@/lib/books";

export default async function UserLibraryPage() {
  const books = await getBooks();

  return (
    <main>
      <Navbar />
      <section className="max-w-5xl mx-auto px-6 py-12 space-y-8">
        <div className="space-y-2 text-center">
          <h1 className="text-3xl font-bold text-slate-900">Your digital library</h1>
          <p className="text-slate-600">Pick up where you left off. Every file opens in a secure PDF viewer tab.</p>
        </div>
        <SecureRoute role="reader">
          <BookGrid books={books} emptyFallback={<p>No books yet.</p>} />
        </SecureRoute>
      </section>
    </main>
  );
}

