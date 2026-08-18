"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { AnimatedSection } from "./ui/AnimatedSection";

const FAQS = [
  {
    question: "¿Necesito experiencia previa para usar Agendio?",
    answer:
      "No. Agendio está diseñado para personas que hoy operan con hojas de cálculo, WhatsApp y papel. El calendario es visual, se arrastra y suelta, y la configuración inicial es rápida. Si sabes usar un celular y un computador, sabes usar Agendio."
  },
  {
    question: "¿Puedo gestionar más de un alojamiento?",
    answer:
      "Sí. Desde una sola cuenta puedes administrar varias cabañas, hostales o recintos. Cada propiedad conserva su propio calendario, huéspedes y reportes, pero tú los ves todos juntos en un solo panel."
  },
  {
    question: "¿Pierdo las reservas y clientes que ya tengo?",
    answer:
      "No pierdes nada. La migración es acompañada: te ayudamos a cargar tus reservas actuales y a configurar tus habitaciones para que partas con todo lo que ya tienes. Tus clientes anteriores siguen reservando como siempre, solo que ahora todo queda ordenado en un solo panel."
  },
  {
    question: "¿Qué puedo automatizar y quién responde las cotizaciones?",
    answer:
      "Tú eliges qué automatizar y hasta dónde. Puedes activar confirmaciones, recordatorios y respuestas a consultas frecuentes vía WhatsApp, y apagarlas cuando quieras. Si prefieres ser tú quien responde las cotizaciones y conversaciones directas, el bot no interviene: el sistema nunca responde algo que tú no hayas configurado."
  },
  {
    question: "¿Cuándo y cómo se paga Agendio?",
    answer:
      "El plan es anual, pero solo lo cobramos en temporada alta, cuando tu alojamiento tiene mayor flujo de caja. En la contratación definimos contigo tu ventana de temporada alta (por ejemplo, verano o vacaciones de invierno) y repartimos el valor anual en cuotas que se emiten solo en esos meses. Así el software nunca te pega en los meses bajos y sabes de antemano qué y cuándo se te cobra."
  },
  {
    question: "¿Puedo cambiar de plan más adelante?",
    answer:
      "Sí. Agendio está pensado para crecer junto a tu negocio: si agregas recintos o necesitas funciones nuevas, ajustamos tu plan al tamaño actual de tu operación. No hay permanencia ni compromisos, y todo ajuste se hace considerando siempre tu temporada alta."
  }
];

function FaqItem({ question, answer, isOpen, onToggle }: {
  question: string;
  answer: string;
  isOpen: boolean;
  onToggle: () => void;
}) {
  const contentId = `faq-panel-${question.replace(/\s+/g, "-").toLowerCase()}`;
  const buttonId = `faq-button-${question.replace(/\s+/g, "-").toLowerCase()}`;

  return (
    <div className="bg-white border border-stone-200/80 rounded-xs shadow-[0_1px_2px_rgba(20,43,30,0.04)] overflow-hidden">
      <button
        type="button"
        id={buttonId}
        aria-expanded={isOpen}
        aria-controls={contentId}
        onClick={onToggle}
        className="w-full flex items-center justify-between gap-4 text-left px-6 py-5 hover:bg-primary-50/60 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-400 focus-visible:ring-inset"
      >
        <span className="font-heading font-semibold text-primary-950 text-base md:text-lg">
          {question}
        </span>
        <ChevronDown
          className={`w-5 h-5 text-primary-600 shrink-0 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}
        />
      </button>
      <div
        id={contentId}
        role="region"
        aria-labelledby={buttonId}
        className={`grid transition-all duration-300 ease-out ${isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
      >
        <div className="overflow-hidden">
          <p className="px-6 pb-6 text-stone-600 leading-relaxed max-w-3xl">
            {answer}
          </p>
        </div>
      </div>
    </div>
  );
}

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="scroll-mt-16 py-24 md:py-32 bg-white overflow-hidden">
      <div className="container mx-auto px-4 md:px-6 max-w-[1200px]">
        <div className="grid lg:grid-cols-[1fr_1.6fr] gap-12 lg:gap-20 items-start">
          <AnimatedSection className="lg:sticky lg:top-28">
            <p className="inline-flex items-center gap-3 text-accent-600 font-semibold tracking-[0.25em] uppercase text-xs md:text-sm mb-5">
              <span className="w-8 h-px bg-accent-500" aria-hidden="true" />
              Preguntas frecuentes
            </p>
            <h2 className="font-heading text-3xl md:text-5xl font-bold text-primary-950 leading-[1.1] tracking-[-0.01em]">
              Las dudas de antes de partir.
            </h2>
            <p className="text-lg text-stone-600 leading-relaxed mt-6 max-w-sm">
              ¿Tienes otra pregunta? Escríbenos a{" "}
              <a
                href="mailto:contacto@agendio.cl"
                className="text-primary-800 font-semibold underline decoration-accent-400/60 underline-offset-4 hover:text-primary-600 transition-colors"
              >
                contacto@agendio.cl
              </a>{" "}
              y te respondemos en menos de 24 horas.
            </p>
          </AnimatedSection>

          <AnimatedSection delay={150} className="space-y-4">
            {FAQS.map((faq, idx) => (
              <FaqItem
                key={faq.question}
                question={faq.question}
                answer={faq.answer}
                isOpen={openIndex === idx}
                onToggle={() => setOpenIndex(openIndex === idx ? null : idx)}
              />
            ))}
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
