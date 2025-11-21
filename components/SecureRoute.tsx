"use client";

import { ReactNode, useEffect, useState } from "react";

const sessionKey = "ebook_session";

interface SecureRouteProps {
  children: ReactNode;
  role?: "admin" | "reader";
}

export function SecureRoute({ children, role }: SecureRouteProps) {
  const [status, setStatus] = useState<"checking" | "allowed" | "denied">("checking");
  const [message, setMessage] = useState<string>("Validating session...");

  useEffect(() => {
    try {
      const session = localStorage.getItem(sessionKey);
      if (!session) {
        setStatus("denied");
        setMessage("Please login first.");
        return;
      }
      const parsed = JSON.parse(session);
      if (!parsed?.token || !parsed?.user) {
        throw new Error("Invalid session payload");
      }

      if (role && parsed.user.role !== role) {
        setStatus("denied");
        setMessage("You do not have permission to view this page.");
        return;
      }

      setStatus("allowed");
    } catch (error) {
      setStatus("denied");
      setMessage(error instanceof Error ? error.message : "Session validation failed");
    }
  }, [role]);

  if (status === "checking") {
    return (
      <section className="glass-panel p-10 text-center text-slate-600 font-medium">
        {message}
      </section>
    );
  }

  if (status === "denied") {
    return (
      <section className="glass-panel p-10 text-center text-slate-600 font-medium">
        {message}
      </section>
    );
  }

  return <>{children}</>;
}

