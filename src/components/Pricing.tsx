import { Check, ArrowRight } from "lucide-react";
import Link from "next/link";
import { AnimatedSection } from "./ui/AnimatedSection";

export function Pricing() {
  const plans = [
    {
      name: "Básico",
      price: "Desde $20.000",
      period: "al mes",
      description: "Ideal para alojamientos que recién comienzan.",
      features: [
        "Calendario",
        "Base de datos de clientes",
        "Hasta 5 habitaciones",
        "Reportes básicos",
        "Soporte por email"
      ],
      highlighted: false
    },
    {
      name: "Pro",
      description: "Para alojamientos que necesitan control total.",
      features: [
        "Todo lo del plan Básico",
        "Reportes avanzados",
        "Automatización",
        "Manejo de labores",
        "Hasta 12 habitaciones"
      ],
      highlighted: true
    },
    {
      name: "Enterprise",
      description: "La solución para operaciones de alto volumen.",
      features: [
        "Todo lo del plan Pro",
        "Conexión Booking/Airbnb",
        "Más de 12 habitaciones · hasta 2 recintos",
        "Soporte prioritario"
      ],
      highlighted: false
    },
    {
      name: "Página Web",
      description: "Diseño de sitio web a medida para tu alojamiento.",
      features: [
        "Diseño responsivo",
        "Optimización SEO",
        "Hosting y dominio",
        "Mantenimiento"
      ],
      highlighted: false
    }
  ];

  return (
    <section id="pricing" className="scroll-mt-16 min-h-[calc(100svh-4rem)] flex flex-col justify-center py-10 md:py-16 bg-[#F5EFE4]">
      <div className="container mx-auto px-4 md:px-6 max-w-[1200px]">
        <AnimatedSection className="text-center max-w-3xl mx-auto mb-6 md:mb-8">
          <h2 className="font-heading text-2xl md:text-3xl font-bold text-primary-950 mb-3">
            Planes diseñados para tu crecimiento
          </h2>
          <p className="text-base md:text-lg text-stone-600">
            Elige el plan que mejor se adapte al tamaño de tu alojamiento. Cotiza y ajustamos la propuesta a tu operación y a tu realidad.
          </p>
        </AnimatedSection>

        {/* Fila 1: Plan Web Horizontal */}
        <AnimatedSection delay={0} className="max-w-6xl mx-auto mb-5">
          <WebPlanCard plan={plans[3]} />
        </AnimatedSection>

        {/* Fila 2: Planes Principales */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-6xl mx-auto items-stretch">
          <AnimatedSection delay={150} className="h-full">
            <PlanCard plan={plans[0]} />
          </AnimatedSection>

          <AnimatedSection delay={300} className="h-full">
            <PlanCard plan={plans[1]} />
          </AnimatedSection>

          <AnimatedSection delay={450} className="h-full">
            <PlanCard plan={plans[2]} />
          </AnimatedSection>
        </div>

        {/* Nota sobre el cobro en temporada alta */}
        <AnimatedSection delay={600} className="max-w-2xl mx-auto mt-6">
          <div className="rounded-xs bg-accent-50 border border-accent-200/70 px-5 py-4">
            <p className="text-sm text-stone-700 leading-relaxed">
              <span className="font-semibold text-accent-700">¿Por qué se cobra en temporada alta?</span>{" "}
              Es cuando tu alojamiento tiene mayor flujo de caja, así el costo del software nunca te pega en los meses bajos. El detalle de fechas y formas de pago se acuerda en tu cotización.
            </p>
          </div>
        </AnimatedSection>

        {/* Flecha a la siguiente sección */}
        <div className="flex justify-center mt-6">
          <a
            href="#cotizar"
            className="text-stone-400 hover:text-accent-600 transition-colors block p-2"
            aria-label="Ir a la siguiente sección"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="animate-float hover:scale-110 transition-transform">
              <path d="m6 9 6 6 6-6"/>
            </svg>
          </a>
        </div>

      </div>
    </section>
  );
}

interface PlanItem {
  name: string;
  price?: string;
  period?: string;
  description: string;
  features: string[];
  highlighted?: boolean;
}

function PlanCard({ plan }: { plan: PlanItem }) {
  return (
    <div 
      className={`relative flex flex-col rounded-xs h-full transition-transform duration-300 hover:shadow-lg p-5 ${
        plan.highlighted 
          ? 'bg-primary-50 text-primary-950 shadow-xl shadow-primary-800/10 border-2 border-primary-700' 
          : 'bg-white border border-stone-200'
      }`}
    >
      {plan.highlighted && (
        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-gradient-to-r from-accent-400 to-accent-500 text-primary-950 text-[10px] font-bold uppercase tracking-wider py-1 px-3 rounded-xs">
          Más popular
        </div>
      )}
      
      <div className="mb-4">
        <h3 className="font-heading font-bold mb-1 text-primary-950 text-xl">
          {plan.name}
        </h3>
        <p className="text-stone-600 leading-snug text-sm h-8">
          {plan.description}
        </p>
        {plan.price && (
          <div className="mt-3 flex items-baseline gap-1">
            <span className="font-heading font-bold text-xl text-primary-950">
              {plan.price}
            </span>
            {plan.period && (
              <span className="text-sm font-normal text-stone-600">
                {plan.period}
              </span>
            )}
          </div>
        )}
      </div>
      
      <ul className="flex-1 space-y-2.5 mb-4 mt-3">
        {plan.features.map((feature: string) => (
          <li key={feature} className="flex items-start gap-2">
            <Check className={`w-3.5 h-3.5 shrink-0 mt-0.5 ${plan.highlighted ? 'text-accent-600' : 'text-primary-600'}`} />
            <span className="text-stone-700 leading-snug text-sm">
              {feature}
            </span>
          </li>
        ))}
      </ul>

      <Link
        href="#cotizar"
        className={`inline-flex items-center justify-center gap-2 w-full font-bold px-5 py-2.5 rounded-xs transition-all active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-400 focus-visible:ring-offset-2 ${
          plan.highlighted
            ? 'bg-accent-500 hover:bg-accent-400 text-primary-950 shadow-md shadow-accent-500/30'
            : 'bg-primary-800 hover:bg-primary-900 text-white border border-primary-900'
        }`}
      >
        Cotizar {plan.name}
        <ArrowRight className="w-4 h-4" />
      </Link>
    </div>
  );
}

function WebPlanCard({ plan }: { plan: PlanItem }) {
  return (
    <div className="relative flex flex-col md:flex-row items-center justify-between p-3 md:p-5 rounded-xs bg-white border border-stone-200 transition-transform duration-300 hover:shadow-lg gap-4 md:gap-8">
      
      {/* Info y Precio */}
      <div className="flex-1 min-w-0">
        <h3 className="font-heading font-bold text-xl text-primary-950 mb-1">
          {plan.name}
        </h3>
        <p className="text-stone-600 text-sm leading-snug mb-3 max-w-xs">
          {plan.description}
        </p>
      </div>
      
      {/* Características (Grid 2 columnas) */}
      <div className="flex-[1.5] w-full border-t border-b md:border-t-0 md:border-b-0 md:border-l md:border-r border-stone-100 py-4 md:py-0 md:px-6">
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2">
          {plan.features.map((feature: string) => (
            <li key={feature} className="flex items-start gap-2">
              <Check className="w-4 h-4 shrink-0 text-primary-600" />
              <span className="text-stone-700 text-sm leading-snug">
                {feature}
              </span>
            </li>
          ))}
        </ul>
      </div>

      {/* CTA */}
      <Link
        href="#cotizar"
        className="inline-flex items-center justify-center gap-2 shrink-0 bg-primary-800 hover:bg-primary-900 text-white font-bold px-6 py-3 rounded-xs border border-primary-900 transition-all active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-400 focus-visible:ring-offset-2"
      >
        Cotizar página web
        <ArrowRight className="w-4 h-4" />
      </Link>
    </div>
  );
}
