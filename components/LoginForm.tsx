"use client";

import { useState } from "react";
import { loginSchema } from "@/lib/validators";

const sessionKey = "ebook_session";

export function LoginForm() {
  const [role, setRole] = useState<"admin" | "reader">("reader");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage(null);
    const formData = new FormData(event.currentTarget);
    const payload = {
      email: formData.get("email") as string,
      password: formData.get("password") as string,
      role
    };

    const parsed = loginSchema.safeParse(payload);
    if (!parsed.success) {
      setMessage(parsed.error.issues[0]?.message ?? "Validation failed");
      return;
    }

    try {
      setIsSubmitting(true);
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data)
      });

      const result = await response.json();
      if (!response.ok) {
        throw new Error(result.message ?? "Unable to login");
      }

      localStorage.setItem(sessionKey, JSON.stringify(result));
      setMessage("Login successful! You can navigate to your dashboard.");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Unexpected error");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="glass-panel p-6 space-y-5 max-w-md mx-auto">
      <div className="flex gap-3 bg-slate-100 rounded-full p-1 text-sm font-medium">
        {(["reader", "admin"] as const).map((option) => (
          <button
            key={option}
            type="button"
            onClick={() => setRole(option)}
            className={`flex-1 rounded-full py-2 capitalize ${
              role === option ? "bg-white shadow text-slate-900" : "text-slate-500"
            }`}
          >
            {option}
          </button>
        ))}
      </div>
      <div>
        <label className="text-sm font-medium text-slate-600">Email</label>
        <input
          type="email"
          name="email"
          className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 focus:border-brand-accent focus:outline-none"
          placeholder="you@example.com"
          required
        />
      </div>
      <div>
        <label className="text-sm font-medium text-slate-600">Password</label>
        <input
          type="password"
          name="password"
          className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 focus:border-brand-accent focus:outline-none"
          placeholder="••••••••"
          required
        />
      </div>
      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full rounded-lg bg-brand-primary py-2 text-white font-semibold hover:bg-brand-secondary transition disabled:cursor-not-allowed disabled:opacity-70"
      >
        {isSubmitting ? "Authenticating..." : `Sign in as ${role}`}
      </button>
      {message && <p className="text-sm text-center text-slate-600">{message}</p>}
      <p className="text-xs text-center text-slate-500">
        Admin demo: admin@ebook.io / admin123 &nbsp;|&nbsp; Reader demo: reader@ebook.io / reader123
      </p>
    </form>
  );
}

