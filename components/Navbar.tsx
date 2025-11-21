"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import clsx from "clsx";

const links = [
  { href: "/", label: "Home" },
  { href: "/user", label: "Library" },
  { href: "/admin", label: "Admin" },
  { href: "/auth/login", label: "Login" }
];

export function Navbar() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 backdrop-blur bg-white/70 border-b border-white/30">
      <nav className="max-w-5xl mx-auto flex items-center justify-between px-6 py-4">
        <Link href="/" className="text-xl font-semibold text-brand-primary">
          eBook Portal
        </Link>
        <div className="flex items-center gap-4 text-sm font-medium">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={clsx(
                "px-3 py-1 rounded-full transition hover:text-brand-secondary",
                pathname === link.href ? "bg-slate-900 text-white" : "text-slate-600"
              )}
            >
              {link.label}
            </Link>
          ))}
        </div>
      </nav>
    </header>
  );
}

