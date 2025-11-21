"use client";

import { useState } from "react";
import useSWRMutation from "swr/mutation";
import { bookSchema } from "@/lib/validators";

const sessionKey = "ebook_session";

async function submitBook(url: string, { arg }: { arg: any }) {
  const session = localStorage.getItem(sessionKey);
  if (!session) {
    throw new Error("Please login again to add books.");
  }
  const { token } = JSON.parse(session);
  const response = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`
    },
    body: JSON.stringify(arg)
  });
  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message ?? "Unable to save book");
  }
  return response.json();
}

export function AdminBookForm({ onBookAdded }: { onBookAdded: () => void }) {
  const [message, setMessage] = useState<string | null>(null);
  const { trigger, isMutating } = useSWRMutation("/api/books", submitBook);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage(null);
    const formData = new FormData(event.currentTarget);
    const payload = {
      title: formData.get("title") as string,
      author: formData.get("author") as string,
      description: formData.get("description") as string,
      coverUrl: formData.get("coverUrl") as string,
      fileUrl: formData.get("fileUrl") as string,
      tags: (formData.get("tags") as string)
        .split(",")
        .map((tag) => tag.trim())
        .filter(Boolean)
    };

    const parsed = bookSchema.safeParse(payload);
    if (!parsed.success) {
      setMessage(parsed.error.issues[0]?.message ?? "Fix the highlighted errors");
      return;
    }

    try {
      await trigger(parsed.data);
      event.currentTarget.reset();
      setMessage("Book added successfully.");
      onBookAdded();
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Unable to add the book.");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="glass-panel p-6 space-y-4">
      <div className="grid gap-4 md:grid-cols-2">
        <label className="space-y-1 text-sm">
          <span className="font-medium text-slate-600">Title</span>
          <input name="title" className="input" placeholder="Book title" required />
        </label>
        <label className="space-y-1 text-sm">
          <span className="font-medium text-slate-600">Author</span>
          <input name="author" className="input" placeholder="Author name" required />
        </label>
        <label className="space-y-1 text-sm md:col-span-2">
          <span className="font-medium text-slate-600">Description</span>
          <textarea name="description" className="input min-h-[120px]" placeholder="What is this book about?" required />
        </label>
        <label className="space-y-1 text-sm">
          <span className="font-medium text-slate-600">Cover URL</span>
          <input name="coverUrl" className="input" placeholder="https://images.unsplash.com/..." required />
        </label>
        <label className="space-y-1 text-sm">
          <span className="font-medium text-slate-600">File URL / Path</span>
          <input name="fileUrl" className="input" placeholder="/books/sample.pdf" required />
        </label>
        <label className="space-y-1 text-sm md:col-span-2">
          <span className="font-medium text-slate-600">Tags (comma separated)</span>
          <input name="tags" className="input" placeholder="design, leadership, security" required />
        </label>
      </div>
      <button
        type="submit"
        disabled={isMutating}
        className="w-full rounded-lg bg-brand-primary py-2 text-white font-semibold hover:bg-brand-secondary transition disabled:opacity-70"
      >
        {isMutating ? "Saving..." : "Add Book"}
      </button>
      {message && <p className="text-sm text-slate-600">{message}</p>}
    </form>
  );
}

