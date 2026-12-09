"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { usePathname } from "next/navigation";

import { NAV_LINKS as links } from "@/lib/navLinks";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const linkClass = (href: string) =>
    `transition-colors hover:text-accent ${pathname === href ? "text-accent font-semibold" : ""}`;

  return (
    <nav className="font-[family-name:var(--font-body)] bg-navy text-cream border-b-4 border-accent">
      {/* Top bar */}
      <div className="flex items-center justify-between px-6 py-4">
        <Link href="/" onClick={() => setOpen(false)}>
          <Image
            src="/logo.jpeg"
            width={100}
            height={100}
            alt="EquityCare Logo"
            className="w-10 h-10 rounded-full object-cover"
          />
        </Link>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-6">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className={linkClass(l.href)}>{l.label}</Link>
          ))}
        </div>

        {/* Hamburger — mobile only */}
        <button
          className="md:hidden flex flex-col justify-center items-center gap-1.5 w-9 h-9"
          onClick={() => setOpen((o) => !o)}
          aria-label={open ? "Close menu" : "Open menu"}
        >
          <span className={`block h-0.5 w-6 bg-cream transition-transform duration-200 ${open ? "translate-y-2 rotate-45" : ""}`} />
          <span className={`block h-0.5 w-6 bg-cream transition-opacity duration-200 ${open ? "opacity-0" : ""}`} />
          <span className={`block h-0.5 w-6 bg-cream transition-transform duration-200 ${open ? "-translate-y-2 -rotate-45" : ""}`} />
        </button>
      </div>

      {/* Mobile drawer */}
      {open && (
        <div className="md:hidden flex flex-col px-6 pb-6 gap-4 border-t border-cream/15">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className={`py-1 text-lg ${linkClass(l.href)}`} onClick={() => setOpen(false)}>
              {l.label}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
}
