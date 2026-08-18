"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Logo } from "./Logo";

export function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (
        e.defaultPrevented ||
        e.button !== 0 ||
        e.metaKey ||
        e.ctrlKey ||
        e.shiftKey ||
        e.altKey
      ) {
        return;
      }
      const anchor = (e.target as Element).closest('a[href^="#"]');
      if (!anchor) return;
      const hash = anchor.getAttribute("href");
      if (!hash || hash.length < 2) return;
      const el = document.querySelector<HTMLElement>(hash);
      if (!el) return;
      e.preventDefault();
      el.scrollIntoView({ behavior: "smooth" });
      if (window.location.hash !== hash) {
        window.history.pushState(null, "", hash);
      }
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  const bar =
    scrolled
      ? "bg-background/90 backdrop-blur-md border-b border-stone-200/80 shadow-[0_1px_0_rgba(20,43,30,0.03)]"
      : "bg-transparent border-b border-transparent";

  const link = scrolled
    ? "text-stone-700 hover:text-primary-700"
    : "text-stone-200/90 hover:text-white";

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${bar}`}
    >
      <div className="container mx-auto px-4 md:px-6 max-w-[1200px] h-16 flex items-center justify-between">
        <Logo dark={!scrolled} />

        <nav className="hidden md:flex items-center gap-8">
          <Link
            href="#showcase-0"
            className={`text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-400 ${link}`}
          >
            Características
          </Link>
          <Link
            href="#workflow"
            className={`text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-400 ${link}`}
          >
            Cómo funciona
          </Link>
          <Link
            href="#pricing"
            className={`text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-400 ${link}`}
          >
            Planes
          </Link>
          <Link
            href="#faq"
            className={`text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-400 ${link}`}
          >
            Preguntas
          </Link>
          <Link
            href="#cotizar"
            className={`text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-400 ${link}`}
          >
            Cotizar
          </Link>
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="https://app.agendio.cl/login"
            className="bg-primary-800 hover:bg-primary-900 text-white text-sm font-semibold px-5 py-2.5 rounded-xs border border-primary-900 transition-all active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-400 focus-visible:ring-offset-2"
          >
            Iniciar Sesión
          </Link>
        </div>
      </div>
    </header>
  );
}
