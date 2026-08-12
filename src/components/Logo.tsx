import Link from "next/link";

interface LogoProps {
  dark?: boolean;
}

export function Logo({ dark = false }: LogoProps) {
  return (
    <Link
      href="/"
      className="flex items-center gap-2.5 hover:opacity-90 transition-opacity w-fit"
      aria-label="Agendio — inicio"
    >
      <span
        className="relative flex items-center justify-center w-10 h-10 rounded-full bg-primary-800 ring-1 ring-primary-600/60 shadow-sm shrink-0"
        aria-hidden="true"
      >
        <span
          style={{
            fontFamily: '"mooxy", sans-serif',
            fontSize: "21px",
            fontWeight: 800,
            color: "#E5A63F",
            lineHeight: 1,
            transform: "translateY(1px)",
          }}
        >
          a
        </span>
        <span className="absolute -right-0.5 top-1 w-1.5 h-1.5 rounded-full bg-accent-500" />
      </span>
        <span
          style={{
            fontFamily: '"mooxy", sans-serif',
            fontSize: "23px",
            fontWeight: 800,
            letterSpacing: "0.16em",
            color: dark ? "var(--color-background)" : "var(--color-primary-950)",
            transition: "color 300ms",
          }}
        >
        agendio
      </span>
    </Link>
  );
}
