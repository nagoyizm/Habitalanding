import Image from "next/image";
import { AnimatedSection } from "./ui/AnimatedSection";
import { InteractiveCalendar } from "./ui/InteractiveCalendar";
import { InteractiveFinances } from "./ui/InteractiveFinances";
import { InteractiveRooms } from "./ui/InteractiveRooms";
import { InteractivePublicBooking } from "./ui/InteractivePublicBooking";
import { ScaledAnimation } from "./ui/ScaledAnimation";

export function Showcase() {
  const sections = [
    {
      label: "Tu propio Booking",
      title: "Reservas Online 24/7",
      description: "Cada recinto tiene su propia página pública con las tarifas, fotos y disponibilidad en vivo de sus alojamientos. Tus clientes cotizan y reservan solos, sin llamadas ni mensajes pendientes: tú no pierdes reservas aunque estés durmiendo, ocupado o fuera atendiendo a otros huéspedes. La reserva llega directo a tu panel y se confirma automáticamente, y un bot de WhatsApp responde al instante a quien prefiere escribir.",
      component: <ScaledAnimation><InteractivePublicBooking /></ScaledAnimation>,
      reversed: true,
      benefits: [
        "Ganas más reservas de noche y fines de semana, sin contestar mensajes",
        "El huésped ve disponibilidad real con la tarifa de hoy, nunca se frustra",
        "Respondes por WhatsApp aunque no estés disponible: la automatización responde por ti"
      ]
    },
    {
      label: "Calendario",
      title: "Calendario Visual e Intuitivo",
      description: "Despídete de las hojas de cálculo confusas y el caos de las reservas dobles. Nuestro Calendario te permite visualizar y gestionar toda la disponibilidad de tus habitaciones con un simple vistazo. Arrastra, suelta y organiza con total libertad en una interfaz diseñada para ser rápida y sin fricción.",
      component: <ScaledAnimation><InteractiveCalendar /></ScaledAnimation>,
      image: "/images/calendar_ui.png",
      alt: "Interfaz del calendario",
      reversed: false,
      benefits: [
        "Mueve una estadía en segundos, sin cruzar datos ni hojas",
        "El sistema bloquea la fecha sola: cero reservas dobles"
      ]
    },
    {
      label: "Finanzas",
      title: "Control Financiero Total",
      description: "Toma el control de la salud financiera de tu negocio con reportes detallados en tiempo real. Visualiza ingresos, pagos pendientes y proyecciones de ocupación, todo en gráficos claros que te permiten tomar mejores decisiones para maximizar tus ganancias.",
      component: <ScaledAnimation><InteractiveFinances /></ScaledAnimation>,
      reversed: true,
      benefits: [
        "Sabes cuánto ganaste ayer, esta semana y este semestre de un vistazo",
        "Detectas tus días más débiles para promocionarlos y subir ocupación"
      ]
    },
    {
      label: "equipos",
      title: "Gestión de labores",
      description: "Centraliza todo tipo de labores, no solo limpieza: mantenimiento, urgencias y trabajos pendientes que registres como memo. Tu equipo ve al instante qué recinto requiere atención, marca prioridades y actualiza el estado en tiempo real, sin llamadas ni papeleo.",
      component: <ScaledAnimation><InteractiveRooms /></ScaledAnimation>,
      reversed: false,
      benefits: [
        "Memos y tareas claras: mantenimiento, urgencias y aseo en un solo panel",
        "El estado siempre se actualiza al momento: cero esperas para los huéspedes"
      ]
    }
  ];

  return (
    <section className="py-24 md:py-32 bg-[#FBF7F0] overflow-hidden">
      <div className="container mx-auto px-4 md:px-6 max-w-[1200px]">
        <div className="space-y-16">
        {sections.map((section, idx) => (
          <div key={section.title} id={`showcase-${idx}`} className="scroll-mt-16 min-h-[calc(100svh-4rem)] flex flex-col items-center justify-center gap-6 lg:gap-8 w-full">
            {idx === 0 && (
              <AnimatedSection className="max-w-2xl mx-auto text-center">
                <p className="inline-flex items-center justify-center gap-3 text-accent-600 font-semibold tracking-[0.25em] uppercase text-xs md:text-sm mb-3">
                  <span className="w-8 h-px bg-accent-500" aria-hidden="true" />
                  El producto en acción
                  <span className="w-8 h-px bg-accent-500" aria-hidden="true" />
                </p>
                <h2 className="font-heading text-[clamp(1.75rem,4vw,3rem)] font-bold text-primary-950 leading-[1.08] text-balance tracking-[-0.02em]">
                  Cada pieza de tu operación,{" "}
                  <span className="relative inline-block text-accent-600">
                    en su lugar.
                    <span className="absolute -bottom-1 left-0 w-full h-[0.12em] bg-accent-400/40 -z-10" aria-hidden="true" />
                  </span>
                </h2>
              </AnimatedSection>
            )}

            <div className={`w-full flex flex-col gap-8 lg:gap-12 items-center ${section.reversed ? 'lg:flex-row-reverse' : 'lg:flex-row'}`}>

              {/* Texto */}
              <AnimatedSection className="flex-1 space-y-6" delay={100}>
                <div className="flex items-baseline gap-4">
                  <span className="font-heading text-3xl md:text-4xl font-bold text-accent-500/25" aria-hidden="true">
                    0{idx + 1}
                  </span>
                  <span className="text-xs md:text-sm font-semibold uppercase tracking-[0.25em] text-accent-600">
                    {section.label}
                  </span>
                </div>
                <h2 className="font-heading text-2xl md:text-4xl font-bold text-primary-950 leading-[1.1] text-balance">
                  {section.title}
                </h2>
                <p className="text-base md:text-lg text-stone-600 leading-relaxed max-w-xl">
                  {section.description}
                </p>
                <ul className="space-y-3 pt-3">
                  {section.benefits.map((benefit, i) => (
                    <li key={i} className="flex items-center gap-3 text-stone-700 font-medium">
                      <div className="flex items-center justify-center w-6 h-6 rounded-full bg-accent-100 text-accent-700 shrink-0">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                      </div>
                      {benefit}
                    </li>
                  ))}
                </ul>
              </AnimatedSection>

              {/* Imagen / mockup */}
              <AnimatedSection className="flex-1 w-full relative" delay={300}>
                <div className="absolute inset-0 -translate-x-4 translate-y-4 rounded-xs bg-primary-100/50 -z-10" />
                <div className="relative rounded-xs overflow-hidden shadow-2xl shadow-stone-900/10 border-2 border-white bg-white aspect-[4/3] group">
                  {section.component ? (
                    <div className="absolute inset-0 bg-stone-50 overflow-hidden">
                      {section.component}
                    </div>
                  ) : (
                    <Image 
                      src={section.image || ""} 
                      alt={section.alt || ""}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-700 ease-quart-out"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                  )}
                  <div className="absolute inset-0 ring-1 ring-inset ring-black/5 rounded-xs pointer-events-none" />
                </div>
              </AnimatedSection>
              </div>

              {/* Flecha hacia abajo */}
              <a 
                href={idx < sections.length - 1 ? `#showcase-${idx + 1}` : `#workflow`}
                className="mt-4 text-stone-300 hover:text-primary-500 transition-colors block p-2"
                aria-label="Ir a la siguiente sección"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="animate-float hover:scale-110 transition-transform">
                  <path d="m6 9 6 6 6-6"/>
                </svg>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
