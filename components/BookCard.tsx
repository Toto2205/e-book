"use client";

import Image from "next/image";
import Link from "next/link";
import type { Book } from "@/types";

interface Props {
  book: Book;
}

export function BookCard({ book }: Props) {
  const formattedDate = new Date(book.createdAt).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    timeZone: "UTC"
  });

  return (
    <article className="glass-panel overflow-hidden flex flex-col">
      <div className="relative h-48 w-full">
        <Image
          src={book.coverUrl}
          alt={book.title}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover"
        />
      </div>
      <div className="flex flex-1 flex-col gap-2 p-4">
        <div>
          <p className="text-xs uppercase tracking-wide text-brand-accent">{formattedDate}</p>
          <h3 className="text-lg font-semibold text-slate-900">{book.title}</h3>
          <p className="text-sm text-slate-600">by {book.author}</p>
        </div>
        <p className="text-sm text-slate-600 line-clamp-3">{book.description}</p>
        <div className="flex flex-wrap gap-2">
          {book.tags.map((tag) => (
            <span key={tag} className="text-xs px-2 py-1 rounded-full bg-slate-100 text-slate-600">
              {tag}
            </span>
          ))}
        </div>
        <div className="mt-auto flex gap-2">
          <Link
            href={book.fileUrl}
            prefetch={false}
            target="_blank"
            className="flex-1 text-center rounded-lg bg-brand-primary text-white py-2 text-sm font-medium hover:bg-brand-secondary transition"
          >
            Read
          </Link>
        </div>
      </div>
    </article>
  );
}

