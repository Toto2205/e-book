export type UserRole = "admin" | "reader";

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  role: UserRole;
}

export interface UserRecord extends UserProfile {
  passwordHash: string;
}

export interface Book {
  id: string;
  title: string;
  author: string;
  description: string;
  coverUrl: string;
  fileUrl: string;
  tags: string[];
  createdAt: string;
}

export type NewBookInput = Pick<Book, "title" | "author" | "description" | "coverUrl" | "fileUrl" | "tags">;

export interface ApiError {
  message: string;
  code?: string;
}

export interface ApiSuccess<T> {
  data: T;
}

