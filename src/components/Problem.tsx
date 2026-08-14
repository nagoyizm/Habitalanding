import { CalendarX, PhoneMissed, FileSpreadsheet, Wallet } from "lucide-react";
import { AnimatedSection } from "./ui/AnimatedSection";

const PAINS = [
  {
    icon: <CalendarX className="w-6 h-6" />,
    title: "La doble reserva",
    text: "Dos familias reservan la misma cabaña para el mismo fin de semana. Una queda sin dónde llegar."
  },
  {
    icon: <PhoneMissed className="w-6 h-6" />,
    title: "La llamada perdida",
    text: "Suena el teléfono a media noche. Cuando lo atiendes, ya reservó en otro lado."
  },
  {
    icon: <FileSpreadsheet className="w-6 h-6" />,
    title: "La planilla que no aparece",
    text: "El calendario está en un cuaderno, las reservas en Excel, los pagos en WhatsApp. Nadie sabe qué está libre."
  },
  {
    icon: <Wallet className="w-6 h-6" />,
    title: "El pago que se olvida",
    text: "Entre check-ins y limpieza, se te escapa cobrar. El dinero que ya trabajaste queda pendiente."
  }
];

export function Problem() {
  return (
    <section id="problema" className="scroll-mt-16 min-h-[calc(100svh-4rem)] flex flex-col justify-center py-8 md:py-12 bg-primary-950 relative overflow-hidden text-primary-100">
      {/* Acentos decorativos */}
      <div className="absolute top-[10%] -left-[10%] w-[40%] h-[60%] rounded-full bg-primary-700/20 blur-[120px] pointer-events-none" aria-hidden="true" />
      <div className="absolute bottom-0 right-0 w-[45%] h-[55%] rounded-full bg-accent-500/10 blur-[120px] pointer-events-none" aria-hidden="true" />

      <div className="container mx-auto px-4 md:px-6 max-w-[1200px] relative z-10">
        <AnimatedSection className="max-w-3xl mx-auto text-center mb-10">
          <p className="inline-flex items-center gap-3 text-accent-300 font-semibold tracking-[0.25em] uppercase text-xs md:text-sm mb-4">
            <span className="w-8 h-px bg-accent-500" aria-hidden="true" />
            El problema real
            <span className="w-8 h-px bg-accent-500" aria-hidden="true" />
          </p>
          <h2 className="font-heading text-[clamp(2rem,4.5vw,3.25rem)] font-bold text-background leading-[1.08] tracking-[-0.02em] text-balance">
            Operar un alojamiento no debería ser{" "}
            <span className="text-accent-400">perseguir problemas.</span>
          </h2>
          <p className="text-base md:text-lg text-primary-200 mt-4 max-w-xl mx-auto leading-relaxed">
            Cada vez que la información vive en Excel, WhatsApp y papeles, tú pagas la factura: reservas perdidas, clientes molestos y finanzas que no cuadran.
          </p>
        </AnimatedSection>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-5">
          {PAINS.map((pain, idx) => (
            <AnimatedSection key={pain.title} delay={idx * 100} className="h-full">
              <div className="h-full flex flex-col gap-3 p-5 rounded-xs bg-white/[0.04] backdrop-blur-md border border-white/10 hover:border-accent-400/40 hover:bg-white/[0.07] transition-all duration-300">
                <div className="inline-flex items-center justify-center w-11 h-11 rounded-xs bg-accent-500/15 text-accent-300 shrink-0">
                  {pain.icon}
                </div>
                <h3 className="font-heading text-[17px] font-semibold text-background tracking-[-0.01em]">
                  {pain.title}
                </h3>
                <p className="text-primary-200 leading-relaxed text-sm">
                  {pain.text}
                </p>
              </div>
            </AnimatedSection>
          ))}
        </div>

        {/* Pivote a la solución */}
        <AnimatedSection delay={250} className="max-w-2xl mx-auto text-center mt-10">
          <p className="text-base md:text-lg text-primary-100 leading-relaxed font-medium">
            La buena noticia:{" "}
            <span className="text-accent-300 font-bold">todo eso cabe en un solo panel.</span>{" "}
            Un lugar donde viven las reservas, los huéspedes, las finanzas y la limpieza.
          </p>
          <div className="mt-6 flex justify-center">
            <a
              href="#audiencia"
              className="text-stone-300 hover:text-white transition-colors block p-2"
              aria-label="Ir a la siguiente sección"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="animate-float hover:scale-110 transition-transform">
                <path d="m6 9 6 6 6-6"/>
              </svg>
            </a>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
