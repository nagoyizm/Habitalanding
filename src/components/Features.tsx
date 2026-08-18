import { Calendar, Users, BarChart3, MessageSquare, Sparkles, Building } from "lucide-react";
import { AnimatedSection } from "./ui/AnimatedSection";

export function Features() {
  const features = [
    {
      title: "Calendario Intuitivo",
      description: "Visualiza la disponibilidad de tus habitaciones al instante. Crea, modifica y gestiona reservas con una interfaz limpia y rápida que reduce el tiempo de operación.",
      icon: <Calendar className="w-6 h-6 text-primary-700" />,
      chips: ["Arrastrar y soltar", "Disponibilidad en vivo", "Sin reservas dobles"],
      span: "lg:col-span-2"
    },
    {
      title: "Bases de Datos",
      description: "Mantén un registro centralizado de todos tus huéspedes. Conoce sus preferencias, historial de visitas y mejora su experiencia con atención personalizada.",
      icon: <Users className="w-6 h-6 text-primary-700" />,
      chips: [],
      span: ""
    },
    {
      title: "Reportes y Analíticas",
      description: "Toma decisiones basadas en datos. Accede a métricas clave sobre ocupación, ingresos y rendimiento general de tu alojamiento en tiempo real.",
      icon: <BarChart3 className="w-6 h-6 text-primary-700" />,
      chips: [],
      span: ""
    },
    {
      title: "Gestión de Roles",
      description: "Crea distintos tipos de usuarios para tu alojamiento y asigna permisos según sus funciones. Administra administradores, recepcionistas y personal operativo con acceso a las herramientas que realmente necesitan.",
      icon: <Sparkles className="w-6 h-6 text-primary-700" />,
      chips: [],
      span: ""
    },
    {
      title: "Automatización y Mensajería",
      description: "Conecta y notifica a tus huéspedes vía WhatsApp. Configura bots automatizados para enviar confirmaciones, recordatorios y responder consultas frecuentes. Aunque no estés disponible, nadie se queda sin respuesta.",
      icon: <MessageSquare className="w-6 h-6 text-primary-700" />,
      chips: ["Bot WhatsApp 24/7", "Confirmaciones", "Recordatorios"],
      span: ""
    },
    {
      title: "Multipropiedad y Conexiones",
      description: "Sincroniza tus calendarios con Booking, Airbnb y otras plataformas. Gestiona múltiples alojamientos desde una única cuenta maestra, sin dobles ventas entre canales.",
      icon: <Building className="w-6 h-6 text-primary-700" />,
      chips: ["Booking", "Airbnb", "Multi-recinato", "Un solo panel"],
      span: "md:col-span-2 lg:col-span-3"
    }
  ];

  const baseCard =
    "group relative flex flex-col gap-5 p-7 rounded-xs bg-white border border-stone-200/80 shadow-[0_1px_2px_rgba(20,43,30,0.04)] hover:border-primary-300 hover:shadow-[0_10px_28px_rgba(20,43,30,0.08)] transition-all duration-300";

  return (
    <section id="features" className="scroll-mt-16 py-16 md:py-20 relative overflow-hidden bg-gradient-to-br from-primary-50 via-[#FBF7F0] to-primary-100">
      {/* Elementos decorativos */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none">
        <div className="absolute -top-[10%] -left-[5%] w-[40%] h-[40%] rounded-full bg-primary-200/40 blur-[100px]" />
        <div className="absolute top-[30%] -right-[10%] w-[35%] h-[45%] rounded-full bg-accent-100/40 blur-[100px]" />
        <div className="absolute -bottom-[10%] left-[20%] w-[50%] h-[30%] rounded-full bg-primary-200/40 blur-[120px]" />
      </div>

      <div className="container mx-auto px-4 md:px-6 max-w-[1200px] relative z-10 w-full">
        {/* Cabecera editorial dividida */}
        <AnimatedSection className="mb-12 md:mb-16">
          <div className="grid lg:grid-cols-[1fr_auto] gap-8 lg:gap-16 items-end">
            <div>
              <p className="inline-flex items-center gap-3 text-accent-600 font-semibold tracking-[0.25em] uppercase text-xs md:text-sm mb-5">
                <span className="w-8 h-px bg-accent-500" aria-hidden="true" />
                Capacidades
              </p>
              <h2 className="font-heading text-3xl md:text-5xl font-semibold text-primary-950 leading-[1.1] tracking-[-0.01em] max-w-2xl">
                Cada módulo, una preocupación menos.
              </h2>
            </div>
            <p className="text-lg text-stone-600 leading-relaxed max-w-sm lg:text-right">
              Menos planillas, menos dobles reservas, menos llamadas perdidas. Cada pieza resuelve un dolor real del día a día.
            </p>
          </div>
        </AnimatedSection>

        {/* Grid bento asimétrico */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
          {features.map((feature, idx) => (
            <AnimatedSection
              key={feature.title}
              delay={idx * 90}
              className={`h-full ${feature.span}`}
            >
              {feature.span.includes("lg:col-span-3") ? (
                /* Tarjeta a ancho completo */
                <div className={`${baseCard} h-full md:flex-row md:items-center gap-6 md:gap-10`}>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-4 mb-5">
                      <div className="inline-flex items-center justify-center w-12 h-12 rounded-xs bg-primary-50 ring-1 ring-primary-100 text-primary-700 group-hover:bg-primary-100 transition-colors shrink-0">
                        {feature.icon}
                      </div>
                      <span className="font-heading text-lg font-medium text-stone-300 tabular-nums" aria-hidden="true">
                        0{idx + 1}
                      </span>
                    </div>
                    <h3 className="font-heading text-xl md:text-2xl font-semibold text-primary-950 mb-2 tracking-[-0.01em]">
                      {feature.title}
                    </h3>
                    <p className="text-stone-600 leading-relaxed text-[15px] max-w-xl">
                      {feature.description}
                    </p>
                  </div>
                  <ul className="flex md:flex-col lg:flex-row flex-wrap gap-2.5">
                    {feature.chips.map((chip) => (
                      <li key={chip} className="inline-flex items-center gap-2 rounded-xs border border-primary-200 bg-primary-50/70 text-primary-700 text-sm font-medium px-3.5 py-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-accent-500" aria-hidden="true" />
                        {chip}
                      </li>
                    ))}
                  </ul>
                </div>
              ) : (
                /* Tarjetas estándar (y la destacada 2 columnas) */
                <div className={`${baseCard} h-full`}>
                  <div className="flex items-start justify-between gap-4">
                    <div className={`inline-flex items-center justify-center rounded-xs bg-primary-50 ring-1 ring-primary-100 text-primary-700 group-hover:bg-primary-100 transition-colors shrink-0 ${feature.span ? "w-14 h-14" : "w-11 h-11"}`}>
                      {feature.icon}
                    </div>
                    <span className="font-heading text-lg font-medium text-stone-300 tabular-nums" aria-hidden="true">
                      0{idx + 1}
                    </span>
                  </div>

                  <div className="flex-1">
                    <h3 className="font-heading text-xl font-semibold text-primary-950 mb-2 tracking-[-0.01em]">
                      {feature.title}
                    </h3>
                    <p className="text-stone-600 leading-relaxed text-[15px]">
                      {feature.description}
                    </p>
                  </div>

                  {feature.chips.length > 0 && (
                    <ul className="flex flex-wrap gap-2 mt-auto">
                      {feature.chips.map((chip) => (
                        <li key={chip} className="inline-flex items-center gap-2 rounded-xs border border-primary-200 bg-primary-50/70 text-primary-700 text-xs font-medium px-3 py-1.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-accent-500" aria-hidden="true" />
                          {chip}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              )}
            </AnimatedSection>
          ))}
        </div>

        {/* Flecha a la siguiente sección */}
        <div className="flex justify-center mt-10">
          <a
            href="#pricing"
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