import type { UserRecord } from "@/types";

export const users: UserRecord[] = [
  {
    id: "admin-001",
    name: "Library Admin",
    email: "admin@ebook.io",
    role: "admin",
    passwordHash: "240be518fabd2724ddb6f04eeb1da5967448d7e831c08c8fa822809f74c720a9"
  },
  {
    id: "reader-001",
    name: "Arun Reader",
    email: "reader@ebook.io",
    role: "reader",
    passwordHash: "128a1cb71e153e042708de7ea043d9a030fc1a83fa258788e7ef7aa23309eb72"
  }
];

