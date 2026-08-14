import { Home, Users, Check } from "lucide-react";
import { AnimatedSection } from "./ui/AnimatedSection";

export function Audience() {
  const profiles = [
    {
      icon: <Home className="w-6 h-6" />,
      title: "Dueños de cabañas y hostales",
      subtitle: "Operas solo o con tu familia, hoy con Excel, WhatsApp y papel.",
      points: [
        "Fin de las dobles reservas y de los papeles sueltos",
        "Clientes reservan solos en tu página pública, 24/7",
        "Confirmaciones por WhatsApp automáticas",
        "Reportes simples para saber cuánto ganas"
      ]
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: "Operaciones con equipo",
      subtitle: "Tienes recepción, aseo y varias cabañas que coordinar.",
      points: [
        "Roles y permisos para recepción y personal operativo",
        "Limpieza en tiempo real con notificaciones al equipo",
        "Varios recintos sincronizados desde una cuenta maestra",
        "Booking y Airbnb conectados para no doblar ventas"
      ]
    }
  ];

  return (
    <section id="audiencia" className="scroll-mt-16 min-h-[calc(100svh-4rem)] flex flex-col justify-center py-8 md:py-12 bg-white overflow-hidden">
      <div className="container mx-auto px-4 md:px-6 max-w-[1200px]">
        <AnimatedSection className="max-w-2xl mx-auto text-center mb-8 md:mb-10">
          <p className="inline-flex items-center justify-center gap-3 text-accent-600 font-semibold tracking-[0.25em] uppercase text-xs md:text-sm mb-5">
            <span className="w-8 h-px bg-accent-500" aria-hidden="true" />
            Para quién es
            <span className="w-8 h-px bg-accent-500" aria-hidden="true" />
          </p>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-primary-950 leading-[1.1] tracking-[-0.01em]">
            Hecho para la operación real
            <span className="block text-accent-600">de un alojamiento chileno.</span>
          </h2>
        </AnimatedSection>

        <div className="grid md:grid-cols-2 gap-4 lg:gap-5">
          {profiles.map((profile, idx) => (
            <AnimatedSection
              key={profile.title}
              delay={idx * 120}
              className="h-full"
            >
              <div className="h-full flex flex-col gap-4 p-6 md:p-8 rounded-xs bg-[#FBF7F0] border border-stone-200/80 shadow-[0_1px_2px_rgba(20,43,30,0.04)] hover:border-primary-300 hover:shadow-[0_10px_28px_rgba(20,43,30,0.08)] transition-all duration-300">
                <div className="flex items-center gap-4">
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-xs bg-primary-800 text-accent-400 shrink-0">
                    {profile.icon}
                  </div>
                  <div>
                    <h3 className="font-heading text-lg md:text-xl font-semibold text-primary-950 tracking-[-0.01em]">
                      {profile.title}
                    </h3>
                    <p className="text-sm text-stone-500 mt-0.5">
                      {profile.subtitle}
                    </p>
                  </div>
                </div>

                <ul className="space-y-3">
                  {profile.points.map((point) => (
                    <li key={point} className="flex items-start gap-3 text-stone-700 font-medium">
                      <span className="flex items-center justify-center w-5 h-5 rounded-full bg-accent-100 text-accent-700 shrink-0 mt-0.5">
                        <Check className="w-3 h-3" strokeWidth={3} />
                      </span>
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </AnimatedSection>
          ))}
        </div>

        <AnimatedSection delay={250} className="mt-8 text-center">
          <p className="text-lg text-stone-600 font-medium">
            Si tu operación hoy depende de Excel, WhatsApp y una agenda de papel,{" "}
            <span className="text-primary-800 font-bold">Agendio es para ti.</span>
          </p>
        </AnimatedSection>

        {/* Flecha a la siguiente sección */}
        <div className="flex justify-center mt-6">
          <a
            href="#showcase-0"
            className="text-stone-300 hover:text-primary-500 transition-colors block p-2"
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
