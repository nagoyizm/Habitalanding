import Link from "next/link";
import Image from "next/image";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { InteractivePublicBooking } from "./ui/InteractivePublicBooking";

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-24 pb-24 overflow-hidden bg-primary-950">

      {/* Fondo — interior de cabaña */}
      <div className="absolute inset-0 z-0 animate-hero-bg">
        <Image
          src="/images/cabin_bg.png"
          alt="Cabaña interior"
          fill
          className="object-cover object-center opacity-80"
          quality={100}
          unoptimized
          priority
        />
      </div>

      {/* Velo a la izquierda + degradado inferior para fundir con la marquesina */}
      <div
        className="absolute inset-y-0 left-0 w-full lg:w-[62%] z-10 bg-primary-950/80 backdrop-blur-[12px] animate-hero-bg pointer-events-none"
        style={{
          maskImage: 'linear-gradient(to right, black 55%, transparent 100%)',
          WebkitMaskImage: 'linear-gradient(to right, black 55%, transparent 100%)'
        }}
      />
      <div className="absolute inset-x-0 bottom-0 h-32 z-10 bg-gradient-to-t from-primary-950 to-transparent pointer-events-none" />

      <div className="container mx-auto px-4 md:px-6 max-w-[1200px] relative z-30">
        <div className="flex flex-col lg:flex-row items-center gap-14 lg:gap-10">

          {/* Texto — izquierda */}
          <div className="w-full lg:w-[55%] flex flex-col items-start text-left">
            <p className="inline-flex items-center gap-3 text-accent-300 font-semibold tracking-[0.25em] uppercase text-xs md:text-sm mb-8 animate-fade-up">
              <span className="w-8 h-px bg-accent-500" aria-hidden="true" />
              Gestión para alojamientos
            </p>

            <h1 className="font-heading text-[clamp(2.3rem,5.5vw,4.25rem)] font-bold tracking-[-0.02em] text-white leading-[1.08] mb-8 drop-shadow-md">
              <span className="block overflow-hidden pb-2 -mb-2">
                <span className="animate-line" style={{ animationDelay: '0.15s' }}>Nunca más pierdas una</span>
              </span>
              <span className="block overflow-hidden pb-2 -mb-2">
                <span className="animate-line text-accent-400" style={{ animationDelay: '0.25s' }}>reserva.</span>
              </span>
            </h1>

            <p className="text-lg md:text-xl text-stone-300 mb-10 leading-relaxed font-medium drop-shadow-md max-w-xl animate-fade-up" style={{ animationDelay: '0.45s' }}>
              Reservas, huéspedes, finanzas y limpieza en un solo lugar. Sin dobles reservas, sin hojas de cálculo ni clientes sin respuesta — la calma de operar bien.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto animate-fade-up" style={{ animationDelay: '0.55s' }}>
              <Link
                href="#pricing"
                className="inline-flex items-center justify-center gap-2 bg-accent-500 hover:bg-accent-400 text-primary-950 px-7 py-3.5 rounded-xs font-bold transition-all hover:-translate-y-0.5 active:scale-[0.98] shadow-md shadow-accent-500/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-400 focus-visible:ring-offset-2 focus-visible:ring-offset-primary-950"
              >
                Ver planes
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                href="#features"
                className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white backdrop-blur-md border border-white/30 px-7 py-3.5 rounded-xs font-bold transition-all hover:-translate-y-0.5 active:scale-[0.98] shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70 focus-visible:ring-offset-2 focus-visible:ring-offset-primary-950"
              >
                Explorar características
              </Link>
            </div>

            <div className="mt-14 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-stone-200/90 font-medium animate-fade-up" style={{ animationDelay: '0.65s' }}>
              <span className="inline-flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-accent-400" />
                Configuración rápida
              </span>
              <span className="inline-flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-accent-400" />
                Soporte prioritario
              </span>
            </div>
          </div>

          {/* Firma — mockup de reserva online en vivo */}
          <div className="w-full lg:w-[38%] relative z-30 animate-hero-fg lg:pl-2" style={{ animationDelay: '0.5s' }}>
            <div className="relative animate-float">
              {/* Resplandor ámbar */}
              <div className="absolute -inset-5 rounded-[2rem] bg-accent-500/25 blur-2xl pointer-events-none" aria-hidden="true" />

              {/* Marco de ventana del navegador */}
              <div className="relative rounded-xs overflow-hidden border border-white/20 shadow-[0_30px_80px_rgba(0,0,0,0.55)]">
                <div className="bg-primary-900/95 border-b border-white/10 px-4 py-3 flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-400/80" />
                  <div className="w-3 h-3 rounded-full bg-amber-400/80" />
                  <div className="w-3 h-3 rounded-full bg-emerald-400/80" />
                  <div className="ml-3 flex-1 max-w-[190px] rounded-full bg-white/10 text-white/60 text-xs px-3 py-1 truncate">mi-cabana.agendio.com</div>
                </div>
                <div className="relative aspect-[4/3] w-full bg-primary-950 overflow-hidden">
                  <InteractivePublicBooking />
                </div>
              </div>

              {/* Insignia flotante */}
              <div className="absolute left-1/2 -translate-x-1/2 -bottom-4 bg-accent-500 text-primary-950 font-bold text-sm px-4 py-2 rounded-xs shadow-lg shadow-accent-500/40 z-[60] whitespace-nowrap">
                <span className="animate-typewriter animate-caret" style={{ animationDelay: '1.4s' }}>
                  Disponibilidad en vivo
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Flecha para bajar a la siguiente sección */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-40 animate-hero-fg" style={{ animationDelay: '0.8s' }}>
        <a
          href="#showcase-0"
          className="text-stone-300 hover:text-white transition-colors block p-2"
          aria-label="Ir a la siguiente sección"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="animate-float hover:scale-110 transition-transform">
            <path d="m6 9 6 6 6-6" />
          </svg>
        </a>
      </div>
    </section>
  );
}
