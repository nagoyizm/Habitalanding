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

          <div className="flex flex-col sm:flex-row flex-wrap gap-4 justify-center">
            <Link
              href="#cotizar"
              className="inline-flex items-center justify-center gap-2 bg-accent-500 hover:bg-accent-400 text-primary-950 px-7 py-3.5 rounded-xs font-bold transition-all hover:-translate-y-0.5 active:scale-[0.98] shadow-md shadow-accent-500/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-400 focus-visible:ring-offset-2 focus-visible:ring-offset-primary-950"
            >
              Cotizar mi plan
              <ArrowRight className="w-5 h-5" />
            </Link>
            <a
              href="https://wa.me/56957470939?text=Hola%2C%20quiero%20saber%20m%C3%A1s%20sobre%20Agendio"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white backdrop-blur-md border border-white/30 px-7 py-3.5 rounded-xs font-bold transition-all hover:-translate-y-0.5 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70 focus-visible:ring-offset-2 focus-visible:ring-offset-primary-950"
            >
              <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.746.953 3.71 1.456 5.711 1.456h.004c6.554 0 11.89-5.336 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              Escribir por WhatsApp
            </a>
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
