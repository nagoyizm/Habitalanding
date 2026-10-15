import Image from "next/image";
import Link from "next/link";
import habitaLogo from "../../public/logo_vec.svg";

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
      <Image
        src={habitaLogo}
        alt="Agendio"
        width={40}
        height={40}
        className="shrink-0"
      />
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
