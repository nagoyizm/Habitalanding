const ITEMS = [
  "Sin dobles reservas",
  "Sin planillas de Excel",
  "Sin clientes sin responder",
  "Sin cobros pendientes",
  "Disponibilidad en vivo 24/7",
  "Sin llamadas perdidas",
];

export function Marquee() {
  const row = [...ITEMS, ...ITEMS];

  return (
    <section aria-hidden="true" className="relative z-10 overflow-hidden bg-primary-950 py-5 border-y border-white/10">
      <div className="animate-marquee flex w-max">
        {row.map((item, i) => (
          <div key={i} className="flex items-center gap-8 pr-8">
            <span className="text-accent-200/90 text-sm md:text-base font-semibold uppercase tracking-[0.2em] whitespace-nowrap">
              {item}
            </span>
            <span className="text-accent-500" aria-hidden="true">✦</span>
          </div>
        ))}
      </div>
    </section>
  );
}
