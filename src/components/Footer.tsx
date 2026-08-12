import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Logo } from "./Logo";
import { CurrentYear } from "./CurrentYear";

export function Footer() {
  return (
    <footer className="bg-primary-950 pt-20 overflow-hidden text-primary-100">
      <div className="container mx-auto px-4 md:px-6 max-w-[1200px]">
        {/* Masthead editorial */}
        <div className="max-w-3xl">
          <p className="inline-flex items-center gap-3 text-accent-300 font-semibold tracking-[0.25em] uppercase text-xs md:text-sm mb-6">
            <span className="w-8 h-px bg-accent-500" aria-hidden="true" />
            ¿Listo para operar en calma?
          </p>
          <h2 className="font-heading text-3xl md:text-5xl font-semibold text-background leading-[1.1] tracking-[-0.01em]">
            Tu operación, en orden.
          </h2>
          <p className="text-primary-200 mt-6 mb-10 max-w-xl leading-relaxed">
            Cotiza tu plan y deja de perseguir hojas de cálculo, llamadas perdidas y dobles reservas.
          </p>
          <Link
            href="#cotizar"
            className="inline-flex items-center gap-2 border border-accent-400/60 text-accent-300 hover:bg-accent-500 hover:text-primary-950 hover:border-accent-500 font-bold px-7 py-3.5 rounded-xs transition-all active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-400 focus-visible:ring-offset-2 focus-visible:ring-offset-primary-950"
          >
            Cotizar un plan
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>

        {/* Columnas editoriales */}
        <div className="mt-16 md:mt-24 border-t border-primary-800 pt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          <div className="lg:col-span-2">
            <div className="mb-6">
              <Logo dark />
            </div>
            <p className="text-primary-200 max-w-sm mb-6 leading-relaxed">
              La plataforma integral para gestionar cabañas, hoteles y todo tipo de recintos vacacionales. Simplifica tu operación diaria y aumenta tus reservas.
            </p>
            <a
              href="mailto:hola@agendio.cl"
              className="inline-flex items-center gap-2 text-sm text-primary-200 hover:text-accent-300 transition-colors"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-accent-500" aria-hidden="true" />
              hola@agendio.cl
            </a>
          </div>

          <div>
            <h4 className="flex items-baseline gap-2 font-heading text-background font-semibold mb-6">
              <span className="text-accent-400 font-heading text-sm tabular-nums">01</span>
              Plataforma
            </h4>
            <ul className="space-y-4">
              <li>
                <Link href="#features" className="text-primary-200 hover:text-accent-300 transition-colors">
                  Características
                </Link>
              </li>
              <li>
                <Link href="#pricing" className="text-primary-200 hover:text-accent-300 transition-colors">
                  Planes y Precios
                </Link>
              </li>
              <li>
                <Link href="#showcase-3" className="text-primary-200 hover:text-accent-300 transition-colors">
                  Reservas Online
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="flex items-baseline gap-2 font-heading text-background font-semibold mb-6">
              <span className="text-accent-400 font-heading text-sm tabular-nums">02</span>
              Empieza
            </h4>
            <ul className="space-y-4">
              <li>
                <Link href="#cotizar" className="text-primary-200 hover:text-accent-300 transition-colors">
                  Cotizar un plan
                </Link>
              </li>
              <li>
                <Link href="#pricing" className="text-primary-200 hover:text-accent-300 transition-colors">
                  Ver planes
                </Link>
              </li>
              <li>
                <Link href="/" className="text-primary-200 hover:text-accent-300 transition-colors">
                  Volver al inicio
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Barra inferior */}
        <div className="border-t border-primary-800 mt-14 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-primary-300">
            © <CurrentYear /> Agendio. Todos los derechos reservados.
          </p>
          <p className="font-heading italic text-primary-200 text-sm">
            La calma de operar bien.
          </p>
        </div>
      </div>

      {/* Wordmark gigante de cierre */}
      <div className="relative mt-14 overflow-hidden select-none" aria-hidden="true">
        <p
          className="whitespace-nowrap text-center"
          style={{
            fontFamily: '"mooxy", sans-serif',
            fontSize: "clamp(4.5rem, 20vw, 15rem)",
            lineHeight: 0.7,
            letterSpacing: "0.06em",
            color: "transparent",
            WebkitTextStroke: "1px rgba(251,247,240,0.14)",
            transform: "translateY(0.18em)",
          }}
        >
          agendio
        </p>
      </div>
    </footer>
  );
}
