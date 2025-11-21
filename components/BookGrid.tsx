"use client";

import type { Book } from "@/types";
import { BookCard } from "./BookCard";
import type { ReactNode } from "react";

interface Props {
  books: Book[];
  emptyFallback?: ReactNode;
}

export function BookGrid({ books, emptyFallback }: Props) {
  if (!books.length && emptyFallback) {
    return <>{emptyFallback}</>;
  }

  return (
    <section className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {books.map((book) => (
        <BookCard key={book.id} book={book} />
      ))}
    </section>
  );
}

