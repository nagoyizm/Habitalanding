import Link from "next/link";
import { ArrowRight, Mail, ShieldCheck, Timer, MessageCircle } from "lucide-react";
import { AnimatedSection } from "./ui/AnimatedSection";

export function FinalCTA() {
  return (
    <section className="py-20 md:py-28 bg-primary-950 relative overflow-hidden">
      {/* Acentos decorativos */}
      <div className="absolute -top-[30%] left-[15%] w-[45%] h-[80%] rounded-full bg-primary-700/20 blur-[120px] pointer-events-none" aria-hidden="true" />
      <div className="absolute -bottom-[30%] right-[10%] w-[40%] h-[70%] rounded-full bg-accent-500/10 blur-[120px] pointer-events-none" aria-hidden="true" />

      <div className="container mx-auto px-4 md:px-6 max-w-[1200px] relative z-10">
        <AnimatedSection className="max-w-3xl mx-auto text-center">
          <p className="inline-flex items-center gap-3 text-accent-300 font-semibold tracking-[0.25em] uppercase text-xs md:text-sm mb-6">
            <span className="w-8 h-px bg-accent-500" aria-hidden="true" />
            Empieza hoy
            <span className="w-8 h-px bg-accent-500" aria-hidden="true" />
          </p>
          <h2 className="font-heading text-3xl md:text-5xl font-bold text-background leading-[1.1] tracking-[-0.01em]">
            Tu próxima temporada,{" "}
            <span className="text-accent-400">sin dobles reservas.</span>
          </h2>
          <p className="text-lg text-primary-200 mt-6 mb-10 max-w-xl mx-auto leading-relaxed">
            Cuéntanos sobre tu alojamiento y recibe una propuesta a medida. Preparamos todo para que partas operando en calma.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="#cotizar"
              className="inline-flex items-center justify-center gap-2 bg-accent-500 hover:bg-accent-400 text-primary-950 px-7 py-3.5 rounded-xs font-bold transition-all hover:-translate-y-0.5 active:scale-[0.98] shadow-md shadow-accent-500/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-400 focus-visible:ring-offset-2 focus-visible:ring-offset-primary-950"
            >
              Cotizar mi plan
              <ArrowRight className="w-5 h-5" />
            </Link>
            <a
              href="mailto:contacto@agendio.cl"
              className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white backdrop-blur-md border border-white/30 px-7 py-3.5 rounded-xs font-bold transition-all hover:-translate-y-0.5 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70 focus-visible:ring-offset-2 focus-visible:ring-offset-primary-950"
            >
              <Mail className="w-5 h-5" />
              Escribir a contacto@agendio.cl
            </a>
          </div>

          <ul className="mt-12 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm text-primary-200/90 font-medium">
            <li className="inline-flex items-center gap-2">
              <Timer className="w-4 h-4 text-accent-400" />
              Configuración en días
            </li>
            <li className="inline-flex items-center gap-2">
              <MessageCircle className="w-4 h-4 text-accent-400" />
              Soporte en español
            </li>
            <li className="inline-flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-accent-400" />
              Sin contratos engañosos
            </li>
          </ul>
        </AnimatedSection>
      </div>
    </section>
  );
}
