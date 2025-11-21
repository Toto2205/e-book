import fs from "fs/promises";
import path from "path";
import { randomUUID } from "crypto";
import type { Book, NewBookInput } from "@/types";

const booksFile = path.join(process.cwd(), "data", "books.json");

async function readBooksFile(): Promise<Book[]> {
  const fileBuffer = await fs.readFile(booksFile, "utf-8");
  return JSON.parse(fileBuffer) as Book[];
}

async function writeBooksFile(books: Book[]) {
  await fs.writeFile(booksFile, JSON.stringify(books, null, 2));
}

export async function getBooks(): Promise<Book[]> {
  return readBooksFile();
}

export async function addBook(payload: NewBookInput): Promise<Book> {
  const books = await readBooksFile();
  const newBook: Book = {
    id: randomUUID(),
    createdAt: new Date().toISOString(),
    ...payload
  };
  books.unshift(newBook);
  await writeBooksFile(books);
  return newBook;
}

