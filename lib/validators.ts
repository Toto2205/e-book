import { z } from "zod";

export const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6, "Password must be at least 6 characters"),
  role: z.enum(["admin", "reader"])
});

export const bookSchema = z.object({
  title: z.string().min(3),
  author: z.string().min(3),
  description: z.string().min(10),
  coverUrl: z.string().url(),
  fileUrl: z.string().min(3),
  tags: z.array(z.string().min(2)).min(1)
});

export type LoginPayload = z.infer<typeof loginSchema>;
export type BookPayload = z.infer<typeof bookSchema>;

